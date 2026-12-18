(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ka="172",Uh=0,cc=1,Nh=2,Ol=1,zl=2,Fn=3,Gn=0,Fe=1,ye=2,ri=0,us=1,Yo=2,lc=3,hc=4,Fh=5,Mi=100,Oh=101,zh=102,Bh=103,kh=104,Hh=200,Vh=201,Gh=202,Wh=203,Zo=204,Ko=205,Xh=206,$h=207,qh=208,Yh=209,Zh=210,Kh=211,Jh=212,jh=213,Qh=214,Jo=0,jo=1,Qo=2,ps=3,ta=4,ea=5,na=6,ia=7,Bl=0,tu=1,eu=2,oi=0,nu=1,iu=2,su=3,ru=4,ou=5,au=6,kl=7,Hl=300,ms=301,gs=302,sa=303,ra=304,Zr=306,xs=1e3,Ei=1001,oa=1002,Qe=1003,cu=1004,ir=1005,yn=1006,so=1007,En=1008,Wn=1009,Vl=1010,Gl=1011,$s=1012,Ha=1013,Ci=1014,Tn=1015,Qs=1016,Va=1017,Ga=1018,_s=1020,Wl=35902,Xl=1021,$l=1022,ln=1023,ql=1024,Yl=1025,fs=1026,vs=1027,Wa=1028,Xa=1029,Zl=1030,$a=1031,qa=1033,Ur=33776,Nr=33777,Fr=33778,Or=33779,aa=35840,ca=35841,la=35842,ha=35843,ua=36196,fa=37492,da=37496,pa=37808,ma=37809,ga=37810,xa=37811,_a=37812,va=37813,ya=37814,Ma=37815,Sa=37816,wa=37817,ba=37818,Ea=37819,Ta=37820,Aa=37821,zr=36492,Ra=36494,Ca=36495,Kl=36283,Pa=36284,La=36285,Ia=36286,lu=3200,hu=3201,Jl=0,uu=1,ii="",ge="srgb",ys="srgb-linear",Wr="linear",le="srgb",zi=7680,uc=519,fu=512,du=513,pu=514,jl=515,mu=516,gu=517,xu=518,_u=519,fc=35044,dc="300 es",zn=2e3,Xr=2001;class ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pc=1234567;const ks=Math.PI/180,qs=180/Math.PI;function Di(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Ya(i,t){return(i%t+t)%t}function vu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yu(i,t,e){return i!==t?(e-i)/(t-i):0}function Hs(i,t,e){return(1-e)*i+e*t}function Mu(i,t,e,n){return Hs(i,t,1-Math.exp(-e*n))}function Su(i,t=1){return t-Math.abs(Ya(i,t*2)-t)}function wu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Eu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Tu(i,t){return i+Math.random()*(t-i)}function Au(i){return i*(.5-Math.random())}function Ru(i){i!==void 0&&(pc=i);let t=pc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cu(i){return i*ks}function Pu(i){return i*qs}function Lu(i){return(i&i-1)===0&&i!==0}function Iu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _n={DEG2RAD:ks,RAD2DEG:qs,generateUUID:Di,clamp:Kt,euclideanModulo:Ya,mapLinear:vu,inverseLerp:yu,lerp:Hs,damp:Mu,pingpong:Su,smoothstep:wu,smootherstep:bu,randInt:Eu,randFloat:Tu,randFloatSpread:Au,seededRandom:Ru,degToRad:Cu,radToDeg:Pu,isPowerOfTwo:Lu,ceilPowerOfTwo:Iu,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Uu,normalize:ze,denormalize:rs};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],M=s[1],_=s[4],v=s[7],w=s[2],E=s[5],b=s[8];return r[0]=o*x+a*M+c*w,r[3]=o*g+a*_+c*E,r[6]=o*p+a*v+c*b,r[1]=l*x+h*M+u*w,r[4]=l*g+h*_+u*E,r[7]=l*p+h*v+u*b,r[2]=f*x+d*M+m*w,r[5]=f*g+d*_+m*E,r[8]=f*p+d*v+m*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ro.makeScale(t,e)),this}rotate(t){return this.premultiply(ro.makeRotation(-t)),this}translate(t,e){return this.premultiply(ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ro=new qt;function Ql(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nu(){const i=Ys("canvas");return i.style.display="block",i}const mc={};function os(i){i in mc||(mc[i]=!0,console.warn(i))}function Fu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ou(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const gc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bu(){const i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Wr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:gc,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:le,toXYZ:gc,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),i}const ne=Bu();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class ku{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=Ys("canvas")),Bi.width=t.width,Bi.height=t.height;const n=Bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ys("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hu=0;class th{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oo(s[o].image)):r.push(oo(s[o]))}else r=oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ku.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vu=0;class Pe extends ws{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,n=Ei,s=Ei,r=yn,o=En,a=ln,c=Wn,l=Pe.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Di(),this.name="",this.source=new th(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Hl;Pe.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(d+1)/2,w=(p+1)/2,E=(h+f)/4,b=(u+x)/4,T=(m+g)/4;return _>v&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=b/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=T/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gu extends ws{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new th(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends Gu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class eh extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wu extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a;const p=c*f+l*d+h*m+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const w=Math.sqrt(_),E=Math.atan2(w,p*M);g=Math.sin(g*E)/w,a=Math.sin(a*E)/w}const v=a*M;if(c=c*g+f*v,l=l*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ao.copy(this).projectOnVector(t),this.sub(ao)}reflect(t){return this.sub(ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new I,_c=new Mn;class $n{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),rr.subVectors(this.max,Ts),ki.subVectors(t.a,Ts),Hi.subVectors(t.b,Ts),Vi.subVectors(t.c,Ts),Yn.subVectors(Hi,ki),Zn.subVectors(Vi,Hi),ui.subVectors(ki,Vi);let e=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-ui.z,ui.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,ui.z,0,-ui.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-ui.y,ui.x,0];return!co(e,ki,Hi,Vi,rr)||(e=[1,0,0,0,1,0,0,0,1],!co(e,ki,Hi,Vi,rr))?!1:(or.crossVectors(Yn,Zn),e=[or.x,or.y,or.z],co(e,ki,Hi,Vi,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ln=[new I,new I,new I,new I,new I,new I,new I,new I],pn=new I,sr=new $n,ki=new I,Hi=new I,Vi=new I,Yn=new I,Zn=new I,ui=new I,Ts=new I,rr=new I,or=new I,fi=new I;function co(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fi.fromArray(i,r);const a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),c=t.dot(fi),l=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Xu=new $n,As=new I,lo=new I;class tr{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(lo)),this.expandByPoint(As.copy(t.center).sub(lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new I,ho=new I,ar=new I,Kn=new I,uo=new I,cr=new I,fo=new I;class Br{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ho.copy(t).add(e).multiplyScalar(.5),ar.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(ho);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ar),a=Kn.dot(this.direction),c=-Kn.dot(ar),l=Kn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ho).addScaledVector(ar,f),d}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){uo.subVectors(e,t),cr.subVectors(n,t),fo.crossVectors(uo,cr);let o=this.direction.dot(fo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);const c=a*this.direction.dot(cr.crossVectors(Kn,cr));if(c<0)return null;const l=a*this.direction.dot(uo.cross(Kn));if(l<0||c+l>o)return null;const h=-a*Kn.dot(fo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($u,t,qu)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Jn.crossVectors(n,Ze),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Jn.crossVectors(n,Ze)),Jn.normalize(),lr.crossVectors(Ze,Jn),s[0]=Jn.x,s[4]=lr.x,s[8]=Ze.x,s[1]=Jn.y,s[5]=lr.y,s[9]=Ze.y,s[2]=Jn.z,s[6]=lr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],_=n[7],v=n[11],w=n[15],E=s[0],b=s[4],T=s[8],y=s[12],S=s[1],C=s[5],z=s[9],V=s[13],k=s[2],G=s[6],X=s[10],A=s[14],F=s[3],O=s[7],U=s[11],P=s[15];return r[0]=o*E+a*S+c*k+l*F,r[4]=o*b+a*C+c*G+l*O,r[8]=o*T+a*z+c*X+l*U,r[12]=o*y+a*V+c*A+l*P,r[1]=h*E+u*S+f*k+d*F,r[5]=h*b+u*C+f*G+d*O,r[9]=h*T+u*z+f*X+d*U,r[13]=h*y+u*V+f*A+d*P,r[2]=m*E+x*S+g*k+p*F,r[6]=m*b+x*C+g*G+p*O,r[10]=m*T+x*z+g*X+p*U,r[14]=m*y+x*V+g*A+p*P,r[3]=M*E+_*S+v*k+w*F,r[7]=M*b+_*C+v*G+w*O,r[11]=M*T+_*z+v*X+w*U,r[15]=M*y+_*V+v*A+w*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,_=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,v=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,w=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,E=e*M+n*_+s*v+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=M*b,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*b,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*b,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*b,t[4]=_*b,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*b,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*b,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*b,t[8]=v*b,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*b,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*b,t[12]=w*b,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*b,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*b,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,M=c*l,_=c*h,v=c*u,w=n.x,E=n.y,b=n.z;return s[0]=(1-(x+p))*w,s[1]=(d+v)*w,s[2]=(m-_)*w,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(m+_)*b,s[9]=(g-M)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Gi.set(s[0],s[1],s[2]).length();const o=Gi.set(s[4],s[5],s[6]).length(),a=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const l=1/r,h=1/o,u=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=zn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,m;if(a===zn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Xr)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h;let m,x;if(a===zn)m=(o+r)*u,x=-2*u;else if(a===Xr)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new I,mn=new ue,$u=new I(0,0,0),qu=new I(1,1,1),Jn=new I,lr=new I,Ze=new I,vc=new ue,yc=new Mn;class tn{constructor(t=0,e=0,n=0,s=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yc.setFromEuler(this),this.setFromQuaternion(yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class nh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yu=0;const Mc=new I,Wi=new Mn,Dn=new ue,hr=new I,Rs=new I,Zu=new I,Ku=new Mn,Sc=new I(1,0,0),wc=new I(0,1,0),bc=new I(0,0,1),Ec={type:"added"},Ju={type:"removed"},Xi={type:"childadded",child:null},po={type:"childremoved",child:null};class Le extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new I,e=new tn,n=new Mn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new qt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(Sc,t)}rotateY(t){return this.rotateOnAxis(wc,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return Mc.copy(t).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sc,t)}translateY(t){return this.translateOnAxis(wc,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Rs,hr,this.up):Dn.lookAt(hr,Rs,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ec),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ec),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,Zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Le.DEFAULT_UP=new I(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new I,Un=new I,mo=new I,Nn=new I,$i=new I,qi=new I,Tc=new I,go=new I,xo=new I,_o=new I,vo=new he,yo=new he,Mo=new he;class vn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Un.subVectors(n,e),mo.subVectors(t,e);const o=gn.dot(gn),a=gn.dot(Un),c=gn.dot(mo),l=Un.dot(Un),h=Un.dot(mo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(o,Nn.y),c.addScaledVector(a,Nn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return vo.setScalar(0),yo.setScalar(0),Mo.setScalar(0),vo.fromBufferAttribute(t,e),yo.fromBufferAttribute(t,n),Mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vo,r.x),o.addScaledVector(yo,r.y),o.addScaledVector(Mo,r.z),o}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Un.subVectors(t,e),gn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),gn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;$i.subVectors(s,n),qi.subVectors(r,n),go.subVectors(t,n);const c=$i.dot(go),l=qi.dot(go);if(c<=0&&l<=0)return e.copy(n);xo.subVectors(t,s);const h=$i.dot(xo),u=qi.dot(xo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector($i,o);_o.subVectors(t,r);const d=$i.dot(_o),m=qi.dot(_o);if(m>=0&&d<=m)return e.copy(r);const x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(qi,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Tc.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Tc,a);const p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector($i,o).addScaledVector(qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ur={h:0,s:0,l:0};function So(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Ya(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=So(o,r,t+1/3),this.g=So(o,r,t),this.b=So(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){const n=ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return ne.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Kt(Ne.r*255,0,255))*65536+Math.round(Kt(Ne.g*255,0,255))*256+Math.round(Kt(Ne.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=ge){ne.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,s=Ne.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(ur);const n=Hs(jn.h,ur.h,e),s=Hs(jn.s,ur.s,e),r=Hs(jn.l,ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new zt;zt.NAMES=ih;let ju=0;class er extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=us,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=Ko,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bn extends er{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new I,fr=new ut;class hn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}}class sh extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rh extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Nt extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qu=0;const on=new ue,wo=new Le,Yi=new I,Ke=new $n,Cs=new $n,Ae=new I;class pe extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ql(t)?rh:sh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return wo.lookAt(t),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(Ke.min,Cs.min),Ke.expandByPoint(Ae),Ae.addVectors(Ke.max,Cs.max),Ke.expandByPoint(Ae)):(Ke.expandByPoint(Cs.min),Ke.expandByPoint(Cs.max))}Ke.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ae.fromBufferAttribute(a,l),c&&(Yi.fromBufferAttribute(t,l),Ae.add(Yi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new I,c[T]=new I;const l=new I,h=new I,u=new I,f=new ut,d=new ut,m=new ut,x=new I,g=new I;function p(T,y,S){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),m.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),m.sub(f);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[T].add(x),a[y].add(x),a[S].add(x),c[T].add(g),c[y].add(g),c[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,y=M.length;T<y;++T){const S=M[T],C=S.start,z=S.count;for(let V=C,k=C+z;V<k;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const _=new I,v=new I,w=new I,E=new I;function b(T){w.fromBufferAttribute(s,T),E.copy(w);const y=a[T];_.copy(y),_.sub(w.multiplyScalar(w.dot(y))).normalize(),v.crossVectors(E,y);const C=v.dot(c[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,y=M.length;T<y;++T){const S=M[T],C=S.start,z=S.count;for(let V=C,k=C+z;V<k;V+=3)b(t.getX(V+0)),b(t.getX(V+1)),b(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new hn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ac=new ue,di=new Br,dr=new tr,Rc=new I,pr=new I,mr=new I,gr=new I,bo=new I,xr=new I,Cc=new I,_r=new I;class Yt extends Le{constructor(t=new pe,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(bo.fromBufferAttribute(u,t),o?xr.addScaledVector(bo,h):xr.addScaledVector(bo.sub(e),h))}e.add(xr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(dr.containsPoint(di.origin)===!1&&(di.intersectSphere(dr,Rc)===null||di.origin.distanceToSquared(Rc)>(t.far-t.near)**2))&&(Ac.copy(r).invert(),di.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,w=_;v<w;v+=3){const E=a.getX(v),b=a.getX(v+1),T=a.getX(v+2);s=vr(this,p,t,n,l,h,u,E,b,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const M=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=vr(this,o,t,n,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,w=_;v<w;v+=3){const E=v,b=v+1,T=v+2;s=vr(this,p,t,n,l,h,u,E,b,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const M=g,_=g+1,v=g+2;s=vr(this,o,t,n,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function tf(i,t,e,n,s,r,o,a){let c;if(t.side===Fe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Gn,a),c===null)return null;_r.copy(a),_r.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(_r);return l<e.near||l>e.far?null:{distance:l,point:_r.clone(),object:i}}function vr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,pr),i.getVertexPosition(c,mr),i.getVertexPosition(l,gr);const h=tf(i,t,e,n,pr,mr,gr,Cc);if(h){const u=new I;vn.getBarycoord(Cc,pr,mr,gr,u),s&&(h.uv=vn.getInterpolatedAttribute(s,a,c,l,u,new ut)),r&&(h.uv1=vn.getInterpolatedAttribute(r,a,c,l,u,new ut)),o&&(h.normal=vn.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};vn.getNormal(pr,mr,gr,f.normal),h.face=f,h.barycoord=u}return h}class Ge extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function m(x,g,p,M,_,v,w,E,b,T,y){const S=v/b,C=w/T,z=v/2,V=w/2,k=E/2,G=b+1,X=T+1;let A=0,F=0;const O=new I;for(let U=0;U<X;U++){const P=U*C-V;for(let B=0;B<G;B++){const $=B*S-z;O[x]=$*M,O[g]=P*_,O[p]=k,l.push(O.x,O.y,O.z),O[x]=0,O[g]=0,O[p]=E>0?1:-1,h.push(O.x,O.y,O.z),u.push(B/b),u.push(1-U/T),A+=1}}for(let U=0;U<T;U++)for(let P=0;P<b;P++){const B=f+P+G*U,$=f+P+G*(U+1),H=f+(P+1)+G*(U+1),W=f+(P+1)+G*U;c.push(B,$,W),c.push($,H,W),F+=6}a.addGroup(d,F,y),d+=F,f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ke(i){const t={};for(let e=0;e<i.length;e++){const n=Ms(i[e]);for(const s in n)t[s]=n[s]}return t}function ef(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const nf={clone:Ms,merge:ke};var sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends er{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ah extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new I,Pc=new ut,Lc=new ut;class je extends ah{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Pc,Lc),e.subVectors(Lc,Pc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ks*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,Ki=1;class of extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(Zi,Ki,t,e);s.layers=this.layers,this.add(s);const r=new je(Zi,Ki,t,e);r.layers=this.layers,this.add(r);const o=new je(Zi,Ki,t,e);o.layers=this.layers,this.add(o);const a=new je(Zi,Ki,t,e);a.layers=this.layers,this.add(a);const c=new je(Zi,Ki,t,e);c.layers=this.layers,this.add(c);const l=new je(Zi,Ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ch extends Pe{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class af extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ch(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ge(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:ri});r.uniforms.tEquirect.value=e;const o=new Yt(s,r),a=e.minFilter;return e.minFilter===En&&(e.minFilter=yn),new of(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Za{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new Za(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class lh extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Kr extends Pe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Qe,h=Qe,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ic extends hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new ue,Dc=new ue,yr=[],Uc=new $n,cf=new ue,Ps=new Yt,Ls=new tr;class ji extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Uc.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(Uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Ls.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),t.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),Dc.multiplyMatrices(n,Ji),Ps.matrixWorld=Dc,Ps.raycast(t,yr);for(let o=0,a=yr.length;o<a;o++){const c=yr[o];c.instanceId=r,c.object=this,e.push(c)}yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,Wa,Tn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Eo=new I,lf=new I,hf=new qt;class ti{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Eo.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Eo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hf.getNormalMatrix(t),s=this.coplanarPoint(Eo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new tr,Mr=new I;class Ka{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],M=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,g-d,v-p).normalize(),n[1].setComponents(c+r,f+l,g+d,v+p).normalize(),n[2].setComponents(c+o,f+h,g+m,v+M).normalize(),n[3].setComponents(c-o,f-h,g-m,v-M).normalize(),n[4].setComponents(c-a,f-u,g-x,v-_).normalize(),e===zn)n[5].setComponents(c+a,f+u,g+x,v+_).normalize();else if(e===Xr)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ae extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ci extends Pe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hh extends Pe{constructor(t,e,n,s,r,o,a,c,l,h=fs){if(h!==fs&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=Ci),n===void 0&&h===vs&&(n=_s),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ut:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],r=[],o=[],a=new I,c=new ue;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ja extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class uf extends Ja{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ja(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Sr=new I,To=new ja,Ao=new ja,Ro=new ja;class Da extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),l=Sr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),To.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Ao.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Ro.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(To.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ao.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ro.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(To.calc(c),Ao.calc(c),Ro.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Nc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ff(i,t){const e=1-i;return e*e*t}function df(i,t){return 2*(1-i)*i*t}function pf(i,t){return i*i*t}function Vs(i,t,e,n){return ff(i,t)+df(i,e)+pf(i,n)}function mf(i,t){const e=1-i;return e*e*e*t}function gf(i,t){const e=1-i;return 3*e*e*i*t}function xf(i,t){return 3*(1-i)*i*i*t}function _f(i,t){return i*i*i*t}function Gs(i,t,e,n,s){return mf(i,t)+gf(i,e)+xf(i,n)+_f(i,s)}class uh extends Rn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gs(t,s.x,r.x,o.x,a.x),Gs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vf extends Rn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gs(t,s.x,r.x,o.x,a.x),Gs(t,s.y,r.y,o.y,a.y),Gs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fh extends Rn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends Rn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dh extends Rn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vs(t,s.x,r.x,o.x),Vs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ph extends Rn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vs(t,s.x,r.x,o.x),Vs(t,s.y,r.y,o.y),Vs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nc(a,c.x,l.x,h.x,u.x),Nc(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var $r=Object.freeze({__proto__:null,ArcCurve:uf,CatmullRomCurve3:Da,CubicBezierCurve:uh,CubicBezierCurve3:vf,EllipseCurve:Ja,LineCurve:fh,LineCurve3:yf,QuadraticBezierCurve:dh,QuadraticBezierCurve3:ph,SplineCurve:mh});class Mf extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $r[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new $r[s.type]().fromJSON(s))}return this}}class ai extends Mf{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fh(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new dh(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new uh(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new mh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Ja(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class si extends pe{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new I,f=new ut,d=new I,m=new I,x=new I;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=e;M++){const _=n+M*h*s,v=Math.sin(_),w=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*w,o.push(u.x,u.y,u.z),f.x=M/e,f.y=E/(t.length-1),a.push(f.x,f.y);const b=c[3*E+0]*v,T=c[3*E+1],y=c[3*E+0]*w;l.push(b,T,y)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const v=_+M*t.length,w=v,E=v+t.length,b=v+t.length+1,T=v+1;r.push(w,E,T),r.push(b,T,E)}this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(a,2)),this.setAttribute("normal",new Nt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.points,t.segments,t.phiStart,t.phiLength)}}class Zs extends pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class un extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(d,2));function M(){const v=new I,w=new I;let E=0;const b=(e-t)/n;for(let T=0;T<=r;T++){const y=[],S=T/r,C=S*(e-t)+t;for(let z=0;z<=s;z++){const V=z/s,k=V*c+a,G=Math.sin(k),X=Math.cos(k);w.x=C*G,w.y=-S*n+g,w.z=C*X,u.push(w.x,w.y,w.z),v.set(G,b,X).normalize(),f.push(v.x,v.y,v.z),d.push(V,1-S),y.push(m++)}x.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){const S=x[y][T],C=x[y+1][T],z=x[y+1][T+1],V=x[y][T+1];(t>0||y!==0)&&(h.push(S,C,V),E+=3),(e>0||y!==r-1)&&(h.push(C,z,V),E+=3)}l.addGroup(p,E,0),p+=E}function _(v){const w=m,E=new ut,b=new I;let T=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;const C=m;for(let z=0;z<=s;z++){const k=z/s*c+a,G=Math.cos(k),X=Math.sin(k);b.x=y*X,b.y=g*S,b.z=y*G,u.push(b.x,b.y,b.z),f.push(0,S,0),E.x=G*.5+.5,E.y=X*.5*S+.5,d.push(E.x,E.y),m++}for(let z=0;z<s;z++){const V=w+z,k=C+z;v===!0?h.push(k,k+1,V):h.push(k+1,k,V),T+=3}l.addGroup(p,T,v===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qa extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const _=new I,v=new I,w=new I;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],v),d(e[E+2],w),c(_,v,w,M)}function c(M,_,v,w){const E=w+1,b=[];for(let T=0;T<=E;T++){b[T]=[];const y=M.clone().lerp(v,T/E),S=_.clone().lerp(v,T/E),C=E-T;for(let z=0;z<=C;z++)z===0&&T===E?b[T][z]=y:b[T][z]=y.clone().lerp(S,z/C)}for(let T=0;T<E;T++)for(let y=0;y<2*(E-T)-1;y++){const S=Math.floor(y/2);y%2===0?(f(b[T][S+1]),f(b[T+1][S]),f(b[T][S])):(f(b[T][S+1]),f(b[T+1][S+1]),f(b[T+1][S]))}}function l(M){const _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){const M=new I;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const v=g(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;o.push(v,1-w)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){const _=o[M+0],v=o[M+2],w=o[M+4],E=Math.max(_,v,w),b=Math.min(_,v,w);E>.9&&b<.1&&(_<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,_){const v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){const M=new I,_=new I,v=new I,w=new I,E=new ut,b=new ut,T=new ut;for(let y=0,S=0;y<r.length;y+=9,S+=6){M.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),E.set(o[S+0],o[S+1]),b.set(o[S+2],o[S+3]),T.set(o[S+4],o[S+5]),w.copy(M).add(_).add(v).divideScalar(3);const C=g(w);x(E,S+0,M,C),x(b,S+2,_,C),x(T,S+4,v,C)}}function x(M,_,v,w){w<0&&M.x===1&&(o[_]=M.x-1),v.x===0&&v.z===0&&(o[_]=w/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qa(t.vertices,t.indices,t.radius,t.details)}}class Ti extends ai{constructor(t){super(t),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ai().fromJSON(s))}return this}}const Sf={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=gh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=Af(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ks(r,o,e,a,c,d,0),o}};function gh(i,t,e,n,s){let r,o;if(s===zf(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Fc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Fc(r,i[r],i[r+1],o);return o&&Jr(o,o.next)&&(js(o),o=o.next),o}function Li(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jr(e,e.next)||_e(e.prev,e,e.next)===0)){if(js(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ks(i,t,e,n,s,r,o){if(!i)return;!o&&r&&If(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?bf(i,n,s,r):wf(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),js(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ef(Li(i),t,e),Ks(i,t,e,n,s,r,2)):o===2&&Tf(i,t,e,n,s,r):Ks(Li(i),t,e,n,s,r,1);break}}}function wf(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ls(s,a,r,c,o,l,m.x,m.y)&&_e(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bf(i,t,e,n){const s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=Ua(d,m,t,e,n),M=Ua(x,g,t,e,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&ls(a,h,c,u,l,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&ls(a,h,c,u,l,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&ls(a,h,c,u,l,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&ls(a,h,c,u,l,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ef(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Jr(s,r)&&xh(s,n,n.next,r)&&Js(s,r)&&Js(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),js(n),js(n.next),n=i=r),n=n.next}while(n!==i);return Li(n)}function Tf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nf(o,a)){let c=_h(o,a);o=Li(o,o.next),c=Li(c,c.next),Ks(o,t,e,n,s,r,0),Ks(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Af(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=gh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Uf(l));for(s.sort(Rf),r=0;r<s.length;r++)e=Cf(s[r],e);return e}function Rf(i,t){return i.x-t.x}function Cf(i,t){const e=Pf(i,t);if(!e)return t;const n=_h(e,i);return Li(n,n.next),Li(e,e.next)}function Pf(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ls(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Js(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Lf(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Lf(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function If(i,t,e,n){let s=i;do s.z===0&&(s.z=Ua(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Df(s)}function Df(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Ua(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Uf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ls(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Nf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ff(i,t)&&(Js(i,t)&&Js(t,i)&&Of(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Jr(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jr(i,t){return i.x===t.x&&i.y===t.y}function xh(i,t,e,n){const s=br(_e(i,t,e)),r=br(_e(i,t,n)),o=br(_e(e,n,i)),a=br(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&wr(i,e,t)||r===0&&wr(i,n,t)||o===0&&wr(e,i,n)||a===0&&wr(e,t,n))}function wr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function br(i){return i>0?1:i<0?-1:0}function Ff(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Js(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function Of(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _h(i,t){const e=new Na(i.i,i.x,i.y),n=new Na(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fc(i,t,e,n){const s=new Na(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Na(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Hn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Hn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Oc(t),zc(n,t);let o=t.length;e.forEach(Oc);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,zc(n,e[c]);const a=Sf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Oc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class qr extends pe{constructor(t=new Ti([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Bf;let _,v=!1,w,E,b,T;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,w=p.computeFrenetFrames(h,!1),E=new I,b=new I,T=new I),f||(g=0,d=0,m=0,x=0);const y=a.extractPoints(l);let S=y.shape;const C=y.holes;if(!Hn.isClockWise(S)){S=S.reverse();for(let j=0,st=C.length;j<st;j++){const D=C[j];Hn.isClockWise(D)&&(C[j]=D.reverse())}}const V=Hn.triangulateShape(S,C),k=S;for(let j=0,st=C.length;j<st;j++){const D=C[j];S=S.concat(D)}function G(j,st,D){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(st,D)}const X=S.length,A=V.length;function F(j,st,D){let Mt,ht,yt;const gt=j.x-st.x,Ot=j.y-st.y,vt=D.x-j.x,N=D.y-j.y,R=gt*gt+Ot*Ot,Q=gt*N-Ot*vt;if(Math.abs(Q)>Number.EPSILON){const ct=Math.sqrt(R),pt=Math.sqrt(vt*vt+N*N),lt=st.x-Ot/ct,Ut=st.y+gt/ct,bt=D.x-N/pt,Ct=D.y+vt/pt,$t=((bt-lt)*N-(Ct-Ut)*vt)/(gt*N-Ot*vt);Mt=lt+gt*$t-j.x,ht=Ut+Ot*$t-j.y;const xt=Mt*Mt+ht*ht;if(xt<=2)return new ut(Mt,ht);yt=Math.sqrt(xt/2)}else{let ct=!1;gt>Number.EPSILON?vt>Number.EPSILON&&(ct=!0):gt<-Number.EPSILON?vt<-Number.EPSILON&&(ct=!0):Math.sign(Ot)===Math.sign(N)&&(ct=!0),ct?(Mt=-Ot,ht=gt,yt=Math.sqrt(R)):(Mt=gt,ht=Ot,yt=Math.sqrt(R/2))}return new ut(Mt/yt,ht/yt)}const O=[];for(let j=0,st=k.length,D=st-1,Mt=j+1;j<st;j++,D++,Mt++)D===st&&(D=0),Mt===st&&(Mt=0),O[j]=F(k[j],k[D],k[Mt]);const U=[];let P,B=O.concat();for(let j=0,st=C.length;j<st;j++){const D=C[j];P=[];for(let Mt=0,ht=D.length,yt=ht-1,gt=Mt+1;Mt<ht;Mt++,yt++,gt++)yt===ht&&(yt=0),gt===ht&&(gt=0),P[Mt]=F(D[Mt],D[yt],D[gt]);U.push(P),B=B.concat(P)}for(let j=0;j<g;j++){const st=j/g,D=d*Math.cos(st*Math.PI/2),Mt=m*Math.sin(st*Math.PI/2)+x;for(let ht=0,yt=k.length;ht<yt;ht++){const gt=G(k[ht],O[ht],Mt);J(gt.x,gt.y,-D)}for(let ht=0,yt=C.length;ht<yt;ht++){const gt=C[ht];P=U[ht];for(let Ot=0,vt=gt.length;Ot<vt;Ot++){const N=G(gt[Ot],P[Ot],Mt);J(N.x,N.y,-D)}}}const $=m+x;for(let j=0;j<X;j++){const st=f?G(S[j],B[j],$):S[j];v?(b.copy(w.normals[0]).multiplyScalar(st.x),E.copy(w.binormals[0]).multiplyScalar(st.y),T.copy(_[0]).add(b).add(E),J(T.x,T.y,T.z)):J(st.x,st.y,0)}for(let j=1;j<=h;j++)for(let st=0;st<X;st++){const D=f?G(S[st],B[st],$):S[st];v?(b.copy(w.normals[j]).multiplyScalar(D.x),E.copy(w.binormals[j]).multiplyScalar(D.y),T.copy(_[j]).add(b).add(E),J(T.x,T.y,T.z)):J(D.x,D.y,u/h*j)}for(let j=g-1;j>=0;j--){const st=j/g,D=d*Math.cos(st*Math.PI/2),Mt=m*Math.sin(st*Math.PI/2)+x;for(let ht=0,yt=k.length;ht<yt;ht++){const gt=G(k[ht],O[ht],Mt);J(gt.x,gt.y,u+D)}for(let ht=0,yt=C.length;ht<yt;ht++){const gt=C[ht];P=U[ht];for(let Ot=0,vt=gt.length;Ot<vt;Ot++){const N=G(gt[Ot],P[Ot],Mt);v?J(N.x,N.y+_[h-1].y,_[h-1].x+D):J(N.x,N.y,u+D)}}}H(),W();function H(){const j=s.length/3;if(f){let st=0,D=X*st;for(let Mt=0;Mt<A;Mt++){const ht=V[Mt];ot(ht[2]+D,ht[1]+D,ht[0]+D)}st=h+g*2,D=X*st;for(let Mt=0;Mt<A;Mt++){const ht=V[Mt];ot(ht[0]+D,ht[1]+D,ht[2]+D)}}else{for(let st=0;st<A;st++){const D=V[st];ot(D[2],D[1],D[0])}for(let st=0;st<A;st++){const D=V[st];ot(D[0]+X*h,D[1]+X*h,D[2]+X*h)}}n.addGroup(j,s.length/3-j,0)}function W(){const j=s.length/3;let st=0;tt(k,st),st+=k.length;for(let D=0,Mt=C.length;D<Mt;D++){const ht=C[D];tt(ht,st),st+=ht.length}n.addGroup(j,s.length/3-j,1)}function tt(j,st){let D=j.length;for(;--D>=0;){const Mt=D;let ht=D-1;ht<0&&(ht=j.length-1);for(let yt=0,gt=h+g*2;yt<gt;yt++){const Ot=X*yt,vt=X*(yt+1),N=st+Mt+Ot,R=st+ht+Ot,Q=st+ht+vt,ct=st+Mt+vt;dt(N,R,Q,ct)}}}function J(j,st,D){c.push(j),c.push(st),c.push(D)}function ot(j,st,D){at(j),at(st),at(D);const Mt=s.length/3,ht=M.generateTopUV(n,s,Mt-3,Mt-2,Mt-1);et(ht[0]),et(ht[1]),et(ht[2])}function dt(j,st,D,Mt){at(j),at(st),at(Mt),at(st),at(D),at(Mt);const ht=s.length/3,yt=M.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);et(yt[0]),et(yt[1]),et(yt[3]),et(yt[1]),et(yt[2]),et(yt[3])}function at(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function et(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $r[s.type]().fromJSON(s)),new qr(n,t.options)}}const Bf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-u),new ut(f,1-m),new ut(x,1-p)]:[new ut(a,1-c),new ut(h,1-u),new ut(d,1-m),new ut(g,1-p)]}};function kf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class tc extends Qa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tc(t.radius,t.detail)}}class An extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const M=p*f-o;for(let _=0;_<l;_++){const v=_*u-r;m.push(v,-M,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const _=M+l*p,v=M+l*(p+1),w=M+1+l*(p+1),E=M+1+l*p;d.push(_,v,E),d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.width,t.height,t.widthSegments,t.heightSegments)}}class jr extends pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new I,m=new ut;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){const g=x*(n+1);for(let p=0;p<n;p++){const M=p+g,_=M,v=M+n+1,w=M+n+2,E=M+1;a.push(_,v,E),a.push(v,w,E)}}this.setIndex(a),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ec extends pe{constructor(t=new Ti([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(r,3)),this.setAttribute("uv",new Nt(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const m=f.holes;Hn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];Hn.isClockWise(M)===!0&&(m[g]=M.reverse())}const x=Hn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];d=d.concat(M)}for(let g=0,p=d.length;g<p;g++){const M=d[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,p=x.length;g<p;g++){const M=x[g],_=M[0]+u,v=M[1]+u,w=M[2]+u;n.push(_,v,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Hf(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new ec(n,t.curveSegments)}}function Hf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class fn extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const M=[],_=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const E=w/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+v,1-_),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const _=h[p][M+1],v=h[p][M],w=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&d.push(_,v,E),(p!==n-1||c<Math.PI)&&d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ss extends pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,M=(s+1)*d+m;o.push(x,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class nc extends pe{constructor(t=new ph(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new ut;let h=new I;const u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),M(),p()}function g(_){h=t.getPointAt(_/e,h);const v=o.normals[_],w=o.binormals[_];for(let E=0;E<=s;E++){const b=E/s*Math.PI*2,T=Math.sin(b),y=-Math.cos(b);c.x=y*v.x+T*w.x,c.y=y*v.y+T*w.y,c.z=y*v.z+T*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){const w=(s+1)*(_-1)+(v-1),E=(s+1)*_+(v-1),b=(s+1)*_+v,T=(s+1)*(_-1)+v;m.push(w,E,T),m.push(E,b,T)}}function M(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)l.x=_/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new nc(new $r[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class xe extends er{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vf extends er{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gf extends er{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Wf{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const Xf=new Wf;class ic{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ic.DEFAULT_MATERIAL_NAME="__DEFAULT";class $f extends ic{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Bc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Ys("img");function c(){h(),Bc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class vh extends ic{constructor(t){super(t)}load(t,e,n,s){const r=new Pe,o=new $f(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class sc extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qf extends sc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Co=new ue,kc=new I,Hc=new I;class yh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(kc),Hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hc),e.updateMatrixWorld(),Co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vc=new ue,Is=new I,Po=new I;class Yf extends yh{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Is.setFromMatrixPosition(t.matrixWorld),n.position.copy(Is),Po.copy(n.position),Po.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Po),n.updateMatrixWorld(),s.makeTranslation(-Is.x,-Is.y,-Is.z),Vc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc)}}class Zf extends sc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Mh extends ah{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kf extends yh{constructor(){super(new Mh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jf extends sc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Kf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jf extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Qf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Gc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Gc(){return performance.now()}function Wc(i,t,e,n){const s=td(n);switch(e){case Xl:return i*t;case ql:return i*t;case Yl:return i*t*2;case Wa:return i*t/s.components*s.byteLength;case Xa:return i*t/s.components*s.byteLength;case Zl:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case $l:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case qa:return i*t*4/s.components*s.byteLength;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:case ha:return Math.max(i,16)*Math.max(t,8)/4;case aa:case la:return Math.max(i,8)*Math.max(t,8)/2;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zr:case Ra:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kl:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function td(i){switch(i){case Wn:case Vl:return{byteLength:1,components:1};case $s:case Gl:case Qs:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case Ci:case Ha:case Tn:return{byteLength:4,components:1};case Wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ka}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ka);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ed(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,id=`#ifdef USE_ALPHAHASH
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
#endif`,sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hd=`#ifdef USE_BATCHING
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
#endif`,ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,md=`#ifdef USE_IRIDESCENCE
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
#endif`,gd=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ed=`#define PI 3.141592653589793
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
} // validated`,Td=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ad=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Id="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gd=`#ifdef USE_GRADIENTMAP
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
}`,Wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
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
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qd=`PhysicalMaterial material;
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
#endif`,tp=`struct PhysicalMaterial {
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
}`,ep=`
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,_p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bp=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,_m=`#define LAMBERT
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
}`,vm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define TOON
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
}`,Rm=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Im=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:nd,alphahash_pars_fragment:id,alphamap_fragment:sd,alphamap_pars_fragment:rd,alphatest_fragment:od,alphatest_pars_fragment:ad,aomap_fragment:cd,aomap_pars_fragment:ld,batching_pars_vertex:hd,batching_vertex:ud,begin_vertex:fd,beginnormal_vertex:dd,bsdfs:pd,iridescence_fragment:md,bumpmap_pars_fragment:gd,clipping_planes_fragment:xd,clipping_planes_pars_fragment:_d,clipping_planes_pars_vertex:vd,clipping_planes_vertex:yd,color_fragment:Md,color_pars_fragment:Sd,color_pars_vertex:wd,color_vertex:bd,common:Ed,cube_uv_reflection_fragment:Td,defaultnormal_vertex:Ad,displacementmap_pars_vertex:Rd,displacementmap_vertex:Cd,emissivemap_fragment:Pd,emissivemap_pars_fragment:Ld,colorspace_fragment:Id,colorspace_pars_fragment:Dd,envmap_fragment:Ud,envmap_common_pars_fragment:Nd,envmap_pars_fragment:Fd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:Yd,envmap_vertex:zd,fog_vertex:Bd,fog_pars_vertex:kd,fog_fragment:Hd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Gd,lightmap_pars_fragment:Wd,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:$d,lights_pars_begin:qd,lights_toon_fragment:Zd,lights_toon_pars_fragment:Kd,lights_phong_fragment:Jd,lights_phong_pars_fragment:jd,lights_physical_fragment:Qd,lights_physical_pars_fragment:tp,lights_fragment_begin:ep,lights_fragment_maps:np,lights_fragment_end:ip,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:ap,map_fragment:cp,map_pars_fragment:lp,map_particle_fragment:hp,map_particle_pars_fragment:up,metalnessmap_fragment:fp,metalnessmap_pars_fragment:dp,morphinstance_vertex:pp,morphcolor_vertex:mp,morphnormal_vertex:gp,morphtarget_pars_vertex:xp,morphtarget_vertex:_p,normal_fragment_begin:vp,normal_fragment_maps:yp,normal_pars_fragment:Mp,normal_pars_vertex:Sp,normal_vertex:wp,normalmap_pars_fragment:bp,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Rp,opaque_fragment:Cp,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Ip,dithering_fragment:Dp,dithering_pars_fragment:Up,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:zp,shadowmap_vertex:Bp,shadowmask_pars_fragment:kp,skinbase_vertex:Hp,skinning_pars_vertex:Vp,skinning_vertex:Gp,skinnormal_vertex:Wp,specularmap_fragment:Xp,specularmap_pars_fragment:$p,tonemapping_fragment:qp,tonemapping_pars_fragment:Yp,transmission_fragment:Zp,transmission_pars_fragment:Kp,uv_pars_fragment:Jp,uv_pars_vertex:jp,uv_vertex:Qp,worldpos_vertex:tm,background_vert:em,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:om,depth_vert:am,depth_frag:cm,distanceRGBA_vert:lm,distanceRGBA_frag:hm,equirect_vert:um,equirect_frag:fm,linedashed_vert:dm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:xm,meshlambert_frag:_m,meshmatcap_vert:vm,meshmatcap_frag:ym,meshnormal_vert:Mm,meshnormal_frag:Sm,meshphong_vert:wm,meshphong_frag:bm,meshphysical_vert:Em,meshphysical_frag:Tm,meshtoon_vert:Am,meshtoon_frag:Rm,points_vert:Cm,points_frag:Pm,shadow_vert:Lm,shadow_frag:Im,sprite_vert:Dm,sprite_frag:Um},Et={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},bn={basic:{uniforms:ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new zt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ke([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ke([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new zt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ke([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ke([Et.points,Et.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ke([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ke([Et.common,Et.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ke([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ke([Et.sprite,Et.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:ke([Et.common,Et.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:ke([Et.lights,Et.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};bn.physical={uniforms:ke([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Er={r:0,b:0,g:0},mi=new tn,Nm=new ue;function Fm(i,t,e,n,s,r,o){const a=new zt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1;const w=m(_);w===null?p(a,c):w&&w.isColor&&(p(w,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){const w=m(v);w&&(w.isCubeTexture||w.mapping===Zr)?(h===void 0&&(h=new Yt(new Ge(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Ms(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(v.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(mi)),h.material.toneMapped=ne.getTransfer(w.colorSpace)!==le,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Yt(new An(2,2),new Xn({name:"BackgroundMaterial",uniforms:Ms(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ne.getTransfer(w.colorSpace)!==le,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(Er,oh(i)),n.buffers.color.setClear(Er.r,Er.g,Er.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g,dispose:M}}function Om(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(S,C,z,V,k){let G=!1;const X=u(V,z,C);r!==X&&(r=X,l(r.object)),G=d(S,V,z,k),G&&m(S,V,z,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(S,C,z,V),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,C,z){const V=z.wireframe===!0;let k=n[S.id];k===void 0&&(k={},n[S.id]=k);let G=k[C.id];G===void 0&&(G={},k[C.id]=G);let X=G[V];return X===void 0&&(X=f(c()),G[V]=X),X}function f(S){const C=[],z=[],V=[];for(let k=0;k<e;k++)C[k]=0,z[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:V,object:S,attributes:{},index:null}}function d(S,C,z,V){const k=r.attributes,G=C.attributes;let X=0;const A=z.getAttributes();for(const F in A)if(A[F].location>=0){const U=k[F];let P=G[F];if(P===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(P=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(P=S.instanceColor)),U===void 0||U.attribute!==P||P&&U.data!==P.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function m(S,C,z,V){const k={},G=C.attributes;let X=0;const A=z.getAttributes();for(const F in A)if(A[F].location>=0){let U=G[F];U===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(U=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(U=S.instanceColor));const P={};P.attribute=U,U&&U.data&&(P.data=U.data),k[F]=P,X++}r.attributes=k,r.attributesNum=X,r.index=V}function x(){const S=r.newAttributes;for(let C=0,z=S.length;C<z;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){const z=r.newAttributes,V=r.enabledAttributes,k=r.attributeDivisors;z[S]=1,V[S]===0&&(i.enableVertexAttribArray(S),V[S]=1),k[S]!==C&&(i.vertexAttribDivisor(S,C),k[S]=C)}function M(){const S=r.newAttributes,C=r.enabledAttributes;for(let z=0,V=C.length;z<V;z++)C[z]!==S[z]&&(i.disableVertexAttribArray(z),C[z]=0)}function _(S,C,z,V,k,G,X){X===!0?i.vertexAttribIPointer(S,C,z,k,G):i.vertexAttribPointer(S,C,z,V,k,G)}function v(S,C,z,V){x();const k=V.attributes,G=z.getAttributes(),X=C.defaultAttributeValues;for(const A in G){const F=G[A];if(F.location>=0){let O=k[A];if(O===void 0&&(A==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),A==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){const U=O.normalized,P=O.itemSize,B=t.get(O);if(B===void 0)continue;const $=B.buffer,H=B.type,W=B.bytesPerElement,tt=H===i.INT||H===i.UNSIGNED_INT||O.gpuType===Ha;if(O.isInterleavedBufferAttribute){const J=O.data,ot=J.stride,dt=O.offset;if(J.isInstancedInterleavedBuffer){for(let at=0;at<F.locationSize;at++)p(F.location+at,J.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let at=0;at<F.locationSize;at++)g(F.location+at);i.bindBuffer(i.ARRAY_BUFFER,$);for(let at=0;at<F.locationSize;at++)_(F.location+at,P/F.locationSize,H,U,ot*W,(dt+P/F.locationSize*at)*W,tt)}else{if(O.isInstancedBufferAttribute){for(let J=0;J<F.locationSize;J++)p(F.location+J,O.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let J=0;J<F.locationSize;J++)g(F.location+J);i.bindBuffer(i.ARRAY_BUFFER,$);for(let J=0;J<F.locationSize;J++)_(F.location+J,P/F.locationSize,H,U,P*W,P/F.locationSize*J*W,tt)}}else if(X!==void 0){const U=X[A];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(F.location,U);break;case 3:i.vertexAttrib3fv(F.location,U);break;case 4:i.vertexAttrib4fv(F.location,U);break;default:i.vertexAttrib1fv(F.location,U)}}}}M()}function w(){T();for(const S in n){const C=n[S];for(const z in C){const V=C[z];for(const k in V)h(V[k].object),delete V[k];delete C[z]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const z in C){const V=C[z];for(const k in V)h(V[k].object),delete V[k];delete C[z]}delete n[S.id]}function b(S){for(const C in n){const z=n[C];if(z[S.id]===void 0)continue;const V=z[S.id];for(const k in V)h(V[k].object),delete V[k];delete z[S.id]}}function T(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function zm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Bm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==ln&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const T=b===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Wn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Tn&&!T)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:w,maxSamples:E}}function km(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ti,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,_=M*4;let v=p.clippingState||null;c.value=v,v=h(m,f,_,d);for(let w=0;w!==_;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Hm(i){let t=new WeakMap;function e(o,a){return a===sa?o.mapping=ms:a===ra&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===sa||a===ra)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new af(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const hs=4,Xc=[.125,.215,.35,.446,.526,.582],Si=20,Lo=new Mh,$c=new zt;let Io=null,Do=0,Uo=0,No=!1;const vi=(1+Math.sqrt(5))/2,Qi=1/vi,qc=[new I(-vi,Qi,0),new I(vi,Qi,0),new I(-Qi,0,vi),new I(Qi,0,vi),new I(0,vi,-Qi),new I(0,vi,Qi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Fa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Io=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Io,Do,Uo),this._renderer.xr.enabled=No,t.scissorTest=!1,Tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Io=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Qs,format:ln,colorSpace:ys,depthBuffer:!1},s=Yc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vm(r)),this._blurMaterial=Gm(r,t,e)}return s}_compileMaterial(t){const e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Lo)}_sceneToCubeUV(t,e,n,s){const a=new je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor($c),h.toneMapping=oi,h.autoClear=!1;const d=new Bn({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),m=new Yt(new Ge,d);let x=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy($c),x=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const _=this._cubeSize;Tr(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Tr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Lo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qc[(s-r-1)%qc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Yt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Si-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Si;g>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Si}`);const p=[];let M=0;for(let b=0;b<Si;++b){const T=b/x,y=Math.exp(-T*T/2);p.push(y),b===0?M+=y:b<g&&(M+=2*y)}for(let b=0;b<p.length;b++)p[b]=p[b]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;const v=this._sizeLods[s],w=3*v*(s>_-hs?s-_+hs:0),E=4*(this._cubeSize-v);Tr(e,w,E,3*v,2*v),c.setRenderTarget(e),c.render(u,Lo)}}function Vm(i){const t=[],e=[],n=[];let s=i;const r=i-hs+1+Xc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-hs?c=Xc[o-i+hs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){const b=E%3*2/3-1,T=E>2?0:-1,y=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];M.set(y,x*m*E),_.set(f,g*m*E);const S=[E,E,E,E,E,E];v.set(S,p*m*E)}const w=new pe;w.setAttribute("position",new hn(M,x)),w.setAttribute("uv",new hn(_,g)),w.setAttribute("faceIndex",new hn(v,p)),t.push(w),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yc(i,t,e){const n=new Pi(i,t,e);return n.texture.mapping=Zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gm(i,t,e){const n=new Float32Array(Si),s=new I(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Zc(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Kc(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function rc(){return`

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
	`}function Wm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===sa||c===ra,h=c===ms||c===gs;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Fa(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Fa(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Xm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&os("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $m(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let _=0,v=M.length;_<v;_+=3){const w=M[_+0],E=M[_+1],b=M[_+2];f.push(w,E,E,b,b,w)}}else if(m!==void 0){const M=m.array;x=m.version;for(let _=0,v=M.length/3-1;_<v;_+=3){const w=_+0,E=_+1,b=_+2;f.push(w,E,E,b,b,w)}}else return;const g=new(Ql(f)?rh:sh)(f,1);g.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function qm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ym(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zm(i,t,e){const n=new WeakMap,s=new he;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let w=a.attributes.position.count*v,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const b=new Float32Array(w*E*4*u),T=new eh(b,w,E,u);T.type=Tn,T.needsUpdate=!0;const y=v*4;for(let C=0;C<u;C++){const z=p[C],V=M[C],k=_[C],G=w*E*4*C;for(let X=0;X<z.count;X++){const A=X*y;m===!0&&(s.fromBufferAttribute(z,X),b[G+A+0]=s.x,b[G+A+1]=s.y,b[G+A+2]=s.z,b[G+A+3]=0),x===!0&&(s.fromBufferAttribute(V,X),b[G+A+4]=s.x,b[G+A+5]=s.y,b[G+A+6]=s.z,b[G+A+7]=0),g===!0&&(s.fromBufferAttribute(k,X),b[G+A+8]=s.x,b[G+A+9]=s.y,b[G+A+10]=s.z,b[G+A+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new ut(w,E)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Km(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const wh=new Pe,Jc=new hh(1,1),bh=new eh,Eh=new Wu,Th=new ch,jc=[],Qc=[],tl=new Float32Array(16),el=new Float32Array(9),nl=new Float32Array(4);function bs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=jc[s];if(r===void 0&&(r=new Float32Array(s),jc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qr(i,t){let e=Qc[t];e===void 0&&(e=new Int32Array(t),Qc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function t0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function e0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;nl.set(n),i.uniformMatrix2fv(this.addr,!1,nl),Te(e,n)}}function n0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;el.set(n),i.uniformMatrix3fv(this.addr,!1,el),Te(e,n)}}function i0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;tl.set(n),i.uniformMatrix4fv(this.addr,!1,tl),Te(e,n)}}function s0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function o0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function a0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function c0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function u0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function f0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jc.compareFunction=jl,r=Jc):r=wh,e.setTexture2D(t||r,s)}function d0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eh,s)}function p0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Th,s)}function m0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bh,s)}function g0(i){switch(i){case 5126:return Jm;case 35664:return jm;case 35665:return Qm;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return c0;case 36294:return l0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}function x0(i,t){i.uniform1fv(this.addr,t)}function _0(i,t){const e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function v0(i,t){const e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function y0(i,t){const e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function M0(i,t){const e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S0(i,t){const e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w0(i,t){const e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b0(i,t){i.uniform1iv(this.addr,t)}function E0(i,t){i.uniform2iv(this.addr,t)}function T0(i,t){i.uniform3iv(this.addr,t)}function A0(i,t){i.uniform4iv(this.addr,t)}function R0(i,t){i.uniform1uiv(this.addr,t)}function C0(i,t){i.uniform2uiv(this.addr,t)}function P0(i,t){i.uniform3uiv(this.addr,t)}function L0(i,t){i.uniform4uiv(this.addr,t)}function I0(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wh,r[o])}function D0(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eh,r[o])}function U0(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Th,r[o])}function N0(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bh,r[o])}function F0(i){switch(i){case 5126:return x0;case 35664:return _0;case 35665:return v0;case 35666:return y0;case 35674:return M0;case 35675:return S0;case 35676:return w0;case 5124:case 35670:return b0;case 35667:case 35671:return E0;case 35668:case 35672:return T0;case 35669:case 35673:return A0;case 5125:return R0;case 36294:return C0;case 36295:return P0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return N0}}class O0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g0(e.type)}}class z0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F0(e.type)}}class B0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function il(i,t){i.seq.push(t),i.map[t.id]=t}function k0(i,t,e){const n=i.name,s=n.length;for(Fo.lastIndex=0;;){const r=Fo.exec(n),o=Fo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){il(e,l===void 0?new O0(a,i,t):new z0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new B0(a),il(e,u)),e=u}}}class kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function sl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const H0=37297;let V0=0;function G0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const rl=new qt;function W0(i){ne._getMatrix(rl,ne.workingColorSpace,i);const t=`mat3( ${rl.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ol(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+G0(i.getShaderSource(t),o)}else return s}function X0(i,t){const e=W0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $0(i,t){let e;switch(t){case nu:e="Linear";break;case iu:e="Reinhard";break;case su:e="Cineon";break;case ru:e="ACESFilmic";break;case au:e="AgX";break;case kl:e="Neutral";break;case ou:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ar=new I;function q0(){ne.getLuminanceCoefficients(Ar);const i=Ar.x.toFixed(4),t=Ar.y.toFixed(4),e=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function Z0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function K0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fs(i){return i!==""}function al(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oa(i){return i.replace(J0,Q0)}const j0=new Map;function Q0(i,t){let e=Zt[t];if(e===void 0){const n=j0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Oa(e)}const tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ll(i){return i.replace(tg,eg)}function eg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ng(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function ig(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case Zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function rg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bl:t="ENVMAP_BLENDING_MULTIPLY";break;case tu:t="ENVMAP_BLENDING_MIX";break;case eu:t="ENVMAP_BLENDING_ADD";break}return t}function og(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ag(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=ng(e),l=ig(e),h=sg(e),u=rg(e),f=og(e),d=Y0(e),m=Z0(r),x=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(g=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==oi?$0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,X0("linearToOutputTexel",e.outputColorSpace),q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),o=Oa(o),o=al(o,e),o=cl(o,e),a=Oa(a),a=al(a,e),a=cl(a,e),o=ll(o),a=ll(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+g+o,v=M+p+a,w=sl(s,s.VERTEX_SHADER,_),E=sl(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(C){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(w).trim(),k=s.getShaderInfoLog(E).trim();let G=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,E);else{const A=ol(s,w,"vertex"),F=ol(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+A+`
`+F)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(V===""||k==="")&&(X=!1);X&&(C.diagnostics={runnable:G,programLog:z,vertexShader:{log:V,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(w),s.deleteShader(E),T=new kr(s,x),y=K0(s,x)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,H0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}let cg=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new hg(t),e.set(t,n)),n}}class hg{constructor(t){this.id=cg++,this.code=t,this.usedTimes=0}}function ug(i,t,e,n,s,r,o){const a=new nh,c=new lg,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,C,z,V){const k=z.fog,G=V.geometry,X=y.isMeshStandardMaterial?z.environment:null,A=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),F=A&&A.mapping===Zr?A.image.height:null,O=m[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const U=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,P=U!==void 0?U.length:0;let B=0;G.morphAttributes.position!==void 0&&(B=1),G.morphAttributes.normal!==void 0&&(B=2),G.morphAttributes.color!==void 0&&(B=3);let $,H,W,tt;if(O){const Wt=bn[O];$=Wt.vertexShader,H=Wt.fragmentShader}else $=y.vertexShader,H=y.fragmentShader,c.update(y),W=c.getVertexShaderID(y),tt=c.getFragmentShaderID(y);const J=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),dt=V.isInstancedMesh===!0,at=V.isBatchedMesh===!0,et=!!y.map,j=!!y.matcap,st=!!A,D=!!y.aoMap,Mt=!!y.lightMap,ht=!!y.bumpMap,yt=!!y.normalMap,gt=!!y.displacementMap,Ot=!!y.emissiveMap,vt=!!y.metalnessMap,N=!!y.roughnessMap,R=y.anisotropy>0,Q=y.clearcoat>0,ct=y.dispersion>0,pt=y.iridescence>0,lt=y.sheen>0,Ut=y.transmission>0,bt=R&&!!y.anisotropyMap,Ct=Q&&!!y.clearcoatMap,$t=Q&&!!y.clearcoatNormalMap,xt=Q&&!!y.clearcoatRoughnessMap,Tt=pt&&!!y.iridescenceMap,Ft=pt&&!!y.iridescenceThicknessMap,kt=lt&&!!y.sheenColorMap,At=lt&&!!y.sheenRoughnessMap,Jt=!!y.specularMap,Xt=!!y.specularColorMap,ie=!!y.specularIntensityMap,q=Ut&&!!y.transmissionMap,wt=Ut&&!!y.thicknessMap,rt=!!y.gradientMap,mt=!!y.alphaMap,Y=y.alphaTest>0,ft=!!y.alphaHash,Pt=!!y.extensions;let jt=oi;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(jt=i.toneMapping);const ce={shaderID:O,shaderType:y.type,shaderName:y.name,vertexShader:$,fragmentShader:H,defines:y.defines,customVertexShaderID:W,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:at,batchingColor:at&&V._colorsTexture!==null,instancing:dt,instancingColor:dt&&V.instanceColor!==null,instancingMorph:dt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ys,alphaToCoverage:!!y.alphaToCoverage,map:et,matcap:j,envMap:st,envMapMode:st&&A.mapping,envMapCubeUVHeight:F,aoMap:D,lightMap:Mt,bumpMap:ht,normalMap:yt,displacementMap:f&&gt,emissiveMap:Ot,normalMapObjectSpace:yt&&y.normalMapType===uu,normalMapTangentSpace:yt&&y.normalMapType===Jl,metalnessMap:vt,roughnessMap:N,anisotropy:R,anisotropyMap:bt,clearcoat:Q,clearcoatMap:Ct,clearcoatNormalMap:$t,clearcoatRoughnessMap:xt,dispersion:ct,iridescence:pt,iridescenceMap:Tt,iridescenceThicknessMap:Ft,sheen:lt,sheenColorMap:kt,sheenRoughnessMap:At,specularMap:Jt,specularColorMap:Xt,specularIntensityMap:ie,transmission:Ut,transmissionMap:q,thicknessMap:wt,gradientMap:rt,opaque:y.transparent===!1&&y.blending===us&&y.alphaToCoverage===!1,alphaMap:mt,alphaTest:Y,alphaHash:ft,combine:y.combine,mapUv:et&&x(y.map.channel),aoMapUv:D&&x(y.aoMap.channel),lightMapUv:Mt&&x(y.lightMap.channel),bumpMapUv:ht&&x(y.bumpMap.channel),normalMapUv:yt&&x(y.normalMap.channel),displacementMapUv:gt&&x(y.displacementMap.channel),emissiveMapUv:Ot&&x(y.emissiveMap.channel),metalnessMapUv:vt&&x(y.metalnessMap.channel),roughnessMapUv:N&&x(y.roughnessMap.channel),anisotropyMapUv:bt&&x(y.anisotropyMap.channel),clearcoatMapUv:Ct&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(y.sheenRoughnessMap.channel),specularMapUv:Jt&&x(y.specularMap.channel),specularColorMapUv:Xt&&x(y.specularColorMap.channel),specularIntensityMapUv:ie&&x(y.specularIntensityMap.channel),transmissionMapUv:q&&x(y.transmissionMap.channel),thicknessMapUv:wt&&x(y.thicknessMap.channel),alphaMapUv:mt&&x(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(yt||R),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!G.attributes.uv&&(et||mt),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ot,skinning:V.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:B,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:et&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:Ot&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ye,flipSided:y.side===Fe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&y.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(M(S,y),_(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=m[y.type];let C;if(S){const z=bn[S];C=nf.clone(z.uniforms)}else C=y.uniforms;return C}function w(y,S){let C;for(let z=0,V=h.length;z<V;z++){const k=h[z];if(k.cacheKey===S){C=k,++C.usedTimes;break}}return C===void 0&&(C=new ag(i,S,y,r),h.push(C)),C}function E(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function b(y){c.remove(y)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:b,programs:h,dispose:T}}function fg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ul(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||dg),n.length>1&&n.sort(f||ul),s.length>1&&s.sort(f||ul)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function pg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new fl,i.set(n,[o])):s>=r.length?(o=new fl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new zt};break;case"SpotLight":e={position:new I,direction:new I,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function gg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let xg=0;function _g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vg(i){const t=new mg,e=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new ue,o=new ue;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,M=0,_=0,v=0,w=0,E=0,b=0;l.sort(_g);for(let y=0,S=l.length;y<S;y++){const C=l[y],z=C.color,V=C.intensity,k=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=z.r*V,u+=z.g*V,f+=z.b*V;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],V);b++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const A=C.shadow,F=e.get(C);F.shadowIntensity=A.intensity,F.shadowBias=A.bias,F.shadowNormalBias=A.normalBias,F.shadowRadius=A.radius,F.shadowMapSize=A.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=C.shadow.matrix,M++}n.directional[d]=X,d++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(z).multiplyScalar(V),X.distance=k,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[x]=X;const A=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,A.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[x]=A.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=A.intensity,F.shadowBias=A.bias,F.shadowNormalBias=A.normalBias,F.shadowRadius=A.radius,F.shadowMapSize=A.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=G,v++}x++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(z).multiplyScalar(V),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=X,g++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const A=C.shadow,F=e.get(C);F.shadowIntensity=A.intensity,F.shadowBias=A.bias,F.shadowNormalBias=A.normalBias,F.shadowRadius=A.radius,F.shadowMapSize=A.mapSize,F.shadowCameraNear=A.camera.near,F.shadowCameraFar=A.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=C.shadow.matrix,_++}n.point[m]=X,m++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(V),X.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[p]=X,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==M||T.numPointShadows!==_||T.numSpotShadows!==v||T.numSpotMaps!==w||T.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,T.directionalLength=d,T.pointLength=m,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=M,T.numPointShadows=_,T.numSpotShadows=v,T.numSpotMaps=w,T.numLightProbes=b,n.version=xg++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const _=l[p];if(_.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function dl(i){const t=new vg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new dl(i),t.set(s,[a])):r>=o.length?(a=new dl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`;function wg(i,t,e){let n=new Ka;const s=new ut,r=new ut,o=new he,a=new Vf({depthPacking:hu}),c=new Gf,l={},h=e.maxTextureSize,u={[Gn]:Fe,[Fe]:Gn,[ye]:ye},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new pe;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Yt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let p=this.type;this.render=function(E,b,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ri),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const V=p!==Fn&&this.type===Fn,k=p===Fn&&this.type!==Fn;for(let G=0,X=E.length;G<X;G++){const A=E[G],F=A.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const O=F.getFrameExtents();if(s.multiply(O),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,F.mapSize.y=r.y)),F.map===null||V===!0||k===!0){const P=this.type!==Fn?{minFilter:Qe,magFilter:Qe}:{};F.map!==null&&F.map.dispose(),F.map=new Pi(s.x,s.y,P),F.map.texture.name=A.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const U=F.getViewportCount();for(let P=0;P<U;P++){const B=F.getViewport(P);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),z.viewport(o),F.updateMatrices(A,P),n=F.getFrustum(),v(b,T,F.camera,A,this.type)}F.isPointLightShadow!==!0&&this.type===Fn&&M(F,T),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,S,C)};function M(E,b){const T=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Pi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,T,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,T,d,x,null)}function _(E,b,T,y){let S=null;const C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=T.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const z=S.uuid,V=b.uuid;let k=l[z];k===void 0&&(k={},l[z]=k);let G=k[V];G===void 0&&(G=S.clone(),k[V]=G,b.addEventListener("dispose",w)),S=G}if(S.visible=b.visible,S.wireframe=b.wireframe,y===Fn?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:u[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=i.properties.get(S);z.light=T}return S}function v(E,b,T,y,S){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Fn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);const V=t.update(E),k=E.material;if(Array.isArray(k)){const G=V.groups;for(let X=0,A=G.length;X<A;X++){const F=G[X],O=k[F.materialIndex];if(O&&O.visible){const U=_(E,O,y,S);E.onBeforeShadow(i,E,b,T,V,U,F),i.renderBufferDirect(T,null,V,U,E,F),E.onAfterShadow(i,E,b,T,V,U,F)}}}else if(k.visible){const G=_(E,k,y,S);E.onBeforeShadow(i,E,b,T,V,G,null),i.renderBufferDirect(T,null,V,G,E,null),E.onAfterShadow(i,E,b,T,V,G,null)}}const z=E.children;for(let V=0,k=z.length;V<k;V++)v(z[V],b,T,y,S)}function w(E){E.target.removeEventListener("dispose",w);for(const T in l){const y=l[T],S=E.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const bg={[Jo]:jo,[Qo]:na,[ta]:ia,[ps]:ea,[jo]:Jo,[na]:Qo,[ia]:ta,[ea]:ps};function Eg(i,t){function e(){let q=!1;const wt=new he;let rt=null;const mt=new he(0,0,0,0);return{setMask:function(Y){rt!==Y&&!q&&(i.colorMask(Y,Y,Y,Y),rt=Y)},setLocked:function(Y){q=Y},setClear:function(Y,ft,Pt,jt,ce){ce===!0&&(Y*=jt,ft*=jt,Pt*=jt),wt.set(Y,ft,Pt,jt),mt.equals(wt)===!1&&(i.clearColor(Y,ft,Pt,jt),mt.copy(wt))},reset:function(){q=!1,rt=null,mt.set(-1,0,0,0)}}}function n(){let q=!1,wt=!1,rt=null,mt=null,Y=null;return{setReversed:function(ft){if(wt!==ft){const Pt=t.get("EXT_clip_control");wt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);const jt=Y;Y=null,this.setClear(jt)}wt=ft},getReversed:function(){return wt},setTest:function(ft){ft?J(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(ft){rt!==ft&&!q&&(i.depthMask(ft),rt=ft)},setFunc:function(ft){if(wt&&(ft=bg[ft]),mt!==ft){switch(ft){case Jo:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=ft}},setLocked:function(ft){q=ft},setClear:function(ft){Y!==ft&&(wt&&(ft=1-ft),i.clearDepth(ft),Y=ft)},reset:function(){q=!1,rt=null,mt=null,Y=null,wt=!1}}}function s(){let q=!1,wt=null,rt=null,mt=null,Y=null,ft=null,Pt=null,jt=null,ce=null;return{setTest:function(Wt){q||(Wt?J(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(Wt){wt!==Wt&&!q&&(i.stencilMask(Wt),wt=Wt)},setFunc:function(Wt,se,be){(rt!==Wt||mt!==se||Y!==be)&&(i.stencilFunc(Wt,se,be),rt=Wt,mt=se,Y=be)},setOp:function(Wt,se,be){(ft!==Wt||Pt!==se||jt!==be)&&(i.stencilOp(Wt,se,be),ft=Wt,Pt=se,jt=be)},setLocked:function(Wt){q=Wt},setClear:function(Wt){ce!==Wt&&(i.clearStencil(Wt),ce=Wt)},reset:function(){q=!1,wt=null,rt=null,mt=null,Y=null,ft=null,Pt=null,jt=null,ce=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,_=null,v=null,w=null,E=null,b=new zt(0,0,0),T=0,y=!1,S=null,C=null,z=null,V=null,k=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,A=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(F)[1]),X=A>=1):F.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),X=A>=2);let O=null,U={};const P=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),$=new he().fromArray(P),H=new he().fromArray(B);function W(q,wt,rt,mt){const Y=new Uint8Array(4),ft=i.createTexture();i.bindTexture(q,ft),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<rt;Pt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(wt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return ft}const tt={};tt[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(ps),ht(!1),yt(cc),J(i.CULL_FACE),D(ri);function J(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function ot(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function dt(q,wt){return u[q]!==wt?(i.bindFramebuffer(q,wt),u[q]=wt,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=wt),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function at(q,wt){let rt=d,mt=!1;if(q){rt=f.get(wt),rt===void 0&&(rt=[],f.set(wt,rt));const Y=q.textures;if(rt.length!==Y.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Pt=Y.length;ft<Pt;ft++)rt[ft]=i.COLOR_ATTACHMENT0+ft;rt.length=Y.length,mt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,mt=!0);mt&&i.drawBuffers(rt)}function et(q){return m!==q?(i.useProgram(q),m=q,!0):!1}const j={[Mi]:i.FUNC_ADD,[Oh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};j[Bh]=i.MIN,j[kh]=i.MAX;const st={[Hh]:i.ZERO,[Vh]:i.ONE,[Gh]:i.SRC_COLOR,[Zo]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Xh]:i.DST_ALPHA,[Wh]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[$h]:i.ONE_MINUS_DST_ALPHA,[Kh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function D(q,wt,rt,mt,Y,ft,Pt,jt,ce,Wt){if(q===ri){x===!0&&(ot(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),q!==Fh){if(q!==g||Wt!==y){if((p!==Mi||v!==Mi)&&(i.blendEquation(i.FUNC_ADD),p=Mi,v=Mi),Wt)switch(q){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yo:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}M=null,_=null,w=null,E=null,b.set(0,0,0),T=0,g=q,y=Wt}return}Y=Y||wt,ft=ft||rt,Pt=Pt||mt,(wt!==p||Y!==v)&&(i.blendEquationSeparate(j[wt],j[Y]),p=wt,v=Y),(rt!==M||mt!==_||ft!==w||Pt!==E)&&(i.blendFuncSeparate(st[rt],st[mt],st[ft],st[Pt]),M=rt,_=mt,w=ft,E=Pt),(jt.equals(b)===!1||ce!==T)&&(i.blendColor(jt.r,jt.g,jt.b,ce),b.copy(jt),T=ce),g=q,y=!1}function Mt(q,wt){q.side===ye?ot(i.CULL_FACE):J(i.CULL_FACE);let rt=q.side===Fe;wt&&(rt=!rt),ht(rt),q.blending===us&&q.transparent===!1?D(ri):D(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);const mt=q.stencilWrite;a.setTest(mt),mt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ot(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(q){S!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),S=q)}function yt(q){q!==Uh?(J(i.CULL_FACE),q!==C&&(q===cc?i.cullFace(i.BACK):q===Nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),C=q}function gt(q){q!==z&&(X&&i.lineWidth(q),z=q)}function Ot(q,wt,rt){q?(J(i.POLYGON_OFFSET_FILL),(V!==wt||k!==rt)&&(i.polygonOffset(wt,rt),V=wt,k=rt)):ot(i.POLYGON_OFFSET_FILL)}function vt(q){q?J(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function N(q){q===void 0&&(q=i.TEXTURE0+G-1),O!==q&&(i.activeTexture(q),O=q)}function R(q,wt,rt){rt===void 0&&(O===null?rt=i.TEXTURE0+G-1:rt=O);let mt=U[rt];mt===void 0&&(mt={type:void 0,texture:void 0},U[rt]=mt),(mt.type!==q||mt.texture!==wt)&&(O!==rt&&(i.activeTexture(rt),O=rt),i.bindTexture(q,wt||tt[q]),mt.type=q,mt.texture=wt)}function Q(){const q=U[O];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xt(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(q){$.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),$.copy(q))}function At(q){H.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),H.copy(q))}function Jt(q,wt){let rt=l.get(wt);rt===void 0&&(rt=new WeakMap,l.set(wt,rt));let mt=rt.get(q);mt===void 0&&(mt=i.getUniformBlockIndex(wt,q.name),rt.set(q,mt))}function Xt(q,wt){const mt=l.get(wt).get(q);c.get(wt)!==mt&&(i.uniformBlockBinding(wt,mt,q.__bindingPointIndex),c.set(wt,mt))}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,U={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,_=null,v=null,w=null,E=null,b=new zt(0,0,0),T=0,y=!1,S=null,C=null,z=null,V=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ot,bindFramebuffer:dt,drawBuffers:at,useProgram:et,setBlending:D,setMaterial:Mt,setFlipSided:ht,setCullFace:yt,setLineWidth:gt,setPolygonOffset:Ot,setScissorTest:vt,activeTexture:N,bindTexture:R,unbindTexture:Q,compressedTexImage2D:ct,compressedTexImage3D:pt,texImage2D:Tt,texImage3D:Ft,updateUBOMapping:Jt,uniformBlockBinding:Xt,texStorage2D:$t,texStorage3D:xt,texSubImage2D:lt,texSubImage3D:Ut,compressedTexSubImage2D:bt,compressedTexSubImage3D:Ct,scissor:kt,viewport:At,reset:ie}}function Tg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,R){return d?new OffscreenCanvas(N,R):Ys("canvas")}function x(N,R,Q){let ct=1;const pt=vt(N);if((pt.width>Q||pt.height>Q)&&(ct=Q/Math.max(pt.width,pt.height)),ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const lt=Math.floor(ct*pt.width),Ut=Math.floor(ct*pt.height);u===void 0&&(u=m(lt,Ut));const bt=R?m(lt,Ut):u;return bt.width=lt,bt.height=Ut,bt.getContext("2d").drawImage(N,0,0,lt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+lt+"x"+Ut+")."),bt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,R,Q,ct,pt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let lt=R;if(R===i.RED&&(Q===i.FLOAT&&(lt=i.R32F),Q===i.HALF_FLOAT&&(lt=i.R16F),Q===i.UNSIGNED_BYTE&&(lt=i.R8)),R===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.R8UI),Q===i.UNSIGNED_SHORT&&(lt=i.R16UI),Q===i.UNSIGNED_INT&&(lt=i.R32UI),Q===i.BYTE&&(lt=i.R8I),Q===i.SHORT&&(lt=i.R16I),Q===i.INT&&(lt=i.R32I)),R===i.RG&&(Q===i.FLOAT&&(lt=i.RG32F),Q===i.HALF_FLOAT&&(lt=i.RG16F),Q===i.UNSIGNED_BYTE&&(lt=i.RG8)),R===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RG16UI),Q===i.UNSIGNED_INT&&(lt=i.RG32UI),Q===i.BYTE&&(lt=i.RG8I),Q===i.SHORT&&(lt=i.RG16I),Q===i.INT&&(lt=i.RG32I)),R===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),Q===i.UNSIGNED_INT&&(lt=i.RGB32UI),Q===i.BYTE&&(lt=i.RGB8I),Q===i.SHORT&&(lt=i.RGB16I),Q===i.INT&&(lt=i.RGB32I)),R===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(lt=i.RGBA32UI),Q===i.BYTE&&(lt=i.RGBA8I),Q===i.SHORT&&(lt=i.RGBA16I),Q===i.INT&&(lt=i.RGBA32I)),R===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),R===i.RGBA){const Ut=pt?Wr:ne.getTransfer(ct);Q===i.FLOAT&&(lt=i.RGBA32F),Q===i.HALF_FLOAT&&(lt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(lt=Ut===le?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function v(N,R){let Q;return N?R===null||R===Ci||R===_s?Q=i.DEPTH24_STENCIL8:R===Tn?Q=i.DEPTH32F_STENCIL8:R===$s&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ci||R===_s?Q=i.DEPTH_COMPONENT24:R===Tn?Q=i.DEPTH_COMPONENT32F:R===$s&&(Q=i.DEPTH_COMPONENT16),Q}function w(N,R){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Qe&&N.minFilter!==yn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function E(N){const R=N.target;R.removeEventListener("dispose",E),T(R),R.isVideoTexture&&h.delete(R)}function b(N){const R=N.target;R.removeEventListener("dispose",b),S(R)}function T(N){const R=n.get(N);if(R.__webglInit===void 0)return;const Q=N.source,ct=f.get(Q);if(ct){const pt=ct[R.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&y(N),Object.keys(ct).length===0&&f.delete(Q)}n.remove(N)}function y(N){const R=n.get(N);i.deleteTexture(R.__webglTexture);const Q=N.source,ct=f.get(Q);delete ct[R.__cacheKey],o.memory.textures--}function S(N){const R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(R.__webglFramebuffer[ct]))for(let pt=0;pt<R.__webglFramebuffer[ct].length;pt++)i.deleteFramebuffer(R.__webglFramebuffer[ct][pt]);else i.deleteFramebuffer(R.__webglFramebuffer[ct]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ct])}else{if(Array.isArray(R.__webglFramebuffer))for(let ct=0;ct<R.__webglFramebuffer.length;ct++)i.deleteFramebuffer(R.__webglFramebuffer[ct]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ct=0;ct<R.__webglColorRenderbuffer.length;ct++)R.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ct]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Q=N.textures;for(let ct=0,pt=Q.length;ct<pt;ct++){const lt=n.get(Q[ct]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(Q[ct])}n.remove(N)}let C=0;function z(){C=0}function V(){const N=C;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),C+=1,N}function k(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function G(N,R){const Q=n.get(N);if(N.isVideoTexture&&gt(N),N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){const ct=N.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(Q,N,R);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+R)}function X(N,R){const Q=n.get(N);if(N.version>0&&Q.__version!==N.version){H(Q,N,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+R)}function A(N,R){const Q=n.get(N);if(N.version>0&&Q.__version!==N.version){H(Q,N,R);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+R)}function F(N,R){const Q=n.get(N);if(N.version>0&&Q.__version!==N.version){W(Q,N,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+R)}const O={[xs]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},U={[Qe]:i.NEAREST,[cu]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},P={[fu]:i.NEVER,[_u]:i.ALWAYS,[du]:i.LESS,[jl]:i.LEQUAL,[pu]:i.EQUAL,[xu]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function B(N,R){if(R.type===Tn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===yn||R.magFilter===so||R.magFilter===ir||R.magFilter===En||R.minFilter===yn||R.minFilter===so||R.minFilter===ir||R.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,O[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,O[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,O[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,U[R.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,U[R.minFilter]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,P[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qe||R.minFilter!==ir&&R.minFilter!==En||R.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function $(N,R){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",E));const ct=R.source;let pt=f.get(ct);pt===void 0&&(pt={},f.set(ct,pt));const lt=k(R);if(lt!==N.__cacheKey){pt[lt]===void 0&&(pt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),pt[lt].usedTimes++;const Ut=pt[N.__cacheKey];Ut!==void 0&&(pt[N.__cacheKey].usedTimes--,Ut.usedTimes===0&&y(R)),N.__cacheKey=lt,N.__webglTexture=pt[lt].texture}return Q}function H(N,R,Q){let ct=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ct=i.TEXTURE_3D);const pt=$(N,R),lt=R.source;e.bindTexture(ct,N.__webglTexture,i.TEXTURE0+Q);const Ut=n.get(lt);if(lt.version!==Ut.__version||pt===!0){e.activeTexture(i.TEXTURE0+Q);const bt=ne.getPrimaries(ne.workingColorSpace),Ct=R.colorSpace===ii?null:ne.getPrimaries(R.colorSpace),$t=R.colorSpace===ii||bt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let xt=x(R.image,!1,s.maxTextureSize);xt=Ot(R,xt);const Tt=r.convert(R.format,R.colorSpace),Ft=r.convert(R.type);let kt=_(R.internalFormat,Tt,Ft,R.colorSpace,R.isVideoTexture);B(ct,R);let At;const Jt=R.mipmaps,Xt=R.isVideoTexture!==!0,ie=Ut.__version===void 0||pt===!0,q=lt.dataReady,wt=w(R,xt);if(R.isDepthTexture)kt=v(R.format===vs,R.type),ie&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,kt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,kt,xt.width,xt.height,0,Tt,Ft,null));else if(R.isDataTexture)if(Jt.length>0){Xt&&ie&&e.texStorage2D(i.TEXTURE_2D,wt,kt,Jt[0].width,Jt[0].height);for(let rt=0,mt=Jt.length;rt<mt;rt++)At=Jt[rt],Xt?q&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,At.width,At.height,Tt,Ft,At.data):e.texImage2D(i.TEXTURE_2D,rt,kt,At.width,At.height,0,Tt,Ft,At.data);R.generateMipmaps=!1}else Xt?(ie&&e.texStorage2D(i.TEXTURE_2D,wt,kt,xt.width,xt.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Tt,Ft,xt.data)):e.texImage2D(i.TEXTURE_2D,0,kt,xt.width,xt.height,0,Tt,Ft,xt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Xt&&ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,kt,Jt[0].width,Jt[0].height,xt.depth);for(let rt=0,mt=Jt.length;rt<mt;rt++)if(At=Jt[rt],R.format!==ln)if(Tt!==null)if(Xt){if(q)if(R.layerUpdates.size>0){const Y=Wc(At.width,At.height,R.format,R.type);for(const ft of R.layerUpdates){const Pt=At.data.subarray(ft*Y/At.data.BYTES_PER_ELEMENT,(ft+1)*Y/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,ft,At.width,At.height,1,Tt,Pt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,At.width,At.height,xt.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,kt,At.width,At.height,xt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,At.width,At.height,xt.depth,Tt,Ft,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,kt,At.width,At.height,xt.depth,0,Tt,Ft,At.data)}else{Xt&&ie&&e.texStorage2D(i.TEXTURE_2D,wt,kt,Jt[0].width,Jt[0].height);for(let rt=0,mt=Jt.length;rt<mt;rt++)At=Jt[rt],R.format!==ln?Tt!==null?Xt?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,kt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?q&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,At.width,At.height,Tt,Ft,At.data):e.texImage2D(i.TEXTURE_2D,rt,kt,At.width,At.height,0,Tt,Ft,At.data)}else if(R.isDataArrayTexture)if(Xt){if(ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,kt,xt.width,xt.height,xt.depth),q)if(R.layerUpdates.size>0){const rt=Wc(xt.width,xt.height,R.format,R.type);for(const mt of R.layerUpdates){const Y=xt.data.subarray(mt*rt/xt.data.BYTES_PER_ELEMENT,(mt+1)*rt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,xt.width,xt.height,1,Tt,Ft,Y)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Tt,Ft,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,xt.width,xt.height,xt.depth,0,Tt,Ft,xt.data);else if(R.isData3DTexture)Xt?(ie&&e.texStorage3D(i.TEXTURE_3D,wt,kt,xt.width,xt.height,xt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Tt,Ft,xt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,xt.width,xt.height,xt.depth,0,Tt,Ft,xt.data);else if(R.isFramebufferTexture){if(ie)if(Xt)e.texStorage2D(i.TEXTURE_2D,wt,kt,xt.width,xt.height);else{let rt=xt.width,mt=xt.height;for(let Y=0;Y<wt;Y++)e.texImage2D(i.TEXTURE_2D,Y,kt,rt,mt,0,Tt,Ft,null),rt>>=1,mt>>=1}}else if(Jt.length>0){if(Xt&&ie){const rt=vt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,wt,kt,rt.width,rt.height)}for(let rt=0,mt=Jt.length;rt<mt;rt++)At=Jt[rt],Xt?q&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Tt,Ft,At):e.texImage2D(i.TEXTURE_2D,rt,kt,Tt,Ft,At);R.generateMipmaps=!1}else if(Xt){if(ie){const rt=vt(xt);e.texStorage2D(i.TEXTURE_2D,wt,kt,rt.width,rt.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Ft,xt)}else e.texImage2D(i.TEXTURE_2D,0,kt,Tt,Ft,xt);g(R)&&p(ct),Ut.__version=lt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function W(N,R,Q){if(R.image.length!==6)return;const ct=$(N,R),pt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Q);const lt=n.get(pt);if(pt.version!==lt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Q);const Ut=ne.getPrimaries(ne.workingColorSpace),bt=R.colorSpace===ii?null:ne.getPrimaries(R.colorSpace),Ct=R.colorSpace===ii||Ut===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const $t=R.isCompressedTexture||R.image[0].isCompressedTexture,xt=R.image[0]&&R.image[0].isDataTexture,Tt=[];for(let mt=0;mt<6;mt++)!$t&&!xt?Tt[mt]=x(R.image[mt],!0,s.maxCubemapSize):Tt[mt]=xt?R.image[mt].image:R.image[mt],Tt[mt]=Ot(R,Tt[mt]);const Ft=Tt[0],kt=r.convert(R.format,R.colorSpace),At=r.convert(R.type),Jt=_(R.internalFormat,kt,At,R.colorSpace),Xt=R.isVideoTexture!==!0,ie=lt.__version===void 0||ct===!0,q=pt.dataReady;let wt=w(R,Ft);B(i.TEXTURE_CUBE_MAP,R);let rt;if($t){Xt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Jt,Ft.width,Ft.height);for(let mt=0;mt<6;mt++){rt=Tt[mt].mipmaps;for(let Y=0;Y<rt.length;Y++){const ft=rt[Y];R.format!==ln?kt!==null?Xt?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Y,0,0,ft.width,ft.height,kt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Y,Jt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Y,0,0,ft.width,ft.height,kt,At,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Y,Jt,ft.width,ft.height,0,kt,At,ft.data)}}}else{if(rt=R.mipmaps,Xt&&ie){rt.length>0&&wt++;const mt=vt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Jt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(xt){Xt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Tt[mt].width,Tt[mt].height,kt,At,Tt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Jt,Tt[mt].width,Tt[mt].height,0,kt,At,Tt[mt].data);for(let Y=0;Y<rt.length;Y++){const Pt=rt[Y].image[mt].image;Xt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Y+1,0,0,Pt.width,Pt.height,kt,At,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Y+1,Jt,Pt.width,Pt.height,0,kt,At,Pt.data)}}else{Xt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,kt,At,Tt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Jt,kt,At,Tt[mt]);for(let Y=0;Y<rt.length;Y++){const ft=rt[Y];Xt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Y+1,0,0,kt,At,ft.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Y+1,Jt,kt,At,ft.image[mt])}}}g(R)&&p(i.TEXTURE_CUBE_MAP),lt.__version=pt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function tt(N,R,Q,ct,pt,lt){const Ut=r.convert(Q.format,Q.colorSpace),bt=r.convert(Q.type),Ct=_(Q.internalFormat,Ut,bt,Q.colorSpace),$t=n.get(R),xt=n.get(Q);if(xt.__renderTarget=R,!$t.__hasExternalTextures){const Tt=Math.max(1,R.width>>lt),Ft=Math.max(1,R.height>>lt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,lt,Ct,Tt,Ft,R.depth,0,Ut,bt,null):e.texImage2D(pt,lt,Ct,Tt,Ft,0,Ut,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),yt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,pt,xt.__webglTexture,0,ht(R)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,pt,xt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(N,R,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){const ct=R.depthTexture,pt=ct&&ct.isDepthTexture?ct.type:null,lt=v(R.stencilBuffer,pt),Ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=ht(R);yt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,lt,R.width,R.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,lt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,lt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,N)}else{const ct=R.textures;for(let pt=0;pt<ct.length;pt++){const lt=ct[pt],Ut=r.convert(lt.format,lt.colorSpace),bt=r.convert(lt.type),Ct=_(lt.internalFormat,Ut,bt,lt.colorSpace),$t=ht(R);Q&&yt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Ct,R.width,R.height):yt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,Ct,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=n.get(R.depthTexture);ct.__renderTarget=R,(!ct.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),G(R.depthTexture,0);const pt=ct.__webglTexture,lt=ht(R);if(R.depthTexture.format===fs)yt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(R.depthTexture.format===vs)yt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function dt(N){const R=n.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const ct=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ct){const pt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ct.removeEventListener("dispose",pt)};ct.addEventListener("dispose",pt),R.__depthDisposeCallback=pt}R.__boundDepthTexture=ct}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");ot(R.__webglFramebuffer,N)}else if(Q){R.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ct]),R.__webglDepthbuffer[ct]===void 0)R.__webglDepthbuffer[ct]=i.createRenderbuffer(),J(R.__webglDepthbuffer[ct],N,!1);else{const pt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=R.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),J(R.__webglDepthbuffer,N,!1);else{const ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(N,R,Q){const ct=n.get(N);R!==void 0&&tt(ct.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&dt(N)}function et(N){const R=N.texture,Q=n.get(N),ct=n.get(R);N.addEventListener("dispose",b);const pt=N.textures,lt=N.isWebGLCubeRenderTarget===!0,Ut=pt.length>1;if(Ut||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=R.version,o.memory.textures++),lt){Q.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer[bt]=[];for(let Ct=0;Ct<R.mipmaps.length;Ct++)Q.__webglFramebuffer[bt][Ct]=i.createFramebuffer()}else Q.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer=[];for(let bt=0;bt<R.mipmaps.length;bt++)Q.__webglFramebuffer[bt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let bt=0,Ct=pt.length;bt<Ct;bt++){const $t=n.get(pt[bt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&yt(N)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let bt=0;bt<pt.length;bt++){const Ct=pt[bt];Q.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[bt]);const $t=r.convert(Ct.format,Ct.colorSpace),xt=r.convert(Ct.type),Tt=_(Ct.internalFormat,$t,xt,Ct.colorSpace,N.isXRRenderTarget===!0),Ft=ht(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Tt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),J(Q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),B(i.TEXTURE_CUBE_MAP,R);for(let bt=0;bt<6;bt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ct=0;Ct<R.mipmaps.length;Ct++)tt(Q.__webglFramebuffer[bt][Ct],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ct);else tt(Q.__webglFramebuffer[bt],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(R)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let bt=0,Ct=pt.length;bt<Ct;bt++){const $t=pt[bt],xt=n.get($t);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),B(i.TEXTURE_2D,$t),tt(Q.__webglFramebuffer,N,$t,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),g($t)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(bt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ct.__webglTexture),B(bt,R),R.mipmaps&&R.mipmaps.length>0)for(let Ct=0;Ct<R.mipmaps.length;Ct++)tt(Q.__webglFramebuffer[Ct],N,R,i.COLOR_ATTACHMENT0,bt,Ct);else tt(Q.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,bt,0);g(R)&&p(bt),e.unbindTexture()}N.depthBuffer&&dt(N)}function j(N){const R=N.textures;for(let Q=0,ct=R.length;Q<ct;Q++){const pt=R[Q];if(g(pt)){const lt=M(N),Ut=n.get(pt).__webglTexture;e.bindTexture(lt,Ut),p(lt),e.unbindTexture()}}}const st=[],D=[];function Mt(N){if(N.samples>0){if(yt(N)===!1){const R=N.textures,Q=N.width,ct=N.height;let pt=i.COLOR_BUFFER_BIT;const lt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(N),bt=R.length>1;if(bt)for(let Ct=0;Ct<R.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ct=0;Ct<R.length;Ct++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);const $t=n.get(R[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,Q,ct,0,0,Q,ct,pt,i.NEAREST),c===!0&&(st.length=0,D.length=0,st.push(i.COLOR_ATTACHMENT0+Ct),N.depthBuffer&&N.resolveDepthBuffer===!1&&(st.push(lt),D.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Ct=0;Ct<R.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);const $t=n.get(R[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ht(N){return Math.min(s.maxSamples,N.samples)}function yt(N){const R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function gt(N){const R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function Ot(N,R){const Q=N.colorSpace,ct=N.format,pt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==ys&&Q!==ii&&(ne.getTransfer(Q)===le?(ct!==ln||pt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),R}function vt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=z,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=A,this.setTextureCube=F,this.rebindTextures=at,this.setupRenderTarget=et,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=yt}function Ag(i,t){function e(n,s=ii){let r;const o=ne.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===Xl)return i.ALPHA;if(n===$l)return i.RGB;if(n===ln)return i.RGBA;if(n===ql)return i.LUMINANCE;if(n===Yl)return i.LUMINANCE_ALPHA;if(n===fs)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===Zl)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===Ur||n===Nr||n===Fr||n===Or)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aa||n===ca||n===la||n===ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===fa||n===da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===fa)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===da)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===ya||n===Ma||n===Sa||n===wa||n===ba||n===Ea||n===Ta||n===Aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ba)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ta)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zr||n===Ra||n===Ca)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zr)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===Pa||n===La||n===Ia)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Rg={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`;class Lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Pe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xn({vertexShader:Cg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ig extends ws{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const x=new Lg,g=e.getContextAttributes();let p=null,M=null;const _=[],v=[],w=new ut;let E=null;const b=new je;b.viewport=new he;const T=new je;T.viewport=new he;const y=[b,T],S=new jf;let C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let W=_[H];return W===void 0&&(W=new Oo,_[H]=W),W.getTargetRaySpace()},this.getControllerGrip=function(H){let W=_[H];return W===void 0&&(W=new Oo,_[H]=W),W.getGripSpace()},this.getHand=function(H){let W=_[H];return W===void 0&&(W=new Oo,_[H]=W),W.getHandSpace()};function V(H){const W=v.indexOf(H.inputSource);if(W===-1)return;const tt=_[W];tt!==void 0&&(tt.update(H.inputSource,H.frame,l||o),tt.dispatchEvent({type:H.type,data:H.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",G);for(let H=0;H<_.length;H++){const W=v[H];W!==null&&(v[H]=null,_[H].disconnect(W))}C=null,z=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let tt=null,J=null,ot=null;g.depth&&(ot=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?vs:fs,J=g.stencil?_s:Ci);const dt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Pi(f.textureWidth,f.textureHeight,{format:ln,type:Wn,depthTexture:new hh(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Pi(d.framebufferWidth,d.framebufferHeight,{format:ln,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(H){for(let W=0;W<H.removed.length;W++){const tt=H.removed[W],J=v.indexOf(tt);J>=0&&(v[J]=null,_[J].disconnect(tt))}for(let W=0;W<H.added.length;W++){const tt=H.added[W];let J=v.indexOf(tt);if(J===-1){for(let dt=0;dt<_.length;dt++)if(dt>=v.length){v.push(tt),J=dt;break}else if(v[dt]===null){v[dt]=tt,J=dt;break}if(J===-1)break}const ot=_[J];ot&&ot.connect(tt)}}const X=new I,A=new I;function F(H,W,tt){X.setFromMatrixPosition(W.matrixWorld),A.setFromMatrixPosition(tt.matrixWorld);const J=X.distanceTo(A),ot=W.projectionMatrix.elements,dt=tt.projectionMatrix.elements,at=ot[14]/(ot[10]-1),et=ot[14]/(ot[10]+1),j=(ot[9]+1)/ot[5],st=(ot[9]-1)/ot[5],D=(ot[8]-1)/ot[0],Mt=(dt[8]+1)/dt[0],ht=at*D,yt=at*Mt,gt=J/(-D+Mt),Ot=gt*-D;if(W.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ot),H.translateZ(gt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ot[10]===-1)H.projectionMatrix.copy(W.projectionMatrix),H.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const vt=at+gt,N=et+gt,R=ht-Ot,Q=yt+(J-Ot),ct=j*et/N*vt,pt=st*et/N*vt;H.projectionMatrix.makePerspective(R,Q,ct,pt,vt,N),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function O(H,W){W===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(W.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let W=H.near,tt=H.far;x.texture!==null&&(x.depthNear>0&&(W=x.depthNear),x.depthFar>0&&(tt=x.depthFar)),S.near=T.near=b.near=W,S.far=T.far=b.far=tt,(C!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,z=S.far),b.layers.mask=H.layers.mask|2,T.layers.mask=H.layers.mask|4,S.layers.mask=b.layers.mask|T.layers.mask;const J=H.parent,ot=S.cameras;O(S,J);for(let dt=0;dt<ot.length;dt++)O(ot[dt],J);ot.length===2?F(S,b,T):S.projectionMatrix.copy(b.projectionMatrix),U(H,S,J)};function U(H,W,tt){tt===null?H.matrix.copy(W.matrixWorld):(H.matrix.copy(tt.matrixWorld),H.matrix.invert(),H.matrix.multiply(W.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(W.projectionMatrix),H.projectionMatrixInverse.copy(W.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=qs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let P=null;function B(H,W){if(h=W.getViewerPose(l||o),m=W,h!==null){const tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let J=!1;tt.length!==S.cameras.length&&(S.cameras.length=0,J=!0);for(let dt=0;dt<tt.length;dt++){const at=tt[dt];let et=null;if(d!==null)et=d.getViewport(at);else{const st=u.getViewSubImage(f,at);et=st.viewport,dt===0&&(t.setRenderTargetTextures(M,st.colorTexture,f.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(M))}let j=y[dt];j===void 0&&(j=new je,j.layers.enable(dt),j.viewport=new he,y[dt]=j),j.matrix.fromArray(at.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(at.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(et.x,et.y,et.width,et.height),dt===0&&(S.matrix.copy(j.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),J===!0&&S.cameras.push(j)}const ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")){const dt=u.getDepthInformation(tt[0]);dt&&dt.isValid&&dt.texture&&x.init(t,dt,s.renderState)}}for(let tt=0;tt<_.length;tt++){const J=v[tt],ot=_[tt];J!==null&&ot!==void 0&&ot.update(J,W,l||o)}P&&P(H,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),m=null}const $=new Sh;$.setAnimationLoop(B),this.setAnimationLoop=function(H){P=H},this.dispose=function(){}}}const gi=new tn,Dg=new ue;function Ug(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,oh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Fe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Fe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),_=M.envMap,v=M.envMapRotation;_&&(g.envMap.value=_,gi.copy(v),gi.x*=-1,gi.y*=-1,gi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),g.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(gi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ng(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const v=_.program;n.uniformBlockBinding(M,v)}function l(M,_){let v=s[M.id];v===void 0&&(m(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",g));const w=_.program;n.updateUBOMapping(M,w);const E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function h(M){const _=u();M.__bindingPointIndex=_;const v=i.createBuffer(),w=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const _=s[M.id],v=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,b=v.length;E<b;E++){const T=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,S=T.length;y<S;y++){const C=T[y];if(d(C,E,y,w)===!0){const z=C.__offset,V=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let G=0;G<V.length;G++){const X=V[G],A=x(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,z+k,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,k),k+=A.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,_,v,w){const E=M.value,b=_+"_"+v;if(w[b]===void 0)return typeof E=="number"||typeof E=="boolean"?w[b]=E:w[b]=E.clone(),!0;{const T=w[b];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return w[b]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function m(M){const _=M.uniforms;let v=0;const w=16;for(let b=0,T=_.length;b<T;b++){const y=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,C=y.length;S<C;S++){const z=y[S],V=Array.isArray(z.value)?z.value:[z.value];for(let k=0,G=V.length;k<G;k++){const X=V[k],A=x(X),F=v%w,O=F%A.boundary,U=F+O;v+=O,U!==0&&w-U<A.storage&&(v+=w-U),z.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=A.storage}}}const E=v%w;return E>0&&(v+=w-E),M.__size=v,M.__cache={},this}function x(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){const _=M.target;_.removeEventListener("dispose",g);const v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Fg{constructor(t={}){const{canvas:e=Nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this.toneMapping=oi,this.toneMappingExposure=1;const v=this;let w=!1,E=0,b=0,T=null,y=-1,S=null;const C=new he,z=new he;let V=null;const k=new zt(0);let G=0,X=e.width,A=e.height,F=1,O=null,U=null;const P=new he(0,0,X,A),B=new he(0,0,X,A);let $=!1;const H=new Ka;let W=!1,tt=!1;this.transmissionResolutionScale=1;const J=new ue,ot=new ue,dt=new I,at=new he,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function st(){return T===null?F:1}let D=n;function Mt(L,Z){return e.getContext(L,Z)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ka}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Y,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){const Z="webgl2";if(D=Mt(Z,L),D===null)throw Mt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ht,yt,gt,Ot,vt,N,R,Q,ct,pt,lt,Ut,bt,Ct,$t,xt,Tt,Ft,kt,At,Jt,Xt,ie,q;function wt(){ht=new Xm(D),ht.init(),Xt=new Ag(D,ht),yt=new Bm(D,ht,t,Xt),gt=new Eg(D,ht),yt.reverseDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),Ot=new Ym(D),vt=new fg,N=new Tg(D,ht,gt,vt,yt,Xt,Ot),R=new Hm(v),Q=new Wm(v),ct=new ed(D),ie=new Om(D,ct),pt=new $m(D,ct,Ot,ie),lt=new Km(D,pt,ct,Ot),kt=new Zm(D,yt,N),xt=new km(vt),Ut=new ug(v,R,Q,ht,yt,ie,xt),bt=new Ug(v,vt),Ct=new pg,$t=new yg(ht),Ft=new Fm(v,R,Q,gt,lt,d,c),Tt=new wg(v,lt,yt),q=new Ng(D,Ot,yt,gt),At=new zm(D,ht,Ot),Jt=new qm(D,ht,Ot),Ot.programs=Ut.programs,v.capabilities=yt,v.extensions=ht,v.properties=vt,v.renderLists=Ct,v.shadowMap=Tt,v.state=gt,v.info=Ot}wt();const rt=new Ig(v,D);this.xr=rt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const L=ht.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ht.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(L){L!==void 0&&(F=L,this.setSize(X,A,!1))},this.getSize=function(L){return L.set(X,A)},this.setSize=function(L,Z,nt=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,A=Z,e.width=Math.floor(L*F),e.height=Math.floor(Z*F),nt===!0&&(e.style.width=L+"px",e.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(X*F,A*F).floor()},this.setDrawingBufferSize=function(L,Z,nt){X=L,A=Z,F=nt,e.width=Math.floor(L*nt),e.height=Math.floor(Z*nt),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(P)},this.setViewport=function(L,Z,nt,it){L.isVector4?P.set(L.x,L.y,L.z,L.w):P.set(L,Z,nt,it),gt.viewport(C.copy(P).multiplyScalar(F).round())},this.getScissor=function(L){return L.copy(B)},this.setScissor=function(L,Z,nt,it){L.isVector4?B.set(L.x,L.y,L.z,L.w):B.set(L,Z,nt,it),gt.scissor(z.copy(B).multiplyScalar(F).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(L){gt.setScissorTest($=L)},this.setOpaqueSort=function(L){O=L},this.setTransparentSort=function(L){U=L},this.getClearColor=function(L){return L.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(L=!0,Z=!0,nt=!0){let it=0;if(L){let K=!1;if(T!==null){const _t=T.texture.format;K=_t===qa||_t===$a||_t===Xa}if(K){const _t=T.texture.type,Rt=_t===Wn||_t===Ci||_t===$s||_t===_s||_t===Va||_t===Ga,It=Ft.getClearColor(),Dt=Ft.getClearAlpha(),Vt=It.r,Gt=It.g,Bt=It.b;Rt?(m[0]=Vt,m[1]=Gt,m[2]=Bt,m[3]=Dt,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Vt,x[1]=Gt,x[2]=Bt,x[3]=Dt,D.clearBufferiv(D.COLOR,0,x))}else it|=D.COLOR_BUFFER_BIT}Z&&(it|=D.DEPTH_BUFFER_BIT),nt&&(it|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Y,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ft.dispose(),Ct.dispose(),$t.dispose(),vt.dispose(),R.dispose(),Q.dispose(),lt.dispose(),ie.dispose(),q.dispose(),Ut.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",en),rt.removeEventListener("sessionend",Ie),We.stop()};function mt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const L=Ot.autoReset,Z=Tt.enabled,nt=Tt.autoUpdate,it=Tt.needsUpdate,K=Tt.type;wt(),Ot.autoReset=L,Tt.enabled=Z,Tt.autoUpdate=nt,Tt.needsUpdate=it,Tt.type=K}function ft(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Pt(L){const Z=L.target;Z.removeEventListener("dispose",Pt),jt(Z)}function jt(L){ce(L),vt.remove(L)}function ce(L){const Z=vt.get(L).programs;Z!==void 0&&(Z.forEach(function(nt){Ut.releaseProgram(nt)}),L.isShaderMaterial&&Ut.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,nt,it,K,_t){Z===null&&(Z=et);const Rt=K.isMesh&&K.matrixWorld.determinant()<0,It=Ui(L,Z,nt,it,K);gt.setMaterial(it,Rt);let Dt=nt.index,Vt=1;if(it.wireframe===!0){if(Dt=pt.getWireframeAttribute(nt),Dt===void 0)return;Vt=2}const Gt=nt.drawRange,Bt=nt.attributes.position;let Qt=Gt.start*Vt,re=(Gt.start+Gt.count)*Vt;_t!==null&&(Qt=Math.max(Qt,_t.start*Vt),re=Math.min(re,(_t.start+_t.count)*Vt)),Dt!==null?(Qt=Math.max(Qt,0),re=Math.min(re,Dt.count)):Bt!=null&&(Qt=Math.max(Qt,0),re=Math.min(re,Bt.count));const Me=re-Qt;if(Me<0||Me===1/0)return;ie.setup(K,it,It,nt,Dt);let ve,ee=At;if(Dt!==null&&(ve=ct.get(Dt),ee=Jt,ee.setIndex(ve)),K.isMesh)it.wireframe===!0?(gt.setLineWidth(it.wireframeLinewidth*st()),ee.setMode(D.LINES)):ee.setMode(D.TRIANGLES);else if(K.isLine){let Ht=it.linewidth;Ht===void 0&&(Ht=1),gt.setLineWidth(Ht*st()),K.isLineSegments?ee.setMode(D.LINES):K.isLineLoop?ee.setMode(D.LINE_LOOP):ee.setMode(D.LINE_STRIP)}else K.isPoints?ee.setMode(D.POINTS):K.isSprite&&ee.setMode(D.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ee.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ee.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ht=K._multiDrawStarts,Re=K._multiDrawCounts,oe=K._multiDrawCount,dn=Dt?ct.get(Dt).bytesPerElement:1,Oi=vt.get(it).currentProgram.getUniforms();for(let Ye=0;Ye<oe;Ye++)Oi.setValue(D,"_gl_DrawID",Ye),ee.render(Ht[Ye]/dn,Re[Ye])}else if(K.isInstancedMesh)ee.renderInstances(Qt,Me,K.count);else if(nt.isInstancedBufferGeometry){const Ht=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Re=Math.min(nt.instanceCount,Ht);ee.renderInstances(Qt,Me,Re)}else ee.render(Qt,Me)};function Wt(L,Z,nt){L.transparent===!0&&L.side===ye&&L.forceSinglePass===!1?(L.side=Fe,L.needsUpdate=!0,nn(L,Z,nt),L.side=Gn,L.needsUpdate=!0,nn(L,Z,nt),L.side=ye):nn(L,Z,nt)}this.compile=function(L,Z,nt=null){nt===null&&(nt=L),p=$t.get(nt),p.init(Z),_.push(p),nt.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),L!==nt&&L.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const it=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const _t=K.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){const It=_t[Rt];Wt(It,nt,K),it.add(It)}else Wt(_t,nt,K),it.add(_t)}),_.pop(),p=null,it},this.compileAsync=function(L,Z,nt=null){const it=this.compile(L,Z,nt);return new Promise(K=>{function _t(){if(it.forEach(function(Rt){vt.get(Rt).currentProgram.isReady()&&it.delete(Rt)}),it.size===0){K(L);return}setTimeout(_t,10)}ht.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let se=null;function be(L){se&&se(L)}function en(){We.stop()}function Ie(){We.start()}const We=new Sh;We.setAnimationLoop(be),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(L){se=L,rt.setAnimationLoop(L),L===null?We.stop():We.start()},rt.addEventListener("sessionstart",en),rt.addEventListener("sessionend",Ie),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(Z),Z=rt.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,Z,T),p=$t.get(L,_.length),p.init(Z),_.push(p),ot.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H.setFromProjectionMatrix(ot),tt=this.localClippingEnabled,W=xt.init(this.clippingPlanes,tt),g=Ct.get(L,M.length),g.init(),M.push(g),rt.enabled===!0&&rt.isPresenting===!0){const _t=v.xr.getDepthSensingMesh();_t!==null&&qn(_t,Z,-1/0,v.sortObjects)}qn(L,Z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(O,U),j=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,j&&Ft.addToRenderList(g,L),this.info.render.frame++,W===!0&&xt.beginShadows();const nt=p.state.shadowsArray;Tt.render(nt,L,Z),W===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=g.opaque,K=g.transmissive;if(p.setupLights(),Z.isArrayCamera){const _t=Z.cameras;if(K.length>0)for(let Rt=0,It=_t.length;Rt<It;Rt++){const Dt=_t[Rt];li(it,K,L,Dt)}j&&Ft.render(L);for(let Rt=0,It=_t.length;Rt<It;Rt++){const Dt=_t[Rt];te(g,L,Dt,Dt.viewport)}}else K.length>0&&li(it,K,L,Z),j&&Ft.render(L),te(g,L,Z);T!==null&&b===0&&(N.updateMultisampleRenderTarget(T),N.updateRenderTargetMipmap(T)),L.isScene===!0&&L.onAfterRender(v,L,Z),ie.resetDefaultState(),y=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],W===!0&&xt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function qn(L,Z,nt,it){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)nt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||H.intersectsSprite(L)){it&&at.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ot);const Rt=lt.update(L),It=L.material;It.visible&&g.push(L,Rt,It,nt,at.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||H.intersectsObject(L))){const Rt=lt.update(L),It=L.material;if(it&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),at.copy(L.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),at.copy(Rt.boundingSphere.center)),at.applyMatrix4(L.matrixWorld).applyMatrix4(ot)),Array.isArray(It)){const Dt=Rt.groups;for(let Vt=0,Gt=Dt.length;Vt<Gt;Vt++){const Bt=Dt[Vt],Qt=It[Bt.materialIndex];Qt&&Qt.visible&&g.push(L,Rt,Qt,nt,at.z,Bt)}}else It.visible&&g.push(L,Rt,It,nt,at.z,null)}}const _t=L.children;for(let Rt=0,It=_t.length;Rt<It;Rt++)qn(_t[Rt],Z,nt,it)}function te(L,Z,nt,it){const K=L.opaque,_t=L.transmissive,Rt=L.transparent;p.setupLightsView(nt),W===!0&&xt.setGlobalState(v.clippingPlanes,nt),it&&gt.viewport(C.copy(it)),K.length>0&&De(K,Z,nt),_t.length>0&&De(_t,Z,nt),Rt.length>0&&De(Rt,Z,nt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function li(L,Z,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new Pi(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Qs:Wn,minFilter:En,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const _t=p.state.transmissionRenderTarget[it.id],Rt=it.viewport||C;_t.setSize(Rt.z*v.transmissionResolutionScale,Rt.w*v.transmissionResolutionScale);const It=v.getRenderTarget();v.setRenderTarget(_t),v.getClearColor(k),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),j&&Ft.render(nt);const Dt=v.toneMapping;v.toneMapping=oi;const Vt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),W===!0&&xt.setGlobalState(v.clippingPlanes,it),De(L,nt,it),N.updateMultisampleRenderTarget(_t),N.updateRenderTargetMipmap(_t),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Bt=0,Qt=Z.length;Bt<Qt;Bt++){const re=Z[Bt],Me=re.object,ve=re.geometry,ee=re.material,Ht=re.group;if(ee.side===ye&&Me.layers.test(it.layers)){const Re=ee.side;ee.side=Fe,ee.needsUpdate=!0,de(Me,nt,it,ve,ee,Ht),ee.side=Re,ee.needsUpdate=!0,Gt=!0}}Gt===!0&&(N.updateMultisampleRenderTarget(_t),N.updateRenderTargetMipmap(_t))}v.setRenderTarget(It),v.setClearColor(k,G),Vt!==void 0&&(it.viewport=Vt),v.toneMapping=Dt}function De(L,Z,nt){const it=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,_t=L.length;K<_t;K++){const Rt=L[K],It=Rt.object,Dt=Rt.geometry,Vt=it===null?Rt.material:it,Gt=Rt.group;It.layers.test(nt.layers)&&de(It,Z,nt,Dt,Vt,Gt)}}function de(L,Z,nt,it,K,_t){L.onBeforeRender(v,Z,nt,it,K,_t),L.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(v,Z,nt,it,L,_t),K.transparent===!0&&K.side===ye&&K.forceSinglePass===!1?(K.side=Fe,K.needsUpdate=!0,v.renderBufferDirect(nt,Z,it,K,L,_t),K.side=Gn,K.needsUpdate=!0,v.renderBufferDirect(nt,Z,it,K,L,_t),K.side=ye):v.renderBufferDirect(nt,Z,it,K,L,_t),L.onAfterRender(v,Z,nt,it,K,_t)}function nn(L,Z,nt){Z.isScene!==!0&&(Z=et);const it=vt.get(L),K=p.state.lights,_t=p.state.shadowsArray,Rt=K.state.version,It=Ut.getParameters(L,K.state,_t,Z,nt),Dt=Ut.getProgramCacheKey(It);let Vt=it.programs;it.environment=L.isMeshStandardMaterial?Z.environment:null,it.fog=Z.fog,it.envMap=(L.isMeshStandardMaterial?Q:R).get(L.envMap||it.environment),it.envMapRotation=it.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,Vt===void 0&&(L.addEventListener("dispose",Pt),Vt=new Map,it.programs=Vt);let Gt=Vt.get(Dt);if(Gt!==void 0){if(it.currentProgram===Gt&&it.lightsStateVersion===Rt)return Pn(L,It),Gt}else It.uniforms=Ut.getUniforms(L),L.onBeforeCompile(It,v),Gt=Ut.acquireProgram(It,Dt),Vt.set(Dt,Gt),it.uniforms=It.uniforms;const Bt=it.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Bt.clippingPlanes=xt.uniform),Pn(L,It),it.needsLights=nr(L),it.lightsStateVersion=Rt,it.needsLights&&(Bt.ambientLightColor.value=K.state.ambient,Bt.lightProbe.value=K.state.probe,Bt.directionalLights.value=K.state.directional,Bt.directionalLightShadows.value=K.state.directionalShadow,Bt.spotLights.value=K.state.spot,Bt.spotLightShadows.value=K.state.spotShadow,Bt.rectAreaLights.value=K.state.rectArea,Bt.ltc_1.value=K.state.rectAreaLTC1,Bt.ltc_2.value=K.state.rectAreaLTC2,Bt.pointLights.value=K.state.point,Bt.pointLightShadows.value=K.state.pointShadow,Bt.hemisphereLights.value=K.state.hemi,Bt.directionalShadowMap.value=K.state.directionalShadowMap,Bt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Bt.spotShadowMap.value=K.state.spotShadowMap,Bt.spotLightMatrix.value=K.state.spotLightMatrix,Bt.spotLightMap.value=K.state.spotLightMap,Bt.pointShadowMap.value=K.state.pointShadowMap,Bt.pointShadowMatrix.value=K.state.pointShadowMatrix),it.currentProgram=Gt,it.uniformsList=null,Gt}function Sn(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=kr.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Pn(L,Z){const nt=vt.get(L);nt.outputColorSpace=Z.outputColorSpace,nt.batching=Z.batching,nt.batchingColor=Z.batchingColor,nt.instancing=Z.instancing,nt.instancingColor=Z.instancingColor,nt.instancingMorph=Z.instancingMorph,nt.skinning=Z.skinning,nt.morphTargets=Z.morphTargets,nt.morphNormals=Z.morphNormals,nt.morphColors=Z.morphColors,nt.morphTargetsCount=Z.morphTargetsCount,nt.numClippingPlanes=Z.numClippingPlanes,nt.numIntersection=Z.numClipIntersection,nt.vertexAlphas=Z.vertexAlphas,nt.vertexTangents=Z.vertexTangents,nt.toneMapping=Z.toneMapping}function Ui(L,Z,nt,it,K){Z.isScene!==!0&&(Z=et),N.resetTextureUnits();const _t=Z.fog,Rt=it.isMeshStandardMaterial?Z.environment:null,It=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ys,Dt=(it.isMeshStandardMaterial?Q:R).get(it.envMap||Rt),Vt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Gt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Bt=!!nt.morphAttributes.position,Qt=!!nt.morphAttributes.normal,re=!!nt.morphAttributes.color;let Me=oi;it.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Me=v.toneMapping);const ve=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ee=ve!==void 0?ve.length:0,Ht=vt.get(it),Re=p.state.lights;if(W===!0&&(tt===!0||L!==S)){const Oe=L===S&&it.id===y;xt.setState(it,L,Oe)}let oe=!1;it.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Re.state.version||Ht.outputColorSpace!==It||K.isBatchedMesh&&Ht.batching===!1||!K.isBatchedMesh&&Ht.batching===!0||K.isBatchedMesh&&Ht.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ht.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ht.instancing===!1||!K.isInstancedMesh&&Ht.instancing===!0||K.isSkinnedMesh&&Ht.skinning===!1||!K.isSkinnedMesh&&Ht.skinning===!0||K.isInstancedMesh&&Ht.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ht.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ht.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ht.instancingMorph===!1&&K.morphTexture!==null||Ht.envMap!==Dt||it.fog===!0&&Ht.fog!==_t||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==xt.numPlanes||Ht.numIntersection!==xt.numIntersection)||Ht.vertexAlphas!==Vt||Ht.vertexTangents!==Gt||Ht.morphTargets!==Bt||Ht.morphNormals!==Qt||Ht.morphColors!==re||Ht.toneMapping!==Me||Ht.morphTargetsCount!==ee)&&(oe=!0):(oe=!0,Ht.__version=it.version);let dn=Ht.currentProgram;oe===!0&&(dn=nn(it,Z,K));let Oi=!1,Ye=!1,Es=!1;const me=dn.getUniforms(),sn=Ht.uniforms;if(gt.useProgram(dn.program)&&(Oi=!0,Ye=!0,Es=!0),it.id!==y&&(y=it.id,Ye=!0),Oi||S!==L){gt.buffers.depth.getReversed()?(J.copy(L.projectionMatrix),Ou(J),zu(J),me.setValue(D,"projectionMatrix",J)):me.setValue(D,"projectionMatrix",L.projectionMatrix),me.setValue(D,"viewMatrix",L.matrixWorldInverse);const Xe=me.map.cameraPosition;Xe!==void 0&&Xe.setValue(D,dt.setFromMatrixPosition(L.matrixWorld)),yt.logarithmicDepthBuffer&&me.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&me.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Ye=!0,Es=!0)}if(K.isSkinnedMesh){me.setOptional(D,K,"bindMatrix"),me.setOptional(D,K,"bindMatrixInverse");const Oe=K.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),me.setValue(D,"boneTexture",Oe.boneTexture,N))}K.isBatchedMesh&&(me.setOptional(D,K,"batchingTexture"),me.setValue(D,"batchingTexture",K._matricesTexture,N),me.setOptional(D,K,"batchingIdTexture"),me.setValue(D,"batchingIdTexture",K._indirectTexture,N),me.setOptional(D,K,"batchingColorTexture"),K._colorsTexture!==null&&me.setValue(D,"batchingColorTexture",K._colorsTexture,N));const rn=nt.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&kt.update(K,nt,dn),(Ye||Ht.receiveShadow!==K.receiveShadow)&&(Ht.receiveShadow=K.receiveShadow,me.setValue(D,"receiveShadow",K.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(sn.envMap.value=Dt,sn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&Z.environment!==null&&(sn.envMapIntensity.value=Z.environmentIntensity),Ye&&(me.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&Ni(sn,Es),_t&&it.fog===!0&&bt.refreshFogUniforms(sn,_t),bt.refreshMaterialUniforms(sn,it,F,A,p.state.transmissionRenderTarget[L.id]),kr.upload(D,Sn(Ht),sn,N)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(kr.upload(D,Sn(Ht),sn,N),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&me.setValue(D,"center",K.center),me.setValue(D,"modelViewMatrix",K.modelViewMatrix),me.setValue(D,"normalMatrix",K.normalMatrix),me.setValue(D,"modelMatrix",K.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const Oe=it.uniformsGroups;for(let Xe=0,io=Oe.length;Xe<io;Xe++){const hi=Oe[Xe];q.update(hi,dn),q.bind(hi,dn)}}return dn}function Ni(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function nr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(L,Z,nt){vt.get(L.texture).__webglTexture=Z,vt.get(L.depthTexture).__webglTexture=nt;const it=vt.get(L);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Z){const nt=vt.get(L);nt.__webglFramebuffer=Z,nt.__useDefaultFramebuffer=Z===void 0};const wn=D.createFramebuffer();this.setRenderTarget=function(L,Z=0,nt=0){T=L,E=Z,b=nt;let it=!0,K=null,_t=!1,Rt=!1;if(L){const Dt=vt.get(L);if(Dt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(D.FRAMEBUFFER,null),it=!1;else if(Dt.__webglFramebuffer===void 0)N.setupRenderTarget(L);else if(Dt.__hasExternalTextures)N.rebindTextures(L,vt.get(L.texture).__webglTexture,vt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Bt=L.depthTexture;if(Dt.__boundDepthTexture!==Bt){if(Bt!==null&&vt.has(Bt)&&(L.width!==Bt.image.width||L.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(L)}}const Vt=L.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Rt=!0);const Gt=vt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Gt[Z])?K=Gt[Z][nt]:K=Gt[Z],_t=!0):L.samples>0&&N.useMultisampledRTT(L)===!1?K=vt.get(L).__webglMultisampledFramebuffer:Array.isArray(Gt)?K=Gt[nt]:K=Gt,C.copy(L.viewport),z.copy(L.scissor),V=L.scissorTest}else C.copy(P).multiplyScalar(F).floor(),z.copy(B).multiplyScalar(F).floor(),V=$;if(nt!==0&&(K=wn),gt.bindFramebuffer(D.FRAMEBUFFER,K)&&it&&gt.drawBuffers(L,K),gt.viewport(C),gt.scissor(z),gt.setScissorTest(V),_t){const Dt=vt.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Dt.__webglTexture,nt)}else if(Rt){const Dt=vt.get(L.texture),Vt=Z;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.__webglTexture,nt,Vt)}else if(L!==null&&nt!==0){const Dt=vt.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,nt)}y=-1},this.readRenderTargetPixels=function(L,Z,nt,it,K,_t,Rt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=vt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(It=It[Rt]),It){gt.bindFramebuffer(D.FRAMEBUFFER,It);try{const Dt=L.texture,Vt=Dt.format,Gt=Dt.type;if(!yt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-it&&nt>=0&&nt<=L.height-K&&D.readPixels(Z,nt,it,K,Xt.convert(Vt),Xt.convert(Gt),_t)}finally{const Dt=T!==null?vt.get(T).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(L,Z,nt,it,K,_t,Rt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=vt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(It=It[Rt]),It){const Dt=L.texture,Vt=Dt.format,Gt=Dt.type;if(!yt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=L.width-it&&nt>=0&&nt<=L.height-K){gt.bindFramebuffer(D.FRAMEBUFFER,It);const Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,_t.byteLength,D.STREAM_READ),D.readPixels(Z,nt,it,K,Xt.convert(Vt),Xt.convert(Gt),0);const Qt=T!==null?vt.get(T).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Qt);const re=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Fu(D,re,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_t),D.deleteBuffer(Bt),D.deleteSync(re),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,nt=0){L.isTexture!==!0&&(os("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1]);const it=Math.pow(2,-nt),K=Math.floor(L.image.width*it),_t=Math.floor(L.image.height*it),Rt=Z!==null?Z.x:0,It=Z!==null?Z.y:0;N.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,nt,0,0,Rt,It,K,_t),gt.unbindTexture()};const Fi=D.createFramebuffer(),no=D.createFramebuffer();this.copyTextureToTexture=function(L,Z,nt=null,it=null,K=0,_t=null){L.isTexture!==!0&&(os("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,L=arguments[1],Z=arguments[2],_t=arguments[3]||0,nt=null),_t===null&&(K!==0?(os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=K,K=0):_t=0);let Rt,It,Dt,Vt,Gt,Bt,Qt,re,Me;const ve=L.isCompressedTexture?L.mipmaps[_t]:L.image;if(nt!==null)Rt=nt.max.x-nt.min.x,It=nt.max.y-nt.min.y,Dt=nt.isBox3?nt.max.z-nt.min.z:1,Vt=nt.min.x,Gt=nt.min.y,Bt=nt.isBox3?nt.min.z:0;else{const rn=Math.pow(2,-K);Rt=Math.floor(ve.width*rn),It=Math.floor(ve.height*rn),L.isDataArrayTexture?Dt=ve.depth:L.isData3DTexture?Dt=Math.floor(ve.depth*rn):Dt=1,Vt=0,Gt=0,Bt=0}it!==null?(Qt=it.x,re=it.y,Me=it.z):(Qt=0,re=0,Me=0);const ee=Xt.convert(Z.format),Ht=Xt.convert(Z.type);let Re;Z.isData3DTexture?(N.setTexture3D(Z,0),Re=D.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(N.setTexture2DArray(Z,0),Re=D.TEXTURE_2D_ARRAY):(N.setTexture2D(Z,0),Re=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Z.unpackAlignment);const oe=D.getParameter(D.UNPACK_ROW_LENGTH),dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Oi=D.getParameter(D.UNPACK_SKIP_PIXELS),Ye=D.getParameter(D.UNPACK_SKIP_ROWS),Es=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ve.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bt);const me=L.isDataArrayTexture||L.isData3DTexture,sn=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){const rn=vt.get(L),Oe=vt.get(Z),Xe=vt.get(rn.__renderTarget),io=vt.get(Oe.__renderTarget);gt.bindFramebuffer(D.READ_FRAMEBUFFER,Xe.__webglFramebuffer),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,io.__webglFramebuffer);for(let hi=0;hi<Dt;hi++)me&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(L).__webglTexture,K,Bt+hi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(Z).__webglTexture,_t,Me+hi)),D.blitFramebuffer(Vt,Gt,Rt,It,Qt,re,Rt,It,D.DEPTH_BUFFER_BIT,D.NEAREST);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||vt.has(L)){const rn=vt.get(L),Oe=vt.get(Z);gt.bindFramebuffer(D.READ_FRAMEBUFFER,Fi),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,no);for(let Xe=0;Xe<Dt;Xe++)me?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,K,Bt+Xe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,K),sn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.__webglTexture,_t,Me+Xe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Oe.__webglTexture,_t),K!==0?D.blitFramebuffer(Vt,Gt,Rt,It,Qt,re,Rt,It,D.COLOR_BUFFER_BIT,D.NEAREST):sn?D.copyTexSubImage3D(Re,_t,Qt,re,Me+Xe,Vt,Gt,Rt,It):D.copyTexSubImage2D(Re,_t,Qt,re,Vt,Gt,Rt,It);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else sn?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(Re,_t,Qt,re,Me,Rt,It,Dt,ee,Ht,ve.data):Z.isCompressedArrayTexture?D.compressedTexSubImage3D(Re,_t,Qt,re,Me,Rt,It,Dt,ee,ve.data):D.texSubImage3D(Re,_t,Qt,re,Me,Rt,It,Dt,ee,Ht,ve):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_t,Qt,re,Rt,It,ee,Ht,ve.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_t,Qt,re,ve.width,ve.height,ee,ve.data):D.texSubImage2D(D.TEXTURE_2D,_t,Qt,re,Rt,It,ee,Ht,ve);D.pixelStorei(D.UNPACK_ROW_LENGTH,oe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Oi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ye),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Es),_t===0&&Z.generateMipmaps&&D.generateMipmap(Re),gt.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,nt=null,it=null,K=0){return L.isTexture!==!0&&(os("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,L=arguments[2],Z=arguments[3],K=arguments[4]||0),os('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Z,nt,it,K)},this.initRenderTarget=function(L){vt.get(L).__webglFramebuffer===void 0&&N.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?N.setTextureCube(L,0):L.isData3DTexture?N.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?N.setTexture2DArray(L,0):N.setTexture2D(L,0),gt.unbindTexture()},this.resetState=function(){E=0,b=0,T=null,gt.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class Og extends lh{constructor(){super();const t=new Ge;t.deleteAttribute("uv");const e=new xe({side:Fe}),n=new xe,s=new Zf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Yt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Yt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Yt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Yt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Yt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Yt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Yt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new Yt(t,ts(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new Yt(t,ts(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const m=new Yt(t,ts(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const x=new Yt(t,ts(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const g=new Yt(t,ts(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const p=new Yt(t,ts(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ts(i){const t=new Bn;return t.color.setScalar(i),t}const Yr=.025,Rr=.84,zg=1.16,es=.6,wi=.14,xi=.06,pl=2.4,Bg=[{y:1.58,h:1.3}],kg=[{y:2.32,h:1},{y:1.04,h:1}],cn=(i,t,e=.02)=>Math.abs(i-t)<e,as=i=>i.a[1]===i.b[1]?"x":"z",Je=(i,t)=>i==="x"?t[0]:t[1],ei=(i,t)=>i==="x"?t[1]:t[0],Os=i=>i+2*Yr,zo=(i,t)=>Math.max(0,Math.floor((i+wi)/(Os(t)+wi)));function Hg(i){const t=[],e=[],n=[];for(const s of i.rooms){const r=s.exhibits??[];if(!r.length)continue;const o=Vg(i,s,r,t);o.error&&e.push(o.error),o.note&&n.push(o.note)}if(e.length)throw new Error(`some rooms have more exhibits than their walls can hold. ${e.join(" ")}`);return t}function Vg(i,t,e,n){const s=Gg(i,t),r=s.map(b=>b.hi-b.lo),o=r.reduce((b,T)=>b+T,0),a=(b,T)=>r.reduce((y,S)=>y+zo(S,b),0)>=T,c=e.length;let l=Bg,h=c,u=Rr;if(!a(Rr,c)){if(a(es,c))u=es;else if(l=kg,h=Math.ceil(c/2),a(Rr,h)||(u=es),!a(es,h)){const b=2*r.reduce((T,y)=>T+zo(y,es),0);return{error:`Room ${t.id} (${t.name}) has ${c} exhibits; it holds at most ${b}.`}}}let f=o/h,d=0;f>pl&&(f=pl,d=(o-h*f)/2);const m=b=>d+f*(b+.5),x=Math.min(zg,Math.max(u,f-.2)),g=[];let p=0;for(const b of r)g.push(p),p+=b;const M=r.map(()=>0);for(let b=0;b<h;b++){const T=m(b);let y=g.findIndex((S,C)=>T>=S&&T<S+r[C]);y<0&&(y=r.length-1),M[y]++}const _=r.map(b=>zo(b,u));let v=0;for(let b=0;b<M.length;b++)M[b]+=v,v=Math.max(0,M[b]-_[b]),M[b]-=v;for(let b=M.length-1;b>=0&&v>0;b--){const T=Math.min(_[b]-M[b],v);M[b]+=T,v-=T}let w=0,E=!1;return s.forEach((b,T)=>{const y=M[T];if(!y)return;const S=r[T];let C=x;const z=[];if(y*Os(C)+wi*(y-1)>S){C=Math.max(es,(S-wi*(y-1))/y-2*Yr),E=!0;const k=Os(C)+wi,G=(S-(k*y-wi))/2+Os(C)/2;for(let X=0;X<y;X++)z.push(G+X*k)}else{const k=Math.max(Math.min(f,S/y),Os(C)+wi);for(let G=0;G<y;G++)z.push(S/2+(G-(y-1)/2)*k)}for(let k=0;k<y;k++){const G=b.dir>0?b.lo+z[k]:b.hi-z[k],X=Math.min(l.length,c-(w+k)*l.length);l.forEach((A,F)=>{if(X===1&&l.length>1&&F===0)A=l[1];else if(F>=X)return;const O=(w+k)*l.length+F;n.push({id:e[O],room:t.id,wing:t.wing,order:O+1,of:c,wall:b.wall.id,facing:b.facing,along:G,w:C,y:A.y,h:A.h,row:l.length>1?l.indexOf(A):0})})}w+=y}),l.length>1?{note:`${t.id}: ${c} exhibits in two rows`}:E||u<Rr?{note:`${t.id}: ${c} exhibits, narrowed`}:{}}function Gg(i,t){const e=i.S,[n,s,r,o]=t.rect,a=2*(r+o)*e,c=(f,d)=>{if(f==="x"&&cn(d,s))return{t:m=>m-n*e,dir:1,facing:[0,1]};if(f==="z"&&cn(d,n+r))return{t:m=>(r-s)*e+m,dir:1,facing:[-1,0]};if(f==="x"&&cn(d,s+o))return{t:m=>(2*r+o+n)*e-m,dir:-1,facing:[0,-1]};if(f==="z"&&cn(d,n))return{t:m=>(2*r+2*o+s)*e-m,dir:-1,facing:[1,0]}};let l=0;const h=t.entry_door?i.doorById.get(t.entry_door):void 0;if(h){const f=h.wall_axis==="x"?"x":"z",d=c(f,ei(f,h.centre));d&&(l=d.t(Je(f,h.centre)*e)+h.width*e/2)}const u=[];for(const f of i.level.walls){const d=as(f),m=c(d,ei(d,f.a));if(!m)continue;const[x,g]=d==="x"?[n*e,(n+r)*e]:[s*e,(s+o)*e],[p,M]=[Je(d,f.a)*e,Je(d,f.b)*e];if(Math.min(g,Math.max(p,M))-Math.max(x,Math.min(p,M))<.3)continue;const _=d==="x"?m.facing[1]:m.facing[0];for(const[v,w]of Wg(i,f,_)){const E=Math.max(v,x),b=Math.min(w,g);if(b-E<.3)continue;const T=m.t(m.dir>0?E:b);u.push({wall:f,facing:m.facing,lo:E,hi:b,dir:m.dir,t:((T-l)%a+a)%a})}}return u.sort((f,d)=>f.t-d.t)}function Wg(i,t,e){const n=i.S,s=i.level,r=as(t),o=ei(r,t.a);let[a,c]=[Je(r,t.a),Je(r,t.b)],[l,h]=t.ends;a>c&&([a,c]=[c,a],[l,h]=[h,l]);const u=(d,m)=>{if(m==="jamb"){const p=s.doors.find(_=>{if((_.wall_axis==="x"?"x":"z")!==r)return!1;const v=Je(r,_.centre);return cn(ei(r,_.centre),o)&&(cn(v-_.width/2,d)||cn(v+_.width/2,d))});if(!p)return .13+xi;const M=p.kind==="archway"||p.kind==="entrance"?.2:.13;return(p.wall_height-p.opening_height>M+.02?M:0)+xi}const x=s.walls.find(p=>{if(p===t||as(p)===r)return!1;const M=as(p);if(!cn(ei(M,p.a),d))return!1;const _=Math.min(Je(M,p.a),Je(M,p.b)),v=Math.max(Je(M,p.a),Je(M,p.b)),w=o+e*.3;return o>=_-.02&&o<=v+.02&&w>_&&w<v}),g=s.walls.find(p=>p===t||as(p)!==r||p.thickness<=t.thickness||!cn(ei(r,p.a),o)?!1:cn(Je(r,p.a),d)||cn(Je(r,p.b),d));return Math.max(x?x.thickness/2+.02+xi:xi,g?g.thickness/2+.02+xi:xi)};let f=[[a*n+u(a,l),c*n-u(c,h)]];for(const d of s.walls)if(!(d===t||as(d)===r))for(const[m,x]of[[d.a,d.b],[d.b,d.a]]){if(!cn(ei(r,m),o))continue;const g=Je(r,m);if(g<=a+.02||g>=c-.02||Math.sign(ei(r,x)-o)!==e)continue;const p=g*n,M=d.thickness/2+.02+xi;f=f.flatMap(([_,v])=>{if(p+M<=_||p-M>=v)return[[_,v]];const w=[];return p-M>_&&w.push([_,p-M]),p+M<v&&w.push([p+M,v]),w})}return f.filter(([d,m])=>m-d>.3)}class Xg{constructor(t,e){this.level=t,this.collection=e,this.S=t.recommended_world_scale||1.5;for(const s of t.spaces)this.spaceById.set(s.id,s);for(const s of t.outdoor)this.outdoorById.set(s.id,s);for(const s of t.wings)this.wingById.set(s.id,s);for(const s of t.doors)this.doorById.set(s.id,s);for(const s of t.walls)this.wallById.set(s.id,s);this.rooms=t.navigation.room_order.map(s=>this.spaceById.get(s)).filter(s=>!!s),$g(t,e),this.title=e.title;for(const s of e.levels??[])this.levelName.set(s.value,s.name);e.wings.forEach((s,r)=>{const o=t.wings[r];o.title=s.title,s.rooms.forEach((a,c)=>{const l=this.spaceById.get(o.rooms[c]);l.name=a.title,this.roomTitle.set(l.id,a.title),l.exhibits=a.exhibits.map((h,u)=>{const f=`${l.id}.${u+1}`;return this.itemById.set(f,{id:f,heading:h.heading,body:h.body??"",level:h.level,see_also:h.see_also??[]}),f})})});const n=[];for(const s of this.itemById.values()){const r=s.see_also.filter(o=>this.itemById.has(o));r.length!==s.see_also.length&&n.push(`${s.id} → ${s.see_also.filter(o=>!r.includes(o)).join(", ")}`),s.see_also=r}n.length&&console.warn(`[collection] ${n.length} exhibits link to IDs that do not exist:`,n),this.exhibits=Hg(this);for(const s of this.exhibits)this.exhibitById.set(s.id,s)}S;spaceById=new Map;outdoorById=new Map;wingById=new Map;exhibitById=new Map;itemById=new Map;roomTitle=new Map;doorById=new Map;wallById=new Map;rooms;exhibits;title;levelName=new Map;placeName(t){if(t==="outside")return"Forecourt";const e=this.spaceById.get(t);return e?e.kind==="room"?`${e.id} ${e.name}`:e.name:this.outdoorById.get(t)?.name??t}intro(){const t={exhibits:this.exhibits.length,rooms:this.rooms.length,wings:this.level.wings.length};return(this.collection.intro??"Each of the {wings} wings holds one part of the collection, each room one topic, and each of the {exhibits} exhibits a single idea, printed on the wall.").replace(/\{(exhibits|rooms|wings)\}/g,(n,s)=>String(t[s]))}levelOf(t){const e=this.itemById.get(t)?.level;return e===void 0?"":this.levelName.get(e)??""}wingDeep(t){return this.level.colours.deep[t]??"#6c5a3f"}wingFloor(t){return this.level.colours.floor[t]??"#eee"}spaceAt(t,e){for(const n of this.level.spaces){const[s,r,o,a]=n.rect;if(t>=s&&t<=s+o&&e>=r&&e<=r+a)return n}}outdoorAt(t,e){for(const n of this.level.outdoor){const[s,r,o,a]=n.rect;if(t>=s&&t<=s+o&&e>=r&&e<=r+a)return n}}}function $g(i,t){const e=[],n=i.wings.map(r=>r.rooms.length),s=`${n.length} wings with ${n.join(", ")} rooms`;if(!t||typeof t!="object")throw new Error("The collection file is not a JSON object.");if((typeof t.id!="string"||!/^[a-z0-9][a-z0-9-]*$/.test(t.id))&&e.push('"id" must be lower-case letters, digits and hyphens.'),(typeof t.title!="string"||!t.title.trim())&&e.push('"title" is missing.'),t.intro!==void 0&&typeof t.intro!="string"&&e.push('"intro" must be text.'),t.codeLanguage!==void 0&&typeof t.codeLanguage!="string"&&e.push('"codeLanguage" must be text, such as "cpp".'),Array.isArray(t.wings)?(t.wings.length!==n.length&&e.push(`The building has ${n.length} wings; the collection has ${t.wings.length}.`),t.wings.slice(0,n.length).forEach((r,o)=>{const a=`Wing ${o+1}`;if((typeof r?.title!="string"||!r.title.trim())&&e.push(`${a} has no title.`),!Array.isArray(r?.rooms))return void e.push(`${a} has no "rooms".`);r.rooms.length!==n[o]&&e.push(`${a} needs ${n[o]} rooms; the collection has ${r.rooms.length}.`),r.rooms.forEach((c,l)=>{const h=`Room ${o+1}.${l+1}`;if((typeof c?.title!="string"||!c.title.trim())&&e.push(`${h} has no title.`),!Array.isArray(c?.exhibits)||c.exhibits.length===0)return void e.push(`${h} has no exhibits.`);c.exhibits.forEach((u,f)=>{(typeof u?.heading!="string"||!u.heading.trim())&&e.push(`Exhibit ${o+1}.${l+1}.${f+1} has no heading.`),u?.see_also!==void 0&&!Array.isArray(u.see_also)&&e.push(`Exhibit ${o+1}.${l+1}.${f+1}: "see_also" must be a list of IDs.`)})})})):e.push(`"wings" is missing: the building needs ${s}.`),e.length){const r=e.slice(0,6).join(" "),o=e.length>6?` (and ${e.length-6} more problems)`:"";throw new Error(`the collection does not fit the building, which has ${s}. ${r}${o}`)}}function qg(){const i=new URLSearchParams(location.search).get("collection")??"";return/^[a-z0-9][a-z0-9-]*$/.test(i)?i:"cpp23"}async function Yg(i){let t=0;const e=async r=>{const o=await fetch(r);if(!o.ok)throw new Error(`could not load ${r} (HTTP ${o.status})`);const a=await o.json();return i(++t/2),a},[n,s]=await Promise.all([e("data/building.json"),e(`collections/${qg()}.json`)]);return new Xg(n,s)}function za(i){return i.replace(/`([^`]*)`/g,"$1").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1")}class Zg{colliders=[];grid=new Map;cell=4;bounds={x0:-1/0,z0:-1/0,x1:1/0,z1:1/0};add(t){this.colliders.push(t);const[e,n,s,r]=Kg(t);for(let o=Math.floor(e/this.cell);o<=Math.floor(s/this.cell);o++)for(let a=Math.floor(n/this.cell);a<=Math.floor(r/this.cell);a++){const c=`${o},${a}`;let l=this.grid.get(c);l||this.grid.set(c,l=[]),l.push(t)}}box(t,e,n,s){this.add({kind:"box",x0:Math.min(t,n),z0:Math.min(e,s),x1:Math.max(t,n),z1:Math.max(e,s)})}circle(t,e,n){this.add({kind:"circle",x:t,z:e,r:n})}resolve(t,e,n){for(let s=0;s<4;s++){let r=!1;const o=new Set;for(let a=Math.floor((t-n)/this.cell);a<=Math.floor((t+n)/this.cell);a++)for(let c=Math.floor((e-n)/this.cell);c<=Math.floor((e+n)/this.cell);c++){const l=this.grid.get(`${a},${c}`);if(l)for(const h of l){if(o.has(h))continue;o.add(h);const u=Jg(h,t,e,n);u&&(t=u[0],e=u[1],r=!0)}}if(!r)break}return t=Math.min(Math.max(t,this.bounds.x0+n),this.bounds.x1-n),e=Math.min(Math.max(e,this.bounds.z0+n),this.bounds.z1-n),[t,e]}free(t,e,n){const[s,r]=this.resolve(t,e,n);return Math.hypot(s-t,r-e)<1e-4}}function Kg(i){switch(i.kind){case"box":return[i.x0,i.z0,i.x1,i.z1];case"circle":return[i.x-i.r,i.z-i.r,i.x+i.r,i.z+i.r];case"ellipse":return[i.x-i.rx,i.z-i.rz,i.x+i.rx,i.z+i.rz]}}function Jg(i,t,e,n){if(i.kind==="box"){const l=Math.min(Math.max(t,i.x0),i.x1),h=Math.min(Math.max(e,i.z0),i.z1),u=t-l,f=e-h,d=u*u+f*f;if(d>=n*n)return null;if(d>1e-9){const M=Math.sqrt(d);return[l+u/M*n,h+f/M*n]}const m=[[t-i.x0,i.x0-n,e],[i.x1-t,i.x1+n,e]],x=[[e-i.z0,t,i.z0-n],[i.z1-e,t,i.z1+n]];let g=[m[0][1],e],p=m[0][0];return m[1][0]<p&&(p=m[1][0],g=[m[1][1],e]),x[0][0]<p&&(p=x[0][0],g=[t,x[0][2]]),x[1][0]<p&&(g=[t,x[1][2]]),g}if(i.kind==="circle"){const l=t-i.x,h=e-i.z,u=Math.hypot(l,h),f=i.r+n;return u>=f?null:u<1e-6?[i.x+f,e]:[i.x+l/u*f,i.z+h/u*f]}const s=i.rx+n,r=i.rz+n,o=(t-i.x)/s,a=(e-i.z)/r,c=Math.hypot(o,a);return c>=1?null:c<1e-6?[i.x+s,e]:[i.x+o/c*s,i.z+a/c*r]}function Vn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new pe;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=ml(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const m=ml(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function ml(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new hn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}class jg{parts=new Map;add(t,e,n){const s=tx(e,n);let r=this.parts.get(t);r||this.parts.set(t,r=[]),r.push(s)}box(t,e,n,s={}){const r=ex(e,n,s.skip??[]);r&&this.add(t,r,s.tint)}quad(t,e,n,s){const r=new pe,o=[e[0],e[1],e[2],e[0],e[2],e[3]].flatMap(h=>[h.x,h.y,h.z]),a=new I().subVectors(e[1],e[0]).cross(new I().subVectors(e[2],e[0])).normalize(),c=new Array(6).fill(0).flatMap(()=>[a.x,a.y,a.z]),l=[n[0],n[1],n[2],n[0],n[2],n[3]].flat();r.setAttribute("position",new Nt(o,3)),r.setAttribute("normal",new Nt(c,3)),r.setAttribute("uv",new Nt(l,2)),this.add(t,r,s)}build(t,e={}){const n=new ae;for(const[s,r]of this.parts){const o=t[s];if(!o){console.warn("No material for",s);continue}const a=Vn(r,!1);if(!a)continue;a.computeBoundingSphere();const c=new Yt(a,o);c.name=s,c.castShadow=e.cast?e.cast.has(s):!0,c.receiveShadow=e.receive??!0,c.matrixAutoUpdate=!1,n.add(c)}return this.parts.clear(),n}}const Qg=new zt(1,1,1);function tx(i,t){let e=i.index?i.toNonIndexed():i;for(const r of Object.keys(e.attributes))["position","normal","uv","color"].includes(r)||e.deleteAttribute(r);e.attributes.normal||e.computeVertexNormals();const n=e.attributes.position.count;e.attributes.uv||e.setAttribute("uv",new Nt(new Float32Array(n*2),2));const s=t??Qg;if(!e.attributes.color){const r=new Float32Array(n*3);for(let o=0;o<n;o++)r.set([s.r,s.g,s.b],o*3);e.setAttribute("color",new Nt(r,3))}return e.morphAttributes={},e.clearGroups(),e}function ex(i,t,e=[]){const n=[],s=[],r=[],o=(m,x,g,p)=>{if(e.includes(m))return;const[M,_,v,w]=g;for(const E of[M,_,v,M,v,w])n.push(...E),s.push(...x),r.push(...p(E))},[a,c,l]=[i.x,i.y,i.z],[h,u,f]=[t.x,t.y,t.z];if(o("px",[1,0,0],[[h,c,f],[h,c,l],[h,u,l],[h,u,f]],m=>[-m[2],m[1]]),o("nx",[-1,0,0],[[a,c,l],[a,c,f],[a,u,f],[a,u,l]],m=>[m[2],m[1]]),o("py",[0,1,0],[[a,u,f],[h,u,f],[h,u,l],[a,u,l]],m=>[m[0],-m[2]]),o("ny",[0,-1,0],[[a,c,l],[h,c,l],[h,c,f],[a,c,f]],m=>[m[0],m[2]]),o("pz",[0,0,1],[[a,c,f],[h,c,f],[h,u,f],[a,u,f]],m=>[m[0],m[1]]),o("nz",[0,0,-1],[[h,c,l],[a,c,l],[a,u,l],[h,u,l]],m=>[-m[0],m[1]]),!n.length)return null;const d=new pe;return d.setAttribute("position",new Nt(n,3)),d.setAttribute("normal",new Nt(s,3)),d.setAttribute("uv",new Nt(r,2)),d}function Ve(i,t,e){const n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return i}function Ws(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++)e[n*2]=t.getX(n),e[n*2+1]=-t.getZ(n);return i.setAttribute("uv",new Nt(e,2)),i}function we(i,t,e=!1,n=24){const s=new ec(i,n);if(s.rotateX(Math.PI/2),e){const r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,0,-1,0)}else{const r=s.index;for(let a=0;a<r.count;a+=3){const c=r.getX(a+1);r.setX(a+1,r.getX(a+2)),r.setX(a+2,c)}const o=s.attributes.normal;for(let a=0;a<o.count;a++)o.setXYZ(a,0,1,0)}return s.translate(0,t,0),Ws(s)}function qe(i,t,e,n){const s=new Ti;return s.moveTo(i,t),s.lineTo(i+e,t),s.lineTo(i+e,t+n),s.lineTo(i,t+n),s.closePath(),s}function Ds(i,t,e,n,s,r){r=Math.min(r,n/2,s/2),i.moveTo(t+r,e),i.lineTo(t+n-r,e),i.quadraticCurveTo(t+n,e,t+n,e+r),i.lineTo(t+n,e+s-r),i.quadraticCurveTo(t+n,e+s,t+n-r,e+s),i.lineTo(t+r,e+s),i.quadraticCurveTo(t,e+s,t,e+s-r),i.lineTo(t,e+r),i.quadraticCurveTo(t,e,t+r,e)}function nx(i){let t=i>>>0;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)%1e5/1e5)}const oc=new I(0,1,0);function ix(i=1024){const t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d"),n=i/2;let s=7;const r=()=>(s=s*16807%2147483647)/2147483647,o=(x,g,p,M,_,v)=>{e.save(),e.translate(x,g),e.rotate(p);const w=78+r()*22,E=24+r()*16,b=e.createLinearGradient(0,-_,0,_);b.addColorStop(0,`hsl(${w}, ${E}%, ${v+9}%)`),b.addColorStop(.5,`hsl(${w}, ${E}%, ${v+3}%)`),b.addColorStop(1,`hsl(${w+4}, ${E-6}%, ${v-6}%)`),e.fillStyle=b,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(M*.25,-_*1.05,M*.72,-_*.85,M,0),e.bezierCurveTo(M*.7,_*.9,M*.25,_*1,0,0),e.fill(),e.strokeStyle=`hsla(${w-10}, 30%, ${v+16}%, 0.55)`,e.lineWidth=Math.max(1,_*.08),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(M*.5,-_*.08,M*.96,0),e.stroke(),e.lineWidth=Math.max(.6,_*.04);for(let T=1;T<5;T++){const y=T/5.5;for(const S of[-1,1])e.beginPath(),e.moveTo(M*y,0),e.lineTo(M*(y+.12),S*_*.55*Math.sin(Math.PI*(y+.1))),e.stroke()}e.restore()};for(let x=0;x<4;x++){const g=x%2*n,p=Math.floor(x/2)*n;e.save(),e.beginPath(),e.rect(g+2,p+2,n-4,n-4),e.clip();const M=[];let _=g+n/2,v=p+4,w=Math.PI/2+(r()-.5)*.3;const E=n/14;for(let S=0;S<12;S++)M.push([_,v]),w+=(r()-.5)*.35,_+=Math.cos(w)*E,v+=Math.sin(w)*E;const b=[];for(let S=1;S<M.length;S++){const[C,z]=M[S],[V,k]=M[S-1],G=Math.atan2(z-k,C-V),X=S/M.length,A=n*(.17+.08*Math.sin(Math.PI*X))*(.85+r()*.3);for(const F of[-1,1]){if(r()<.12)continue;const O=G+F*(.55+r()*.5);b.push([C,z,O,A,A*(.32+r()*.08),r()<.45?0:1])}}const[T,y]=M[M.length-1];b.push([T,y,w,n*.2,n*.07,1]);for(const[S,C,z,V,k,G]of b)G||o(S,C,z,V,k,24+r()*6);e.strokeStyle="#5b4a36",e.lineCap="round";for(let S=1;S<M.length;S++)e.lineWidth=7*(1-S/M.length)+2,e.beginPath(),e.moveTo(M[S-1][0],M[S-1][1]),e.lineTo(M[S][0],M[S][1]),e.stroke();for(const[S,C,z,V,k,G]of b)G&&o(S,C,z,V,k,31+r()*8);e.restore()}const a=e.getImageData(0,0,i,i).data,c=new Uint8Array(a.length);let l=0,h=0,u=0,f=0;for(let x=0;x<a.length;x+=4)a[x+3]>200&&(l+=a[x],h+=a[x+1],u+=a[x+2],f++);const d=[l/f,h/f,u/f];for(let x=0;x<a.length;x+=4){const g=a[x+3],p=g/255;for(let M=0;M<3;M++)c[x+M]=Math.round(a[x+M]*p+d[M]*(1-p));c[x+3]=g}const m=new Kr(c,i,i,ln);return m.colorSpace=ge,m.mipmaps=sx(c,i),m.generateMipmaps=!1,m.minFilter=En,m.magFilter=yn,m.anisotropy=4,m.needsUpdate=!0,m}function sx(i,t){const e=(a,c)=>{let l=0;for(let h=3;h<a.length;h+=4)a[h]*c>=127.5&&l++;return l/(a.length/4)},n=e(i,1),s=[{data:i,width:t,height:t}];let r=i,o=t;for(;o>1;){const a=o/2,c=new Uint8Array(a*a*4);for(let d=0;d<a;d++)for(let m=0;m<a;m++)for(let x=0;x<4;x++){const g=(p,M)=>r[(M*o+p)*4+x];c[(d*a+m)*4+x]=(g(2*m,2*d)+g(2*m+1,2*d)+g(2*m,2*d+1)+g(2*m+1,2*d+1))/4}let l=.5,h=8;for(let d=0;d<18;d++){const m=(l+h)/2;e(c,m)<n?l=m:h=m}const u=(l+h)/2,f=new Uint8Array(c);for(let d=3;d<f.length;d+=4)f[d]=Math.min(255,Math.round(c[d]*u));s.push({data:f,width:a,height:a}),r=c,o=a}return s}function rx(){const i=new xe({map:ix(),vertexColors:!0,roughness:.72,envMapIntensity:.45,alphaTest:.5,alphaToCoverage:!0});return i.name="leaves",i}function gl(i,t,e,n,s,r,o=!1){const a=new I().subVectors(e,t),c=a.length(),l=new un(s,n,c+s*.8,r,1,!o);l.translate(0,c/2,0),l.applyQuaternion(new Mn().setFromUnitVectors(oc,a.normalize())),l.translate(t.x,t.y,t.z),i.add("bark",Ve(l,Math.max(.15,2*Math.PI*n),c))}function xl(i,t,e){const n=Math.abs(i.y)>.95?new I(1,0,0):oc,s=new I().crossVectors(i,n).normalize();return s.applyAxisAngle(i,e),i.clone().applyAxisAngle(s,t).normalize()}function ox(i,t,e,n,s,r){const o=!!r.far,a=new I(t,n+r.trunk+r.crown*.62,e),c=r.crown,l=r.crown*.82,h=w=>Math.hypot((w.x-a.x)/c,(w.y-a.y)/l,(w.z-a.z)/c),u=[],f=[],d=[],m=[],x=new zt,g=new zt().setHSL(.2+s()*.06,.12+s()*.1,.42+s()*.05),p=(w,E)=>{const b=r.sprig*(.75+s()*.5),T=new I().subVectors(w,a).normalize(),y=E.clone().multiplyScalar(.5).add(T).add(new I(0,-.35-s()*.3,0)).normalize(),S=new I().crossVectors(y,new I(s()-.5,s()-.5,s()-.5)).normalize(),C=w.clone().addScaledVector(S,-b/2),z=w.clone().addScaledVector(S,b/2),V=z.clone().addScaledVector(y,b),k=C.clone().addScaledVector(y,b),G=Math.floor(s()*4),X=G%2*.5,A=Math.floor(G/2)*.5,F=[[X+.5,A],[X,A],[X,A+.5],[X+.5,A+.5]],O=$=>new I(($.x-a.x)/c,($.y-a.y)/l+.35,($.z-a.z)/c).normalize(),U=_n.clamp(h(w),0,1),P=.55+.45*U*U;x.copy(g).offsetHSL((s()-.5)*.03,0,(s()-.5)*.08),x.setRGB(x.r*2*P,x.g*2*P,x.b*2*P);const B=[C,z,V,k];for(const $ of[[0,1,2,0,2,3],[0,2,1,0,3,2]])for(const H of $){const W=B[H],tt=O(W);u.push(W.x,W.y,W.z),f.push(tt.x,tt.y,tt.z),d.push(F[H][0],F[H][1]),m.push(x.r,x.g,x.b)}},M=(w,E,b,T,y)=>{const S=o?2:3,C=y===0?5:y===1?4:3,z=y===0?12:y===1?8:y===2?6:4,V=[w.clone()],k=[T],G=E.clone(),X=y===0?T*.55:T*.35;for(let U=1;U<=C;U++){G.add(new I(s()-.5,s()-.5,s()-.5).multiplyScalar(y===0?.12:.35)),G.addScaledVector(oc,y===0?.08:.1).normalize();const P=V[U-1].clone().addScaledVector(G,b/C);if(y>0&&h(P)>1){const B=new I().subVectors(a,P).normalize();G.addScaledVector(B,.6).normalize(),P.copy(V[U-1]).addScaledVector(G,b/C)}V.push(P),k.push(T+(X-T)*(U/C))}if(y<S)for(let U=0;U<C;U++)(k[U]>.012||y<2)&&gl(i,V[U],V[U+1],k[U],k[U+1],z,!0);if(y===0&&gl(i,w.clone().setY(w.y-.05),w.clone().setY(w.y+.45),T*1.55,T,12),y===S){for(let P=0;P<6;P++){const B=.25+.75*(P/5),$=Math.min(C-1,Math.floor(B*C)),H=B*C-$,W=V[$].clone().lerp(V[$+1],H);p(W,G)}return}const A=y===0?6+Math.floor(s()*2):y===1?(o?6:5)+Math.floor(s()*2):5,F=y===0?.55:.25;let O=s()*Math.PI*2;for(let U=0;U<A;U++){const P=F+(1-F)*(U+.5)/A,B=Math.min(C-1,Math.floor(P*C)),$=P*C-B,H=V[B].clone().lerp(V[B+1],$),W=k[B]+(k[B+1]-k[B])*$;O+=2.39996+(s()-.5)*.4;let tt,J;y===0?(tt=xl(G,.6+s()*.45+(1-P)*.5,O),J=c*(.85+s()*.3)*(1.1-.4*P)):(tt=xl(G,.5+s()*.45,O),J=b*(.5+s()*.2)*(1.1-.5*P)),M(H,tt,J,W*(y===0?.62:.6),y+1)}y===0&&M(V[C],G.clone(),c*.9,X,1)},_=new I((s()-.5)*.12,1,(s()-.5)*.12).normalize();M(new I(t,n,e),_,r.trunk+c*.45,r.radius,0);const v=new pe;v.setAttribute("position",new Nt(u,3)),v.setAttribute("normal",new Nt(f,3)),v.setAttribute("uv",new Nt(d,2)),v.setAttribute("color",new Nt(m,3)),i.add("leaves",v)}const _l=["ashlar","plaster","linen","parquet","travertine","marble","walnut","bronze","lawn","gravel","paving","bark","foliage","sandstone","wall_1","wall_2","wall_3","wall_4","wall_5","wall_6","wall_7","wall_8","floor_1","floor_2","floor_3","floor_4","floor_5","floor_6","floor_7","floor_8","ceil_1","ceil_2","ceil_3","ceil_4","ceil_5","ceil_6","ceil_7","ceil_8","cherry","greymarble","oak","rosewood","ebony","verde"],Ba={1:{trim:"cherry",glazing:"cross",bars:"#7a4a2e",pane:.9},2:{trim:"greymarble",glazing:"grid",bars:"#8c949a",pane:.6},3:{trim:"oak",glazing:"oblong",bars:"#9a8462",pane:.55},4:{trim:"rosewood",glazing:"lozenge",bars:"#6e3a35",pane:.9},5:{trim:"ebony",glazing:"cross",bars:"#3a3440",pane:.8},6:{trim:"walnut",glazing:"grid",bars:"#9b7a3c",pane:.75},7:{trim:"verde",glazing:"lozenge",bars:"#4d5f58",pane:.8},8:{trim:"oak",glazing:"oblong",bars:"#5e4a36",pane:.6}},Xs={ashlar:{tex:"ashlar",tile:3.4,color:"#e9e2d6",rough:.92,normal:.9},plaster:{tex:"plaster",tile:3.2,color:"#fbf6ec",rough:.95,normal:.5},ceiling:{tex:"plaster",tile:4,color:"#fffaf2",rough:.97,normal:.3,side:ye},linen:{tex:"linen",tile:1.1,color:"#ffffff",rough:.96,normal:.6,vertexColors:!0},parquet:{tex:"parquet",tile:1.7,color:"#c4b29e",rough:.55,normal:.6,env:.7},travertine:{tex:"travertine",tile:3,color:"#f5eee2",rough:.6,normal:.6,env:.6},marble:{tex:"marble",tile:2.6,rough:.28,normal:.3,env:.9},walnut:{tex:"walnut",tile:1.4,color:"#e0d2c4",rough:.5,normal:.5},bronze:{tex:"bronze",tile:.8,color:"#f3e2c4",rough:.4,metal:.45,normal:.6,env:1.1},lawn:{tex:"lawn",tile:2,color:"#97a081",rough:.97,normal:.8,vertexColors:!0},gravel:{tex:"gravel",tile:1.4,color:"#e6dccb",rough:.95,normal:1},paving:{tex:"paving",tile:3,color:"#ece2d0",rough:.88,normal:.9},bark:{tex:"bark",tile:1,color:"#d8d2c8",rough:.95,normal:1},foliage:{tex:"foliage",tile:.9,color:"#c3cba9",rough:.85,normal:1,vertexColors:!0},sandstone:{tex:"sandstone",tile:2.2,color:"#f2ebe1",rough:.85,normal:.7},frame:{tex:"bronze",tile:.6,color:"#d9c09a",rough:.38,metal:.55,normal:.3,env:1},roof:{tex:"sandstone",tile:3,color:"#a9a39a",rough:.9,normal:.5},cherry:{tex:"cherry",tile:1.4,color:"#eadbd0",rough:.45,normal:.4,env:.7},greymarble:{tex:"greymarble",tile:2.2,rough:.3,normal:.3,env:.9},oak:{tex:"oak",tile:1.4,rough:.6,normal:.5},rosewood:{tex:"rosewood",tile:1.4,color:"#eadbd0",rough:.45,normal:.4,env:.7},ebony:{tex:"ebony",tile:1.2,color:"#d8d0c8",rough:.4,normal:.3,env:.8},verde:{tex:"verde",tile:2,rough:.3,normal:.3,env:.9}},ax={1:[{tile:1.7},{tile:1.8,rough:.55,env:.7},{tile:2.4,normal:1.1,relief:2.2}],2:[{tile:1.2},{tile:2.4,rough:.35,env:.9},{tile:2}],3:[{tile:1.4,normal:.8},{tile:2.2,rough:.6},{tile:1.6}],4:[{tile:1.5},{tile:2.6,rough:.5,env:.7},{tile:2,normal:1.1,relief:2.2}],5:[{tile:1.2},{tile:1.8,rough:.5,env:.7},{tile:2.4}],6:[{tile:2.6,rough:.6,env:.7},{tile:1.8,rough:.35,env:.9},{tile:2.4,normal:1,relief:2}],7:[{tile:1.1},{tile:2.4,rough:.5,env:.7},{tile:2}],8:[{tile:1.1,normal:.8},{tile:1.4,rough:.8,normal:.9},{tile:2.8,color:"#fff1da"}]};for(const[i,[t,e,n]]of Object.entries(ax))Xs[`wall_${i}`]={tex:`wall_${i}`,rough:.92,normal:.6,...t},Xs[`floor_${i}`]={tex:`floor_${i}`,rough:.55,normal:.6,env:.6,...e},Xs[`ceil_${i}`]={tex:`ceil_${i}`,rough:.95,normal:.5,side:ye,...n};const Ah={};function Rh(i){const t=Xs[i];if(!t)return[1,1];const e=Ah[t.tex]??{scale:1,aspect:1},n=t.tile*e.scale;return[n,n*e.aspect]}const zs=.5;async function cx(i,t){const e=new vh,n=Math.min(8,i.capabilities.getMaxAnisotropy());let s=0;const r=_l.length*2,o=(m,x)=>new Promise(g=>{e.load(m,p=>{p.wrapS=p.wrapT=xs,p.anisotropy=n,x&&(p.colorSpace=ge),t(++s/r),g(p)},void 0,()=>{console.warn("Texture missing:",m);const p=new Kr(new Uint8Array(x?[235,228,214,255]:[128,128,255,255]),1,1);p.needsUpdate=!0,t(++s/r),g(p)})});Object.assign(Ah,await fetch("textures/layout.json").then(m=>m.ok?m.json():{}).catch(()=>({})));const a={},c={};await Promise.all(_l.map(async m=>{const[x,g]=await Promise.all([o(`textures/${m}.jpg`,!0),o(`textures/${m}_n.jpg`,!1)]);a[m]=x,c[m]=g}));const l={};for(const[m,x]of Object.entries(Xs)){const g=a[x.tex].clone(),[p,M]=Rh(m);g.repeat.set(1/p,1/M);const _=c[x.tex].clone();_.repeat.copy(g.repeat);const v=new xe({map:g,normalMap:_,normalScale:new ut(x.normal??.6,x.normal??.6),color:new zt(x.color??"#ffffff"),roughness:x.rough,metalness:x.metal??0,envMapIntensity:x.env??.55,vertexColors:!0,side:x.side??Gn});v.name=m,(m==="ceiling"||m.startsWith("ceil_"))&&(v.emissive=new zt("#5c5345"),v.emissiveIntensity=.55,v.emissiveMap=g),x.side===ye&&(v.shadowSide=ye),x.relief&&lx(v,x.relief),l[m]=v}const h=new xe({color:"#e9f1f2",transparent:!0,opacity:.12,roughness:.05,metalness:0,envMapIntensity:1.2,side:ye,depthWrite:!1});l.glass=h;const u=fx(),f=new xe({color:"#5f7d7c",roughness:.08,metalness:.15,envMapIntensity:1.4,normalMap:u,normalScale:new ut(.25,.25)});u.repeat.set(.5,.5),l.water=f;const d=(m,x,g)=>new xe({color:"#000000",emissive:"#fff4e2",emissiveIntensity:g,emissiveMap:hx(m,x),roughness:1});l.laylight=d("grid","#8f7f69",1.05);for(const[m,x]of Object.entries(Ba))l[`ceil_${m}`].emissiveIntensity*=zs,l[`laylight_${m}`]=d(x.glazing,x.bars,1.05*.62);return l.leaves=rx(),l.lamp=new xe({color:"#1c160f",emissive:"#ffe9c4",emissiveIntensity:1.4}),l.coffers=new xe({map:ux(),color:"#fffaf1",roughness:.95,side:ye,envMapIntensity:.6}),l.coffers.shadowSide=ye,{mats:l,textures:a,water:f,glass:h,update(m){u.offset.set(m*.006,m*.004)}}}function lx(i,t){i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        float facing = clamp(dot(normal, nonPerturbedNormal), 0.0, 1.0);
        float lean = dot(normal - nonPerturbedNormal, normalize(vViewPosition));
        float k = pow(facing, ${t.toFixed(2)}) * (1.0 + 0.6 * lean);
        totalEmissiveRadiance *= k;
        diffuseColor.rgb *= mix(1.0, k, 0.6);
      }`)},i.customProgramCacheKey=()=>`relief${t}`}function hx(i,t){const n=document.createElement("canvas");n.width=n.height=256;const s=n.getContext("2d"),r=s.createRadialGradient(256/2,256/2,256*.1,256/2,256/2,256*.75);r.addColorStop(0,"#fffaf1"),r.addColorStop(1,"#e9dfcf"),s.fillStyle=r,s.fillRect(0,0,256,256);for(let c=0;c<1600;c++)s.fillStyle=`rgba(190,178,158,${Math.random()*.07})`,s.fillRect(Math.random()*256,Math.random()*256,2,2);s.strokeStyle=t,s.fillStyle=t;const o=10;s.fillRect(0,0,256,o/2),s.fillRect(0,256-o/2,256,o/2),s.fillRect(0,0,o/2,256),s.fillRect(256-o/2,0,o/2,256),s.lineCap="square",i==="cross"?(s.lineWidth=o*.45,s.beginPath(),s.moveTo(256/2,0),s.lineTo(256/2,256),s.moveTo(0,256/2),s.lineTo(256,256/2),s.stroke()):i==="lozenge"&&(s.lineWidth=o*.4,s.beginPath(),s.moveTo(256/2,0),s.lineTo(256,256/2),s.lineTo(256/2,256),s.lineTo(0,256/2),s.closePath(),s.stroke());const a=new ci(n);return a.colorSpace=ge,a.wrapS=a.wrapT=xs,a.anisotropy=8,a}function ux(){const i=document.createElement("canvas");i.width=2048,i.height=512;const t=i.getContext("2d");t.fillStyle="#efe7d8",t.fillRect(0,0,i.width,i.height);const e=24,n=5,s=i.width/e,r=i.height/n;for(let a=0;a<n;a++)for(let c=0;c<e;c++){const l=c*s,h=a*r,u=9+a*1.5;for(let d=0;d<4;d++){const m=u+d*5;t.fillStyle=`rgba(120,100,75,${.06+d*.04})`,t.fillRect(l+m,h+m,s-2*m,r-2*m)}t.fillStyle="#e6dccb";const f=u+20;t.fillRect(l+f,h+f,s-2*f,r-2*f),t.fillStyle="rgba(180,150,90,0.55)",t.beginPath(),t.arc(l+s/2,h+r/2,Math.min(s,r)*.08,0,Math.PI*2),t.fill()}const o=new ci(i);return o.colorSpace=ge,o.anisotropy=8,o}function fx(){const t=new Uint8Array(262144),e=(s,r)=>{const o=Math.PI*2/256;return Math.sin(s*o*3+Math.sin(r*o*2)*1.5)*.5+Math.sin(r*o*4+s*o*1)*.35+Math.sin((s+r)*o*5)*.2};for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=e(r+1,s)-e(r-1,s),a=e(r,s+1)-e(r,s-1),c=new I(-o*2,-a*2,1).normalize(),l=(s*256+r)*4;t[l]=(c.x*.5+.5)*255,t[l+1]=(c.y*.5+.5)*255,t[l+2]=(c.z*.5+.5)*255,t[l+3]=255}const n=new Kr(t,256,256);return n.wrapS=n.wrapT=xs,n.generateMipmaps=!0,n.minFilter=En,n.needsUpdate=!0,n}function On(i=new I(0,0,0),t=10,e=1,n=0,s=1,r=2,o=3,a=4,c=5,l=6,h=7){const u=t/2,f=[new I(i.x-u,i.y+u,i.z-u),new I(i.x-u,i.y+u,i.z+u),new I(i.x-u,i.y-u,i.z+u),new I(i.x-u,i.y-u,i.z-u),new I(i.x+u,i.y-u,i.z-u),new I(i.x+u,i.y-u,i.z+u),new I(i.x+u,i.y+u,i.z+u),new I(i.x+u,i.y+u,i.z-u)],d=[f[n],f[s],f[r],f[o],f[a],f[c],f[l],f[h]];return--e>=0?[...On(d[0],u,e,n,o,a,h,l,c,r,s),...On(d[1],u,e,n,h,l,s,r,c,a,o),...On(d[2],u,e,n,h,l,s,r,c,a,o),...On(d[3],u,e,r,o,n,s,l,h,a,c),...On(d[4],u,e,r,o,n,s,l,h,a,c),...On(d[5],u,e,a,o,r,c,l,s,n,h),...On(d[6],u,e,a,o,r,c,l,s,n,h),...On(d[7],u,e,l,c,r,s,n,o,a,h)]:d}const Ii=new I(0,1,0);let dx=null;const Cn=()=>dx??={mirror:new xe({color:"#eef0f3",metalness:1,roughness:.04,envMapIntensity:1.8}),silver:new xe({color:"#d4d6da",metalness:1,roughness:.2,envMapIntensity:1.4}),chrome:new xe({color:"#767c85",metalness:1,roughness:.08,envMapIntensity:1.6}),obsidian:new xe({color:"#0d0b10",metalness:0,roughness:.06,envMapIntensity:1.4}),bronze:new xe({color:"#8a6a45",metalness:.85,roughness:.36,envMapIntensity:1.2}),dark:new xe({color:"#4f3d2c",metalness:.75,roughness:.42,envMapIntensity:1}),gilt:new xe({color:"#d2a950",metalness:1,roughness:.24,envMapIntensity:1.5})},Ce=(i,t,e=!0)=>{const n=new Yt(i,t);return n.castShadow=e,n.receiveShadow=!0,n};function to(i,t=0){i.updateMatrixWorld(!0);const e=new $n().setFromObject(i,!0);i.position.y+=t-e.min.y}function px(i,t,e){const n=Math.abs(i.y)>.95?new I(1,0,0):Ii,s=new I().crossVectors(i,n).normalize();return s.applyAxisAngle(i,e),i.clone().applyAxisAngle(s,t).normalize()}function ac(i,t,e,n,s=8){const r=new I().subVectors(t,i),o=r.length(),a=new un(n,e,o,s,1,!1);return a.translate(0,o/2,0),a.applyQuaternion(new Mn().setFromUnitVectors(Ii,r.normalize())),a.translate(i.x,i.y,i.z),a}function eo(i,t,e){const n=[[t*1.6,0],[t*1.6,t*.5],[t*.9,t*.9],[t*.55,t*1.4],[t*.5,i-t*.5],[t*.9,i-t*.2],[t*.9,i],[0,i]].map(([s,r])=>new ut(s,r));return Ce(new si(n,32),e)}function mx(i){const n=i*.95,s=n/27,r=(g,p,M)=>{if(g<0||p<0||M<0||g>=27||p>=27||M>=27)return!1;for(let _=0;_<3;_++){if(+(g%3===1)+ +(p%3===1)+ +(M%3===1)>=2)return!1;g=Math.floor(g/3),p=Math.floor(p/3),M=Math.floor(M/3)}return!0},o=[],a=[],c=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],l=g=>{const[p,M,_]=g;let v,w;return p?[v,w]=[new I(0,1,0),new I(0,0,1)]:M?[v,w]=[new I(0,0,1),new I(1,0,0)]:[v,w]=[new I(1,0,0),new I(0,1,0)],p+M+_>0?[v,w]:[w,v]},h=s/2;for(let g=0;g<27;g++)for(let p=0;p<27;p++)for(let M=0;M<27;M++){if(!r(g,p,M))continue;const _=new I((g+.5)*s-n/2,(p+.5)*s-n/2,(M+.5)*s-n/2);for(const v of c){if(r(g+v[0],p+v[1],M+v[2]))continue;const[w,E]=l(v),b=_.clone().add(new I(...v).multiplyScalar(h)),T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,S])=>b.clone().addScaledVector(w,y*h).addScaledVector(E,S*h));for(const y of[0,1,2,0,2,3])o.push(T[y].x,T[y].y,T[y].z),a.push(...v)}}const u=new pe;u.setAttribute("position",new Nt(o,3)),u.setAttribute("normal",new Nt(a,3)),u.applyQuaternion(new Mn().setFromUnitVectors(new I(1,1,1).normalize(),Ii)),u.rotateY(.3);const f=Cn(),d=new ae,m=Ce(u,f.bronze);d.add(m);const x=Ce(new un(i*.09,i*.06,i*.05,24),f.gilt);return x.position.y=i*.025,to(m,i*.035),d.add(x),{obj:d}}function gx(i){const e=i*1.45/(2*Math.SQRT2),n=[new I(1,1,1),new I(1,-1,-1),new I(-1,1,-1),new I(-1,-1,1)].map(u=>u.multiplyScalar(e)),s=[],r=[],o=u=>{const f=u.reduce((d,m)=>d.add(m),new I).multiplyScalar(.25);for(const[d,m,x]of[[0,1,2],[0,1,3],[0,2,3],[1,2,3]]){let g=[u[d],u[m],u[x]];const p=new I().subVectors(g[1],g[0]).cross(new I().subVectors(g[2],g[0])).normalize(),M=g[0].clone().sub(f);p.dot(M)<0&&(g=[g[0],g[2],g[1]],p.negate());for(const _ of g)s.push(_.x,_.y,_.z),r.push(p.x,p.y,p.z)}},a=(u,f)=>{if(f===0)return o(u);for(let d=0;d<4;d++)a(u.map(m=>m.clone().add(u[d]).multiplyScalar(.5)),f-1)};a(n,4);const c=new pe;c.setAttribute("position",new Nt(s,3)),c.setAttribute("normal",new Nt(r,3)),c.applyQuaternion(new Mn().setFromUnitVectors(new I(1,1,1).normalize(),Ii)),c.rotateY(.5);const l=new ae,h=Ce(c,Cn().gilt);return l.add(h),to(h,.004),{obj:l}}function xx(i){const t=[],e=(s,r,o)=>{if(o===0){t.push(s);return}const a=r.clone().sub(s),c=s.clone().addScaledVector(a,1/3),l=s.clone().addScaledVector(a,2/3),h=s.clone().addScaledVector(a,.5).add(new ut(a.y,-a.x).multiplyScalar(Math.sqrt(3)/6));e(s,c,o-1),e(c,h,o-1),e(h,l,o-1),e(l,r,o-1)},n=[0,1,2].map(s=>new ut(Math.cos(-Math.PI/2+s*2*Math.PI/3),Math.sin(-Math.PI/2+s*2*Math.PI/3)));for(let s=0;s<3;s++)e(n[s],n[(s+1)%3],i);return t}function _x(i,t){const e=[],n=i.length;for(let r=0;r<n;r++){const o=i[r],a=i[(r+1)%n];e.push(o.x,o.y,-t,a.x,a.y,-t,o.x,o.y,t,a.x,a.y,-t,a.x,a.y,t,o.x,o.y,t)}for(const[r,o,a]of Hn.triangulateShape(i,[])){const l=(i[o].x-i[r].x)*(i[a].y-i[r].y)-(i[o].y-i[r].y)*(i[a].x-i[r].x)>0?[i[r],i[o],i[a]]:[i[r],i[a],i[o]];for(const h of l)e.push(h.x,h.y,t);for(const h of[l[0],l[2],l[1]])e.push(h.x,h.y,-t)}const s=new pe;return s.setAttribute("position",new Nt(e,3)),s.computeVertexNormals(),s}function vx(i,t){const e=i*.56,n=4,s=Cn(),r=new ae;for(let l=0;l<=n;l++){const h=e*.995**(n-l),u=xx(l).map(d=>d.multiplyScalar(h)),f=i*(.012+.009*(n-l));r.add(Ce(_x(u,f),(n-l)%2?s.dark:s.gilt))}const o=i*.26;r.position.y=o+e-i*.08;const a=new ae;a.position.y=o,a.rotation.x=-.2,r.position.y-=o,a.add(r),a.rotation.y=t,a.rotation.order="YXZ";const c=new ae;return c.add(eo(o,i*.05,s.dark),a),{obj:c}}function yx(i){const t=[];for(const u of[-1,1])for(const f of[-1,1])t.push(new I(u,f,0),new I(u,0,f),new I(0,u,f));t.forEach(u=>u.normalize());const e=[[6,4],[12,8],[24,16],[48,32]],n=[],s=(u,f,d,m)=>{const x=new fn(f,e[m][0],e[m][1]);if(x.translate(u.x,u.y,u.z),n.push(x),m!==0)for(const g of t)d&&g.dot(d)<-.999||s(u.clone().addScaledVector(g,f*(1+1/3)),f/3,g,m-1)},r=i*.27;s(new I,r,null,3);const o=Vn(n,!1);o.rotateY(Math.PI/8);const a=Cn(),c=Ce(o,a.gilt),l=r*1.5+i*.02;c.position.y=l+r-.003;const h=new ae;return h.add(eo(l,i*.055,a.dark),c),{obj:h}}function Mx(i){const t=[],e=[],n=(a,c,l,h,u,f)=>{const d=a.clone().addScaledVector(c,l);if(t.push(ac(a,d,h,h*.7,u>3?10:6)),u===0){const m=new tc(i*.022,1);m.translate(d.x,d.y,d.z),e.push(m);return}for(let m=0;m<3;m++){const x=px(c,.52,f+m*2*Math.PI/3).lerp(Ii,.12).normalize();n(d,x,l*.7,h*.62,u-1,f+.9)}};n(new I(0,0,0),Ii,i*.5,i*.07,6,.2);const s=Cn(),r=new ae;r.add(Ce(Vn(t.map(a=>a.toNonIndexed()),!1),s.dark)),r.add(Ce(Vn(e.map(a=>a.toNonIndexed()),!1),s.gilt));const o=Ce(new un(i*.07,i*.13,i*.06,20),s.dark);return o.position.y=i*.03,r.add(o),{obj:r}}function Sx(i){const t=i*.95,e=On(new I,1,2),n=new $n().setFromPoints(e),s=n.max.x-n.min.x,r=t/8,o=(t-r)/s,a=e.map(m=>m.clone().sub(n.getCenter(new I)).multiplyScalar(o)),c=r*.2,l=[];for(let m=1;m<a.length;m++)l.push(ac(a[m-1],a[m],c,c,12).toNonIndexed());for(const m of a){const x=new fn(c,12,8);x.translate(m.x,m.y,m.z),l.push(x.toNonIndexed())}const h=Cn(),u=new ae,f=Ce(Vn(l,!1),h.bronze),d=new ae;return d.add(f),d.rotation.y=.45,u.add(d),to(d,.002),{obj:u}}function wx(i){const t=i*.5,e=1e3,n=[];for(let u=0;u<e;u++){const f=u/e*2*Math.PI*2,d=Math.cos(3/2*f);n.push(new I(t*(2+d)*.5*Math.cos(f),t*(2+d)*.5*Math.sin(f),t*.5*Math.sin(3/2*f)))}const s=(u,f,d,m)=>{const x=new Da(u,!0),g=u.length,p=x.computeFrenetFrames(g,!0);return u.map((M,_)=>{const v=m+_/g*d*2*Math.PI;return M.clone().addScaledVector(p.normals[_],f*Math.cos(v)).addScaledVector(p.binormals[_],f*Math.sin(v))})},r=Cn(),o=[r.gilt,r.bronze,r.dark],a=i*.05,c=a*.46,l=new ae;for(let u=0;u<3;u++){const f=s(n,a,17,u*2*Math.PI/3);for(let d=0;d<3;d++){const m=s(f,c,51,d*2*Math.PI/3),x=new nc(new Da(m,!0),1e3,c*.95,5,!0);l.add(Ce(x,o[u],!1))}}const h=new ae;return l.position.y=i*.85,h.add(l),{obj:h,tick:(u,f)=>{l.rotation.y+=u*.12,l.position.y=i*.85+Math.sin(f*.6)*i*.02}}}function bx(i,t){let e=1/0;for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++)e=Math.min(e,i[s].distanceTo(i[r]));const n=[];for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++)i[s].distanceTo(i[r])<e*1.001&&n.push(ac(i[s],i[r],t,t,10).toNonIndexed());for(const s of i){const r=new fn(t*1.7,14,10);r.translate(s.x,s.y,s.z),n.push(r.toNonIndexed())}return Vn(n,!1)}function Ex(i){const t=i*.62,e=t/Math.sqrt(3),n=(1+Math.sqrt(5))/2,s=(_,v,w)=>new I(_,v,w),r=[];for(const _ of[-1,1])for(const v of[-1,1])for(const w of[-1,1])r.push(s(_*e,v*e,w*e));const o=[s(1,1,1),s(1,-1,-1),s(-1,1,-1),s(-1,-1,1)].map(_=>_.multiplyScalar(e)),a=[s(1,0,0),s(-1,0,0),s(0,1,0),s(0,-1,0),s(0,0,1),s(0,0,-1)].map(_=>_.multiplyScalar(e)),c=e/(1+n),l=[];for(const _ of[-1,1])for(const v of[-1,1])l.push(s(0,_*c,v*n*c),s(_*c,v*n*c,0),s(v*n*c,0,_*c));let h=1/0;for(let _=0;_<12;_++)for(let v=_+1;v<12;v++)h=Math.min(h,l[_].distanceTo(l[v]));const u=(_,v)=>l[_].distanceTo(l[v])<h*1.001,f=[];for(let _=0;_<12;_++)for(let v=_+1;v<12;v++)for(let w=v+1;w<12;w++)u(_,v)&&u(v,w)&&u(_,w)&&f.push(l[_].clone().add(l[v]).add(l[w]).divideScalar(3));const d=Cn(),m=[[r,d.obsidian],[o,d.chrome],[a,d.bronze],[l,d.silver],[f,d.gilt]],x=new ae;for(const[_,v]of m){const w=Math.max(.0028,_[0].length()*.022);x.add(Ce(bx(_,w),v,!1))}x.quaternion.setFromUnitVectors(s(1,1,1).normalize(),Ii);const g=i*.3;x.position.y=g+t-.004;const p=new ae;p.add(eo(g,i*.06,d.dark),x);const M=new ae;return M.add(p),{obj:M,tick:_=>p.rotation.y+=_*.05}}function Tx(i){const e=6*Math.PI,s=i*.52/Math.exp(.1759*e),r=.38,o=420,a=28,c=[],l=[],h=v=>new I(s*Math.exp(.1759*v)*Math.cos(v),s*Math.exp(.1759*v)*Math.sin(v),0);for(let v=0;v<=o;v++){const w=v/o*e,E=s*Math.exp(.1759*w),b=Math.pow(Math.abs(Math.cos(w*9/2)),24),T=r*E*(1+.07*b),y=h(w),S=h(w+.001).sub(y).normalize(),C=new I(0,0,1),z=new I().crossVectors(C,S).normalize();for(let V=0;V<a;V++){const k=V/a*2*Math.PI,G=y.clone().addScaledVector(z,T*Math.cos(k)).addScaledVector(C,T*.78*Math.sin(k));c.push(G.x,G.y,G.z)}}for(let v=0;v<o;v++)for(let w=0;w<a;w++){const E=v*a+w,b=v*a+(w+1)%a,T=E+a,y=b+a;l.push(E,T,b,b,T,y)}const u=new pe;u.setAttribute("position",new Nt(c,3)),u.setIndex(l),u.computeVertexNormals();const f=Cn(),d=f.gilt.clone();d.side=ye,d.shadowSide=ye;const m=Ce(u,d);m.rotation.set(0,.6,.35);const x=new ae,g=eo(i*.24,i*.07,f.dark);x.add(g,m),m.updateMatrixWorld(!0);const p=u.attributes.position,M=new I(0,1/0,0),_=new I;for(let v=0;v<p.count;v++)_.fromBufferAttribute(p,v).applyMatrix4(m.matrixWorld),_.y<M.y&&M.copy(_);return m.position.x-=M.x,m.position.z-=M.z,to(m,i*.24-.006),{obj:x}}function Ax(){const i=Cn().mirror,t=1.15,e=new ae;e.add(Ce(new un(.05,.12,.5,20),i).translateY(.25));const n=.45*t,s=.014*t,r=new ae;for(const[h,u,f]of[[Math.PI/2,0,.42],[Math.PI/2,Math.PI/3,.42],[Math.PI/2,-Math.PI/3,.42],[0,0,.45],[.41,0,.38]]){const d=Ce(new Ss(f*t,s,8,96),i);d.rotation.set(h,u,0),r.add(d)}r.add(Ce(new fn(.08*t,24,16),i)),r.rotation.z=.41;const o=[];let a=r;const c=[[.34,new tn(.6,0,.3),new I(.09,0,0)],[.25,new tn(0,.9,1.1),new I(0,0,-.13)],[.165,new tn(1.2,.4,0),new I(0,.17,0)]];for(const[h,u,f]of c){const d=new ae,m=Ce(new Ss(h,s*.8,8,72),i,!1);m.rotation.copy(u),d.add(m),a.add(d),o.push([d,f]),a=d}const l=new ae;return l.position.y=.5+n+s-.006,l.add(r),e.add(l),{obj:e,tick:h=>{l.rotation.y+=h*.06;for(const[u,f]of o)u.rotation.x+=h*f.x,u.rotation.y+=h*f.y,u.rotation.z+=h*f.z}}}function Rx(i,t,e,n=0){const s=e*1.1;return i==="rotunda"?Ax():i==="north_atrium"?[wx,Ex,Tx][t%3](s):[mx,gx,vx,yx,Mx,Sx][t%6](s,n)}const Cx=/\b(\d\.\d{1,2}\.\d{1,3})\b/g;function vl(i,t,e=""){const n=[],s=i.replace(/\r\n/g,`
`).split(`
`);let r=[];const o=()=>{r.length&&n.push({t:"p",runs:Bo(r.join(" "),t)}),r=[]};for(let a=0;a<s.length;a++){const c=s[a],l=c.match(/^\s*```([\w+#-]*)\s*$/);if(l){o();const f=[];for(a++;a<s.length&&!/^\s*```\s*$/.test(s[a]);)f.push(s[a++]);n.push({t:"code",lang:(l[1]||e).toLowerCase(),lines:f});continue}const h=c.match(/^\s*([-*+]|\d+\.)\s+(.*)$/);if(h){o(),n.push({t:"li",marker:/\d/.test(h[1])?h[1]:"•",runs:Bo(h[2],t)});continue}if(!c.trim()){o();continue}const u=n[n.length-1];if(!r.length&&u&&u.t==="li"&&/^\s{2,}/.test(c)){u.runs.push({t:"text",s:" "},...Bo(c.trim(),t));continue}r.push(c.trim())}return o(),n}function Bo(i,t){const e=[];let n=0,s=!1,r=!1,o="";const a=()=>{if(!o)return;let c=0;for(const l of o.matchAll(Cx))t(l[1])&&(l.index>c&&e.push({t:"text",s:o.slice(c,l.index),bold:s,em:r}),e.push({t:"link",s:l[1],id:l[1]}),c=l.index+l[1].length);c<o.length&&e.push({t:"text",s:o.slice(c),bold:s,em:r}),o=""};for(;n<i.length;){const c=i[n];if(c==="\\"&&n+1<i.length){o+=i[n+1],n+=2;continue}if(c==="`"){let l=1;for(;i[n+l]==="`";)l++;const h="`".repeat(l),u=i.indexOf(h,n+l);if(u>0){a(),e.push({t:"code",s:i.slice(n+l,u).trim()||i.slice(n+l,u)}),n=u+l;continue}}if(i.startsWith("**",n)){a(),s=!s,n+=2;continue}if((c==="*"||c==="_")&&Px(i,n)){a(),r=!r,n+=1;continue}o+=c,n++}return a(),e}function Px(i,t){const e=i[t-1]??" ",n=i[t+1]??" ",s=/[\p{L}\p{N}]/u;if(i[t]==="_"&&s.test(e)&&s.test(n))return!1;const r=!/\s/.test(n)&&(/\s|[([{"'—–-]/.test(e)||t===0),o=!/\s/.test(e)&&(/\s|[)\]}.,;:!?"'—–-]/.test(n)||t===i.length-1);return r||o}const Lx={plain:"#2b2620",kw:"#7a3b62",type:"#1d6a68",str:"#7a5a14",num:"#a14f1c",com:"#8a8173",pre:"#5d4f9c",fn:"#2f4f86",err:"#a33a2a"},Ix=new Set("alignas alignof and asm auto break case catch class co_await co_return co_yield concept const consteval constexpr constinit const_cast continue decltype default delete do dynamic_cast else enum explicit export extern false final for friend goto if import inline module mutable namespace new noexcept not nullptr operator or override private protected public register reinterpret_cast requires return sizeof static static_assert static_cast struct switch template this thread_local throw true try typedef typeid typename union using virtual volatile while".split(" ")),Dx=new Set("bool char char8_t char16_t char32_t double float int long short signed unsigned void wchar_t size_t ptrdiff_t int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t intptr_t uintptr_t byte".split(" ")),Ux=new Set(["cpp","c++","cxx","cc","hpp","c","h"]),Nx=new Set("if then else fi for do done while case esac in function export return".split(" "));function Fx(i,t){const e=[];let n=!1;for(const s of i){const r=[],o=/\/\/\s*error\b/.test(s);let a=0;const c=(l,h)=>{if(!h)return;const u=r[r.length-1];u&&u.k===l?u.s+=h:r.push({k:l,s:h})};if(t==="bash"||t==="cmake"||t==="sh"||t==="shell"||t==="zsh"){const l=s.search(/(^|\s)#/),h=l>=0?s.slice(0,l):s;for(const u of h.matchAll(/("[^"]*"|'[^']*'|\$\{?\w+\}?|\b\w+\b|\s+|.)/g)){const f=u[0];/^["']/.test(f)?c("str",f):/^\$/.test(f)?c("type",f):Nx.has(f)||t==="cmake"&&/^[a-z_]+$/.test(f)&&/\(/.test(h.slice(u.index+f.length,u.index+f.length+1))?c("kw",f):/^-{1,2}\w/.test(h.slice(u.index))&&/^-/.test(f)?c("num",f):c("plain",f)}l>=0&&c("com",s.slice(l)),e.push(r);continue}if(!Ux.has(t)){c("plain",s),e.push(r);continue}for(;a<s.length;){const l=s.slice(a);if(n){const u=l.indexOf("*/");if(u<0){c("com",l),a=s.length;break}c("com",l.slice(0,u+2)),a+=u+2,n=!1;continue}let h;if(l.startsWith("//")){c(o?"err":"com",l);break}if(l.startsWith("/*")){n=!0;continue}if(/^\s*#/.test(s)&&a===0){const u=s.match(/^(\s*#\s*\w+)(.*)$/);if(u){c("pre",u[1]);const f=u[2],d=f.indexOf("//"),m=d>=0?f.slice(0,d):f;c(/[<"]/.test(m)?"str":"plain",m),d>=0&&c("com",f.slice(d));break}}if(h=l.match(/^(u8|u|U|L)?R"([^(]*)\((.*?)\)\2"/)){c("str",h[0]),a+=h[0].length;continue}if(h=l.match(/^(u8|u|U|L)?"(\\.|[^"\\])*"(\w*)/)){c("str",h[0]),a+=h[0].length;continue}if(h=l.match(/^(u8|u|U|L)?'(\\.|[^'\\])+'/)){c("str",h[0]),a+=h[0].length;continue}if(h=l.match(/^(0[xX][\da-fA-F']+|0[bB][01']+|\d[\d']*\.?[\d']*([eE][+-]?\d+)?)[a-zA-Z_]*/)){c("num",h[0]),a+=h[0].length;continue}if(h=l.match(/^[A-Za-z_]\w*/)){const u=h[0],f=l.slice(u.length);Ix.has(u)?c("kw",u):Dx.has(u)||/_t$/.test(u)||/^std$/.test(u)||/^[A-Z]/.test(u)?c("type",u):/^\s*\(/.test(f)?c("fn",u):c("plain",u),a+=u.length;continue}c("plain",s[a]),a++}if(o)for(const l of r)l.k==="plain"&&(l.k="err");e.push(r)}return e}const Ch=1024,xn='"Source Serif 4", Georgia, serif',Ph='"JetBrains Mono", Menlo, monospace',Ai='"Cormorant Garamond", "Source Serif 4", Georgia, serif',Ox="#f8f2e6",Cr="#2b2620",ko="#7d7264",zx="#efe6d3",Bx="#e0d3ba";let Ho=null;function kx(){return Ho||(Ho=document.createElement("canvas").getContext("2d")),Ho}const Pr=new Map;function He(i,t){const e=t+"|"+i;let n=Pr.get(e);if(n===void 0){const s=kx();s.font=t,n=s.measureText(i).width,Pr.size>4e4&&Pr.clear(),Pr.set(e,n)}return n}const yi=(i,t=400,e=!1)=>`${e?"italic ":""}${t} ${i}px ${xn}`,Ri=(i,t=400)=>`${t} ${i}px ${Ph}`;function Vo(i,t,e,n,s,r,o,a){const c=[];for(const d of i){if(d.t==="code"){if(o.heading){const g=Ri(Math.round(s*.82),600);for(const p of d.s.split(/(\s+)/))p&&c.push({text:/^\s+$/.test(p)?" ":p,font:g,color:"#5b3f26",space:/^\s+$/.test(p)});continue}const x=Ri(Math.round(s*.84),400);c.push({text:d.s,font:x,color:"#4b3a2a",pill:!0,space:!1});continue}if(d.t==="link"){const x=o.linkColour(d.id);c.push({text:d.s,font:Ri(Math.round(s*.84),600),color:x,link:d.id,underline:x,space:!1});continue}const m=yi(s,d.bold?600:o.weight??400,!!d.em);for(const x of d.s.split(/(\s+)/))x&&(/^\s+$/.test(x)?c.push({text:" ",font:m,color:o.color,space:!0}):c.push({text:x,font:m,color:o.color,space:!1}))}let l=0,h=e+s;a.length;let u=0;const f=()=>{l=0,h+=r,u=0,a.length};for(const d of c){if(d.space){l>0&&(u=He(" ",d.font));continue}const m=d.pill?s*.22:0;let x=He(d.text,d.font)+m*2;if(l>0&&l+u+x>n&&f(),x>n){let g=d.text;for(;g.length;){let p=g.length;for(;p>1&&He(g.slice(0,p),d.font)+m*2>n-l;)p--;const M=g.slice(0,p),_=He(M,d.font)+m*2;a.push({...d,x:t+l+m,y:h,text:M,w:_-m*2}),l+=_,g=g.slice(p),g.length&&f()}continue}l+=u,u=0,a.push({x:t+l+m,y:h,text:d.text,font:d.font,color:d.color,pill:d.pill,link:d.link,underline:d.underline,w:x-m*2}),l+=x}return h-e+r-s}function Hx(i,t,e){const n=i.itemById.get(t.id),s=i.exhibitById.get(t.id),r=Ch,o=Math.round(r*t.aspect),a=64,c=r-a*2,l=i.wingDeep(s.wing),h=p=>i.itemById.has(p),u=vl(n.body,h,i.collection.codeLanguage??""),f=vl(n.heading,()=>!1)[0],d=p=>i.wingDeep(i.exhibitById.get(p)?.wing??s.wing);for(let p=40;p>=17;p--){const M=m(p);if(M.height<=o||p===17)return M}throw new Error("unreachable");function m(p){const M=[],_=[],v=[];_.push({kind:"rect",x:0,y:0,w:r,h:12,fill:l});let w=58;const E=25,b=Ri(E,600);M.push({x:a,y:w+E,text:s.id,font:b,color:l,w:He(s.id,b)});const T=i.roomTitle.get(s.room)??"",y=yi(E,400,!0),S=He(s.id+"   ",b);let C=T;const z=i.levelOf(t.id),V=yi(E,600),k=He(z,V);for(;C.length>4&&He(C,y)>c-S-k-24;)C=C.slice(0,-2).trimEnd()+"…";M.push({x:a+S,y:w+E,text:C,font:y,color:ko,w:He(C,y)}),M.push({x:r-a-k,y:w+E,text:z,font:V,color:l,w:k}),w+=E+30;let G=Math.min(62,Math.round(p*1.75)),X=[],A=0;for(;G>=32&&(X=[],A=Vo(f.t==="code"?[]:f.runs,a,w,c,G,G*1.16,{color:Cr,weight:600,linkColour:d,heading:!0},X),!(A<=G*1.16*3+2));G-=2);M.push(...X),w+=A+22,_.push({kind:"line",x:a,y:w,w:120,h:0,stroke:l,lw:3}),w+=30;const F=Math.round(p*1.45);for(const et of u)if(w+=x(et,p),et.t==="p")w+=Vo(et.runs,a,w,c,p,F,{color:Cr,linkColour:d},M);else if(et.t==="li"){const j=yi(p,600);M.push({x:a+6,y:w+p,text:et.marker,font:j,color:l,w:He(et.marker,j)}),w+=Vo(et.runs,a+38,w,c-38,p,F,{color:Cr,linkColour:d},M)}else w+=g(et,w,p,M,_);const O=n.see_also.filter(et=>i.itemById.has(et));let U=0;const P=[],B=[],$=[];if(O.length){const j=yi(23,400),st=Ri(21,600),D=50,Mt=12;let ht=0,yt=39;for(const gt of O){const Ot=i.itemById.get(gt),vt=d(gt),N=He(gt,st);let R=za(Ot.heading);const Q=c-N-60;for(;R.length>3&&He(R,j)>Math.min(Q,c*.62);)R=R.slice(0,-2).trimEnd()+"…";const ct=N+16+He(R,j)+40;ht>0&&ht+ct>c&&(ht=0,yt+=D+Mt),B.push({kind:"rect",x:a+ht,y:yt,w:ct,h:D,fill:"#fffaf0",stroke:vt,r:25,lw:2,link:gt}),P.push({x:a+ht+20,y:yt+33,text:gt,font:st,color:vt,w:N}),P.push({x:a+ht+20+N+16,y:yt+33,text:R,font:j,color:Cr,w:0}),$.push({id:gt,x:a+ht,y:yt,w:ct,h:D}),ht+=ct+Mt}U=yt+D,P.unshift({x:a,y:21,text:"SEE ALSO",font:`600 21px ${xn}`,color:ko,w:0})}const H=74,W=o-H-U-20,J=Math.max(w+34,W);for(const et of P)M.push({...et,y:et.y+J});for(const et of B)_.push({...et,y:et.y+J});for(const et of $)v.push({...et,y:et.y+J});const ot=Math.max(J+U+20,o-H);_.push({kind:"line",x:a,y:ot+8,w:c,h:0,stroke:"#d9cdb7",lw:2});const dt=yi(21,400,!0),at=`${s.order} of ${s.of} in room ${s.room}`;if(M.push({x:a,y:ot+46,text:at,font:dt,color:ko,w:0}),e){const et=yi(21,600),j="✓  Read";M.push({x:r-a-He(j,et),y:ot+46,text:j,font:et,color:l,w:0})}for(const et of M)et.link&&v.push({id:et.link,x:et.x-4,y:et.y-p,w:et.w+8,h:p*1.35});return{pieces:M,shapes:_,links:v.map(et=>({id:et.id,x:et.x/r,y:et.y/o,w:et.w/r,h:et.h/o})),height:ot+H}}function x(p,M){return p.t==="code"?M*.55:p.t==="li"?M*.15:M*.5}function g(p,M,_,v,w){const b=c-44,T=p.lines.map(U=>U.replace(/\t/g,"    ")),y=He("M",Ri(100))/100,S=Math.max(8,...T.map(U=>U.length)),C=Math.min(21,Math.round(_*.8)),z=Math.max(C,Math.min(Math.round(_*.86),Math.floor(b/(S*y)))),V=Ri(z),k=Math.round(z*1.42),G=Math.floor(b/(y*z)),X=Fx(T,p.lang);let A=0;const F=M+22;X.forEach((U,P)=>{const B=[];for(const tt of U)for(const J of tt.s)B.push({c:J,k:tt.k});const $=Math.min((T[P].match(/^\s*/)?.[0].length??0)+4,Math.floor(G/3));let H=0,W=!0;for(;H<B.length||W;){const tt=W?0:$,J=G-tt;let ot=Math.min(B.length,H+J);if(ot<B.length){for(let et=ot;et>H+J*.5;et--)if(B[et-1].c===" "||B[et-1].c===","){ot=et;break}}let dt=tt,at=H;for(;at<ot;){let et=at;for(;et<ot&&B[et].k===B[at].k;)et++;const j=B.slice(at,et).map(st=>st.c).join("");v.push({x:a+22+dt*y*z,y:F+A*k+z,text:j,font:V,color:Lx[B[at].k],w:0}),dt+=et-at,at=et}for(W||v.push({x:a+22+(tt-2)*y*z,y:F+A*k+z,text:"↪",font:V,color:"#b4a88f",w:0}),H=ot;!W&&H<B.length&&B[H].c===" ";)H++;if(A++,W=!1,H>=B.length)break}});const O=A*k+44-(k-z)+6;return w.push({kind:"rect",x:a,y:M,w:c,h:O,fill:zx,stroke:Bx,r:10,lw:2}),O}}function yl(i,t,e,n){const s=t.width,r=Math.round(s*e);t.height=r;const o=t.getContext("2d"),a=s/Ch;o.setTransform(1,0,0,1,0,0),o.fillStyle=Ox,o.fillRect(0,0,s,r);const c=o.createRadialGradient(s/2,r*.45,s*.2,s/2,r/2,Math.max(s,r)*.75);c.addColorStop(0,"rgba(255,255,255,0.0)"),c.addColorStop(1,"rgba(150,120,80,0.10)"),o.fillStyle=c,o.fillRect(0,0,s,r),o.setTransform(a,0,0,a,0,0),o.textBaseline="alphabetic";for(const l of i.shapes){if(l.kind==="line"){o.strokeStyle=l.stroke,o.lineWidth=l.lw??1,o.beginPath(),o.moveTo(l.x,l.y),o.lineTo(l.x+l.w,l.y),o.stroke();continue}o.beginPath(),l.r?o.roundRect(l.x,l.y,l.w,l.h,l.r):o.rect(l.x,l.y,l.w,l.h),l.fill&&(o.fillStyle=l.fill,o.fill()),l.link&&l.link===n&&l.stroke&&(o.globalAlpha=.16,o.fillStyle=l.stroke,o.fill(),o.globalAlpha=1),l.stroke&&(o.strokeStyle=l.stroke,o.lineWidth=(l.lw??1)*(l.link&&l.link===n?2:1),o.stroke())}for(const l of i.pieces){if(o.font=l.font,l.pill){const h=parseFloat(l.font.split(" ")[1]);o.fillStyle="rgba(176,150,110,0.16)",o.beginPath(),o.roundRect(l.x-h*.2,l.y-h*.95,l.w+h*.4,h*1.3,h*.25),o.fill()}o.fillStyle=l.color,o.fillText(l.text,l.x,l.y),l.underline&&(o.strokeStyle=l.underline,o.globalAlpha=n===l.link?1:.55,o.lineWidth=2,o.beginPath(),o.moveTo(l.x,l.y+5),o.lineTo(l.x+l.w,l.y+5),o.stroke(),o.globalAlpha=1)}if(o.setTransform(1,0,0,1,0,0),s>=512){o.globalAlpha=.035;for(let l=0;l<2400;l++)o.fillStyle=l%2?"#6b5a40":"#ffffff",o.fillRect(Math.random()*s,Math.random()*r,1.5,1.5);o.globalAlpha=1}}const Ml=i=>!!i&&i.kind==="room",ns=i=>document.getElementById(i);class Vx{constructor(t,e,n){this.data=t,this.progress=e,this.where=n,this.canvas.addEventListener("mousemove",s=>this.move(s)),this.canvas.addEventListener("mouseleave",()=>{this.hover=null,this.tip.hidden=!0,this.draw()}),this.canvas.addEventListener("click",s=>{this.move(s),this.hover&&this.onPlace&&this.onPlace(this.hover)}),ns("map-close").addEventListener("click",()=>this.onClose?.()),addEventListener("resize",()=>this.isOpen&&this.draw())}root=ns("map");canvas=ns("map-canvas");tip=ns("map-tip");hover=null;view={s:1,ox:0,oy:0};isOpen=!1;onPlace=null;onClose=null;overlay=null;open(){this.isOpen=!0,this.root.hidden=!1,this.root.classList.remove("closing"),this.side(),requestAnimationFrame(()=>this.draw())}close(){this.isOpen&&(this.isOpen=!1,this.root.classList.add("closing"),setTimeout(()=>{this.isOpen||(this.root.hidden=!0)},420))}side(){const t=this.data.exhibits.length,e=this.progress.count;ns("map-summary").textContent=e===0?`${t} exhibits in ${this.data.rooms.length} rooms. None read yet.`:`You have read ${e} of ${t} exhibits.`;const n=ns("map-wings");n.innerHTML="";for(const s of this.data.level.wings){const r=s.rooms.flatMap(l=>this.data.spaceById.get(l)?.exhibits??[]),o=this.progress.countIn(r),a=document.createElement("li"),c=this.data.wingDeep(s.id);a.innerHTML=`<div class="t"><span class="sw" style="background:${c}"></span><span>${s.id} · ${Us(s.title)}</span><span class="n">${o} / ${r.length}</span></div><div class="pb"><i style="width:${100*o/Math.max(1,r.length)}%;background:${c}"></i></div>`,n.appendChild(a)}}move(t){const e=this.canvas.getBoundingClientRect(),n=(t.clientX-e.left-this.view.ox)/this.view.s,s=(t.clientY-e.top-this.view.oy)/this.view.s,r=this.data.spaceAt(n,s)??this.data.outdoorAt(n,s)??null;if(r!==this.hover&&(this.hover=r,this.draw()),this.canvas.style.cursor=r?"pointer":"default",Ml(r)){const o=r,a=o.exhibits??[],c=this.progress.countIn(a),l=this.data.wingById.get(o.wing);this.tip.innerHTML=`<div><b>${o.id}</b>${Us(o.name)}</div><div class="sub">Wing ${l.id} · ${Us(l.title)}</div><div class="sub">${c} of ${a.length} read${c===a.length?" · complete":""}</div>`}else if(r){const o=this.data.level.spaces.includes(r);this.tip.innerHTML=`<div>${Us(r.name)}</div><div class="sub">${o?Us(this.data.title):"Grounds"}</div>`}if(r){this.tip.hidden=!1;const o=Math.min(t.clientX-e.left+16,e.width-300);this.tip.style.left=`${o}px`,this.tip.style.top=`${t.clientY-e.top+16}px`}else this.tip.hidden=!0}draw(){if(!this.isOpen)return;const t=this.canvas,e=Math.min(devicePixelRatio||1,2),n=t.clientWidth,s=t.clientHeight;t.width=Math.round(n*e),t.height=Math.round(s*e);const r=t.getContext("2d");r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,n,s);const{x0:o,y0:a,x1:c,y1:l}=this.data.level.coordinates.bounds,h=Math.min(46,Math.min(n,s)*.08),u=Math.min((n-h*2)/(c-o),(s-h*2)/(l-a));if(!(u>0))return;const f=(n-(c-o)*u)/2-o*u,d=(s-(l-a)*u)/2-a*u;this.view={s:u,ox:f,oy:d},r.setTransform(e*u,0,0,e*u,e*f,e*d);const m=1/u;r.fillStyle="#e1e7d3",r.beginPath(),r.roundRect(o-2,a-2,c-o+4,l-a+4,2),r.fill();for(const M of this.data.level.outdoor){const[_,v,w,E]=M.rect;r.fillStyle=M.id==="forecourt"?"#e8e0cf":M.id==="garth"?"#ebe3d1":"#d6e2c4",r.fillRect(_,v,w,E)}for(const M of this.data.level.props)M.kind==="lawn"&&(r.fillStyle="#d3dfc0",r.fillRect(M.x,M.y,M.w,M.h)),M.kind==="pond"&&(r.fillStyle="#c9dde0",r.beginPath(),r.ellipse(M.x,M.y,M.rx,M.ry,0,0,Math.PI*2),r.fill()),M.kind==="fountain"&&(r.fillStyle="#c9dde0",r.beginPath(),r.arc(M.x,M.y,M.r,0,Math.PI*2),r.fill()),M.kind==="tree"&&(r.fillStyle="rgba(120,150,95,0.55)",r.beginPath(),r.arc(M.x,M.y,M.r*1.2,0,Math.PI*2),r.fill());for(const M of this.data.level.spaces){const[_,v,w,E]=M.rect;M.kind==="room"?(r.fillStyle=this.data.wingFloor(M.wing),r.fillRect(_,v,w,E)):(r.fillStyle=M.kind==="rotunda"?"#f4eee2":"#faf6ee",r.fillRect(_,v,w,E))}for(const M of this.data.level.props)M.kind==="pool"&&Lh(r,M);if(this.hover){const[M,_,v,w]=this.hover.rect;r.fillStyle="rgba(255,255,255,0.45)",r.fillRect(M,_,v,w)}r.lineCap="square";for(const M of this.data.level.walls)r.strokeStyle=M.kind==="exterior"?"#5d5044":"#8b7d6c",r.lineWidth=Math.max(M.thickness*1.1,(M.kind==="exterior"?2.2:1.3)*m),r.beginPath(),r.moveTo(M.a[0],M.a[1]),r.lineTo(M.b[0],M.b[1]),r.stroke();if(this.hover){const[M,_,v,w]=this.hover.rect;r.strokeStyle=Ml(this.hover)?this.data.wingDeep(this.hover.wing):this.data.level.spaces.includes(this.hover)?"#8b7d6c":"#6f7d5c",r.lineWidth=2.5*m,r.strokeRect(M+1.5*m,_+1.5*m,v-3*m,w-3*m)}r.textAlign="center",r.textBaseline="middle";for(const M of this.data.level.spaces){const[_,v,w,E]=M.rect,b=_+w/2,T=v+E/2;if(M.kind==="room"){const y=this.data.wingDeep(M.wing),S=M.exhibits??[],C=S.length?this.progress.countIn(S)/S.length:0,z=Math.min(21,Math.min(w,E)*u/2-4)*m,V=Math.max(1.6,Math.min(2.6,z/m/8))*m;if(r.lineWidth=V,r.lineCap="round",C>=1){r.save();const G=r.createRadialGradient(b,T,z*.7,b,T,z+16*m);G.addColorStop(0,"rgba(255,214,120,0.85)"),G.addColorStop(.45,"rgba(255,214,120,0.35)"),G.addColorStop(1,"rgba(255,214,120,0)"),r.fillStyle=G,r.beginPath(),r.arc(b,T,z+16*m,0,Math.PI*2),r.fill(),r.shadowColor="rgba(255,196,80,0.95)",r.shadowBlur=10*e,r.fillStyle="#fffaf0",r.beginPath(),r.arc(b,T,z,0,Math.PI*2),r.fill(),r.strokeStyle=y,r.stroke(),r.restore()}else r.strokeStyle=y+"30",r.beginPath(),r.arc(b,T,z,0,Math.PI*2),r.stroke(),C>0&&(r.strokeStyle=y,r.beginPath(),r.arc(b,T,z,-Math.PI/2,-Math.PI/2+C*Math.PI*2),r.stroke());const k=Math.min(13,Math.max(8,z*1.55/m/Math.max(3,M.id.length)/.6))*m;r.fillStyle=y,r.font=`600 ${k}px "JetBrains Mono", monospace`,r.fillText(M.id,b,T+k*.04)}else{const y=12*m;r.font=`italic 400 ${y}px "Source Serif 4", Georgia, serif`,r.fillStyle="#8a7c6a";const S=E>w*1.6;r.save();const C=this.data.level.props.some(z=>z.kind==="pool"&&z.in===M.id)?w*.28:0;r.translate(b-C,T),S&&r.rotate(-Math.PI/2),r.fillText(M.name,0,0),r.restore()}}for(const M of this.data.level.outdoor){const[_,v,w,E]=M.rect,b=11*m;r.font=`italic 400 ${b}px "Source Serif 4", Georgia, serif`,r.fillStyle="#6f7d5c",r.save(),r.translate(_+w/2,M.id==="garth"?v+E*.18:v+E/2),E>w*1.8&&r.rotate(-Math.PI/2),r.fillText(M.name,0,0),r.restore()}this.overlay?.(r);const x=this.where(),g=x.x/this.data.S,p=x.z/this.data.S;r.save(),r.translate(g,p),r.fillStyle="rgba(138,106,69,0.18)",r.beginPath(),r.arc(0,0,16*m,0,Math.PI*2),r.fill(),r.rotate(-x.yaw),r.fillStyle="#6c3f24",r.strokeStyle="#fffaf0",r.lineWidth=2*m,r.beginPath(),r.moveTo(0,-10*m),r.lineTo(6.5*m,7*m),r.lineTo(0,3.5*m),r.lineTo(-6.5*m,7*m),r.closePath(),r.stroke(),r.fill(),r.restore()}}function Lh(i,t,e=1){if(t.in!=="east_atrium"){i.fillStyle=`rgba(201,221,224,${e})`,i.beginPath(),i.roundRect(t.x,t.y,t.w,t.h,t.corner_radius??.5),i.fill();return}const n=t.x+t.w/2;for(const s of[.14,.5,.86]){const r=t.y+t.h*s;i.fillStyle=`rgba(150,180,120,${.55*e})`,i.beginPath(),i.arc(n,r,.62,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(216,203,178,${e})`,i.fillRect(n-.27,r-.27,.54,.54),i.fillStyle=`rgba(190,172,140,${e})`,i.beginPath(),i.arc(n,r,.24,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(110,145,85,${e})`,i.beginPath(),i.arc(n,r,.15,0,Math.PI*2),i.fill()}}function Us(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Gx(i,t,e=1.7){const n=i.level,{x0:s,y0:r,x1:o,y1:a}=n.coordinates.bounds,c=2048,l=74,h=150,u=(c-l*2)/(o-s),f=Math.round(h+l*2+(a-r)*u),d=e*f/c,m=document.createElement("canvas");m.width=c,m.height=f;const x=m.getContext("2d"),g="#3b2d20";x.fillStyle="rgba(255,255,255,0.07)",x.fillRect(0,0,c,f),x.textAlign="center",x.textBaseline="middle",x.fillStyle=g;let p=80;const M=c-2*(l+90);for(x.font=`600 ${p}px ${xn}`;p>36&&x.measureText(i.title).width>M;)x.font=`600 ${p-=4}px ${xn}`;x.fillText(i.title,c/2,l+40),x.font=`italic 400 38px ${xn}`;const _=n.spaces.filter(P=>P.kind==="room").length;x.fillText(`${i.exhibits.length} exhibits in ${_} rooms, across ${n.wings.length} wings`,c/2,l+108);const v=l-s*u,w=l+h-r*u;x.save(),x.setTransform(u,0,0,u,v,w);const E=1/u;for(const P of n.outdoor){const[B,$,H,W]=P.rect;x.fillStyle=P.id==="forecourt"||P.id==="garth"?"rgba(214,200,170,0.45)":"rgba(150,180,120,0.42)",x.fillRect(B,$,H,W)}for(const P of n.props)x.fillStyle="rgba(120,165,175,0.5)",P.kind==="pond"&&(x.beginPath(),x.ellipse(P.x,P.y,P.rx,P.ry,0,0,Math.PI*2),x.fill()),P.kind==="fountain"&&(x.beginPath(),x.arc(P.x,P.y,P.r,0,Math.PI*2),x.fill()),P.kind==="tree"&&(x.fillStyle="rgba(95,130,75,0.5)",x.beginPath(),x.arc(P.x,P.y,P.r*1.2,0,Math.PI*2),x.fill());for(const P of n.spaces){const[B,$,H,W]=P.rect;P.kind==="room"?(x.fillStyle=i.wingFloor(P.wing),x.globalAlpha=.62):(x.fillStyle="#f3ead8",x.globalAlpha=.45),x.fillRect(B,$,H,W)}x.globalAlpha=1;for(const P of n.props)P.kind==="pool"&&Lh(x,P,.85);x.lineCap="square";for(const P of n.walls)x.strokeStyle=P.kind==="exterior"?"#3b2d20":"#5e4c3a",x.lineWidth=Math.max(P.thickness*1.1,(P.kind==="exterior"?4:2.4)*E),x.beginPath(),x.moveTo(P.a[0],P.a[1]),x.lineTo(P.b[0],P.b[1]),x.stroke();for(const P of n.spaces){const[B,$,H,W]=P.rect,tt=B+H/2,J=$+W/2;if(P.kind==="room"){const ot=i.wingDeep(P.wing),dt=Math.min(60,Math.min(H,W)*u/2-11)*E,at=Math.min(38,Math.max(22,dt*1.55/E/Math.max(3,P.id.length)/.6))*E;x.fillStyle=ot,x.font=`600 ${at}px ${Ph}`,x.fillText(P.id,tt,J+at*.04)}else{x.font=`italic 400 ${24*E}px ${xn}`,x.fillStyle=g,x.save();const ot=n.props.some(dt=>dt.kind==="pool"&&dt.in===P.id)?H*.28:0;x.translate(tt-ot,J),W>H*1.6&&x.rotate(-Math.PI/2),x.fillText(P.name,0,0),x.restore()}}for(const P of n.outdoor){const[B,$,H,W]=P.rect;x.font=`italic 400 ${22*E}px ${xn}`,x.fillStyle="#3f5232",x.save(),x.translate(B+H/2,P.id==="garth"?$+W*.18:$+W/2),W>H*1.8&&x.rotate(-Math.PI/2),x.fillText(P.name,0,0),x.restore()}x.fillStyle="rgba(140,40,30,0.22)",x.beginPath(),x.arc(t.x,t.y,26*E,0,Math.PI*2),x.fill(),x.fillStyle="#8c2a1e",x.beginPath(),x.arc(t.x,t.y,10*E,0,Math.PI*2),x.fill(),x.font=`italic 600 ${24*E}px ${xn}`,x.textAlign="left",x.fillText("You are here",t.x+32*E,t.y),x.restore();const b=c-l-40,T=l+60;x.fillStyle=g,x.beginPath(),x.moveTo(b,T-40),x.lineTo(b+17,T+22),x.lineTo(b,T+10),x.lineTo(b-17,T+22),x.closePath(),x.fill(),x.font=`600 28px ${Ai}`,x.textAlign="center",x.fillText("N",b,T+52);const y=new ci(m);y.colorSpace=ge,y.anisotropy=8;const S=new ae,C=.012,z=new Yt(new Ge(e,d,C),new xe({color:"#dfeae6",transparent:!0,opacity:.12,roughness:.03,metalness:0,envMapIntensity:1.6,depthWrite:!1}));z.renderOrder=1;const V=new Yt(new An(e,d),new xe({map:y,transparent:!0,roughness:.9,metalness:0,envMapIntensity:.35,side:ye,depthWrite:!1}));V.position.z=C/2+8e-4,V.renderOrder=2;const k=new xe({color:"#8a6a45",metalness:.85,roughness:.36,envMapIntensity:1.2}),G=.045,X=.034,A=[],F=(P,B,$,H,W=X)=>{const tt=new Yt(new Ge(P,B,W),k);tt.position.set($,H,0),tt.castShadow=!0,tt.receiveShadow=!0,A.push(tt)};F(e+G*2,G,0,d/2+G/2),F(e+G*2,G,0,-d/2-G/2),F(G,d,-e/2-G/2,0),F(G,d,e/2+G/2,0);for(const P of[-1,1]){const B=(H,W,tt,J)=>{const ot=new Yt(new Ge(H,W,.004),k);ot.position.set(tt,J,P*(C/2+.002)),A.push(ot)};B(e,.012,0,d/2-.012/2),B(e,.012,0,-d/2+.012/2),B(.012,d-.012*2,-e/2+.012/2,0),B(.012,d-.012*2,e/2-.012/2,0)}const O=new ae;O.add(z,V,...A);const U=.07;O.position.y=U+G+d/2,S.add(O);for(const P of[-1,1]){const B=new Yt(new Ge(.26,U,.24),k);B.position.set(P*(e/2-.2),U/2,0),B.castShadow=!0,B.receiveShadow=!0;const $=new Yt(new Ge(.3,.012,.28),k);$.position.set(P*(e/2-.2),.006,0),$.receiveShadow=!0,S.add(B,$)}return S}const Lt=(i,t,e)=>new I(i,t,e),Be=-.45,Ns=new Set(["garth","fern_court"]);function Wx(i,t,e,n){const s=i.S,r=i.level,o=nx(23),a=[],c=[],l=[],h=new Map,u=[],{x0:f,y0:d,x1:m,y1:x}=r.coordinates.bounds,g=14,p={x0:f*s-g,z0:d*s-g,x1:m*s+g,z1:x*s+g},M=A=>Ns.has(A)||i.spaceById.has(A)?0:Be,_=A=>A*s,v=[],w=(A,F)=>!!i.spaceAt(A/s,F/s),E=(A,F,O,U,P,B=!1,$=1)=>v.push({x:A,z:F,w:O,d:U,y:P,round:B,a:(w(A,F)?.5:.28)*$});{const F=we(qe(p.x0-70,p.z0-70,p.x1-p.x0+140,p.z1-p.z0+140),Be,!1,1);t.add("lawn",F,new zt("#ffffff"));const O=1.05,U=(B,$,H,W)=>t.box("foliage",Lt(B,Be,$),Lt(H,Be+O,W),{skip:["ny"],tint:new zt("#dfe8d0")}),P=.7;U(p.x0-P,p.z0-P,p.x1+P,p.z0),U(p.x0-P,p.z1,p.x1+P,p.z1+P),U(p.x0-P,p.z0,p.x0,p.z1),U(p.x1,p.z0,p.x1+P,p.z1),e.bounds={x0:p.x0+.1,z0:p.z0+.1,x1:p.x1-.1,z1:p.z1-.1};for(let B=0;B<46;B++){const $=B%4,H=o(),W=4+o()*16;let tt=0,J=0;$===0&&(tt=p.x0+H*(p.x1-p.x0),J=p.z0-W),$===1&&(tt=p.x0+H*(p.x1-p.x0),J=p.z1+W),$===2&&(tt=p.x0-W,J=p.z0+H*(p.z1-p.z0)),$===3&&(tt=p.x1+W,J=p.z0+H*(p.z1-p.z0)),wl(t,tt,J,1.6+o()*1.4,Be,o,1.25,!0)}}for(const A of r.outdoor){const[F,O,U,P]=A.rect;A.id==="fern_court"&&t.add("lawn",we(qe(_(F),_(O),_(U),_(P)),0),new zt("#b9c4a8")),A.id!=="forecourt"&&!Ns.has(A.id)&&c.push(Lt(_(A.centre[0]),Be+1.5,_(A.centre[1]))),Ns.has(A.id)&&c.push(Lt(_(A.centre[0]),1.5,_(A.centre[1])))}for(const A of r.spaces){const[F,O,U,P]=A.rect;t.box("sandstone",Lt(_(F)-.25,Be,_(O)-.25),Lt(_(F+U)+.25,-.004,_(O+P)+.25),{skip:["ny","py"]})}for(const A of r.doors){if(A.kind!=="garden")continue;const F=A.between.find(et=>i.outdoorById.has(et));if(Ns.has(F))continue;const O=A.between[0]===F?-1:1,U=A.normal[0]*O,P=A.normal[1]*O,B=_(A.centre[0]),$=_(A.centre[1]),H=_(A.width)/2+.3;for(let et=0;et<2;et++){const j=-.15-et*.15,st=A.wall_thickness/2+.25+et*.38,D=st+.38+(et===1?.2:0),Mt=B+U*st,ht=$+P*st,yt=B+U*D,gt=$+P*D,Ot=Math.min(Mt,yt)-(U===0?H:0),vt=Math.max(Mt,yt)+(U===0?H:0),N=Math.min(ht,gt)-(P===0?H:0),R=Math.max(ht,gt)+(P===0?H:0);t.box("sandstone",Lt(Ot,Be,N),Lt(vt,j,R),{skip:["ny"]}),u.push({x0:Ot,z0:N,x1:vt,z1:R,y:j})}const W=0,tt=A.wall_thickness/2+.25,J=Math.min(B+U*W,B+U*tt)-(U===0?H:0),ot=Math.max(B+U*W,B+U*tt)+(U===0?H:0),dt=Math.min($+P*W,$+P*tt)-(P===0?H:0),at=Math.max($+P*W,$+P*tt)+(P===0?H:0);t.box("sandstone",Lt(J,Be,dt),Lt(ot,0,at),{skip:["ny"]}),u.push({x0:J,z0:dt,x1:ot,z1:at,y:0})}const b=new Map,T=A=>r.doors.some(F=>{if(!F.between.includes(A.in))return!1;const O=F.wall_axis==="x"?A.x-F.centre[0]:A.y-F.centre[1],U=F.wall_axis==="x"?A.y-F.centre[1]:A.x-F.centre[0];return Math.abs(O)<F.width/2+(A.r??.1)+.2&&Math.abs(U)<1.2});for(const A of r.props)if(A.kind==="column"&&!T(A)){let F=b.get(A.in);F||b.set(A.in,F=[]),F.push(A)}const y=(A,F,O,U,P,B)=>{const $=O*1.45;t.box("sandstone",Lt(A-$,P,F-$),Lt(A+$,P+.22,F+$),{skip:["ny"]});const H=new un(O*1.25,O*1.32,.14,28);H.translate(A,P+.29,F),t.add("sandstone",Ve(H,2*Math.PI*O,.2));const W=U-.22-.14-.4,tt=new un(O*.88,O,W,32,1,!0);tt.translate(A,P+.36+W/2,F),t.add(B,Ve(tt,2*Math.PI*O,W));const J=new un(O*1.3,O*.88,.22,28);J.translate(A,P+U-.29,F),t.add("sandstone",Ve(J,2*Math.PI*O,.2));const ot=O*1.42;t.box("sandstone",Lt(A-ot,P+U-.18,F-ot),Lt(A+ot,P+U,F+ot)),e.circle(A,F,O*1.2),E(A,F,$*4.6,$*4.6,P,!0)};{const A=b.get("rotunda")??[],F=_(34),O=_(34.96),U=A.length?Math.hypot(_(A[0].x)-F,_(A[0].y)-O):5,P=6.2;for(const H of A)y(_(H.x),_(H.y),Math.max(_(H.r),.26),P,0,"marble");const B=[Lt(U-.42,0,0),Lt(U+.42,0,0),Lt(U+.42,.55,0),Lt(U+.5,.62,0),Lt(U+.5,.72,0),Lt(U-.5,.72,0),Lt(U-.5,.62,0),Lt(U-.42,.55,0),Lt(U-.42,0,0)],$=new si(B.map(H=>new ut(H.x,H.y)),96);$.translate(F,P,O),t.add("sandstone",Ve($,2*Math.PI*U,2))}{const A=b.get("garth")??[];if(A.length){for(const D of A)y(_(D.x),_(D.y),Math.max(_(D.r),.13),3,0,"sandstone");const O=A.map(D=>_(D.x)),U=A.map(D=>_(D.y)),[P,B,$,H]=[Math.min(...O),Math.max(...O),Math.min(...U),Math.max(...U)],W=.2;t.box("sandstone",Lt(P-W,3,$-W),Lt(B+W,3+.55,$+W)),t.box("sandstone",Lt(P-W,3,H-W),Lt(B+W,3+.55,H+W)),t.box("sandstone",Lt(P-W,3,$+W),Lt(P+W,3+.55,H-W)),t.box("sandstone",Lt(B-W,3,$+W),Lt(B+W,3+.55,H-W));const tt=i.outdoorById.get("garth"),[J,ot,dt,at]=tt.rect,et=qe(_(J),_(ot),_(dt),_(at)),j=new ai;j.moveTo(P+W,$+W),j.lineTo(P+W,H-W),j.lineTo(B-W,H-W),j.lineTo(B-W,$+W),j.closePath(),et.holes.push(j),t.add("ceiling",we(et,3+.5,!0)),t.add("roof",we(et,3+.62));const st=qe(_(J),_(ot),_(dt),_(at));st.holes.push(j.clone()),t.add("paving",we(st,.004))}}const S=r.props.find(A=>A.kind==="portico");let C=0;if(S){const A=[...b.get("forecourt")??[]].sort((at,et)=>at.x-et.x),F=A.length/2,O=A.length>=4&&A.length%2===0?A.filter((at,et)=>et!==F-1&&et!==F):A,U=5.4;for(const at of O)y(_(at.x),_(at.y),Math.max(_(at.r),.3),U,0,"sandstone");const P=_(S.x)-.15,B=_(S.x+S.w)+.15,$=_(S.y)-.2,H=_(S.y+S.h)+.15;t.box("sandstone",Lt(P,U,$),Lt(B,U+.95,H)),t.box("sandstone",Lt(P-.1,U+.95,$-.1),Lt(B+.1,U+1.1,H+.1)),C=U+.48;const W=new Ti,tt=B-P+.2;W.moveTo(-tt/2,0),W.lineTo(tt/2,0),W.lineTo(0,1.55),W.closePath();const J=new qr(W,{depth:H-$+.2,bevelEnabled:!1});J.translate((P+B)/2,U+1.1,$-.1),Sl(J),t.add("sandstone",J);const ot=_(S.y+S.h);t.box("marble",Lt(_(S.x),Be,_(S.y)-.3),Lt(_(S.x+S.w),0,ot),{skip:["ny"]}),u.push({x0:_(S.x),z0:_(S.y)-.3,x1:_(S.x+S.w),z1:ot,y:0});const dt=r.props.filter(at=>at.kind==="step").sort((at,et)=>at.y-et.y);dt.forEach((at,et)=>{const j=-((et+1)*-Be)/(dt.length+1),st=_(at.x)-.6*(et+1),D=_(at.x+at.w)+.6*(et+1),Mt=_(at.y),ht=_(at.y+at.h);t.box("sandstone",Lt(st,Be,Mt-.02),Lt(D,j,ht),{skip:["ny"]}),u.push({x0:st,z0:Mt,x1:D,z1:ht,y:j})})}const z=r.props.filter(A=>A.kind==="plinth"),V=r.props.filter(A=>A.kind==="path"||A.kind==="paving"),k=(A,F,O)=>{const U=Math.max(_(O.x)-A,0,A-_(O.x+O.w)),P=Math.max(_(O.y)-F,0,F-_(O.y+O.h));return Math.hypot(U,P)},G=A=>{const F=z.filter(et=>et.in===A.in),O=1.3,U=(et,j)=>F.every(st=>k(et,j,st)>=O),P=_(A.x),B=_(A.y);if(U(P,B))return[P,B];const $=i.outdoorById.get(A.in);if(!$)return[P,B];const[H,W,tt,J]=$.rect.map(_),ot=Math.min(1.4,tt/4,J/4);let dt=[P,B],at=1/0;for(let et=H+ot;et<=H+tt-ot;et+=.1)for(let j=W+ot;j<=W+J-ot;j+=.1){const st=Math.hypot(et-P,j-B);st>=at||!U(et,j)||V.some(D=>D.in===A.in&&k(et,j,D)<.4)||(dt=[et,j],at=st)}return dt};for(const A of r.props){const F=M(A.in);switch(A.kind){case"paving":t.add("paving",we(qe(_(A.x),_(A.y),_(A.w),_(A.h)),F+.006));break;case"gravel":t.add("gravel",we(qe(_(A.x),_(A.y),_(A.w),_(A.h)),F+.002));break;case"lawn":t.add("lawn",we(qe(_(A.x),_(A.y),_(A.w),_(A.h)),F+.008),new zt("#ffffff"));break;case"path":t.add(A.in==="garth"?"paving":"gravel",we(qe(_(A.x),_(A.y),_(A.w),_(A.h)),F+.012));break;case"path_loop":{const O=_(A.path_width??.5),U=new Ti;Ds(U,_(A.x),_(A.y),_(A.w),_(A.h),_(A.corner_radius??1));const P=new ai;Ds(P,_(A.x)+O,_(A.y)+O,_(A.w)-2*O,_(A.h)-2*O,Math.max(.1,_(A.corner_radius??1)-O)),U.holes.push(P),t.add("gravel",we(U,F+.01,!1,12));break}case"stepping_stone":t.box("sandstone",Lt(_(A.x),F,_(A.y)),Lt(_(A.x+A.w),F+.05,_(A.y+A.h)),{skip:["ny"]});break;case"tree":{const O=A.in.endsWith("atrium"),U=O?.62:F,P=_(A.r),[B,$]=G(A);wl(t,B,$,P,U,o,O?.9:1.1),O?(E(B,$,1.3,1.3,U,!0,1.3),E(B,$,P*5.6,P*5.6,0,!0,1.4),E(B,$,P*2.2,P*2.2,0,!0,.9)):(E(B,$,1.1,1.1,F,!0),E(B,$,P*2.6,P*2.6,F,!0,.45)),e.circle(B,$,.3);break}case"fern":qx(t,_(A.x),_(A.y),_(A.r)*1.3,F,o);break;case"hedge":{const O=Math.min(_(A.x1),_(A.x2)),U=Math.max(_(A.x1),_(A.x2)),P=Math.min(_(A.y1),_(A.y2)),B=Math.max(_(A.y1),_(A.y2)),$=.32,H=A.in==="fern_court"?0:Be,W=U-O>B-P?"x":"z",tt=(ht,yt)=>!!i.spaceAt(ht/s,yt/s),J=(P+B)/2,ot=(O+U)/2,dt=(ht,yt)=>W==="x"?![-$,0,$].some(gt=>tt(ht,yt+gt)):![-$,0,$].some(gt=>tt(ht+gt,yt)),at=(W==="x"?dt(O-$,J):dt(ot,P-$))?$:0,et=(W==="x"?dt(U+$,J):dt(ot,B+$))?$:0,j=W==="x"?O-at:O-$,st=W==="x"?U+et:U+$,D=W==="z"?P-at:P-$,Mt=W==="z"?B+et:B+$;t.box("foliage",Lt(j,H,D),Lt(st,H+1.1,Mt),{skip:["ny"],tint:new zt("#e4ecd8")}),e.box(j,D,st,Mt);break}case"bench":{const O=_(A.x),U=_(A.y),P=_(A.x+A.w),B=_(A.y+A.h),$=P-O>B-U;t.box("walnut",Lt(O,F+.4,U),Lt(P,F+.47,B));const H=(W,tt,J,ot)=>t.box("sandstone",Lt(W,F,tt),Lt(J,F+.4,ot),{skip:["ny","py"]});$?(H(O+.15,U+.05,O+.33,B-.05),H(P-.33,U+.05,P-.15,B-.05)):(H(O+.05,U+.15,P-.05,U+.33),H(O+.05,B-.33,P-.05,B-.15)),e.box(O,U,P,B),E((O+P)/2,(U+B)/2,P-O,B-U,F);break}case"plinth":{const O=_(A.x+A.w/2),U=_(A.y+A.h/2),P=Math.max(_(A.w)/2,.42),B=A.in==="rotunda"?1:1.1;t.box("marble",Lt(O-P,F,U-P),Lt(O+P,F+B,U+P),{skip:["ny"]}),t.box("sandstone",Lt(O-P-.04,F,U-P-.04),Lt(O+P+.04,F+.1,U+P+.04),{skip:["ny"]}),o();const $=h.get(A.in)??0;h.set(A.in,$+1);let H=0,W=1/0;for(const ot of r.doors){if(!ot.between.includes(A.in))continue;const dt=_(ot.centre[0])-O,at=_(ot.centre[1])-U;dt*dt+at*at<W&&(W=dt*dt+at*at,H=Math.atan2(dt,at))}const{obj:tt,tick:J}=Rx(A.in,$,P,H);tt.position.set(O,F+B,U),n.add(tt),J&&(tt.userData.tick=J,l.push(tt)),e.box(O-P,U-P,O+P,U+P),E(O,U,P*2+.08,P*2+.08,F),E(O,U,P*1.3,P*1.3,F+B,!0,.8);break}case"desk":{const O=_(A.x),U=_(A.y),P=_(A.x+A.w),B=_(A.y+A.h);if(t.box("walnut",Lt(O+.05,0,U+.05),Lt(P-.05,1,B-.05),{skip:["ny"]}),t.box("marble",Lt(O,1,U),Lt(P,1.06,B)),t.box("sandstone",Lt(O+.03,0,U+.03),Lt(P-.03,.1,B-.03),{skip:["ny"]}),A.in==="foyer"){const $=Gx(i,{x:A.x+A.w/2,y:A.y+A.h+.45});$.position.set((O+P)/2,1.06,(U+B)/2),n.add($)}e.box(O,U,P,B),E((O+P)/2,(U+B)/2,P-O,B-U,0);break}case"planter":{const O=_(A.x)+.2,U=_(A.y)+.2,P=_(A.x+A.w)-.2,B=_(A.y+A.h)-.2;t.box("sandstone",Lt(O,0,U),Lt(P,.6,B),{skip:["ny","py"]}),t.box("sandstone",Lt(O-.05,.6,U-.05),Lt(P+.05,.66,B+.05)),t.add("gravel",we(qe(O+.06,U+.06,P-O-.12,B-U-.12),.62)),e.box(O,U,P,B),E((O+P)/2,(U+B)/2,P-O+.1,B-U+.1,0);break}case"pool":{if(A.in==="east_atrium"){const dt=_(A.x+A.w/2),at=_(A.y),et=_(A.h);for(const j of[.14,.5,.86]){const st=at+et*j;Yx(t,dt,st,o),e.circle(dt,st,.62),E(dt,st,1.5,1.5,0,!0)}break}const O=_(A.x),U=_(A.y),P=_(A.w),B=_(A.h),$=_(A.corner_radius??.8),H=.22,W=new Ti;Ds(W,O,U,P,B,$);const tt=new ai;Ds(tt,O+H,U+H,P-2*H,B-2*H,$-H),W.holes.push(tt);const J=new qr(W,{depth:.42,bevelEnabled:!1,curveSegments:16});J.rotateX(Math.PI/2),J.translate(0,.42,0),Sl(J),t.add("marble",J);const ot=new Ti;Ds(ot,O+H,U+H,P-2*H,B-2*H,$-H),t.add("water",we(ot,.33,!1,16)),a.push(Lt(O+P/2,.5,U+B/2)),e.box(O,U+$*.3,O+P,U+B-$*.3),e.box(O+$*.3,U,O+P-$*.3,U+B);break}case"pond":{const O=_(A.x),U=_(A.y),P=_(A.rx),B=_(A.ry),$=new si([new ut(1.12,-.05),new ut(1.12,.1),new ut(1.06,.14),new ut(1,.1),new ut(1,-.05)],72);$.scale(P,1,B),$.translate(O,F,U),t.add("sandstone",Ve($,2*Math.PI*Math.max(P,B),.3));const H=new Zs(1,72);H.rotateX(-Math.PI/2),H.scale(P,1,B),H.translate(O,F+.04,U),t.add("water",Ws(H)),a.push(Lt(O,F+.4,U)),e.add({kind:"ellipse",x:O,z:U,rx:P*1.08,rz:B*1.08});break}case"fountain":{const O=_(A.x),U=_(A.y),P=_(A.r),B=new si([new ut(P+.08,0),new ut(P+.08,.45),new ut(P,.5),new ut(P-.12,.45),new ut(P-.12,.1)],64);B.translate(O,F,U),t.add("sandstone",Ve(B,2*Math.PI*P,.6));const $=new Zs(P-.12,64);$.rotateX(-Math.PI/2),$.translate(O,F+.38,U),t.add("water",Ws($));const H=new si([new ut(.16,0),new ut(.12,.6),new ut(.08,.95),new ut(.42,1.1),new ut(.47,1.19),new ut(.42,1.2),new ut(.1,1.06),new ut(.06,1.08),new ut(.05,1.35),new ut(.1,1.45),new ut(0,1.5)],40);H.translate(O,F+.3,U),t.add("sandstone",Ve(H,1.5,1.5));const W=new jr(.055,.36,40);W.rotateX(-Math.PI/2),W.translate(O,F+.3+1.16,U),t.add("water",Ws(W)),a.push(Lt(O,F+1,U)),e.circle(O,U,P+.08);break}}}const X=(A,F)=>{for(const B of u)if(A>=B.x0&&A<=B.x1&&F>=B.z0&&F<=B.z1)return B.y;const O=A/s,U=F/s;if(i.spaceAt(O,U))return 0;const P=i.outdoorAt(O,U);return P&&Ns.has(P.id)?0:Be};return n.add(Xx(v)),{heightAt:X,water:a,gardens:c,animated:l,bounds:p,friezeY:C,portico:S}}function Xx(i){const t=new ae,e=.38;for(const n of[!1,!0]){const s=i.filter(f=>f.round===n);if(!s.length)continue;const r=[],o=[],a=[],c=[];for(const f of s){const d=f.y+.018,m=r.length/3;if(n){const[p,M,_,v]=[f.x-f.w/2,f.x+f.w/2,f.z-f.d/2,f.z+f.d/2];r.push(p,d,_,M,d,_,M,d,v,p,d,v),o.push(0,0,1,0,1,1,0,1);for(let w=0;w<4;w++)a.push(0,0,0,f.a);c.push(m,m+2,m+1,m,m+3,m+2);continue}const x=[f.x-f.w/2-e,f.x-f.w/2,f.x+f.w/2,f.x+f.w/2+e],g=[f.z-f.d/2-e,f.z-f.d/2,f.z+f.d/2,f.z+f.d/2+e];for(let p=0;p<4;p++)for(let M=0;M<4;M++){r.push(x[M],d,g[p]),o.push(.5,.5);const _=M>0&&M<3&&p>0&&p<3;a.push(0,0,0,_?f.a:0)}for(let p=0;p<3;p++)for(let M=0;M<3;M++){const _=m+p*4+M;c.push(_,_+4,_+1,_+1,_+4,_+5)}}const l=new pe;l.setAttribute("position",new Nt(r,3)),l.setAttribute("uv",new Nt(o,2)),l.setAttribute("color",new Nt(a,4)),l.setIndex(c);const h=new Bn({map:n?$x():null,vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ye}),u=new Yt(l,h);u.renderOrder=1,t.add(u)}return t}function $x(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new ci(i);return n.colorSpace=ge,n}function Sl(i){const t=i,e=t.attributes.position,n=t.attributes.normal??(t.computeVertexNormals(),t.attributes.normal),s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),c=Math.abs(n.getZ(r));a>=o&&a>=c?(s[r*2]=e.getX(r),s[r*2+1]=e.getZ(r)):o>=c?(s[r*2]=e.getZ(r),s[r*2+1]=e.getY(r)):(s[r*2]=e.getX(r),s[r*2+1]=e.getY(r))}t.setAttribute("uv",new Nt(s,2))}function wl(i,t,e,n,s,r,o=1,a=!1){ox(i,t,e,s,r,{crown:n*1.35*o,trunk:(1.7+n*.9)*o*.85,radius:(.09+n*.06)*1.1,sprig:a?1.5:.78,far:a})}function qx(i,t,e,n,s,r){for(let a=0;a<9;a++){const c=a/9*Math.PI*2+r()*.4,l=n*(.8+r()*.4),h=new fn(1,10,6);h.scale(l/2,.025,.09*l),h.rotateZ(.5+r()*.35),h.translate(l/2*.85,.12,0),h.rotateY(c),h.translate(t,s,e);const u=new zt().setHSL(.26,.45,.8+r()*.1);i.add("foliage",Ve(h,.6,.3),u)}}function Yx(i,t,e,n){i.box("sandstone",Lt(t-.4,0,e-.4),Lt(t+.4,.16,e+.4),{skip:["ny"]});const s=[[.3,.16],[.3,.22],[.2,.26],[.14,.34],[.13,.42],[.2,.46],[.18,.5],[.3,.6],[.42,.76],[.46,.9],[.44,1],[.4,1.04],[.43,1.07],[.5,1.1],[.52,1.15],[.48,1.17],[.42,1.12],[.4,1.05]].map(([l,h])=>new ut(l,h)),r=new si(s,48);r.translate(t,0,e),i.add("sandstone",Ve(r,2*Math.PI*.45,1.2));for(let l=0;l<16;l++){const h=l/16*Math.PI*2,u=new fn(1,10,8);u.scale(.05,.13,.035),u.translate(.425,.74,0),u.rotateY(h),u.translate(t,0,e),i.add("sandstone",Ve(u,.3,.3))}const o=new Zs(.41,32);o.rotateX(-Math.PI/2),o.translate(t,1.06,e),i.add("gravel",Ws(o),new zt("#7d6a55"));const a=(l,h,u,f,d)=>{const x=Math.cos(u);for(let g=0;g<11;g++){const p=(g+.5)/11,M=p*h,_=x*M,v=Math.sin(u)*M-f*M*M,w=Math.atan2(Math.sin(u)-2*f*M,x),E=.15*h*Math.sin(Math.PI*Math.min(1,.15+p*.95))+.02,b=y=>{y.rotateZ(w),y.translate(_,v,0),y.rotateY(l),y.translate(t,1.1,e),i.add("foliage",Ve(y,.4,.2),d)},T=new un(.006,.008,h/11,4,1,!0);T.rotateZ(-Math.PI/2),b(T);for(const y of[-1,1]){const S=new fn(1,6,3);S.scale(.024,.006,E/2),S.translate(0,0,y*E/2),S.rotateY(y*.55),S.rotateX(y*-.25),b(S)}}},c=36;for(let l=0;l<c;l++){const h=l/c*Math.PI*2+n()*.25,u=l%3!==0,f=u?1.25+n()*.35:.85+n()*.25,d=u?.75+n()*.2:1.1+n()*.15,m=u?.5+n()*.15:.4+n()*.12,x=new zt().setHSL(.24+n()*.04,.45,.8+n()*.12);a(h,f,d,m,x)}}const St=(i,t,e)=>new I(i,t,e);function Zx(i,t,e){const n=i.S,s=i.level,r=new zt(zs,zs,zs),o=v=>{const w=i.spaceById.get(v);if(!w)return{key:"ashlar",ceil:1/0,trim:null,base:v==="garth"||v==="fern_court"?0:Be};if(w.kind==="room"){const E=new zt(1.25,1.25,1.25).multiplyScalar(zs);return{key:`wall_${w.wing}`,tint:E,dim:r,ceil:w.ceiling_height,trim:Ba[w.wing]?.trim??"walnut",base:0}}return{key:"plaster",ceil:w.ceiling_height,trim:"marble",base:0}},a=(v,w,E,b,T,y,S,C,z)=>{if(C-S<.001||y-T<.001)return;const V=(F,O)=>w==="x"?St(F,O,E):St(E,O,F),k=w==="x"?St(0,0,b):St(b,0,0),G=St(k.z,0,-k.x);let X=[V(T,S),V(y,S),V(y,C),V(T,C)];new I().subVectors(X[1],X[0]).cross(new I().subVectors(X[2],X[0])).dot(k)<0&&(X=[X[1],X[0],X[3],X[2]]),t.quad(v,X,X.map(F=>[F.dot(G),F.y]),z)},c=(v,w,E,b,T,y,S,C,z=T,V=y)=>{const k=o(v);S<.01&&(S=Math.min(S,k.base));const G=Math.min(C,k.ceil);if(a(k.key,w,E,b,T,y,S,Math.max(S,G),k.tint),C>G&&a("ashlar",w,E,b,T,y,Math.max(S,G),C),!k.trim)return;const X=(A,F,O,U,P)=>{if(O<=S+.001)return;F=Math.max(F,S);const B=E,$=E+b*U,[H,W]=[Math.min(B,$),Math.max(B,$)];w==="x"?t.box(A,St(z,F,H),St(V,O,W),{skip:[P],tint:k.dim}):t.box(A,St(H,F,z),St(W,O,V),{skip:[P],tint:k.dim})};S<.01&&X(k.trim,-.01,.17,.02,"ny"),k.ceil<1/0&&k.ceil<=C+.001&&X("sandstone",k.ceil-.16,k.ceil,.06,"py")},l=v=>v.a[1]===v.b[1]?"x":"z",h=v=>i.spaceById.get(v)?.ceiling_height??0,u=(v,w,E,b)=>s.walls.find(T=>{if(T===v||l(T)!==w)return!1;const y=w==="x"?T.a[1]:T.a[0];if(Math.abs(y-E)>.02)return!1;const S=w==="x"?T.a[0]:T.a[1],C=w==="x"?T.b[0]:T.b[1];return Math.abs(S-b)<.02||Math.abs(C-b)<.02}),f=(v,w,E,b)=>{const T=s.walls.filter(z=>{if(z===v||l(z)===w)return!1;const V=w==="x"?z.a[0]:z.a[1];if(Math.abs(V-b)>.02)return!1;const k=Math.min(w==="x"?z.a[1]:z.a[0],w==="x"?z.b[1]:z.b[0]),G=Math.max(w==="x"?z.a[1]:z.a[0],w==="x"?z.b[1]:z.b[0]);return E>=k-.02&&E<=G+.02});if(!T.length)return v.thickness/2;const y=Math.max(...T.map(z=>z.thickness))/2,S=Math.min(...T.map(z=>z.thickness))/2,C=new Set;for(const z of T){const V=Math.min(w==="x"?z.a[1]:z.a[0],w==="x"?z.b[1]:z.b[0]),k=Math.max(w==="x"?z.a[1]:z.a[0],w==="x"?z.b[1]:z.b[0]);V<E-.02&&C.add(-1),k>E+.02&&C.add(1)}return C.size>1?S-.012:y},d=(v,w,E,b,T,y,S,C,z)=>{if(C-S<.001||Math.abs(b-E)<.001)return;const V=w==="x"?St(y,0,0):St(0,0,y),k=(A,F)=>w==="x"?St(T,F,A):St(A,F,T);let G=[k(E,S),k(b,S),k(b,C),k(E,C)];new I().subVectors(G[1],G[0]).cross(new I().subVectors(G[2],G[0])).dot(V)<0&&(G=[G[1],G[0],G[3],G[2]]),t.quad(v,G,G.map(A=>[w==="x"?A.z:A.x,A.y]),z)},m=(v,w,E,b,T,y,S)=>{if(S-y<.001)return;const C=v==="x"?St(T,0,0):St(0,0,T),z=v==="x"?[St(b,y,w-E/2),St(b,y,w+E/2),St(b,S,w+E/2),St(b,S,w-E/2)]:[St(w-E/2,y,b),St(w+E/2,y,b),St(w+E/2,S,b),St(w-E/2,S,b)],k=new I().subVectors(z[1],z[0]).cross(new I().subVectors(z[2],z[0])).dot(C)<0?[z[1],z[0],z[3],z[2]]:z;t.quad("sandstone",k,k.map(G=>[v==="x"?G.z:G.x,G.y]))};for(const v of s.walls){const w=l(v),E=w==="x"?v.a[1]:v.a[0],b=E*n,T=v.thickness;let[y,S]=[w==="x"?v.a[0]:v.a[1],w==="x"?v.b[0]:v.b[1]],[C,z]=v.ends;y>S&&([y,S]=[S,y],[C,z]=[z,C]);const V=C==="join"?u(v,w,E,y):void 0,k=z==="join"?u(v,w,E,S):void 0,G=y*n-(C==="join"&&!V?f(v,w,E,y):0),X=S*n+(z==="join"&&!k?f(v,w,E,S):0),A=T/2/n+.06,F=(W,tt,J)=>{const ot=E+W*A,dt=w==="x"?i.spaceAt(tt,ot):i.spaceAt(ot,tt);return dt?dt.id:i.spaceById.has(J)?"outside":J},O=[],P=Math.max(1,Math.ceil((S-y-.24)/.1));let B=null;for(let W=0;W<=P;W++){const tt=P===0?(y+S)/2:y+.12+(S-y-.24)*W/P,J={at:tt,a:F(-1,tt,v.sides[0]),b:F(1,tt,v.sides[1])};if(!B)O.push({p0:y,p1:S,a:J.a,b:J.b});else if(J.a!==B.a||J.b!==B.b){let ot=(B.at+J.at)/2;for(const dt of[B.a,B.b,J.a,J.b]){const at=i.spaceById.get(dt)?.rect;if(at)for(const et of w==="x"?[at[0],at[0]+at[2]]:[at[1],at[1]+at[3]])et>B.at&&et<J.at&&(ot=et)}O[O.length-1].p1=ot,O.push({p0:ot,p1:S,a:J.a,b:J.b})}B=J}const $=O.map(W=>Math.max(v.height,h(W.a),h(W.b)));O.forEach((W,tt)=>{const J=tt===0,ot=tt===O.length-1,dt=J?G:W.p0*n,at=ot?X:W.p1*n,et=$[tt],j=J&&C==="join"&&!V?dt+.008:dt,st=ot&&z==="join"&&!k?at-.008:at;if(c(W.a,w,b-T/2,-1,dt,at,0,et,j,st),c(W.b,w,b+T/2,1,dt,at,0,et,j,st),w==="x"?t.box("sandstone",St(dt,et-.001,b-T/2-.01),St(at,et+.06,b+T/2+.01),{skip:["ny"]}):t.box("sandstone",St(b-T/2-.01,et-.001,dt),St(b+T/2+.01,et+.06,at),{skip:["ny"]}),!ot&&$[tt+1]!==et){const D=Math.max(et,$[tt+1]),Mt=Math.min(et,$[tt+1])+.06;m(w,b,T,at,et>$[tt+1]?1:-1,Mt,D)}}),C==="jamb"&&m(w,b,T,G,-1,0,$[0]),z==="jamb"&&m(w,b,T,X,1,0,$[$.length-1]);const H=(W,tt,J,ot,dt)=>{for(const[at,et]of[[ot.a,-1],[ot.b,1]]){const j=o(at),st=Math.min(dt,j.ceil),D=j.base;d(j.key,w,b+et*W.thickness/2,b+et*T/2,tt,J,D,st,j.tint),dt>st&&d("ashlar",w,b+et*W.thickness/2,b+et*T/2,tt,J,st,dt)}};V&&V.thickness<T&&H(V,G,-1,O[0],$[0]),k&&k.thickness<T&&H(k,X,1,O[O.length-1],$[$.length-1]),w==="x"?e.box(G,b-T/2,X,b+T/2):e.box(b-T/2,G,b+T/2,X)}for(const v of s.doors){const w=v.wall_axis==="x"?"x":"z",E=w==="x"?v.centre[0]*n:v.centre[1]*n,b=w==="x"?v.centre[1]*n:v.centre[0]*n,T=v.width*n/2,y=v.wall_thickness,S=v.opening_height,C=Math.max(v.wall_height,...v.between.map(h)),V=((w==="x"?v.normal[1]:v.normal[0])>=0?1:-1)===1?-1:1,k=-V,[G,X]=[E-T,E+T];for(const[U,P]of[[v.between[0],V],[v.between[1],k]]){const B=b+P*y/2;c(U,w,B,P,G,X,S,C);const $=v.kind==="archway"||v.kind==="entrance"?.2:.13,H=.035,W=B,tt=B+P*H,[J,ot]=[Math.min(W,tt),Math.max(W,tt)],dt=o(U).dim,at=(et,j,st,D)=>{w==="x"?t.box("sandstone",St(et,st,J),St(j,D,ot),{skip:["ny"],tint:dt}):t.box("sandstone",St(J,st,et),St(ot,D,j),{skip:["ny"],tint:dt})};C-S>$+.02&&(at(G-$,G+.006,0,S-.006),at(X-.006,X+$,0,S-.006),at(G-$,X+$,S-.006,S+$))}const A=(U,P)=>{const B=w==="x"?[St(G,U,b-y/2),St(X,U,b-y/2),St(X,U,b+y/2),St(G,U,b+y/2)]:[St(b-y/2,U,G),St(b+y/2,U,G),St(b+y/2,U,X),St(b-y/2,U,X)],$=new I().subVectors(B[1],B[0]).cross(new I().subVectors(B[2],B[0])),H=P?-1:1;return $.y*H<0?[B[1],B[0],B[3],B[2]]:B},F=U=>[U.x,-U.z];let O=A(S,!0);t.quad("sandstone",O,O.map(F)),O=A(C+.06,!1),t.quad("sandstone",O,O.map(F)),O=A(.003,!1),t.quad("marble",O,O.map(F))}const x=v=>{const[w,E,b,T]=v.rect;return{x:w*n,z:E*n,w:b*n,d:T*n}},g=v=>v.ceiling_height+.45,p=(v,w,E)=>{const[b,T]=Rh(w),y=b/(E.w/Math.max(1,Math.round(E.w/b))),S=T/(E.d/Math.max(1,Math.round(E.d/T))),C=v.attributes.position,z=v.attributes.uv;for(let V=0;V<C.count;V++)z.setXY(V,(C.getX(V)-E.x)*y,-(C.getZ(V)-E.z)*S);return v},M=(v,w,E,b,T,y,S,C,z)=>{const[V,k,G,X]=C,A=[St(w,y,E),St(b,y,E),St(b,y,T),St(w,y,T)],F=[[V,k],[G,k],[G,X],[V,X]];t.quad(v,A,F,z)},_=.32;for(const v of s.spaces){const w=x(v),E=v.kind==="room",b=E?Ba[v.wing]:void 0,T=E?`floor_${v.wing}`:v.kind==="rotunda"?"marble":"travertine",y=E?r:void 0,S=we(qe(w.x,w.z,w.w,w.d),0);t.add(T,E?p(S,T,w):S,y);const C=v.ceiling_height;if(v.kind==="atrium"){Kx(i,t,v,w);continue}if(v.kind==="rotunda"){Jx(i,t,v,w);continue}const z=E?`ceil_${v.wing}`:"ceiling";t.add("roof",we(qe(w.x-.2,w.z-.2,w.w+.4,w.d+.4),g(v)));let V,k;if(v.kind==="corridor"){const D=w.w>w.d;V=D?1.2:w.w*.32,k=D?w.d*.32:1.2}else V=Math.max(1.1,w.w*.3),k=Math.max(1.1,w.d*.3);const G=qe(w.x,w.z,w.w,w.d);if(!(w.w-2*V>.6&&w.d-2*k>.6)){t.add(z,p(we(G,C,!0),z,w),y);continue}const A=w.x+V,F=w.x+w.w-V,O=w.z+k,U=w.z+w.d-k,P=new ai;P.moveTo(A,O),P.lineTo(A,U),P.lineTo(F,U),P.lineTo(F,O),P.closePath(),G.holes.push(P),t.add(z,p(we(G,C,!0),z,w),y);const B=b?.trim??"sandstone",$=C+_,H=(D,Mt)=>{const ht=D.distanceTo(Mt);t.quad(B,[D,Mt,St(Mt.x,$,Mt.z),St(D.x,$,D.z)],[[0,0],[0,ht],[_,ht],[_,0]],y)};H(St(A,C,O),St(F,C,O)),H(St(F,C,O),St(F,C,U)),H(St(F,C,U),St(A,C,U)),H(St(A,C,U),St(A,C,O));const W=b?.pane??.7,tt=F-A,J=U-O;let ot=W,dt=W;b?.glazing==="oblong"&&(tt>J?ot=W*2:dt=W*2);const at=Math.max(1,Math.round(tt/ot)),et=Math.max(1,Math.round(J/dt));M(E?`laylight_${v.wing}`:"laylight",A,O,F,U,$,!0,[0,0,at,et]);const j=.09,st=C-.06;t.box(B,St(A-j,st,O-j),St(F+j,C,O),{skip:["py"],tint:y}),t.box(B,St(A-j,st,U),St(F+j,C,U+j),{skip:["py"],tint:y}),t.box(B,St(A-j,st,O),St(A,C,U),{skip:["py"],tint:y}),t.box(B,St(F,st,O),St(F+j,C,U),{skip:["py"],tint:y})}}function Kx(i,t,e,n){const s=i.S,r=e.ceiling_height,o=i.level.props.find(g=>g.kind==="rooflight"&&g.in===e.id),a=o?{x:o.x*s,z:o.y*s,w:o.w*s,d:o.h*s}:{x:n.x+1,z:n.z+1,w:n.w-2,d:n.d-2},c=(g,p,M,_)=>{const v=qe(g,p,M,_),w=new ai;return w.moveTo(a.x,a.z),w.lineTo(a.x,a.z+a.d),w.lineTo(a.x+a.w,a.z+a.d),w.lineTo(a.x+a.w,a.z),w.closePath(),v.holes.push(w),v};t.add("ceiling",we(c(n.x,n.z,n.w,n.d),r,!0)),t.add("roof",we(c(n.x-.2,n.z-.2,n.w+.4,n.d+.4),r+.35));const l=r+.35,h=[[St(a.x,0,a.z),St(a.x+a.w,0,a.z)],[St(a.x+a.w,0,a.z),St(a.x+a.w,0,a.z+a.d)],[St(a.x+a.w,0,a.z+a.d),St(a.x,0,a.z+a.d)],[St(a.x,0,a.z+a.d),St(a.x,0,a.z)]];for(const[g,p]of h){const M=[St(g.x,r,g.z),St(p.x,r,p.z),St(p.x,l,p.z),St(g.x,l,g.z)],_=g.distanceTo(p);t.quad("sandstone",M,[[0,0],[0,_],[l-r,_],[l-r,0]])}const u=r+.3,f=new An(a.w,a.d);f.rotateX(-Math.PI/2),f.translate(a.x+a.w/2,u,a.z+a.d/2),t.add("glass",f);const d=.06,m=Math.max(2,Math.round(a.w/1.4)),x=Math.max(2,Math.round(a.d/1.4));for(let g=0;g<=m;g++){const p=a.x+a.w*g/m;t.box("bronze",St(p-d/2,u-.14,a.z),St(p+d/2,u,a.z+a.d))}for(let g=0;g<=x;g++){const p=a.z+a.d*g/x;t.box("bronze",St(a.x,u-.1,p-d/2),St(a.x+a.w,u,p+d/2))}}function Jx(i,t,e,n){const s=i.S,r=e.ceiling_height,o=i.level.props.find(_=>_.kind==="dome"&&_.in===e.id),a=i.level.props.find(_=>_.kind==="oculus"&&_.in===e.id),c=(o?.x??e.centre[0])*s,l=(o?.y??e.centre[1])*s,h=Math.min((o?.r??3.9)*s,Math.min(n.w,n.d)/2-.05),u=(a?.r??1.4)*s,f=(_,v,w,E,b)=>{const T=qe(_,v,w,E),y=new ai;return y.absarc(c,l,b,0,Math.PI*2,!0),T.holes.push(y),T};t.add("ceiling",we(f(n.x,n.z,n.w,n.d,h),r,!0,64)),t.add("roof",we(f(n.x-.2,n.z-.2,n.w+.4,n.d+.4,h+.3),r+.35,!1,64));const d=Math.asin(Math.min(.95,u/h)),m=new fn(h,96,32,0,Math.PI*2,d,Math.PI/2-d);m.translate(c,r,l),t.add("coffers",m);const x=new fn(h+.3,96,32,0,Math.PI*2,Math.asin(Math.min(.95,u/(h+.3))),Math.PI/2-d);Ve(x,2*Math.PI*h,h*1.6),x.translate(c,r,l),t.add("roof",x);const g=r+Math.sqrt(h*h-u*u),p=new Ss(u+.05,.12,12,64);p.rotateX(Math.PI/2),p.translate(c,g+.05,l),Ve(p,2*Math.PI*u,.6),t.add("sandstone",p);const M=new Ss(h-.05,.1,10,96);M.rotateX(Math.PI/2),M.translate(c,r-.02,l),Ve(M,2*Math.PI*h,.6),t.add("sandstone",M)}function jx(i,t,e,n=[]){const s=i.S,r=new ae;t.add(r);const o=(c,l,h,u={})=>{const f=Math.min(320,4e3/l),d=f/420,m=document.createElement("canvas");m.width=Math.round(l*f),m.height=Math.round(h*f);const x=m.getContext("2d");x.fillStyle=u.bg??"#efe4d0",x.fillRect(0,0,m.width,m.height),u.border&&(x.strokeStyle=u.border,x.lineWidth=4,x.strokeRect(8,8,m.width-16,m.height-16)),x.textAlign="center",x.textBaseline="middle";const g=c.length;c.forEach((_,v)=>{let w=Math.round(parseFloat(_.font.match(/(\d+)px/)[1])*d);for(x.font=_.font.replace(/\d+px/,`${w}px`);x.measureText(_.text).width>m.width-60&&w>14;)w-=2,x.font=_.font.replace(/\d+px/,`${w}px`);x.fillStyle=_.color;const E=m.height*((v+.5)/g)+(g>1?v===0?4:-3:2)*d;x.globalAlpha=.5,x.fillStyle="#fffaf0",x.fillText(_.text,m.width/2,E+2),x.globalAlpha=1,x.fillStyle=_.color,x.fillText(_.text,m.width/2,E)});const p=new ci(m);p.colorSpace=ge,p.anisotropy=8;const M=new xe({map:p,roughness:.85,envMapIntensity:.5,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return new Yt(new An(l,h),M)};for(const c of i.level.doors){if(c.kind==="archway"||c.kind==="entrance")continue;const l=c.wall_axis,h=(l==="x"?c.normal[1]:c.normal[0])>=0?1:-1;for(let u=0;u<2;u++){const f=c.between[u],d=c.between[1-u];if(!i.spaceById.has(f))continue;const m=i.spaceById.get(f),x=i.spaceById.get(d),g=[];let p="#5d4a34";if(x?.kind==="room"){if(p=i.wingDeep(x.wing),m.kind!=="room"||m.wing!==x.wing){const G=i.wingById.get(x.wing);g.push({text:`WING ${G.id}  ·  ${G.title.toUpperCase()}`,font:`600 30px ${xn}`,color:p})}g.push({text:`${x.id}   ${x.name}`,font:`600 62px ${Ai}`,color:"#3a2e22"})}else g.push({text:i.placeName(d),font:`600 62px ${Ai}`,color:"#3a2e22"});const M=u===0?-h:h,_=c.wall_height,v=Math.min(m.ceiling_height,_),w=c.opening_height+.15,E=v-.2-w,b=g.length>1?.42:.3;if(E<b+.06)continue;const T=Math.min(Math.max(c.width*s+.9,1.9),3),y=o(g,T,b,{border:p+"66"}),S=w+.06+b/2,C=c.wall_thickness/2+.012,z=c.centre[0]*s+(l==="y"?M*C:0),V=c.centre[1]*s+(l==="x"?M*C:0);y.position.set(z,S,V);const k=l==="x"?new I(0,0,M):new I(M,0,0);y.rotation.y=Math.atan2(k.x,k.z),r.add(y)}}for(const c of i.level.props){if(c.kind!=="floor_sign")continue;const l=c.in?i.spaceById.get(c.in):void 0;if(!l)continue;const[h,u,f,d]=l.rect,m=f>=d?"x":"z",x=2.6,g=.52,p=(m==="x"?c.x+c.w/2:c.y+c.h/2)*s,M=m==="x"?[u,u+d]:[h,h+f],_=w=>i.level.doors.filter(E=>E.wall_axis===(m==="x"?"x":"y")&&Math.abs((m==="x"?E.centre[1]:E.centre[0])-w)<.02),v=w=>_(w).some(E=>E.between.some(b=>i.spaceById.get(b)?.wing===c.wing));M.sort((w,E)=>Number(v(E))-Number(v(w)));for(const w of M){const E=(m==="x"?h:u)*s+.4,b=(m==="x"?h+f:u+d)*s-.4,T=_(w).map(U=>{const P=(m==="x"?U.centre[0]:U.centre[1])*s,B=U.width*s/2+.2+.25;return[P-B,P+B]});let y=null;for(let U=0;U<=400;U++){for(const P of[p+U*.05,p-U*.05])if(!(P-x/2<E||P+x/2>b)&&!T.some(([B,$])=>P+x/2>B&&P-x/2<$)){y=P;break}if(y!==null)break}if(y===null)continue;const C=i.level.walls.find(U=>{const P=U.a[1]===U.b[1]?"x":"z";if(P!==m)return!1;const B=P==="x"?U.a[1]:U.a[0];if(Math.abs(B-w)>.02)return!1;const $=Math.min(P==="x"?U.a[0]:U.a[1],P==="x"?U.b[0]:U.b[1])*s,H=Math.max(P==="x"?U.a[0]:U.a[1],P==="x"?U.b[0]:U.b[1])*s;return y>=$&&y<=H})?.thickness??.2,V=(m==="x"?u+d/2:h+f/2)>w?1:-1,k=i.wingDeep(c.wing??"1"),G=i.wingById.get(c.wing??""),X=G?G.rooms.reduce((U,P)=>U+(i.spaceById.get(P)?.exhibits?.length??0),0):0,A=o([{text:G?`${G.id} · ${G.title}`.toUpperCase():"",font:`600 64px ${Ai}`,color:k},{text:G?`${G.rooms.length} rooms · ${X} exhibits`:"",font:`italic 400 40px ${xn}`,color:"#6a5c4b"}],x,g,{border:k+"66"}),F=w*s+V*(C/2+.012);m==="x"?A.position.set(y,1.72,F):A.position.set(F,1.72,y);const O=m==="x"?new I(0,0,V):new I(V,0,0);A.rotation.y=Math.atan2(O.x,O.z),r.add(A),n.push({x:A.position.x,z:A.position.z,half:x/2});break}}const a=e.portico;if(a&&a.x!==void 0){const c=a.x*s-.15,l=(a.x+a.w)*s+.15,h=(a.y+a.h)*s+.15,u=o([{text:i.title.toUpperCase().split(/\s+/).join("  "),font:`600 150px ${Ai}`,color:"#5a4630"}],(l-c)*.8,.62,{bg:"#eadcc3"});u.position.set((c+l)/2,e.y,h+.012),r.add(u)}return r}const Hr=.085,cs=.035,bl=.07,Lr=.024,Qx={corridor:{slot:1.55,maxH:1,gap:1.9,y:1.75},entrance_hall:{slot:1.9,maxH:1.3,gap:2,y:1.95},atrium:{slot:2.2,maxH:1.55,gap:2.6,y:2.2}},El=[4/3,3/2,4/5,4/3,1,5/4,3/2,3/4],t_=.6;function e_(i,t=[],e=0){const n=i.S,s=i.level,r=[];let o=0;const a=[];for(const h of s.spaces){const u=Qx[h.kind];if(!u)continue;const[f,d,m,x]=h.rect,g=[{axis:"x",line:d,lo:f,hi:f+m,inward:1},{axis:"x",line:d+x,lo:f,hi:f+m,inward:-1},{axis:"z",line:f,lo:d,hi:d+x,inward:1},{axis:"z",line:f+m,lo:d,hi:d+x,inward:-1}];for(const p of g){const M=s.walls.filter(b=>{const T=b.a[1]===b.b[1]?"x":"z";return T===p.axis&&Math.abs((T==="x"?b.a[1]:b.a[0])-p.line)<.02}),_=b=>{const T=p.axis==="x"?[b.a[0],b.b[0]]:[b.a[1],b.b[1]];return[Math.min(T[0],T[1]),Math.max(T[0],T[1])]};let v=[];for(const b of M){const[T,y]=_(b),S=Math.max(T,p.lo)*n,C=Math.min(y,p.hi)*n;C>S&&v.push([S,C])}const w=(b,T)=>{v=v.flatMap(([y,S])=>{if(T<=y||b>=S)return[[y,S]];const C=[];return b>y&&C.push([y,b]),T<S&&C.push([T,S]),C})};w(-1/0,p.lo*n+.45),w(p.hi*n-.45,1/0);for(const b of s.doors){if(b.wall_axis!==(p.axis==="x"?"x":"y")||Math.abs((p.axis==="x"?b.centre[1]:b.centre[0])-p.line)>.02)continue;const T=(p.axis==="x"?b.centre[0]:b.centre[1])*n,y=b.width*n/2+.2+.35;w(T-y,T+y)}for(const b of t){const T=p.axis==="x"?b.z:b.x;if(Math.abs(T-p.line*n)>.5)continue;const y=p.axis==="x"?b.x:b.z;w(y-b.half-.45,y+b.half+.45)}const E=(b,T)=>{const S=M.find(A=>{const[F,O]=_(A);return b>=F*n-.001&&b<=O*n+.001})?.thickness??.2,C=El[o++%El.length];let V=T-2*(Hr+cs),k=V/C;k>u.maxH&&(k=u.maxH,V=k*C);const G=p.line*n+p.inward*(S/2),X=p.axis==="x"?new I(0,0,p.inward):new I(p.inward,0,0);r.push({space:h.id,x:p.axis==="x"?b:G,z:p.axis==="x"?G:b,y:u.y,normal:X,w:V,h:k,aspect:C})};for(const[b,T]of v){const y=T-b;let S=Math.floor((y+u.gap)/(u.slot+u.gap)),C=u.slot;if(S===0){if(y<1.7)continue;S=1,C=y-.3}a.push({lo:b,hi:T,n:S,slot:C,gap:u.gap,place:E})}}}let c=a.reduce((h,u)=>h+u.n,0);const l=h=>(h.hi-h.lo)/(h.n+1)-h.slot;for(;c<e;){let h=null;for(const u of a)l(u)<u.gap*t_||(!h||l(u)/u.gap>l(h)/h.gap)&&(h=u);if(!h)break;h.n++,c++}for(const h of a){const u=(h.hi-h.lo)/h.n;for(let f=0;f<h.n;f++)h.place(h.lo+u*(f+.5),h.slot)}return r}class n_{constructor(t,e,n,s,r){this.aniso=r;const o=e_(t,n,e.length),a=Math.min(o.length,e.length);o.length>e.length&&console.warn(`[paintings] ${o.length} places but only ${e.length} paintings; ${o.length-a} left empty`);const c=[],l=[],h=new An(1,1),u=i_(e.slice(0,a)),f=[],d=new I(0,1,0);for(let m=0;m<a;m++){const x=o[m],g=e[m],p=Math.atan2(x.normal.x,x.normal.z),M=new Mn().setFromAxisAngle(d,p),_=new I(1,0,0).applyQuaternion(M),v=(O,U,P)=>new I(x.x,x.y,x.z).addScaledVector(_,O).addScaledVector(x.normal,P).setY(x.y+U),w=(O,U)=>(O.applyQuaternion(M),O.translate(U.x,U.y,U.z),O),E=(O,U,P,B,$,H)=>{const W=H-$,tt=($+H)/2,J=U+2*B;O.push(w(Ir(J,B,W),v(0,P/2+B/2,tt))),O.push(w(Ir(J,B,W),v(0,-P/2-B/2,tt))),O.push(w(Ir(B,P,W),v(-U/2-B/2,0,tt))),O.push(w(Ir(B,P,W),v(U/2+B/2,0,tt)))},b=x.w+2*cs,T=x.h+2*cs;E(l,x.w,x.h,cs,0,.03),E(c,b,T,Lr,0,bl),E(c,b+2*Lr,T+2*Lr,Hr-Lr,0,bl*.72);const y=x.w+2*(cs+Hr),S=x.h+2*(cs+Hr),C=new xe({color:"#8f8676",roughness:.78,envMapIntensity:.3}),z=new Yt(h,C);z.position.copy(v(0,0,.028)),z.quaternion.copy(M),z.scale.set(x.w,x.h,1),this.group.add(z),this.hung.push({spot:x,info:g,mesh:z,mat:C,state:"none"});const V=new An(Tl,Al),k=V.attributes.uv,[G,X,A,F]=u.uv(m);for(let O=0;O<k.count;O++)k.setXY(O,k.getX(O)?A:G,k.getY(O)?F:X);f.push(w(V,v(y/2+.12+Tl/2,-S/2+Al/2+.05,.008)))}if(c.length){const m=s,x=new xe({color:"#d9b46a",metalness:.85,roughness:.36,envMapIntensity:1.3,vertexColors:!0,normalMap:m.normalMap,normalScale:new ut(.25,.25)}),g=new Yt(Vn(c),x);g.castShadow=!0,this.group.add(g);const p=new xe({color:"#e8dfcc",roughness:.95});this.group.add(new Yt(Vn(l),p));const M=new xe({map:u.texture,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});this.group.add(new Yt(Vn(f),M))}}group=new ae;hung=[];loader=new vh;lastCheck=-1;get count(){return this.hung.length}update(t,e){if(!(e-this.lastCheck<.5)){this.lastCheck=e;for(const n of this.hung){const s=Math.hypot(t.x-n.spot.x,t.z-n.spot.z);s<34&&n.state==="none"?(n.state="loading",this.loader.load(`paintings/${n.info.file}`,r=>{if(n.state!=="loading"){r.dispose();return}r.colorSpace=ge,r.anisotropy=this.aniso;const o=n.spot.aspect;o>=1?(r.repeat.set(1,1/o),r.offset.set(0,(1-1/o)/2)):(r.repeat.set(o,1),r.offset.set((1-o)/2,0)),n.tex=r,n.mat.map=r,n.mat.color.set("#ffffff"),n.mat.needsUpdate=!0,n.state="ready"})):s>50&&n.state!=="none"&&(n.tex?.dispose(),n.tex=void 0,n.mat.map=null,n.mat.color.set("#8f8676"),n.mat.needsUpdate=!0,n.state="none")}}}}function Ir(i,t,e){const n=new Ge(i,t,e),s=n.attributes.position.count;return n.setAttribute("color",new Nt(new Float32Array(s*3).fill(1),3)),n}const Tl=.2,Al=.09;function i_(i){const s=Math.max(1,Math.ceil(i.length/8)),r=document.createElement("canvas");r.width=400*8,r.height=180*s;const o=r.getContext("2d");i.forEach((c,l)=>{const h=l%8*400,u=Math.floor(l/8)*180;o.fillStyle="#f4efe4",o.fillRect(h,u,400,180),o.strokeStyle="rgba(90,70,45,0.25)",o.lineWidth=3,o.strokeRect(h+2,u+2,396,176),o.fillStyle="#3a2e22",o.textAlign="left",o.textBaseline="top";let f=34;o.font=`italic 500 ${f}px ${Ai}`;const d=c.title.split(" "),m=[];let x="";for(const g of d){const p=x?`${x} ${g}`:g;o.measureText(p).width>360&&x?(m.push(x),x=g):x=p}m.push(x),m.length>2&&(f=28),o.font=`italic 500 ${f}px ${Ai}`,m.slice(0,3).forEach((g,p)=>o.fillText(g,h+20,u+18+p*(f+4))),o.font=`400 22px ${xn}`,o.fillStyle="#6a5c4b",o.fillText(c.medium,h+20,u+180-40)});const a=new ci(r);return a.colorSpace=ge,a.anisotropy=8,{texture:a,uv:c=>{const l=c%8/8,h=1-Math.floor(c/8)/s;return[l,h-1/s,l+1/8,h]}}}const s_=.002,r_=.0045,Go=i=>({polygonOffset:!0,polygonOffsetFactor:-i,polygonOffsetUnits:-2*i}),o_=1024,a_=256,c_=5.5,l_=24,Rl=14,h_=110,Cl=.46,u_=.93,Pl=1.9,f_=3.4,d_=new zt("#e9e1d1"),Ll=new zt("#f2ede4"),p_=new zt("#8a6a40"),m_=new zt("#fff2d2"),g_=new zt("#3b3128");class x_{constructor(t,e,n){this.data=t,this.progress=e;const s=t.S;for(const y of t.exhibits){const S=t.wallById.get(y.wall),C=S.thickness,z=new I(y.facing[0],0,y.facing[1]),{w:V,h:k}=y,G=y.facing[0]!==0?new I(S.a[0]*s,y.y,y.along):new I(y.along,y.y,S.a[1]*s);G.addScaledVector(z,C/2+.037);const X=Math.atan2(z.x,z.z),A=new I(z.z,0,-z.x),F={ex:y,index:this.panels.length,centre:G,normal:z,right:A,w:V,h:k,aspect:k/V,yaw:X};this.panels.push(F),this.byId.set(y.id,F)}const r=this.panels.length,o=new Ge(1,1,1),a=y=>{const S=y.clone();return S.vertexColors=!1,S},c=a(n.frame),l=a(n.bronze),h=new ji(o,c,r),u=new Ge(1,.007,.03),f=new ji(u,new Bn({toneMapped:!1}),r),d=new ji(this.plane,new Bn({map:__(),transparent:!0,blending:Yo,depthWrite:!1,toneMapped:!1,...Go(1)}),r),m=new Bn({color:new zt("#e9e1d1"),toneMapped:!1,...Go(1)}),x=new ji(this.plane,m,r),g=new un(.022,.022,1,12);g.rotateZ(Math.PI/2);const p=new ji(g,l,r),M=new Ge(.018,.018,.16),_=new ji(M,l,r),v=new ue,w=new Mn,E=new I,b=new I,T=new I(0,1,0);for(const y of this.panels)w.setFromAxisAngle(T,y.yaw),b.copy(y.centre).addScaledVector(y.normal,-.02),v.compose(b,w,E.set(y.w+2*Yr,y.h+2*Yr,.035)),h.setMatrixAt(y.index,v),b.copy(y.centre).addScaledVector(y.normal,s_),v.compose(b,w,E.set(y.w,y.h,1)),x.setMatrixAt(y.index,v),b.copy(y.centre).addScaledVector(y.normal,.13),b.y+=y.h/2+.1,v.compose(b,w,E.set(y.w*.55,1,1)),p.setMatrixAt(y.index,v),b.copy(y.centre).addScaledVector(y.normal,.06),b.y+=y.h/2+.1,v.compose(b,w,E.set(1,1,1)),_.setMatrixAt(y.index,v),b.copy(y.centre).addScaledVector(y.normal,.13),b.y+=y.h/2+.1-.024,v.compose(b,w,E.set(y.w*.52,1,1)),f.setMatrixAt(y.index,v),b.copy(y.centre).addScaledVector(y.normal,-.034),b.y-=.05,v.compose(b,w,E.set(y.w*1.7,y.h+.5,1)),d.setMatrixAt(y.index,v);d.renderOrder=1,h.castShadow=!0,h.receiveShadow=!0,p.castShadow=!1;for(const y of[h,x,p,_,f,d])y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),this.group.add(y);this.cards=x,this.frames=h,this.strips=f,this.washes=d,this.lit=new Float32Array(r),this.shown=new Float32Array(r).fill(-1),this.panels.forEach(y=>this.lit[y.index]=e.has(y.ex.id)?1:0),this.light(new I(1e6,0,1e6),0),e.onChange(y=>{this.layouts.delete(y);const S=this.byId.get(y);S&&this.live.has(S.index)&&this.redraw(S)})}panels=[];byId=new Map;group=new ae;live=new Map;layouts=new Map;plane=new An(1,1);wanted=[];lastPlan=-1;hover={panel:-1,link:null};lit;shown;cards;frames;strips;washes;layout(t){let e=this.layouts.get(t.ex.id);return e||(e=Hx(this.data,{id:t.ex.id,aspect:t.aspect},this.progress.has(t.ex.id)),this.layouts.set(t.ex.id,e)),e}redraw(t,e){const n=this.live.get(t.index);n&&(yl(this.layout(t),n.canvas,t.aspect,n.tier===2?e:void 0),n.tex.needsUpdate=!0)}materialise(t,e){const n=this.live.get(t.index),s=document.createElement("canvas");s.width=e===2?o_:a_,yl(this.layout(t),s,t.aspect,e===2&&this.hover.panel===t.index?this.hover.link??void 0:void 0);const r=new ci(s);if(r.colorSpace=ge,r.anisotropy=8,r.generateMipmaps=!0,r.minFilter=En,n){n.tex.dispose(),n.mat.map=r,n.mat.needsUpdate=!0,n.canvas=s,n.tex=r,n.tier=e;return}const o=new Bn({map:r,transparent:!0,opacity:0,toneMapped:!1,color:"#f2ede4",...Go(2)}),a=new Yt(this.plane,o);a.position.copy(t.centre).addScaledVector(t.normal,r_),a.rotation.y=t.yaw,a.scale.set(t.w,t.h,1),a.matrixAutoUpdate=!1,a.updateMatrix(),this.group.add(a),this.shown[t.index]>=0&&o.color.copy(Ll).multiplyScalar(this.shown[t.index]),this.live.set(t.index,{tier:e,canvas:s,tex:r,mesh:a,mat:o,fade:0})}release(t){const e=this.live.get(t);e&&(this.group.remove(e.mesh),e.tex.dispose(),e.mat.dispose(),this.live.delete(t))}update(t,e,n){n-this.lastPlan>.25&&(this.lastPlan=n,this.plan(t));const s=performance.now();for(const r of this.wanted){if(performance.now()-s>7)break;const o=this.live.get(r.i);o&&o.tier===r.tier||this.materialise(this.panels[r.i],r.tier)}this.light(t,e);for(const r of this.live.values())r.fade<1&&(r.fade=Math.min(1,r.fade+e/.7),r.mat.opacity=r.fade*r.fade*(3-2*r.fade),r.mat.transparent=r.fade<1)}light(t,e){const n=new zt,s=1-Math.exp(-e*2.2);let r=!1;for(const o of this.panels){const a=o.index,c=this.progress.has(o.ex.id)?1:0,l=this.lit[a]+=(c-this.lit[a])*(e>0?s:1),h=Math.hypot(t.x-o.centre.x,t.z-o.centre.z),u=_n.clamp((h-Pl)/(f_-Pl),0,1),f=1-u*u*(3-2*u),d=Cl+(u_-Cl)*f,m=d+(1-d)*l,x=Math.max(l,f);if(Math.abs(m-this.shown[a])<.003&&e>0&&Math.abs(c-l)<.002)continue;this.shown[a]=m,r=!0,this.cards.setColorAt(a,n.copy(d_).multiplyScalar(m)),this.frames.setColorAt(a,n.setScalar(.5+.5*x)),this.strips.setColorAt(a,n.copy(g_).lerp(m_,x)),this.washes.setColorAt(a,n.copy(p_).multiplyScalar(x));const g=this.live.get(a);g&&g.mat.color.copy(Ll).multiplyScalar(m)}if(r)for(const o of[this.cards,this.frames,this.strips,this.washes])o.instanceColor.needsUpdate=!0}plan(t){const e=[],n=new I;for(const o of this.panels){if(n.subVectors(t,o.centre),n.dot(o.normal)<.05)continue;const a=Math.hypot(n.x,n.z);a<l_&&e.push({i:o.index,d:a})}e.sort((o,a)=>o.d-a.d);const s=new Map;let r=0;for(const o of e){if(s.size>=h_+Rl)break;o.d<c_&&r<Rl?(s.set(o.i,2),r++):s.set(o.i,1)}for(const o of[...this.live.keys()])s.has(o)||this.release(o);this.wanted=e.filter(o=>s.has(o.i)).map(o=>({i:o.i,tier:s.get(o.i)}))}aim(t,e=4.2){let n=null;const s=new I,r=new ti;for(const o of this.panels){const a=o.centre.x-t.origin.x,c=o.centre.z-t.origin.z;if(a*a+c*c>(e+1)*(e+1)||t.direction.dot(o.normal)>=-.05||(r.setFromNormalAndCoplanarPoint(o.normal,o.centre),!t.intersectPlane(r,s)))continue;const l=s.distanceTo(t.origin);if(l>e||n&&l>n.dist)continue;const h=s.clone().sub(o.centre),u=h.dot(o.right),f=h.y;if(Math.abs(u)>o.w/2||Math.abs(f)>o.h/2)continue;const d=u/o.w+.5,m=.5-f/o.h;let x=null;for(const g of this.layout(o).links)if(d>=g.x&&d<=g.x+g.w&&m>=g.y&&m<=g.y+g.h){x=g;break}n={panel:o,dist:l,u:d,v:m,link:x}}return n}setHover(t,e){const n=t?.index??-1;if(n===this.hover.panel&&e===this.hover.link)return;const s=this.hover.panel;this.hover={panel:n,link:e},s>=0&&s!==n&&this.redraw(this.panels[s]),t&&this.redraw(t,e??void 0)}nearestDistance(t){let e=1/0;for(const n of this.panels){const s=t.x-n.centre.x,r=t.z-n.centre.z;if(s*s+r*r>64)continue;const o=s*n.normal.x+r*n.normal.z;if(o<0)continue;const a=s*n.right.x+r*n.right.z,c=Math.max(0,Math.abs(a)-n.w/2);e=Math.min(e,Math.hypot(o,c))}return e}standPoint(t,e=1.45){const n=this.byId.get(t);if(!n)return null;const s=n.centre.clone().addScaledVector(n.normal,e);s.y=0;const r=Math.atan2(n.normal.x,n.normal.z),o=Math.atan2(n.centre.y-1.62,e);return{pos:s,yaw:r,pitch:o}}refreshAll(){this.layouts.clear();for(const t of[...this.live.keys()])this.release(t);this.lastPlan=-1}}function __(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,256),t.globalCompositeOperation="lighter",t.save(),t.translate(64,96),t.scale(1,2.3);let e=t.createRadialGradient(0,0,0,0,0,62);e.addColorStop(0,"rgba(255,255,255,0.85)"),e.addColorStop(.45,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-64,-60,128,120),t.restore(),t.save(),t.translate(64,30),t.scale(1.9,.8),e=t.createRadialGradient(0,0,0,0,0,30),e.addColorStop(0,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-34,-30,68,60),t.restore();const n=new ci(i);return n.colorSpace=ge,n}const v_=1.62,Vr=.32,y_=2.625,Bs=66,M_=34,S_=64,w_=84,Ih=6,b_=Ih/3,Dr=2;class E_{constructor(t,e,n,s){this.camera=t,this.world=e,this.heightAt=n,t.rotation.order="YXZ",t.fov=Bs,this.fitAspect(t.aspect),addEventListener("keydown",r=>{if(!(r.metaKey||r.ctrlKey||r.altKey)){if(r.code==="Tab"&&this.enabled){r.preventDefault(),r.repeat||this.toggleCloser();return}this.keys.add(r.code)}}),addEventListener("keyup",r=>{this.keys.delete(r.code)}),addEventListener("blur",()=>{this.keys.clear()}),s.addEventListener("mousedown",r=>{r.button===2&&this.enabled&&this.toggleCloser()}),s.addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("mousemove",r=>{if(!this.enabled||document.pointerLockElement!==s)return;const o=.0021*(this.camera.fov/this.fovBase);this.look(r.movementX*o,r.movementY*o)})}pos=new I;yaw=0;pitch=0;yawT=0;pitchT=0;vel=new ut;floorY=0;keys=new Set;closer=!1;autoOut=!1;zoomRange=Dr;glide=null;fovBase=Bs;enabled=!1;stick=new ut;nearestExhibit=()=>0;stride=0;onStep=null;surfaceAt=()=>"stone";look(t,e){this.yawT-=t,this.pitchT=_n.clamp(this.pitchT-e,-1.35,1.35)}fitAspect(t){const e=_n.radToDeg(2*Math.atan(Math.tan(_n.degToRad(S_/2))/t)),n=_n.clamp(e,Bs,w_);this.camera.fov*=n/this.fovBase,this.camera.updateProjectionMatrix(),this.fovBase=n}zoomOutGently(){this.closer&&(this.closer=!1,this.autoOut=!0,this.zoomRange=Dr)}get baseFov(){return this.fovBase}get isCloser(){return this.closer}get closeFov(){return M_*(this.fovBase/Bs)}get gliding(){return!!this.glide}approach(t,e,n,s){const[r,o]=this.world.resolve(t.x,t.z,Vr),a=new I(r,0,o),c=Math.hypot(a.x-this.pos.x,a.z-this.pos.z);this.glide={from:this.pos.clone(),to:a,t:0,dur:_n.clamp(c/1.6,.35,1.1)},this.vel.set(0,0),this.lookTowards(e,n),this.closer=!0,this.autoOut=!1,this.zoomRange=Math.max(Dr,s)}toggleCloser(){this.closer=!this.closer,this.autoOut=!1,this.zoomRange=Dr}teleport(t,e,n=0){this.closer=!1,this.glide=null;const[s,r]=this.world.resolve(t.x,t.z,Vr);this.pos.set(s,0,r),this.floorY=this.heightAt(s,r),this.yaw=this.yawT=e,this.pitch=this.pitchT=n,this.vel.set(0,0),this.apply()}lookTowards(t,e){const n=Math.atan2(Math.sin(t-this.yawT),Math.cos(t-this.yawT));this.yawT+=n,this.pitchT=e}releaseKeys(){this.keys.clear(),this.stick.set(0,0)}update(t){const e=1-Math.exp(-t*22);this.yaw+=(this.yawT-this.yaw)*e,this.pitch+=(this.pitchT-this.pitch)*e;let n=0,s=0;if(this.glide){const m=this.glide;m.t=Math.min(1,m.t+t/m.dur);const x=m.t*m.t*(3-2*m.t);this.pos.lerpVectors(m.from,m.to,x),m.t>=1&&(this.glide=null)}else this.enabled&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(s-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(s+=1),this.keys.has("KeyA")&&(n-=1),this.keys.has("KeyD")&&(n+=1),this.keys.has("ArrowLeft")&&(this.yawT+=t*1.6),this.keys.has("ArrowRight")&&(this.yawT-=t*1.6));let r=Math.hypot(n,s),o=1;r===0&&this.enabled&&!this.glide&&(r=Math.hypot(this.stick.x,this.stick.y),[n,s]=[this.stick.x,this.stick.y],o=Math.min(1,r));const a=y_*o,c=new ut;if(r>0){n/=r,s/=r;const m=Math.sin(this.yaw),x=Math.cos(this.yaw);c.set(n*x+s*m,-n*m+s*x).multiplyScalar(a)}const l=1-Math.exp(-t*(r>0?7:9));if(this.vel.lerp(c,l),this.vel.lengthSq()>1e-6){const m=this.pos.x,x=this.pos.z,[g,p]=this.world.resolve(m+this.vel.x*t,x+this.vel.y*t,Vr);this.pos.x=g,this.pos.z=p;const M=Math.hypot(g-m,p-x);this.stride+=M,this.stride>.78&&(this.stride=0,this.onStep?.(this.surfaceAt(g,p)))}const h=this.heightAt(this.pos.x,this.pos.z);this.floorY+=(h-this.floorY)*(1-Math.exp(-t*9)),this.closer&&!this.glide&&this.nearestExhibit(this.pos)>this.zoomRange&&(this.closer=!1,this.autoOut=!0);const u=this.closer&&this.enabled?this.closeFov:this.fovBase,f=this.autoOut?b_:Ih,d=this.camera.fov+(u-this.camera.fov)*(1-Math.exp(-t*f));Math.abs(u-d)<.05&&(this.autoOut=!1),Math.abs(d-this.camera.fov)>.01&&(this.camera.fov=d,this.camera.updateProjectionMatrix()),this.apply()}apply(){this.camera.position.set(this.pos.x,this.floorY+v_,this.pos.z),this.camera.rotation.set(this.pitch,this.yaw,0)}get moving(){return this.vel.lengthSq()>.05}}class T_{read;listeners=[];key;constructor(t){this.key=`${t}-gallery:read`;const e=this.key;let n=[];try{n=JSON.parse(localStorage.getItem(e)??"[]")}catch{n=[]}this.read=new Set(Array.isArray(n)?n:[])}has(t){return this.read.has(t)}get count(){return this.read.size}countIn(t){let e=0;for(const n of t)this.read.has(n)&&e++;return e}mark(t){if(!this.read.has(t)){this.read.add(t),this.save();for(const e of this.listeners)e(t)}}unmark(t){if(this.read.delete(t)){this.save();for(const e of this.listeners)e(t)}}reset(){const t=[...this.read];this.read.clear(),this.save();for(const e of t)for(const n of this.listeners)n(e)}onChange(t){this.listeners.push(t)}save(){try{localStorage.setItem(this.key,JSON.stringify([...this.read]))}catch{}}}class A_{constructor(t,e){this.gardens=t,this.water=e}ctx=null;master;room;air;waterGains=[];nextBird=0;outdoorness=0;_on=!1;get on(){return this._on}setOn(t){if(this._on=t,t&&!this.ctx&&this.start(),!this.ctx)return;t&&this.ctx.resume();const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(t?.9:0,e,.6)}duck(t){!this.ctx||!this._on||this.master.gain.setTargetAtTime(.9*(1-t*.7),this.ctx.currentTime,.25)}start(){const t=this.ctx=new AudioContext;this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination);const e=this.noise(6,"brown"),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=320,this.room=t.createGain(),this.room.gain.value=.05,e.connect(n).connect(this.room).connect(this.master),e.start();const s=this.noise(6,"pink"),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=900,r.Q.value=.4,this.air=t.createGain(),this.air.gain.value=0,s.connect(r).connect(this.air).connect(this.master),s.start();for(const o of this.water){const a=this.noise(4,"white"),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=1800,c.Q.value=.9;const l=t.createGain();l.gain.value=0;const h=t.createOscillator();h.frequency.value=5.3+Math.random()*2;const u=t.createGain();u.gain.value=600,h.connect(u).connect(c.frequency),h.start();const f=this.panner(o);a.connect(c).connect(l).connect(f).connect(this.master),a.start(),this.waterGains.push({g:l,p:o})}}panner(t){const e=this.ctx.createPanner();return e.panningModel="equalpower",e.distanceModel="inverse",e.refDistance=2,e.rolloffFactor=1.2,e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e}noise(t,e){const n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(1,s,n.sampleRate),o=r.getChannelData(0);let a=0,c=0,l=0,h=0;for(let d=0;d<s;d++){const m=Math.random()*2-1;e==="white"?o[d]=m*.5:e==="brown"?(a=(a+.02*m)/1.02,o[d]=a*3.2):(c=.99765*c+m*.099046,l=.963*l+m*.2965164,h=.57*h+m*1.0526913,o[d]=(c+l+h+m*.1848)*.11)}const u=Math.floor(n.sampleRate*.05);for(let d=0;d<u;d++){const m=d/u;o[d]=o[d]*m+o[s-u+d]*(1-m)}const f=n.createBufferSource();return f.buffer=r,f.loop=!0,f.loopEnd=t-.05,f}update(t,e,n){if(!this.ctx||!this._on)return;const s=this.ctx,r=s.listener,o=t.position,a=new I(0,0,-1).applyQuaternion(t.quaternion);r.positionX&&(r.positionX.value=o.x,r.positionY.value=o.y,r.positionZ.value=o.z,r.forwardX.value=a.x,r.forwardY.value=a.y,r.forwardZ.value=a.z,r.upX.value=0,r.upY.value=1,r.upZ.value=0);let c=1/0;for(const h of this.gardens)c=Math.min(c,Math.hypot(h.x-o.x,h.z-o.z));const l=e?1:Math.max(0,1-c/26)*.35;this.outdoorness+=(l-this.outdoorness)*.02,this.air.gain.setTargetAtTime(.035*this.outdoorness,s.currentTime,.5),this.room.gain.setTargetAtTime(.05*(1-this.outdoorness*.6),s.currentTime,.5);for(const h of this.waterGains)h.g.gain.setTargetAtTime(.022,s.currentTime,.5);if(n>this.nextBird&&(this.nextBird=n+2.5+Math.random()*6,this.outdoorness>.05&&this.gardens.length)){const h=this.gardens[Math.floor(Math.random()*this.gardens.length)],u=new I(h.x+(Math.random()-.5)*14,h.y+3+Math.random()*4,h.z+(Math.random()-.5)*14);this.bird(u,this.outdoorness)}}bird(t,e){const n=this.ctx,s=this.panner(t);s.connect(this.master);const r=n.createGain();r.gain.value=.05*e,r.connect(s);const o=Math.floor(Math.random()*3),a=2+Math.floor(Math.random()*5);let c=n.currentTime+.05;const l=[2600,3400,4200][o]*(.9+Math.random()*.2);for(let h=0;h<a;h++){const u=n.createOscillator();u.type="sine";const f=n.createGain(),d=o===2?.05:.09+Math.random()*.08,m=l*(1+(Math.random()-.5)*.25);u.frequency.setValueAtTime(m,c),u.frequency.exponentialRampToValueAtTime(m*(o===0?1.35:.7),c+d),f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(1,c+.012),f.gain.exponentialRampToValueAtTime(.001,c+d),u.connect(f).connect(r),u.start(c),u.stop(c+d+.02),c+=d+.04+Math.random()*.08}setTimeout(()=>s.disconnect(),(c-n.currentTime+.5)*1e3)}step(t){if(!this.ctx||!this._on)return;const e=this.ctx,n=e.currentTime,s=t==="gravel"||t==="grass"?.16:.07,r=Math.floor(e.sampleRate*s),o=e.createBuffer(1,r,e.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++)a[u]=(Math.random()*2-1)*Math.pow(1-u/r,t==="wood"?6:3);const c=e.createBufferSource();c.buffer=o;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value={wood:420,stone:1100,gravel:2400,grass:1500}[t]??900,l.Q.value=t==="gravel"?.5:1.1;const h=e.createGain();h.gain.value={wood:.11,stone:.07,gravel:.07,grass:.035}[t]??.06,c.connect(l).connect(h).connect(this.master),c.start(n)}}class R_{walls=[];constructor(t){const e=t.S;for(const n of t.level.walls){const s=n.thickness/2+.02,r=n.a[0]*e,o=n.a[1]*e,a=n.b[0]*e,c=n.b[1]*e;this.walls.push({x0:Math.min(r,a)-s,z0:Math.min(o,c)-s,x1:Math.max(r,a)+s,z1:Math.max(o,c)+s})}}clear(t,e,n,s){for(const r of this.walls)if(C_(t,e,n,s,r))return!1;return!0}}function C_(i,t,e,n,s){let r=0,o=1;const a=[e-i,n-t],c=[i,t],l=[s.x0,s.z0],h=[s.x1,s.z1];for(let u=0;u<2;u++){if(Math.abs(a[u])<1e-9){if(c[u]<l[u]||c[u]>h[u])return!1;continue}let f=(l[u]-c[u])/a[u],d=(h[u]-c[u])/a[u];if(f>d&&([f,d]=[d,f]),r=Math.max(r,f),o=Math.min(o,d),r>o)return!1}return!0}const Wo=.9,P_=70,L_=.9,Il=.04;class I_{constructor(t,e,n,s,r,o,a=()=>!1){this.world=e,this.heightAt=n,this.player=s,this.travel=r,this.sight=o,this.instant=a,this.ringMat=new Bn({color:"#fffaf0",transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});const c=new jr(.22,.28,56);c.rotateX(-Math.PI/2),this.ring=new Yt(c,this.ringMat),this.ring.visible=!1,this.ring.renderOrder=5,t.add(this.ring);const l=h=>h.code==="ShiftLeft"||h.code==="ShiftRight";addEventListener("keydown",h=>{l(h)&&!h.repeat&&(this.held=!0,this.t=0)}),addEventListener("keyup",h=>{l(h)&&this.release()}),addEventListener("blur",()=>this.release())}held=!1;t=0;target=null;ring;ringMat;dir=new I;release(){this.held=!1,this.t=0}stepNow(t){if(!this.player.enabled||this.travel.busy)return!1;const e=this.aim(t);return e?(this.travel.go({pos:e,yaw:this.player.yaw,pitch:0},"",!0),!0):!1}get active(){return this.held&&this.player.enabled&&!this.travel.busy}aim(t){if(t.getWorldDirection(this.dir),this.dir.y>-.008)return null;const e=t.position,n=this.player.pos.x,s=this.player.pos.z;let r=null;for(let o=Il;o<P_;o+=Il){const a=e.x+this.dir.x*o,c=e.y+this.dir.y*o,l=e.z+this.dir.z*o;if(c<=this.heightAt(a,l)){r=new I(a,0,l);break}}return!r||Math.hypot(r.x-n,r.z-s)<L_||!this.world.free(r.x,r.z,Vr)||!this.sight.clear(n,s,r.x,r.z)?null:r}update(t,e){if(!this.active)return this.ring.visible=!1,this.held||(this.t=0),-1;const n=this.aim(e);if(!n)return this.t=Math.max(0,this.t-t*2),this.target=null,this.ringMat.opacity=Math.max(0,this.ringMat.opacity-t*3),this.ring.visible=this.ringMat.opacity>0,this.t/Wo;this.target=n,this.t=this.instant()?Wo:this.t+t;const s=Math.min(1,this.t/Wo),r=this.heightAt(n.x,n.z)+.012;return this.ring.position.set(n.x,r,n.z),this.ring.scale.setScalar(1.6-.6*s*s*(3-2*s)),this.ringMat.opacity=Math.min(.9,.25+.65*s),this.ring.visible=!0,s>=1?(this.ring.visible=!1,this.ringMat.opacity=0,this.held=!1,this.t=0,this.travel.go({pos:this.target.clone(),yaw:this.player.yaw,pitch:0},"",!0),0):s}}const Xo=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;class ni{constructor(t){this.player=t}static OUT=1;static HOLD=.55;static IN=1.5;fade=document.getElementById("fade");caption=document.getElementById("fade-caption");phase="idle";t=0;dest=null;glideFrom=new I;pace={out:ni.OUT,hold:ni.HOLD,in:ni.IN,drift:.55};onDuck=null;get busy(){return this.phase!=="idle"}here(){return{pos:this.player.pos.clone(),yaw:this.player.yaw,pitch:this.player.pitch}}go(t,e,n=!1){this.busy||(this.dest=t,this.pace=n?{out:.55/1.5,hold:.12/1.5,in:.9/1.5,drift:.3}:{out:ni.OUT,hold:ni.HOLD,in:ni.IN,drift:.55},this.caption.innerHTML=e,this.phase="out",this.t=0,this.player.enabled=!1,this.player.releaseKeys())}update(t){if(this.phase!=="idle"){if(this.t+=t,this.phase==="out"){const e=Math.min(1,this.t/this.pace.out);if(this.fade.style.opacity=String(Xo(e)),this.onDuck?.(e),e>=1){this.phase="hold",this.t=0,this.caption.innerHTML&&(this.caption.style.opacity="1");const n=this.dest,s=new I(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(this.pace.drift);this.glideFrom.copy(n.pos).add(s),this.player.teleport(this.glideFrom,n.yaw,n.pitch),this.glideFrom.copy(this.player.pos)}}else if(this.phase==="hold")this.t>=this.pace.hold&&(this.phase="in",this.t=0,this.caption.style.opacity="0");else if(this.phase==="in"){const e=Math.min(1,this.t/this.pace.in);this.fade.style.opacity=String(1-Xo(e)),this.onDuck?.(1-e);const n=this.dest,s=this.glideFrom.clone().lerp(n.pos,Xo(Math.min(1,e*1.1)));this.player.pos.x=s.x,this.player.pos.z=s.z,e>=1&&(this.player.teleport(n.pos,n.yaw,n.pitch),this.phase="idle",this.player.enabled=!0)}}}}class bi{constructor(t){this.host=t}current=null;timers=[];static HOLD_MS=3e3;static FADE_OLD_MS=750;static SHRINK_MS=1600;show(t,e,n){this.timers.forEach(clearTimeout),this.timers=[];const s=this.current;if(s){const x=getComputedStyle(s).transform;s.style.transition=`opacity ${bi.FADE_OLD_MS}ms ease`,s.style.transform=x==="none"?"":x,s.style.opacity="0",setTimeout(()=>s.remove(),bi.FADE_OLD_MS+50)}const r=document.createElement("div");if(r.className="place",r.innerHTML='<div class="wing"></div><div class="name"></div>',r.querySelector(".wing").textContent=t,r.querySelector(".name").textContent=e,r.style.opacity="0",this.host.appendChild(r),this.current=r,!n){r.style.transition=`opacity ${bi.FADE_OLD_MS}ms ease`,requestAnimationFrame(()=>requestAnimationFrame(()=>r.style.opacity="1"));return}const o=r.offsetLeft,a=r.offsetTop,c=r.offsetWidth,l=r.offsetHeight,h=Math.max(1,Math.min(2,innerWidth*.9/c)),u=innerWidth/2-o-c*h/2,f=innerHeight/2-a-l*h/2,d=[...r.children],m=`transform ${bi.SHRINK_MS}ms cubic-bezier(0.45, 0, 0.2, 1)`;r.style.transition="none",r.style.transform=`translate(${u}px, ${f}px) scale(${h})`;for(const x of d)x.style.transition="none",x.style.transform=`translateX(${(c-x.offsetWidth)/2}px)`;r.classList.add("featured"),r.offsetWidth,r.style.transition="opacity 0.9s ease",r.style.opacity="1",this.timers.push(window.setTimeout(()=>{r.style.transition=`${m}, opacity 0.9s ease`,r.style.transform="translate(0px, 0px) scale(1)";for(const x of d)x.style.transition=m,x.style.transform="translateX(0px)";r.classList.remove("featured")},bi.HOLD_MS))}}const an=.1,D_=25,Dl=220,U_=["N","NE","E","SE","S","SW","W","NW"];class N_{constructor(t){this.data=t;const e=t.level,{x0:n,y0:s,x1:r,y1:o}=e.coordinates.bounds;this.gx0=n-2,this.gy0=s-2,this.gw=Math.ceil((r-n+4)/an),this.gh=Math.ceil((o-s+4)/an);const a=this.gw*this.gh;this.solid=new Uint8Array(a),this.open=new Uint8Array(a),this.seen=new Uint8Array(a);const c=(l,h,u,f,d,m)=>{const x=Math.max(0,Math.floor((h-this.gx0)/an)),g=Math.min(this.gw-1,Math.floor((f-this.gx0)/an)),p=Math.max(0,Math.floor((u-this.gy0)/an)),M=Math.min(this.gh-1,Math.floor((d-this.gy0)/an));for(let _=p;_<=M;_++)l.fill(m,_*this.gw+x,_*this.gw+g+1)};for(const l of[...e.spaces.map(h=>h.rect),...e.outdoor.map(h=>h.rect)]){const[h,u,f,d]=l;c(this.open,h,u,h+f,u+d,1)}for(const l of e.walls){const h=l.thickness/2;c(this.solid,Math.min(l.a[0],l.b[0])-h,Math.min(l.a[1],l.b[1])-h,Math.max(l.a[0],l.b[0])+h,Math.max(l.a[1],l.b[1])+h,1)}for(const l of e.doors){const h=l.width/2,u=l.wall_thickness/2+an*2,[f,d]=l.centre;l.wall_axis==="x"?c(this.solid,f-h,d-u,f+h,d+u,0):c(this.solid,f-u,d-h,f+u,d+h,0)}for(let l=0;l<a;l++)this.solid[l]&&(this.open[l]=0),this.openCount+=this.open[l];this.layer=document.createElement("canvas"),this.layer.width=this.gw,this.layer.height=this.gh,this.image=new ImageData(this.gw,this.gh),this.el=document.createElement("div"),this.el.id="debug",this.el.hidden=!0,document.body.appendChild(this.el)}on=!1;el;gx0;gy0;gw;gh;solid;open;openCount=0;seen;seenCount=0;image;layer;dirty=!0;last={x:1/0,z:1/0,yaw:1/0,t:-1/0};toggle(){return this.on=!this.on,this.el.hidden=!this.on,this.on&&this.reset(),this.on}reset(){this.seen.fill(0),this.seenCount=0;const t=this.image.data;for(let e=0;e<this.gw*this.gh;e++)t[e*4]=22,t[e*4+1]=17,t[e*4+2]=12,t[e*4+3]=175;this.dirty=!0,this.last={x:1/0,z:1/0,yaw:1/0,t:-1/0}}update(t,e,n,s,r,o){if(!this.on)return;const a=this.data.S,c=t/a,l=e/a,h=(-n*180/Math.PI%360+360)%360,u=this.data.spaceAt(c,l)??this.data.outdoorAt(c,l),f=u?u.kind==="room"?`${u.id} ${u.name}`:u.name:"outside",d=this.openCount?100*this.seenCount/this.openCount:0;this.el.innerHTML=`<b>DEBUG</b> &nbsp;x ${t.toFixed(2)} &nbsp;z ${e.toFixed(2)} m &nbsp;·&nbsp; plan ${c.toFixed(2)}, ${l.toFixed(2)} &nbsp;·&nbsp; bearing ${h.toFixed(0).padStart(3,"0")}° ${U_[Math.round(h/45)%8]} &nbsp;·&nbsp; pitch ${(s*180/Math.PI).toFixed(0)}°<br>${F_(f)} &nbsp;·&nbsp; seen ${d.toFixed(1)}% of the plan &nbsp;·&nbsp; <span>M: coverage map · R / Q: read / unread at any range · Shift: step at once · ?: leave debug</span>`,!(!(Math.abs(t-this.last.x)>.05||Math.abs(e-this.last.z)>.05||Math.abs(n-this.last.yaw)>.005)||o-this.last.t<.08)&&(this.last={x:t,z:e,yaw:n,t:o},this.cast(c,l,n,r))}cast(t,e,n,s){const r=D_/this.data.S,o=an*.5,a=Math.ceil(r/o),c=s/2+.03;for(let l=0;l<Dl;l++){const h=n+c-2*c*l/(Dl-1),u=-Math.sin(h)*o,f=-Math.cos(h)*o;let d=t,m=e;for(let x=0;x<a;x++){const g=Math.floor((d-this.gx0)/an),p=Math.floor((m-this.gy0)/an);if(g<0||p<0||g>=this.gw||p>=this.gh)break;const M=p*this.gw+g;if(this.light(M),this.solid[M])break;d+=u,m+=f}}}light(t){this.seen[t]||(this.seen[t]=1,this.open[t]&&this.seenCount++,this.image.data[t*4+3]=0,this.dirty=!0)}drawOnMap(t){this.on&&(this.dirty&&(this.layer.getContext("2d").putImageData(this.image,0,0),this.dirty=!1),t.save(),t.imageSmoothingEnabled=!1,t.drawImage(this.layer,this.gx0,this.gy0,this.gw*an,this.gh*an),t.restore())}}function F_(i){return i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}function O_(){const i=matchMedia("(pointer: coarse)").matches,t=navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent);return i||t?"touch":"mouse"}const is=52,z_=18,$o=.12,B_=10,k_=320,H_=380,V_=46,G_=1.15;class W_{constructor(t,e){this.canvas=t,this.player=e,t.addEventListener("pointerdown",n=>this.down(n)),t.addEventListener("pointermove",n=>this.move(n)),t.addEventListener("pointerup",n=>this.up(n,!0)),t.addEventListener("pointercancel",n=>this.up(n,!1));for(const n of["gesturestart","gesturechange"])document.addEventListener(n,s=>s.preventDefault())}fingers=new Map;stickEl=document.getElementById("stick");knob=this.stickEl.querySelector(".knob");lastCentreTap=-1/0;active=()=>!1;onTap=null;onDoubleTapCentre=null;reset(){this.fingers.clear(),this.player.stick.set(0,0),this.showStick(null),this.lastCentreTap=-1/0}ndc(t,e){return new ut(t/innerWidth*2-1,-(e/innerHeight)*2+1)}stickHome(){const t=this.stickEl.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2,r:t.width/2}}down(t){if(t.pointerType==="mouse"||!this.active())return;t.preventDefault();try{this.canvas.setPointerCapture(t.pointerId)}catch{}const n=[...this.fingers.values()].some(o=>o.kind==="stick")?null:this.stickHome(),s=!!n&&Math.hypot(t.clientX-n.x,t.clientY-n.y)<=n.r+z_,r={id:t.pointerId,kind:s?"stick":"look",x0:s?n.x:t.clientX,y0:s?n.y:t.clientY,x:t.clientX,y:t.clientY,t0:performance.now(),moved:!1};this.fingers.set(t.pointerId,r),s&&this.steer(r)}move(t){const e=this.fingers.get(t.pointerId);if(!e)return;t.preventDefault();const n=t.clientX-e.x,s=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,!e.moved&&e.kind==="look"&&Math.hypot(e.x-e.x0,e.y-e.y0)>B_&&(e.moved=!0),!!this.active()){if(e.kind==="stick")this.steer(e);else if(e.moved&&[...this.fingers.values()].find(r=>r.kind==="look")===e){const r=this.player.camera.fov/this.player.baseFov,o=_n.degToRad(Bs*r)/Math.min(innerWidth,innerHeight)*G_;this.player.look(n*o,s*o)}}}steer(t){const e=t.x-t.x0,n=t.y-t.y0,s=Math.min(1,Math.hypot(e,n)/is),r=s<$o?0:(s-$o)/(1-$o)/(s||1),o=Math.min(1,is/(Math.hypot(e,n)||1));this.player.stick.set(e*o/is*r,n*o/is*r),this.showStick(t)}up(t,e){const n=this.fingers.get(t.pointerId);if(!n)return;if(this.fingers.delete(t.pointerId),n.kind==="stick"){this.player.stick.set(0,0),this.showStick(null);return}if(!e||n.moved||performance.now()-n.t0>=k_||!this.active())return;const s=performance.now();if(Math.hypot(n.x-innerWidth/2,n.y-innerHeight/2)<=V_){if(s-this.lastCentreTap<H_){this.lastCentreTap=-1/0,this.onDoubleTapCentre?.();return}this.lastCentreTap=s}this.onTap?.(this.ndc(n.x,n.y))}showStick(t){if(this.stickEl.classList.toggle("live",!!t),!t){this.knob.style.transform="";return}const e=t.x-t.x0,n=t.y-t.y0,s=Math.hypot(e,n),r=s>is?is/s:1;this.knob.style.transform=`translate(${e*r}px, ${n*r}px)`}}const fe=i=>document.getElementById(i),Ul="cpp23-gallery:pos",Nl="cpp23-gallery:sound",Fl=4.5,X_=fe("loading-bar"),Gr=fe("loading-text"),Dh={data:0,textures:0,fonts:0,build:0},$_={data:.15,textures:.6,fonts:.05,build:.2},q_=()=>{const i=Object.entries(Dh).reduce((t,[e,n])=>t+n*$_[e],0);X_.style.width=`${Math.round(i*100)}%`},ss=(i,t)=>{Dh[i]=t,q_()},qo=()=>new Promise(i=>requestAnimationFrame(()=>i(null)));let $e=O_();document.body.classList.toggle("touch",$e==="touch");async function Y_(){const i=new Fg({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(devicePixelRatio,1.75)),i.setSize(innerWidth,innerHeight),i.outputColorSpace=ge,i.toneMapping=kl,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=zl,i.shadowMap.autoUpdate=!1,fe("app").appendChild(i.domElement);const t=i.domElement,e=new lh,n=new je(66,innerWidth/innerHeight,.12,600),s=Promise.all([document.fonts.load('400 30px "Source Serif 4"'),document.fonts.load('italic 400 30px "Source Serif 4"'),document.fonts.load('600 30px "Source Serif 4"'),document.fonts.load('400 30px "JetBrains Mono"'),document.fonts.load('600 30px "JetBrains Mono"'),document.fonts.load('500 30px "Cormorant Garamond"'),document.fonts.load('600 30px "Cormorant Garamond"')]).then(()=>ss("fonts",1));Gr.textContent="Opening the collection…";const r=await Yg(Y=>ss("data",Y));document.title=r.title,fe("loading-title").textContent=r.title,fe("welcome-title").textContent=r.title,fe("welcome-intro").textContent=r.intro(),document.querySelector('meta[name="description"]')?.setAttribute("content",`${r.title}: a quiet first-person gallery of ${r.exhibits.length} exhibits across ${r.level.wings.length} wings.`),Gr.textContent="Preparing the stone, timber and plaster…";const o=await cx(i,Y=>ss("textures",Y));await s,Gr.textContent=`Hanging ${r.exhibits.length} exhibits…`,await qo();const a=new Fa(i);e.environment=a.fromScene(new Og,.04).texture,e.environmentIntensity=.68,e.fog=new Za("#e8e2d4",70,260),e.add(K_());const c=new qf("#fff6e6","#c4b597",1.3);e.add(c);const l=new Jf("#fff0d8",2.3),h=new I(-.55,.66,.5).normalize();l.castShadow=!0,l.shadow.mapSize.set(2048,2048);const u=l.shadow.camera;u.left=-28,u.right=28,u.top=28,u.bottom=-28,u.near=1,u.far=160,l.shadow.bias=-4e-4,l.shadow.normalBias=.035,e.add(l,l.target);const f=new Zg,d=new jg;Zx(r,d,f),ss("build",.3),await qo();const m=Wx(r,d,f,e),x=new Set(["glass","water","lawn","gravel","paving","parquet","travertine"]),g=new Set(Object.keys(o.mats).filter(Y=>!x.has(Y)&&!Y.startsWith("laylight")&&!Y.startsWith("floor_")));e.add(d.build(o.mats,{cast:g})),ss("build",.6),await qo();const p=[];jx(r,e,{y:m.friezeY,portico:m.portico},p);const M=await fetch("paintings/catalogue.json").then(Y=>Y.ok?Y.json():[]).catch(()=>[]),_=new n_(r,M,p,o.mats.frame,Math.min(8,i.capabilities.getMaxAnisotropy()));e.add(_.group);const v=new T_(r.collection.id),w=new x_(r,v,o.mats);e.add(w.group),e.traverse(Y=>{if(!Y.isMesh||!Y.castShadow)return;const ft=Y.material;for(const Pt of Array.isArray(ft)?ft:[ft])Pt.shadowSide=ye}),ss("build",1);const E=new E_(n,f,m.heightAt,t),b=new ni(E),T=new R_(r),y=new I_(e,f,m.heightAt,E,b,T,()=>G.on),S=new A_(m.gardens,m.water);b.onDuck=Y=>S.duck(Y),E.onStep=Y=>S.step(Y),E.surfaceAt=(Y,ft)=>Z_(r,Y,ft),E.nearestExhibit=Y=>w.nearestDistance(Y);const C=r.level.navigation.spawn,z={pos:new I(C.position[0]*r.S,0,C.position[1]*r.S),yaw:Math.atan2(-C.facing[0],-C.facing[1]),pitch:.06};let V=null;try{V=JSON.parse(localStorage.getItem(Ul)??"null")}catch{V=null}E.teleport(z.pos,z.yaw,z.pitch);const k=new Vx(r,v,()=>({x:E.pos.x,z:E.pos.z,yaw:E.yaw})),G=new N_(r);k.overlay=Y=>G.drawOnMap(Y);const X=fe("welcome"),A=fe("hud"),F=fe("enter"),O=fe("restart"),U=fe("sound-toggle");U.checked=localStorage.getItem(Nl)==="on";let P=!1,B=!1;const $="requestPointerLock"in t,H=new W_(t,E),W=Y=>{fe("welcome-eyebrow").textContent=Y==="pause"?"Menu":Y==="back"?"Welcome back":"Welcome",fe("welcome-lead").hidden=Y==="pause",fe("welcome-note").hidden=Y==="pause",F.textContent=Y==="pause"?"Continue":Y==="back"?"Continue where you left off":"Enter the gallery",O.hidden=Y!=="back",fe("reset-wrap").hidden=v.count===0||Y==="welcome",U.checked=Y==="pause"?S.on:U.checked,X.hidden=!1,X.classList.remove("leaving")},tt=()=>{X.classList.add("leaving"),setTimeout(()=>{X.classList.contains("leaving")&&(X.hidden=!0)},900)},J=fe("resume"),ot=()=>{const Y=()=>J.classList.add("show");try{const ft=t.requestPointerLock();ft&&typeof ft.catch=="function"&&ft.catch(Y)}catch{Y()}},dt=Y=>{if(P||(P=!0,Y==="saved"&&V&&E.teleport(new I(V.x,0,V.z),V.yaw,0),l.shadow.needsUpdate=!0),Y==="entrance"&&P&&E.teleport(z.pos,z.yaw,z.pitch),S.setOn(U.checked),tt(),A.hidden=!1,$e==="touch"){B=!0,J.classList.remove("show");const ft=document.documentElement;if(!document.fullscreenElement)try{const Pt=ft.requestFullscreen?.({navigationUI:"hide"})??ft.webkitRequestFullscreen?.();Pt&&typeof Pt.catch=="function"&&Pt.catch(()=>{})}catch{}}else ot()},at=()=>{B=!1,H.reset(),E.releaseKeys(),w.setHover(null,null),W("pause")},et=Y=>{Y!==$e&&($e=Y,document.body.classList.toggle("touch",$e==="touch"),$e==="touch"?document.pointerLockElement===t&&(B=!0,document.exitPointerLock()):(B=!1,H.reset()))};addEventListener("pointerdown",Y=>{Y.pointerType==="touch"||Y.pointerType==="pen"?et("touch"):Y.pointerType==="mouse"&&$&&et("mouse")},{capture:!0}),F.addEventListener("click",()=>dt(P?"current":V?"saved":"entrance")),O.addEventListener("click",()=>{P=!0,dt("entrance")}),U.addEventListener("change",()=>{localStorage.setItem(Nl,U.checked?"on":"off"),P&&S.setOn(U.checked)}),fe("reset").addEventListener("click",()=>{confirm("Forget which exhibits you have read? This cannot be undone.")&&(v.reset(),fe("reset-wrap").hidden=!0,vt("Reading progress cleared"))}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===t?(J.classList.remove("show"),X.hidden=!0,X.classList.remove("leaving")):(E.releaseKeys(),w.setHover(null,null),!k.isOpen&&P&&!B&&(J.classList.remove("show"),W("pause")))}),t.addEventListener("click",()=>{$e==="mouse"&&P&&document.pointerLockElement!==t&&!k.isOpen&&dt("current")});const j=()=>{!X.hidden&&!X.classList.contains("leaving")&&tt(),document.pointerLockElement&&document.exitPointerLock(),H.reset(),k.open()},st=(Y=!0)=>{k.close(),Y&&$e==="mouse"&&ot(),Y&&$e==="touch"&&P&&dt("current")};k.onClose=()=>st(),k.onPlace=Y=>{st(),R(Y)};const D=fe("reticle"),Mt=D.querySelector(".dwell"),ht=fe("hint"),yt=new bi(A),gt=fe("toast");let Ot=0;function vt(Y){gt.textContent=Y,gt.classList.add("show"),clearTimeout(Ot),Ot=window.setTimeout(()=>gt.classList.remove("show"),2600)}function N(Y,ft){const Pt=w.standPoint(Y),jt=r.itemById.get(Y);if(!Pt||!jt)return;const ce=r.exhibitById.get(Y),Wt=r.spaceById.get(ce.room),se=`${Wt?.id} ${Wt?.name}`;b.go(Pt,`<small>${_i(se)}</small>${_i(Y)} · ${_i(za(jt.heading))}`)}function R(Y){const[ft,Pt,jt,ce]=Y.rect,Wt=(ft+jt/2)*r.S,se=(Pt+ce/2)*r.S;let be=Wt,en=se;for(let de=0,nn=!1;de<500&&!nn;de++){const Sn=.18*Math.sqrt(de),Pn=de*2.39996,Ui=Wt+Math.cos(Pn)*Sn,Ni=se+Math.sin(Pn)*Sn;f.free(Ui,Ni,.95)&&([be,en,nn]=[Ui,Ni,!0])}let Ie=Wt-be,We=se-en;if(Math.hypot(Ie,We)<.3){const de=r.S,nn=Wt-E.pos.x,Sn=se-E.pos.z,Pn=Math.hypot(nn,Sn)||1,Ui="doors"in Y?Y.doors:[],Ni=r.level.doors.filter(wn=>wn.between.includes(Y.id)||Ui.includes(wn.id));let nr=-1/0;for(const[wn,Fi]of[[1,0],[-1,0],[0,1],[0,-1]]){const no=wn>0?(ft+jt)*de-be:wn<0?be-ft*de:Fi>0?(Pt+ce)*de-en:en-Pt*de;let L=0;for(const nt of Ni){const it=nt.centre[0]*de-be,K=nt.centre[1]*de-en;(it*wn+K*Fi)/(Math.hypot(it,K)||1)>.75&&L++}const Z=no+4*L+.6*((nn*wn+Sn*Fi)/Pn);Z>nr&&([nr,Ie,We]=[Z,wn,Fi])}}const qn=Math.atan2(-Ie,-We),te=Y.kind==="room"?Y:null,li=te?`Wing ${te.wing} · ${r.wingById.get(te.wing).title}`:r.level.spaces.includes(Y)?r.title:"Grounds",De=te?`${te.id}  ${te.name}`:Y.name;b.go({pos:new I(be,0,en),yaw:qn,pitch:0},`<small>${_i(li)}</small>${_i(De)}`)}function Q(){n.updateMatrixWorld();const Y=new Br(n.position.clone(),n.getWorldDirection(new I)),ft=w.aim(Y,90);if(!ft)return"";const Pt=Math.max(0,ft.dist-.15);return T.clear(Y.origin.x,Y.origin.z,Y.origin.x+Y.direction.x*Pt,Y.origin.z+Y.direction.z*Pt)?ft.panel.ex.id:""}function ct(Y){Y&&(kt=Y,Tt=0,D.classList.remove("dwelling"),v.has(Y)?(v.unmark(Y),vt(`${Y} marked as unread · ${v.count} of ${r.exhibits.length} read`)):vt(`${Y} will not be marked as read for now`))}let pt=null;t.addEventListener("mousedown",Y=>{Y.button!==0||document.pointerLockElement!==t||b.busy||pt&&N(pt)}),addEventListener("keydown",Y=>{if(!(!P||Y.repeat))if(Y.code==="KeyM")Y.preventDefault(),k.isOpen?st():b.busy||j();else if(Y.code==="Escape"&&k.isOpen)st();else if(Y.code==="Escape"&&B)at();else if(Y.code==="KeyR"&&G.on&&E.enabled){const ft=Q();if(!ft)return;v.has(ft)?vt(`${ft} is already read`):(v.mark(ft),vt(`${ft} marked as read · ${v.count} of ${r.exhibits.length}`))}else Y.code==="KeyQ"&&E.enabled?ct(G.on?Q():Ft):Y.key==="?"&&vt(G.toggle()?"Debug mode on · the map shows what you have seen":"Debug mode off")}),H.active=()=>$e==="touch"&&B&&E.enabled,H.onTap=Y=>{if(b.busy)return;n.updateMatrixWorld();const ft=new Br(n.position.clone());ft.direction.set(Y.x,Y.y,.5).unproject(n).sub(n.position).normalize();const Pt=w.aim(ft);Pt&&Pt.link&&Pt.dist<3.8&&Pt.link.id!==Pt.panel.ex.id&&N(Pt.link.id)},H.onDoubleTapCentre=()=>{y.stepNow(n)||vt("Put the centre dot on open floor to step there")},ht.addEventListener("click",()=>{$e==="touch"&&pt&&!b.busy&&N(pt)});const lt=fe("t-closer"),Ut=fe("t-unread");fe("t-menu").addEventListener("click",()=>B&&!b.busy&&at()),fe("t-map").addEventListener("click",()=>B&&!b.busy&&j()),lt.addEventListener("click",()=>{!E.enabled||E.gliding||(E.isCloser?E.toggleCloser():At&&bt(At))}),Ut.addEventListener("click",()=>E.enabled&&ct(Ft));function bt(Y){const ft=_n.degToRad(E.closeFov),Pt=2*Math.atan(Math.tan(ft/2)*n.aspect),jt=Math.max(Y.h/2/Math.tan(ft/2),Y.w/2/Math.tan(Pt/2)),ce=_n.clamp(jt*1.12,.9,3.2),Wt=Y.centre.clone().addScaledVector(Y.normal,ce),se=Math.atan2(Y.centre.y-n.position.y,ce);E.approach(Wt,Math.atan2(Y.normal.x,Y.normal.z),se,ce+.75)}addEventListener("resize",()=>{n.aspect=innerWidth/innerHeight,E.fitAspect(n.aspect),n.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight)});const Ct=new Qf,$t=new Br;let xt="",Tt=0,Ft="",kt="",At=null;const Jt=4.5,Xt=.4;let ie=0,q="",wt=0;const rt=new I(1/0,0,1/0);let mt=!1;fe("loading").classList.add("leaving"),setTimeout(()=>fe("loading").hidden=!0,900),W(V?"back":"welcome"),i.setAnimationLoop(()=>{const Y=Math.min(Ct.getDelta(),.05),ft=Ct.elapsedTime,Pt=document.pointerLockElement===t;b.update(Y),E.enabled=(Pt||mt||$e==="touch"&&B)&&!b.busy&&!k.isOpen,E.update(Y),o.update(ft);for(const te of m.animated)te.userData.tick(Y,ft);const jt=Math.round(E.pos.x/6)*6,ce=Math.round(E.pos.z/6)*6;if((jt!==rt.x||ce!==rt.z)&&(rt.set(jt,0,ce),l.target.position.set(jt,0,ce),l.position.copy(l.target.position).addScaledVector(h,80),l.target.updateMatrixWorld(),i.shadowMap.needsUpdate=!0),w.update(n.position,Y,ft),_.update(n.position,ft),G.on){const te=2*Math.atan(Math.tan(_n.degToRad(n.fov)/2)*n.aspect);G.update(E.pos.x,E.pos.z,E.yaw,E.pitch,te,ft)}const Wt=y.update(Y,n);let se=null;if(Wt>=0)Ft="",At=null,xt="",Tt=0,w.setHover(null,null),Mt.style.strokeDasharray=`${Wt*100} 100`,D.classList.toggle("dwelling",Wt>0);else if(E.enabled){n.updateMatrixWorld(),$t.origin.copy(n.position),n.getWorldDirection($t.direction);const te=w.aim($t);te&&te.link&&te.dist<3.8&&te.link.id!==te.panel.ex.id&&(se=te.link.id),w.setHover(te&&se?te.panel:null,se),Ft=te?te.panel.ex.id:"",At=null;const li=$e==="touch"?w.aim($t,Jt+1.5):null;if(li){const de=li.panel,nn=(n.position.x-de.centre.x)*de.normal.x+(n.position.z-de.centre.z)*de.normal.z,Sn=de.centre.x+de.normal.x*.15,Pn=de.centre.z+de.normal.z*.15;nn<=Jt&&T.clear(n.position.x,n.position.z,Sn,Pn)&&(At=de)}const De=te&&te.dist<3.3?te.panel.ex.id:"";if(De&&kt&&De!==kt&&(kt=""),De&&!v.has(De)&&De!==kt){De!==xt&&(xt=De,Tt=0),Tt+=Y;const de=Math.min(1,Tt/Fl);Mt.style.strokeDasharray=`${de*100} 100`,D.classList.toggle("dwelling",Tt>.8),Tt>=Fl&&(v.mark(De),vt(`Marked as read · ${v.count} of ${r.exhibits.length}`),D.classList.remove("dwelling"))}else xt=De,Tt=0,D.classList.remove("dwelling")}else Ft="",At=null,w.setHover(null,null),D.classList.remove("dwelling");if($e==="touch"&&(E.isCloser&&E.enabled&&!E.gliding?(ie=At?0:ie+Y,ie>Xt&&E.zoomOutGently()):ie=0,lt.classList.toggle("on",E.isCloser),lt.setAttribute("aria-pressed",String(E.isCloser)),lt.disabled=!E.isCloser&&!(At&&E.enabled),Ut.classList.toggle("show",!!Ft&&v.has(Ft)&&E.enabled)),se!==pt){if(pt=se,D.classList.toggle("link",!!se),se){const te=r.itemById.get(se);ht.innerHTML=`<b>${_i(se)}</b>${_i(za(te.heading))}`}ht.classList.toggle("show",!!se)}const be=E.pos.x/r.S,en=E.pos.z/r.S,Ie=r.spaceAt(be,en),We=Ie?void 0:r.outdoorAt(be,en),qn=Ie?.id??We?.id??"grounds";if(qn!==q&&!b.busy&&P)if(q=qn,Ie?.kind==="room"){const te=r.wingById.get(Ie.wing);yt.show(`Wing ${te.id} · ${te.title}`,`${Ie.id}  ${Ie.name}`,!0)}else yt.show(Ie?r.title:"Grounds",Ie?.name??We?.name??"Gardens",!1);if(S.update(n,!Ie,ft),wt+=Y,wt>2&&P&&!b.busy){wt=0;try{localStorage.setItem(Ul,JSON.stringify({x:+E.pos.x.toFixed(2),z:+E.pos.z.toFixed(2),yaw:+E.yaw.toFixed(3)}))}catch{}}i.render(e,n)})}function Z_(i,t,e){const n=t/i.S,s=e/i.S,r=i.spaceAt(n,s);if(r)return r.kind==="room"?"wood":"stone";const o=i.outdoorAt(n,s);if(o?.id==="forecourt")return"stone";if(o?.id==="garth"){const a=i.level.props.find(c=>c.kind==="lawn"&&c.in==="garth");return a&&n>a.x&&n<a.x+a.w&&s>a.y&&s<a.y+a.h?"grass":"gravel"}return"grass"}function K_(){const i=new fn(500,32,16),t=new Xn({side:Fe,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:new I(-.55,.66,.5).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`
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
      }`}),e=new Yt(i,t);return e.frustumCulled=!1,e.renderOrder=-1,e.onBeforeRender=(n,s,r)=>e.position.copy(r.position),e}function _i(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}Y_().catch(i=>{console.error(i),Gr.textContent=`Sorry, the gallery could not open: ${i.message??i}`});
