/*!
 * GSAP 3.15.0
 * https://gsap.com
 * 
 * @license Copyright 2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle, jack@greensock.com
 */

!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t=t||self).window=t.window||{})}(this,function(e){"use strict";function _inheritsLoose(t,e){t.prototype=Object.create(e.prototype),(t.prototype.constructor=t).__proto__=e}function _assertThisInitialized(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function r(t){return"string"==typeof t}function s(t){return"function"==typeof t}function t(t){return"number"==typeof t}function u(t){return void 0===t}function v(t){return"object"==typeof t}function w(t){return!1!==t}function x(){return"undefined"!=typeof window}function y(t){return s(t)||r(t)}function R(t){return(i=bt(t,ht))&&Fe}function S(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")}function T(t,e){return!e&&console.warn(t)}function U(t,e){return t&&(ht[t]=e)&&i&&(i[t]=e)||ht}function V(){return 0}function ga(t){var e,r,i=t[0];if(v(i)||s(i)||(t=[t]),!(e=(i._gsap||{}).harness)){for(r=yt.length;r--&&!yt[r].targetTest(i););e=yt[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new Xt(t[r],e)))||t.splice(r,1);return t}function ha(t){return t._gsap||ga(Pt(t))[0]._gsap}function ia(t,e,r){return(r=t[e])&&s(r)?t[e]():u(r)&&t.getAttribute&&t.getAttribute(e)||r}function ja(t,e){return(t=t.split(",")).forEach(e)||t}function ka(t){return Math.round(1e5*t)/1e5||0}function la(t){return Math.round(1e7*t)/1e7||0}function ma(t,e){var r=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),"+"===r?t+i:"-"===r?t-i:"*"===r?t*i:t/i}function na(t,e){for(var r=e.length,i=0;t.indexOf(e[i])<0&&++i<r;);return i<r}function oa(){var t,e,r=pt.length,i=pt.slice(0);for(_t={},t=pt.length=0;t<r;t++)(e=i[t])&&e._lazy&&(e.render(e._lazy[0],e._lazy[1],!0)._lazy=0)}function pa(t){return!!(t._initted||t._startAt||t.add)}function qa(t,e,r,i){pt.length&&!I&&oa(),t.render(e,r,i||!!(I&&e<0&&pa(t))),pt.length&&!I&&oa()}function ra(t){var e=parseFloat(t);return(e||0===e)&&(t+"").match(ot).length<2?e:r(t)?t.trim():t}function sa(t){return t}function ta(t,e){for(var r in e)r in t||(t[r]=e[r]);return t}function wa(t,e){for(var r in e)"__proto__"!==r&&"constructor"!==r&&"prototype"!==r&&(t[r]=v(e[r])?wa(t[r]||(t[r]={}),e[r]):e[r]);return t}function xa(t,e){var r,i={};for(r in t)r in e||(i[r]=t[r]);return i}function ya(t){var e=t.parent||L,r=t.keyframes?function _setKeyframeDefaults(i){return function(t,e){for(var r in e)r in t||"duration"===r&&i||"ease"===r||(t[r]=e[r])}}(K(t.keyframes)):ta;if(w(t.inherit))for(;e;)r(t,e.vars.defaults),e=e.parent||e._dp;return t}function Aa(t,e,r,i,n){void 0===r&&(r="_first"),void 0===i&&(i="_last");var a,s=t[i];if(n)for(a=e[n];s&&s[n]>a;)s=s._prev;return s?(e._next=s._next,s._next=e):(e._next=t[r],t[r]=e),e._next?e._next._prev=e:t[i]=e,e._prev=s,e.parent=e._dp=t,e}function Ba(t,e,r,i){void 0===r&&(r="_first"),void 0===i&&(i="_last");var n=e._prev,a=e._next;n?n._next=a:t[r]===e&&(t[r]=a),a?a._prev=n:t[i]===e&&(t[i]=n),e._next=e._prev=e.parent=null}function Ca(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0}function Da(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var r=t;r;)r._dirty=1,r=r.parent;return t}function Fa(t,e,r,i){return t._startAt&&(I?t._startAt.revert(ft):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))}function Ha(t){return t._repeat?wt(t._tTime,t=t.duration()+t._rDelay)*t:0}function Ja(t,e){return(t-e._start)*e._ts+(0<=e._ts?0:e._dirty?e.totalDuration():e._tDur)}function Ka(t){return t._end=la(t._start+(t._tDur/Math.abs(t._ts||t._rts||q)||0))}function La(t,e){var r=t._dp;return r&&r.smoothChildTiming&&t._ts&&(t._start=la(r._time-(0<t._ts?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ka(t),r._dirty||Da(r,t)),t}function Ma(t,e){var r;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(r=Ja(t.rawTime(),e),(!e._dur||Mt(0,e.totalDuration(),r)-e._tTime>q)&&e.render(r,!0)),Da(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(r=t;r._dp;)0<=r.rawTime()&&r.totalTime(r._tTime),r=r._dp;t._zTime=-q}}function Na(e,r,i,n){return r.parent&&Ca(r),r._start=la((t(i)?i:i||e!==L?Ot(e,i,r):e._time)+r._delay),r._end=la(r._start+(r.totalDuration()/Math.abs(r.timeScale())||0)),Aa(e,r,"_first","_last",e._sort?"_start":0),xt(r)||(e._recent=r),n||Ma(e,r),e._ts<0&&La(e,e._tTime),e}function Oa(t,e){return(ht.ScrollTrigger||S("scrollTrigger",e))&&ht.ScrollTrigger.create(e,t)}function Pa(t,e,r,i,n){return Ht(t,e,n),t._initted?!r&&t._pt&&!I&&(t._dur&&!1!==t.vars.lazy||!t._dur&&t.vars.lazy)&&f!==It.frame?(pt.push(t),t._lazy=[n,i],1):void 0:1}function Ua(t,e,r,i){var n=t._repeat,a=la(e)||0,s=t._tTime/t._tDur;return s&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=n?n<0?1e10:la(a*(n+1)+t._rDelay*n):a,0<s&&!i&&La(t,t._tTime=t._tDur*s),t.parent&&Ka(t),r||Da(t.parent,t),t}function Va(t){return t instanceof Gt?Da(t):Ua(t,t._dur)}function Ya(e,r,i){var n,a,s=t(r[1]),o=(s?2:1)+(e<2?0:1),u=r[o];if(s&&(u.duration=r[1]),u.parent=i,e){for(n=u,a=i;a&&!("immediateRender"in n);)n=a.vars.defaults||{},a=w(a.vars.inherit)&&a.parent;u.immediateRender=w(n.immediateRender),e<2?u.runBackwards=1:u.startAt=r[o-1]}return new te(r[0],u,r[1+o])}function Za(t,e){return t||0===t?e(t):e}function _a(t,e){return r(t)&&(e=ut.exec(t))?e[1]:""}function cb(t,e){return t&&v(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&v(t[0]))&&!t.nodeType&&t!==h}function fb(r){return r=Pt(r)[0]||T("Invalid scope")||{},function(t){var e=r.current||r.nativeElement||r;return Pt(t,e.querySelectorAll?e:e===r?T("Invalid scope")||a.createElement("div"):r)}}function gb(t){return t.sort(function(){return.5-Math.random()})}function hb(t){if(s(t))return t;var p=v(t)?t:{each:t},_=jt(p.ease),m=p.from||0,g=parseFloat(p.base)||0,y={},e=0<m&&m<1,T=isNaN(m)||e,b=p.axis,w=m,x=m;return r(m)?w=x={center:.5,edges:.5,end:1}[m]||0:!e&&T&&(w=m[0],x=m[1]),function(t,e,r){var i,n,a,s,o,u,h,l,f,c=(r||p).length,d=y[c];if(!d){if(!(f="auto"===p.grid?0:(p.grid||[1,X])[1])){for(h=-X;h<(h=r[f++].getBoundingClientRect().left)&&f<c;);f<c&&f--}for(d=y[c]=[],i=T?Math.min(f,c)*w-.5:m%f,n=f===X?0:T?c*x/f-.5:m/f|0,l=X,u=h=0;u<c;u++)a=u%f-i,s=n-(u/f|0),d[u]=o=b?Math.abs("y"===b?s:a):$(a*a+s*s),h<o&&(h=o),o<l&&(l=o);"random"===m&&gb(d),d.max=h-l,d.min=l,d.v=c=(parseFloat(p.amount)||parseFloat(p.each)*(c<f?c-1:b?"y"===b?c/f:f:Math.max(f,c/f))||0)*("edges"===m?-1:1),d.b=c<0?g-c:g,d.u=_a(p.amount||p.each)||0,_=_&&c<0?Yt(_):_}return c=(d[t]-d.min)/d.max||0,la(d.b+(_?_(c):c)*d.v)+d.u}}function ib(i){var n=Math.pow(10,((i+"").split(".")[1]||"").length);return function(e){var r=la(Math.round(parseFloat(e)/i)*i*n);return(r-r%1)/n+(t(e)?0:_a(e))}}function jb(h,e){var l,f,r=K(h);return!r&&v(h)&&(l=r=h.radius||X,h.values?(h=Pt(h.values),(f=!t(h[0]))&&(l*=l)):h=ib(h.increment)),Za(e,r?s(h)?function(t){return f=h(t),Math.abs(f-t)<=l?f:t}:function(e){for(var r,i,n=parseFloat(f?e.x:e),a=parseFloat(f?e.y:0),s=X,o=0,u=h.length;u--;)(r=f?(r=h[u].x-n)*r+(i=h[u].y-a)*i:Math.abs(h[u]-n))<s&&(s=r,o=u);return o=!l||s<=l?h[o]:e,f||o===e||t(e)?o:o+_a(e)}:ib(h))}function kb(t,e,r,i){return Za(K(t)?!e:!0===r?!!(r=0):!i,function(){return K(t)?t[~~(Math.random()*t.length)]:(r=r||1e-5)&&(i=r<1?Math.pow(10,(r+"").length-2):1)&&Math.floor(Math.round((t-r/2+Math.random()*(e-t+.99*r))/r)*r*i)/i})}function ob(e,r,t){return Za(t,function(t){return e[~~r(t)]})}function rb(t){return t.replace(tt,function(t){var e=t.indexOf("[")+1,r=t.substring(e||7,e?t.indexOf("]"):t.length-1).split(et);return kb(e?r:+r[0],e?0:+r[1],+r[2]||1e-5)})}function ub(t,e,r){var i,n,a,s=t.labels,o=X;for(i in s)(n=s[i]-e)<0==!!r&&n&&o>(n=Math.abs(n))&&(a=i,o=n);return a}function wb(t){return Ca(t),t.scrollTrigger&&t.scrollTrigger.kill(!!I),t.progress()<1&&At(t,"onInterrupt"),t}function zb(t){if(t)if(t=!t.name&&t.default||t,x()||t.headless){var e=t.name,r=s(t),i=e&&!r&&t.init?function(){this._props=[]}:t,n={init:V,render:_e,add:$t,kill:Te,modifier:ve,rawVars:0},a={targetTest:0,get:0,getSetter:ue,aliases:{},register:0};if(Lt(),t!==i){if(mt[e])return;ta(i,ta(xa(t,n),a)),bt(i.prototype,bt(n,xa(t,a))),mt[i.prop=e]=i,t.targetTest&&(yt.push(i),dt[e]=1),e=("css"===e?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}U(e,i),t.register&&t.register(Fe,i,we)}else Dt.push(t)}function Cb(t,e,r){return(6*(t+=t<0?1:1<t?-1:0)<1?e+(r-e)*t*6:t<.5?r:3*t<2?e+(r-e)*(2/3-t)*6:e)*zt+.5|0}function Db(e,r,i){var n,a,s,o,u,h,l,f,c,d,p=e?t(e)?[e>>16,e>>8&zt,e&zt]:0:Rt.black;if(!p){if(","===e.substr(-1)&&(e=e.substr(0,e.length-1)),Rt[e])p=Rt[e];else if("#"===e.charAt(0)){if(e.length<6&&(e="#"+(n=e.charAt(1))+n+(a=e.charAt(2))+a+(s=e.charAt(3))+s+(5===e.length?e.charAt(4)+e.charAt(4):"")),9===e.length)return[(p=parseInt(e.substr(1,6),16))>>16,p>>8&zt,p&zt,parseInt(e.substr(7),16)/255];p=[(e=parseInt(e.substr(1),16))>>16,e>>8&zt,e&zt]}else if("hsl"===e.substr(0,3))if(p=d=e.match(rt),r){if(~e.indexOf("="))return p=e.match(it),i&&p.length<4&&(p[3]=1),p}else o=+p[0]%360/360,u=p[1]/100,n=2*(h=p[2]/100)-(a=h<=.5?h*(u+1):h+u-h*u),3<p.length&&(p[3]*=1),p[0]=Cb(o+1/3,n,a),p[1]=Cb(o,n,a),p[2]=Cb(o-1/3,n,a);else p=e.match(rt)||Rt.transparent;p=p.map(Number)}return r&&!d&&(n=p[0]/zt,a=p[1]/zt,s=p[2]/zt,h=((l=Math.max(n,a,s))+(f=Math.min(n,a,s)))/2,l===f?o=u=0:(c=l-f,u=.5<h?c/(2-l-f):c/(l+f),o=l===n?(a-s)/c+(a<s?6:0):l===a?(s-n)/c+2:(n-a)/c+4,o*=60),p[0]=~~(o+.5),p[1]=~~(100*u+.5),p[2]=~~(100*h+.5)),i&&p.length<4&&(p[3]=1),p}function Eb(t){var r=[],i=[],n=-1;return t.split(Et).forEach(function(t){var e=t.match(nt)||[];r.push.apply(r,e),i.push(n+=e.length+1)}),r.c=i,r}function Fb(t,e,r){var i,n,a,s,o="",u=(t+o).match(Et),h=e?"hsla(":"rgba(",l=0;if(!u)return t;if(u=u.map(function(t){return(t=Db(t,e,1))&&h+(e?t[0]+","+t[1]+"%,"+t[2]+"%,"+t[3]:t.join(","))+")"}),r&&(a=Eb(t),(i=r.c).join(o)!==a.c.join(o)))for(s=(n=t.replace(Et,"1").split(nt)).length-1;l<s;l++)o+=n[l]+(~i.indexOf(l)?u.shift()||h+"0,0,0,0)":(a.length?a:u.length?u:r).shift());if(!n)for(s=(n=t.split(Et)).length-1;l<s;l++)o+=n[l]+u[l];return o+n[s]}function Ib(t){var e,r=t.join(" ");if(Et.lastIndex=0,Et.test(r))return e=Ft.test(r),t[1]=Fb(t[1],e),t[0]=Fb(t[0],e,Eb(t[1])),!0}function Rb(t){var e=(t+"").split("("),r=Bt[e[0]];return r&&1<e.length&&r.config?r.config.apply(null,~t.indexOf("{")?[function _parseObjectInString(t){for(var e,r,i,n={},a=t.substr(1,t.length-3).split(":"),s=a[0],o=1,u=a.length;o<u;o++)r=a[o],e=o!==u-1?r.lastIndexOf(","):r.length,i=r.substr(0,e),n[s]=isNaN(i)?i.replace(Ut,"").trim():+i,s=r.substr(e+1).trim();return n}(e[1])]:function _valueInParentheses(t){var e=t.indexOf("(")+1,r=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<r?t.indexOf(")",r+1):r)}(t).split(",").map(ra)):Bt._CE&&Nt.test(t)?Bt._CE("",t):r}function Ub(t,e,r,i){void 0===r&&(r=function easeOut(t){return 1-e(1-t)}),void 0===i&&(i=function easeInOut(t){return t<.5?e(2*t)/2:1-e(2*(1-t))/2});var n,a={easeIn:e,easeOut:r,easeInOut:i};return ja(t,function(t){for(var e in Bt[t]=ht[t]=a,Bt[n=t.toLowerCase()]=r,a)Bt[n+("easeIn"===e?".in":"easeOut"===e?".out":".inOut")]=Bt[t+"."+e]=a[e]}),a}function Vb(e){return function(t){return t<.5?(1-e(1-2*t))/2:.5+e(2*(t-.5))/2}}function Wb(r,t,e){function Gm(t){return 1===t?1:i*Math.pow(2,-10*t)*Q((t-a)*n)+1}var i=1<=t?t:1,n=(e||(r?.3:.45))/(t<1?t:1),a=n/G*(Math.asin(1/i)||0),s="out"===r?Gm:"in"===r?function(t){return 1-Gm(1-t)}:Vb(Gm);return n=G/n,s.config=function(t,e){return Wb(r,t,e)},s}function Xb(e,r){function Om(t){return t?--t*t*((r+1)*t+r)+1:0}void 0===r&&(r=1.70158);var t="out"===e?Om:"in"===e?function(t){return 1-Om(1-t)}:Vb(Om);return t.config=function(t){return Xb(e,t)},t}var F,I,l,L,h,n,a,i,o,f,c,d,p,_,m,g,b,k,O,M,C,P,A,D,z,E,B,N,Y={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},j={duration:.5,overwrite:!1,delay:0},X=1e8,q=1/X,G=2*Math.PI,Z=G/4,W=0,$=Math.sqrt,H=Math.cos,Q=Math.sin,J="function"==typeof ArrayBuffer&&ArrayBuffer.isView||function(){},K=Array.isArray,tt=/random\([^)]+\)/g,et=/,\s*/g,rt=/(?:-?\.?\d|\.)+/gi,it=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,nt=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,at=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,st=/[+-]=-?[.\d]+/,ot=/[^,'"\[\]\s]+/gi,ut=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ht={},lt={suppressEvents:!0,isStart:!0,kill:!1},ft={suppressEvents:!0,kill:!1},ct={suppressEvents:!0},dt={},pt=[],_t={},mt={},gt={},vt=30,yt=[],Tt="",bt=function _merge(t,e){for(var r in e)t[r]=e[r];return t},wt=function _animationCycle(t,e){var r=Math.floor(t=la(t/e));return t&&r===t?r-1:r},xt=function _isFromOrFromStart(t){var e=t.data;return"isFromStart"===e||"isStart"===e},kt={_start:0,endTime:V,totalDuration:V},Ot=function _parsePosition(t,e,i){var n,a,s,o=t.labels,u=t._recent||kt,h=t.duration()>=X?u.endTime(!1):t._dur;return r(e)&&(isNaN(e)||e in o)?(a=e.charAt(0),s="%"===e.substr(-1),n=e.indexOf("="),"<"===a||">"===a?(0<=n&&(e=e.replace(/=/,"")),("<"===a?u._start:u.endTime(0<=u._repeat))+(parseFloat(e.substr(1))||0)*(s?(n<0?u:i).totalDuration()/100:1)):n<0?(e in o||(o[e]=h),o[e]):(a=parseFloat(e.charAt(n-1)+e.substr(n+1)),s&&i&&(a=a/100*(K(i)?i[0]:i).totalDuration()),1<n?_parsePosition(t,e.substr(0,n-1),i)+a:h+a)):null==e?h:+e},Mt=function _clamp(t,e,r){return r<t?t:e<r?e:r},Ct=[].slice,Pt=function toArray(t,e,i){return l&&!e&&l.selector?l.selector(t):!r(t)||i||!n&&Lt()?K(t)?function _flatten(t,e,i){return void 0===i&&(i=[]),t.forEach(function(t){return r(t)&&!e||cb(t,1)?i.push.apply(i,Pt(t)):i.push(t)})||i}(t,i):cb(t)?Ct.call(t,0):t?[t]:[]:Ct.call((e||a).querySelectorAll(t),0)},St=function mapRange(e,t,r,i,n){var a=t-e,s=i-r;return Za(n,function(t){return r+((t-e)/a*s||0)})},At=function _callback(t,e,r){var i,n,a,s=t.vars,o=s[e],u=l,h=t._ctx;if(o)return i=s[e+"Params"],n=s.callbackScope||t,r&&pt.length&&oa(),h&&(l=h),a=i?o.apply(n,i):o.call(n),l=u,a},Dt=[],zt=255,Rt={aqua:[0,zt,zt],lime:[0,zt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,zt],navy:[0,0,128],white:[zt,zt,zt],olive:[128,128,0],yellow:[zt,zt,0],orange:[zt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[zt,0,0],pink:[zt,192,203],cyan:[0,zt,zt],transparent:[zt,zt,zt,0]},Et=function(){var t,e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";for(t in Rt)e+="|"+t+"\\b";return new RegExp(e+")","gi")}(),Ft=/hsl[a]?\(/,It=(O=Date.now,M=500,C=33,P=O(),A=P,z=D=1e3/240,g={time:0,frame:0,tick:function tick(){zl(!0)},deltaRatio:function deltaRatio(t){return b/(1e3/(t||60))},wake:function wake(){o&&(!n&&x()&&(h=n=window,a=h.document||{},ht.gsap=Fe,(h.gsapVersions||(h.gsapVersions=[])).push(Fe.version),R(i||h.GreenSockGlobals||!h.gsap&&h||{}),Dt.forEach(zb)),m="undefined"!=typeof requestAnimationFrame&&requestAnimationFrame,p&&g.sleep(),_=m||function(t){return setTimeout(t,z-1e3*g.time+1|0)},d=1,zl(2))},sleep:function sleep(){(m?cancelAnimationFrame:clearTimeout)(p),d=0,_=V},lagSmoothing:function lagSmoothing(t,e){M=t||1/0,C=Math.min(e||33,M)},fps:function fps(t){D=1e3/(t||240),z=1e3*g.time+D},add:function add(n,t,e){var a=t?function(t,e,r,i){n(t,e,r,i),g.remove(a)}:n;return g.remove(n),E[e?"unshift":"push"](a),Lt(),a},remove:function remove(t,e){~(e=E.indexOf(t))&&E.splice(e,1)&&e<=k&&k--},_listeners:E=[]}),Lt=function _wake(){return!d&&It.wake()},Bt={},Nt=/^[\d.\-M][\d.\-,\s]/,Ut=/["']/g,Yt=function _invertEase(e){return function(t){return 1-e(1-t)}},jt=function _parseEase(t,e){return t&&(s(t)?t:Bt[t]||Rb(t))||e};function zl(t){var e,r,i,n,a=O()-A,s=!0===t;if((M<a||a<0)&&(P+=a-C),(0<(e=(i=(A+=a)-P)-z)||s)&&(n=++g.frame,b=i-1e3*g.time,g.time=i/=1e3,z+=e+(D<=e?4:D-e),r=1),s||(p=_(zl)),r)for(k=0;k<E.length;k++)E[k](i,b,n,t)}function dn(t){return t<N?B*t*t:t<.7272727272727273?B*Math.pow(t-1.5/2.75,2)+.75:t<.9090909090909092?B*(t-=2.25/2.75)*t+.9375:B*Math.pow(t-2.625/2.75,2)+.984375}ja("Linear,Quad,Cubic,Quart,Quint,Strong",function(t,e){var r=e<5?e+1:e;Ub(t+",Power"+(r-1),e?function(t){return Math.pow(t,r)}:function(t){return t},function(t){return 1-Math.pow(1-t,r)},function(t){return t<.5?Math.pow(2*t,r)/2:1-Math.pow(2*(1-t),r)/2})}),Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn,Ub("Elastic",Wb("in"),Wb("out"),Wb()),B=7.5625,N=1/2.75,Ub("Bounce",function(t){return 1-dn(1-t)},dn),Ub("Expo",function(t){return Math.pow(2,10*(t-1))*t+t*t*t*t*t*t*(1-t)}),Ub("Circ",function(t){return-($(1-t*t)-1)}),Ub("Sine",function(t){return 1===t?1:1-H(t*Z)}),Ub("Back",Xb("in"),Xb("out"),Xb()),Bt.SteppedEase=Bt.steps=ht.SteppedEase={config:function config(t,e){void 0===t&&(t=1);var r=1/t,i=t+(e?0:1),n=e?1:0;return function(t){return((i*Mt(0,.99999999,t)|0)+n)*r}}},j.ease=Bt["quad.out"],ja("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(t){return Tt+=t+","+t+"Params,"});var Vt,Xt=function GSCache(t,e){this.id=W++,(t._gsap=this).target=t,this.harness=e,this.get=e?e.get:ia,this.set=e?e.getSetter:ue},qt=((Vt=Animation.prototype).delay=function delay(t){return t||0===t?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+t-this._delay),this._delay=t,this):this._delay},Vt.duration=function duration(t){return arguments.length?this.totalDuration(0<this._repeat?t+(t+this._rDelay)*this._repeat:t):this.totalDuration()&&this._dur},Vt.totalDuration=function totalDuration(t){return arguments.length?(this._dirty=0,Ua(this,this._repeat<0?t:(t-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},Vt.totalTime=function totalTime(t,e){if(Lt(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(La(this,t),!r._dp||r.parent||Ma(r,this);r&&r.parent;)r.parent._time!==r._start+(0<=r._ts?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(0<this._ts&&t<this._tDur||this._ts<0&&0<t||!this._tDur&&!t)&&Na(this._dp,this,this._start-this._delay)}return(this._tTime!==t||!this._dur&&!e||this._initted&&Math.abs(this._zTime)===q||!this._initted&&this._dur&&t||!t&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=t),qa(this,t,e)),this},Vt.time=function time(t,e){return arguments.length?this.totalTime(Math.min(this.totalDuration(),t+Ha(this))%(this._dur+this._rDelay)||(t?this._dur:0),e):this._time},Vt.totalProgress=function totalProgress(t,e){return arguments.length?this.totalTime(this.totalDuration()*t,e):this.totalDuration()?Math.min(1,this._tTime/this._tDur):0<=this.rawTime()&&this._initted?1:0},Vt.progress=function progress(t,e){return arguments.length?this.totalTime(this.duration()*(!this._yoyo||1&this.iteration()?t:1-t)+Ha(this),e):this.duration()?Math.min(1,this._time/this._dur):0<this.rawTime()?1:0},Vt.iteration=function iteration(t,e){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(t-1)*r,e):this._repeat?wt(this._tTime,r)+1:1},Vt.timeScale=function timeScale(t,e){if(!arguments.length)return this._rts===-q?0:this._rts;if(this._rts===t)return this;var r=this.parent&&this._ts?Ja(this.parent._time,this):this._tTime;return this._rts=+t||0,this._ts=this._ps||t===-q?0:this._rts,this.totalTime(Mt(-Math.abs(this._delay),this.totalDuration(),r),!1!==e),Ka(this),function _recacheAncestors(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t}(this)},Vt.paused=function paused(t){return arguments.length?(this._ps!==t&&((this._ps=t)?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Lt(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,1===this.progress()&&Math.abs(this._zTime)!==q&&(this._tTime-=q)))),this):this._ps},Vt.startTime=function startTime(t){if(arguments.length){this._start=la(t);var e=this.parent||this._dp;return!e||!e._sort&&this.parent||Na(e,this,this._start-this._delay),this}return this._start},Vt.endTime=function endTime(t){return this._start+(w(t)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},Vt.rawTime=function rawTime(t){var e=this.parent||this._dp;return e?t&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ja(e.rawTime(t),this):this._tTime:this._tTime},Vt.revert=function revert(t){void 0===t&&(t=ct);var e=I;return I=t,pa(this)&&(this.timeline&&this.timeline.revert(t),this.totalTime(-.01,t.suppressEvents)),"nested"!==this.data&&!1!==t.kill&&this.kill(),I=e,this},Vt.globalTime=function globalTime(t){for(var e=this,r=arguments.length?t:e.rawTime();e;)r=e._start+r/(Math.abs(e._ts)||1),e=e._dp;return!this.parent&&this._sat?this._sat.globalTime(t):r},Vt.repeat=function repeat(t){return arguments.length?(this._repeat=t===1/0?-2:t,Va(this)):-2===this._repeat?1/0:this._repeat},Vt.repeatDelay=function repeatDelay(t){if(arguments.length){var e=this._time;return this._rDelay=t,Va(this),e?this.time(e):this}return this._rDelay},Vt.yoyo=function yoyo(t){return arguments.length?(this._yoyo=t,this):this._yoyo},Vt.seek=function seek(t,e){return this.totalTime(Ot(this,t),w(e))},Vt.restart=function restart(t,e){return this.play().totalTime(t?-this._delay:0,w(e)),this._dur||(this._zTime=-q),this},Vt.play=function play(t,e){return null!=t&&this.seek(t,e),this.reversed(!1).paused(!1)},Vt.reverse=function reverse(t,e){return null!=t&&this.seek(t||this.totalDuration(),e),this.reversed(!0).paused(!1)},Vt.pause=function pause(t,e){return null!=t&&this.seek(t,e),this.paused(!0)},Vt.resume=function resume(){return this.paused(!1)},Vt.reversed=function reversed(t){return arguments.length?(!!t!==this.reversed()&&this.timeScale(-this._rts||(t?-q:0)),this):this._rts<0},Vt.invalidate=function invalidate(){return this._initted=this._act=0,this._zTime=-q,this},Vt.isActive=function isActive(){var t,e=this.parent||this._dp,r=this._start;return!(e&&!(this._ts&&this._initted&&e.isActive()&&(t=e.rawTime(!0))>=r&&t<this.endTime(!0)-q))},Vt.eventCallback=function eventCallback(t,e,r){var i=this.vars;return 1<arguments.length?(e?(i[t]=e,r&&(i[t+"Params"]=r),"onUpdate"===t&&(this._onUpdate=e)):delete i[t],this):i[t]},Vt.then=function then(t){var i=this,n=i._prom;return new Promise(function(e){function Ao(){var t=i.then;i.then=null,n&&n(),s(r)&&(r=r(i))&&(r.then||r===i)&&(i.then=t),e(r),i.then=t}var r=s(t)?t:sa;i._initted&&1===i.totalProgress()&&0<=i._ts||!i._tTime&&i._ts<0?Ao():i._prom=Ao})},Vt.kill=function kill(){wb(this)},Animation);function Animation(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ua(this,+t.duration,1,1),this.data=t.data,l&&(this._ctx=l).data.push(this),d||It.wake()}ta(qt.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-q,_prom:0,_ps:!1,_rts:1});var Gt=function(i){function Timeline(t,e){var r;return void 0===t&&(t={}),(r=i.call(this,t)||this).labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=w(t.sortChildren),L&&Na(t.parent||L,_assertThisInitialized(r),e),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Oa(_assertThisInitialized(r),t.scrollTrigger),r}_inheritsLoose(Timeline,i);var e=Timeline.prototype;return e.to=function to(t,e,r){return Ya(0,arguments,this),this},e.from=function from(t,e,r){return Ya(1,arguments,this),this},e.fromTo=function fromTo(t,e,r,i){return Ya(2,arguments,this),this},e.set=function set(t,e,r){return e.duration=0,e.parent=this,ya(e).repeatDelay||(e.repeat=0),e.immediateRender=!!e.immediateRender,new te(t,e,Ot(this,r),1),this},e.call=function call(t,e,r){return Na(this,te.delayedCall(0,t,e),r)},e.staggerTo=function staggerTo(t,e,r,i,n,a,s){return r.duration=e,r.stagger=r.stagger||i,r.onComplete=a,r.onCompleteParams=s,r.parent=this,new te(t,r,Ot(this,n)),this},e.staggerFrom=function staggerFrom(t,e,r,i,n,a,s){return r.runBackwards=1,ya(r).immediateRender=w(r.immediateRender),this.staggerTo(t,e,r,i,n,a,s)},e.staggerFromTo=function staggerFromTo(t,e,r,i,n,a,s,o){return i.startAt=r,ya(i).immediateRender=w(i.immediateRender),this.staggerTo(t,e,i,n,a,s,o)},e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f,c,d,p,_=this._time,m=this._dirty?this.totalDuration():this._tDur,g=this._dur,v=t<=0?0:la(t),y=this._zTime<0!=t<0&&(this._initted||!g);if(this!==L&&m<v&&0<=t&&(v=m),v!==this._tTime||r||y){if(_!==this._time&&g&&(v+=this._time-_,t+=this._time-_),i=v,f=this._start,u=!(l=this._ts),y&&(g||(_=this._zTime),!t&&e||(this._zTime=t)),this._repeat){if(d=this._yoyo,o=g+this._rDelay,this._repeat<-1&&t<0)return this.totalTime(100*o+t,e,r);if(i=la(v%o),v===m?(s=this._repeat,i=g):((s=~~(c=la(v/o)))&&s===c&&(i=g,s--),g<i&&(i=g)),c=wt(this._tTime,o),!_&&this._tTime&&c!==s&&this._tTime-c*o-this._dur<=0&&(c=s),d&&1&s&&(i=g-i,p=1),s!==c&&!this._lock){var T=d&&1&c,b=T===(d&&1&s);if(s<c&&(T=!T),_=T?0:v%g?g:v,this._lock=1,this.render(_||(p?0:la(s*o)),e,!g)._lock=0,this._tTime=v,!e&&this.parent&&At(this,"onRepeat"),this.vars.repeatRefresh&&!p&&(this.invalidate()._lock=1,c=s),_&&_!==this._time||u!=!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(g=this._dur,m=this._tDur,b&&(this._lock=2,_=T?g:-1e-4,this.render(_,!0),this.vars.repeatRefresh&&!p&&this.invalidate()),this._lock=0,!this._ts&&!u)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(h=function _findNextPauseTween(t,e,r){var i;if(e<r)for(i=t._first;i&&i._start<=r;){if("isPause"===i.data&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=r;){if("isPause"===i.data&&i._start<e)return i;i=i._prev}}(this,la(_),la(i)))&&(v-=i-(i=h._start)),this._tTime=v,this._time=i,this._act=!!l,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=t,_=0),!_&&v&&g&&!e&&!c&&(At(this,"onStart"),this._tTime!==v))return this;if(_<=i&&0<=t)for(n=this._first;n;){if(a=n._next,(n._act||i>=n._start)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(i-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(i-n._start)*n._ts,e,r),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=-q);break}}n=a}else{n=this._last;for(var w=t<0?t:i;n;){if(a=n._prev,(n._act||w<=n._end)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(w-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(w-n._start)*n._ts,e,r||I&&pa(n)),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=w?-q:q);break}}n=a}}if(h&&!e&&(this.pause(),h.render(_<=i?0:-q)._zTime=_<=i?1:-1,this._ts))return this._start=f,Ka(this),this.render(t,e,r);this._onUpdate&&!e&&At(this,"onUpdate",!0),(v===m&&this._tTime>=this.totalDuration()||!v&&_)&&(f!==this._start&&Math.abs(l)===Math.abs(this._ts)||this._lock||(!t&&g||!(v===m&&0<this._ts||!v&&this._ts<0)||Ca(this,1),e||t<0&&!_||!v&&!_&&m||(At(this,v===m&&0<=t?"onComplete":"onReverseComplete",!0),!this._prom||v<m&&0<this.timeScale()||this._prom())))}return this},e.add=function add(e,i){var n=this;if(t(i)||(i=Ot(this,i,e)),!(e instanceof qt)){if(K(e))return e.forEach(function(t){return n.add(t,i)}),this;if(r(e))return this.addLabel(e,i);if(!s(e))return this;e=te.delayedCall(0,e)}return this!==e?Na(this,e,i):this},e.getChildren=function getChildren(t,e,r,i){void 0===t&&(t=!0),void 0===e&&(e=!0),void 0===r&&(r=!0),void 0===i&&(i=-X);for(var n=[],a=this._first;a;)a._start>=i&&(a instanceof te?e&&n.push(a):(r&&n.push(a),t&&n.push.apply(n,a.getChildren(!0,e,r)))),a=a._next;return n},e.getById=function getById(t){for(var e=this.getChildren(1,1,1),r=e.length;r--;)if(e[r].vars.id===t)return e[r]},e.remove=function remove(t){return r(t)?this.removeLabel(t):s(t)?this.killTweensOf(t):(t.parent===this&&Ba(this,t),t===this._recent&&(this._recent=this._last),Da(this))},e.totalTime=function totalTime(t,e){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=la(It.time-(0<this._ts?t/this._ts:(this.totalDuration()-t)/-this._ts))),i.prototype.totalTime.call(this,t,e),this._forcing=0,this):this._tTime},e.addLabel=function addLabel(t,e){return this.labels[t]=Ot(this,e),this},e.removeLabel=function removeLabel(t){return delete this.labels[t],this},e.addPause=function addPause(t,e,r){var i=te.delayedCall(0,e||V,r);return i.data="isPause",this._hasPause=1,Na(this,i,Ot(this,t))},e.removePause=function removePause(t){var e=this._first;for(t=Ot(this,t);e;)e._start===t&&"isPause"===e.data&&Ca(e),e=e._next},e.killTweensOf=function killTweensOf(t,e,r){for(var i=this.getTweensOf(t,r),n=i.length;n--;)Zt!==i[n]&&i[n].kill(t,e);return this},e.getTweensOf=function getTweensOf(e,r){for(var i,n=[],a=Pt(e),s=this._first,o=t(r);s;)s instanceof te?na(s._targets,a)&&(o?(!Zt||s._initted&&s._ts)&&s.globalTime(0)<=r&&s.globalTime(s.totalDuration())>r:!r||s.isActive())&&n.push(s):(i=s.getTweensOf(a,r)).length&&n.push.apply(n,i),s=s._next;return n},e.tweenTo=function tweenTo(t,e){e=e||{};var r,i=this,n=Ot(i,t),a=e.startAt,s=e.onStart,o=e.onStartParams,u=e.immediateRender,h=te.to(i,ta({ease:e.ease||"none",lazy:!1,immediateRender:!1,time:n,overwrite:"auto",duration:e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale())||q,onStart:function onStart(){if(i.pause(),!r){var t=e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale());h._dur!==t&&Ua(h,t,0,1).render(h._time,!0,!0),r=1}s&&s.apply(h,o||[])}},e));return u?h.render(0):h},e.tweenFromTo=function tweenFromTo(t,e,r){return this.tweenTo(e,ta({startAt:{time:Ot(this,t)}},r))},e.recent=function recent(){return this._recent},e.nextLabel=function nextLabel(t){return void 0===t&&(t=this._time),ub(this,Ot(this,t))},e.previousLabel=function previousLabel(t){return void 0===t&&(t=this._time),ub(this,Ot(this,t),1)},e.currentLabel=function currentLabel(t){return arguments.length?this.seek(t,!0):this.previousLabel(this._time+q)},e.shiftChildren=function shiftChildren(t,e,r){void 0===r&&(r=0);var i,n=this._first,a=this.labels;for(t=la(t);n;)n._start>=r&&(n._start+=t,n._end+=t),n=n._next;if(e)for(i in a)a[i]>=r&&(a[i]+=t);return Da(this)},e.invalidate=function invalidate(t){var e=this._first;for(this._lock=0;e;)e.invalidate(t),e=e._next;return i.prototype.invalidate.call(this,t)},e.clear=function clear(t){void 0===t&&(t=!0);for(var e,r=this._first;r;)e=r._next,this.remove(r),r=e;return this._dp&&(this._time=this._tTime=this._pTime=0),t&&(this.labels={}),Da(this)},e.totalDuration=function totalDuration(t){var e,r,i,n=0,a=this,s=a._last,o=X;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-t:t));if(a._dirty){for(i=a.parent;s;)e=s._prev,s._dirty&&s.totalDuration(),o<(r=s._start)&&a._sort&&s._ts&&!a._lock?(a._lock=1,Na(a,s,r-s._delay,1)._lock=0):o=r,r<0&&s._ts&&(n-=r,(!i&&!a._dp||i&&i.smoothChildTiming)&&(a._start+=la(r/a._ts),a._time-=r,a._tTime-=r),a.shiftChildren(-r,!1,-Infinity),o=0),s._end>n&&s._ts&&(n=s._end),s=e;Ua(a,a===L&&a._time>n?a._time:n,1,1),a._dirty=0}return a._tDur},Timeline.updateRoot=function updateRoot(t){if(L._ts&&(qa(L,Ja(t,L)),f=It.frame),It.frame>=vt){vt+=Y.autoSleep||120;var e=L._first;if((!e||!e._ts)&&Y.autoSleep&&It._listeners.length<2){for(;e&&!e._ts;)e=e._next;e||It.sleep()}}},Timeline}(qt);ta(Gt.prototype,{_lock:0,_hasPause:0,_forcing:0});function cc(t,e,i,n,a,o){var u,h,l,f;if(mt[t]&&!1!==(u=new mt[t]).init(a,u.rawVars?e[t]:function _processVars(t,e,i,n,a){if(s(t)&&(t=Qt(t,a,e,i,n)),!v(t)||t.style&&t.nodeType||K(t)||J(t))return r(t)?Qt(t,a,e,i,n):t;var o,u={};for(o in t)u[o]=Qt(t[o],a,e,i,n);return u}(e[t],n,a,o,i),i,n,o)&&(i._pt=h=new we(i._pt,a,t,0,1,u.render,u,0,u.priority),i!==c))for(l=i._ptLookup[i._targets.indexOf(a)],f=u._props.length;f--;)l[u._props[f]]=h;return u}function ic(t,r,e,i){var n,a,s=r.ease||i||"power1.inOut";if(K(r))a=e[t]||(e[t]=[]),r.forEach(function(t,e){return a.push({t:e/(r.length-1)*100,v:t,e:s})});else for(n in r)a=e[n]||(e[n]=[]),"ease"===n||a.push({t:parseFloat(t),v:r[n],e:s})}var Zt,Wt,$t=function _addPropTween(t,e,i,n,a,o,u,h,l,f){s(n)&&(n=n(a||0,t,o));var c,d=t[e],p="get"!==i?i:s(d)?l?t[e.indexOf("set")||!s(t["get"+e.substr(3)])?e:"get"+e.substr(3)](l):t[e]():d,_=s(d)?l?se:ae:ie;if(r(n)&&(~n.indexOf("random(")&&(n=rb(n)),"="===n.charAt(1)&&(!(c=ma(p,n)+(_a(p)||0))&&0!==c||(n=c))),!f||p!==n||Wt)return isNaN(p*n)||""===n?(d||e in t||S(e,n),function _addComplexStringPropTween(t,e,r,i,n,a,s){var o,u,h,l,f,c,d,p,_=new we(this._pt,t,e,0,1,pe,null,n),m=0,g=0;for(_.b=r,_.e=i,r+="",(d=~(i+="").indexOf("random("))&&(i=rb(i)),a&&(a(p=[r,i],t,e),r=p[0],i=p[1]),u=r.match(at)||[];o=at.exec(i);)l=o[0],f=i.substring(m,o.index),h?h=(h+1)%5:"rgba("===f.substr(-5)&&(h=1),l!==u[g++]&&(c=parseFloat(u[g-1])||0,_._pt={_next:_._pt,p:f||1===g?f:",",s:c,c:"="===l.charAt(1)?ma(c,l)-c:parseFloat(l)-c,m:h&&h<4?Math.round:0},m=at.lastIndex);return _.c=m<i.length?i.substring(m,i.length):"",_.fp=s,(st.test(i)||d)&&(_.e=0),this._pt=_}.call(this,t,e,p,n,_,h||Y.stringFilter,l)):(c=new we(this._pt,t,e,+p||0,n-(p||0),"boolean"==typeof d?de:fe,0,_),l&&(c.fp=l),u&&c.modifier(u,this,t),this._pt=c)},Ht=function _initTween(t,e,r){var i,n,a,s,o,u,h,l,f,c,d,p,_,m=t.vars,g=m.ease,v=m.startAt,y=m.immediateRender,T=m.lazy,b=m.onUpdate,x=m.runBackwards,k=m.yoyoEase,O=m.keyframes,M=m.autoRevert,C=t._dur,P=t._startAt,S=t._targets,A=t.parent,D=A&&"nested"===A.data?A.vars.targets:S,z="auto"===t._overwrite&&!F,R=t.timeline,E=m.easeReverse||k;if(!R||O&&g||(g="none"),t._ease=jt(g,j.ease),t._rEase=E&&(jt(E)||t._ease),t._from=!R&&!!m.runBackwards,t._from&&(t.ratio=1),!R||O&&!m.stagger){if(p=(l=S[0]?ha(S[0]).harness:0)&&m[l.prop],i=xa(m,dt),P&&(P._zTime<0&&P.progress(1),e<0&&x&&y&&!M?P.render(-1,!0):P.revert(x&&C?ft:lt),P._lazy=0),v){if(Ca(t._startAt=te.set(S,ta({data:"isStart",overwrite:!1,parent:A,immediateRender:!0,lazy:!P&&w(T),startAt:null,delay:0,onUpdate:b&&function(){return At(t,"onUpdate")},stagger:0},v))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(I||!y&&!M)&&t._startAt.revert(ft),y&&C&&e<=0&&r<=0)return void(e&&(t._zTime=e))}else if(x&&C&&!P)if(e&&(y=!1),a=ta({overwrite:!1,data:"isFromStart",lazy:y&&!P&&w(T),immediateRender:y,stagger:0,parent:A},i),p&&(a[l.prop]=p),Ca(t._startAt=te.set(S,a)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(I?t._startAt.revert(ft):t._startAt.render(-1,!0)),t._zTime=e,y){if(!e)return}else _initTween(t._startAt,q,q);for(t._pt=t._ptCache=0,T=C&&w(T)||T&&!C,n=0;n<S.length;n++){if(h=(o=S[n])._gsap||ga(S)[n]._gsap,t._ptLookup[n]=c={},_t[h.id]&&pt.length&&oa(),d=D===S?n:D.indexOf(o),l&&!1!==(f=new l).init(o,p||i,t,d,D)&&(t._pt=s=new we(t._pt,o,f.name,0,1,f.render,f,0,f.priority),f._props.forEach(function(t){c[t]=s}),f.priority&&(u=1)),!l||p)for(a in i)mt[a]&&(f=cc(a,i,t,d,o,D))?f.priority&&(u=1):c[a]=s=$t.call(t,o,a,"get",i[a],d,D,0,m.stringFilter);t._op&&t._op[n]&&t.kill(o,t._op[n]),z&&t._pt&&(Zt=t,L.killTweensOf(o,c,t.globalTime(e)),_=!t.parent,Zt=0),t._pt&&T&&(_t[h.id]=1)}u&&be(t),t._onInit&&t._onInit(t)}t._onUpdate=b,t._initted=(!t._op||t._pt)&&!_,O&&e<=0&&R.render(X,!0,!0)},Qt=function _parseFuncOrString(t,e,i,n,a){return s(t)?t.call(e,i,n,a):r(t)&&~t.indexOf("random(")?rb(t):t},Jt=Tt+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Kt={};ja(Jt+",id,stagger,delay,duration,paused,scrollTrigger",function(t){return Kt[t]=1});var te=function(E){function Tween(e,r,i,n){var a;"number"==typeof r&&(i.duration=r,r=i,i=null);var s,o,u,h,l,f,c,d,p=(a=E.call(this,n?r:ya(r))||this).vars,_=p.duration,m=p.delay,g=p.immediateRender,b=p.stagger,x=p.overwrite,k=p.keyframes,O=p.defaults,M=p.scrollTrigger,C=r.parent||L,P=(K(e)||J(e)?t(e[0]):"length"in r)?[e]:Pt(e);if(a._targets=P.length?ga(P):T("GSAP target "+e+" not found. https://gsap.com",!Y.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=x,k||b||y(_)||y(m)){var S=(r=a.vars).easeReverse||r.yoyoEase;if((s=a.timeline=new Gt({data:"nested",defaults:O||{},targets:C&&"nested"===C.data?C.vars.targets:P})).kill(),s.parent=s._dp=_assertThisInitialized(a),s._start=0,b||y(_)||y(m)){if(h=P.length,c=b&&hb(b),v(b))for(l in b)~Jt.indexOf(l)&&((d=d||{})[l]=b[l]);for(o=0;o<h;o++)(u=xa(r,Kt)).stagger=0,S&&(u.easeReverse=S),d&&bt(u,d),f=P[o],u.duration=+Qt(_,_assertThisInitialized(a),o,f,P),u.delay=(+Qt(m,_assertThisInitialized(a),o,f,P)||0)-a._delay,!b&&1===h&&u.delay&&(a._delay=m=u.delay,a._start+=m,u.delay=0),s.to(f,u,c?c(o,f,P):0),s._ease=Bt.none;s.duration()?_=m=0:a.timeline=0}else if(k){ya(ta(s.vars.defaults,{ease:"none"})),s._ease=jt(k.ease||r.ease||"none");var A,D,z,R=0;if(K(k))k.forEach(function(t){return s.to(P,t,">")}),s.duration();else{for(l in u={},k)"ease"===l||"easeEach"===l||ic(l,k[l],u,k.easeEach);for(l in u)for(A=u[l].sort(function(t,e){return t.t-e.t}),o=R=0;o<A.length;o++)(z={ease:(D=A[o]).e,duration:(D.t-(o?A[o-1].t:0))/100*_})[l]=D.v,s.to(P,z,R),R+=z.duration;s.duration()<_&&s.to({},{duration:_-s.duration()})}}_||a.duration(_=s.duration())}else a.timeline=0;return!0!==x||F||(Zt=_assertThisInitialized(a),L.killTweensOf(P),Zt=0),Na(C,_assertThisInitialized(a),i),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(g||!_&&!k&&a._start===la(C._time)&&w(g)&&function _hasNoPausedAncestors(t){return!t||t._ts&&_hasNoPausedAncestors(t.parent)}(_assertThisInitialized(a))&&"nested"!==C.data)&&(a._tTime=-q,a.render(Math.max(0,-m)||0)),M&&Oa(_assertThisInitialized(a),M),a}_inheritsLoose(Tween,E);var e=Tween.prototype;return e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f=this._time,c=this._tDur,d=this._dur,p=t<0,_=c-q<t&&!p?c:t<q?0:t;if(d){if(_!==this._tTime||!t||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!=p||this._lazy){if(i=_,l=this.timeline,this._repeat){if(s=d+this._rDelay,this._repeat<-1&&p)return this.totalTime(100*s+t,e,r);if(i=la(_%s),_===c?(a=this._repeat,i=d):(a=~~(o=la(_/s)))&&a===o?(i=d,a--):d<i&&(i=d),(u=this._yoyo&&1&a)&&(i=d-i),o=wt(this._tTime,s),i===f&&!r&&this._initted&&a===o)return this._tTime=_,this;a!==o&&this.vars.repeatRefresh&&!u&&!this._lock&&i!==s&&this._initted&&(this._lock=r=1,this.render(la(s*a),!0).invalidate()._lock=0)}if(!this._initted){if(Pa(this,p?t:i,r,e,_))return this._tTime=0,this;if(!(f===this._time||r&&this.vars.repeatRefresh&&a!==o))return this;if(d!==this._dur)return this.render(t,e,r)}if(this._rEase){var m=i<f;if(m!==this._inv){var g=m?f:d-f;this._inv=m,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=f,this._invRecip=g?(m?-1:1)/g:0,this._invScale=m?-this.ratio:1-this.ratio,this._invEase=m?this._rEase:this._ease}this.ratio=h=this._invRatio+this._invScale*this._invEase((i-this._invTime)*this._invRecip)}else this.ratio=h=this._ease(i/d);if(this._from&&(this.ratio=h=1-h),this._tTime=_,this._time=i,!this._act&&this._ts&&(this._act=1,this._lazy=0),!f&&_&&!e&&!o&&(At(this,"onStart"),this._tTime!==_))return this;for(n=this._pt;n;)n.r(h,n.d),n=n._next;l&&l.render(t<0?t:l._dur*l._ease(i/this._dur),e,r)||this._startAt&&(this._zTime=t),this._onUpdate&&!e&&(p&&Fa(this,t,0,r),At(this,"onUpdate")),this._repeat&&a!==o&&this.vars.onRepeat&&!e&&this.parent&&At(this,"onRepeat"),_!==this._tDur&&_||this._tTime!==_||(p&&!this._onUpdate&&Fa(this,t,0,!0),!t&&d||!(_===this._tDur&&0<this._ts||!_&&this._ts<0)||Ca(this,1),e||p&&!f||!(_||f||u)||(At(this,_===c?"onComplete":"onReverseComplete",!0),!this._prom||_<c&&0<this.timeScale()||this._prom()))}}else!function _renderZeroDurationTween(t,e,r,i){var n,a,s,o=t.ratio,u=e<0||!e&&(!t._start&&function _parentPlayheadIsBeforeStart(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||_parentPlayheadIsBeforeStart(e))}(t)&&(t._initted||!xt(t))||(t._ts<0||t._dp._ts<0)&&!xt(t))?0:1,h=t._rDelay,l=0;if(h&&t._repeat&&(l=Mt(0,t._tDur,e),a=wt(l,h),t._yoyo&&1&a&&(u=1-u),a!==wt(t._tTime,h)&&(o=1-u,t.vars.repeatRefresh&&t._initted&&t.invalidate())),u!==o||I||i||t._zTime===q||!e&&t._zTime){if(!t._initted&&Pa(t,e,i,r,l))return;for(s=t._zTime,t._zTime=e||(r?q:0),r=r||e&&!s,t.ratio=u,t._from&&(u=1-u),t._time=0,t._tTime=l,n=t._pt;n;)n.r(u,n.d),n=n._next;e<0&&Fa(t,e,0,!0),t._onUpdate&&!r&&At(t,"onUpdate"),l&&t._repeat&&!r&&t.parent&&At(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===u&&(u&&Ca(t,1),r||I||(At(t,u?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)}(this,t,e,r);return this},e.targets=function targets(){return this._targets},e.invalidate=function invalidate(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),E.prototype.invalidate.call(this,t)},e.resetTo=function resetTo(t,e,r,i,n){d||It.wake(),this._ts||this.play();var a,s=Math.min(this._dur,(this._dp._time-this._start)*this._ts);return this._initted||Ht(this,s),a=this._ease(s/this._dur),function _updatePropTweens(t,e,r,i,n,a,s,o){var u,h,l,f,c=(t._pt&&t._ptCache||(t._ptCache={}))[e];if(!c)for(c=t._ptCache[e]=[],l=t._ptLookup,f=t._targets.length;f--;){if((u=l[f][e])&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Wt=1,t.vars[e]="+=0",Ht(t,s),Wt=0,o?T(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)(u=(h=c[f])._pt||h).s=!i&&0!==i||n?u.s+(i||0)+a*u.c:i,u.c=r-u.s,h.e&&(h.e=ka(r)+_a(h.e)),h.b&&(h.b=u.s+_a(h.b))}(this,t,e,r,i,a,s,n)?this.resetTo(t,e,r,i,1):(La(this,0),this.parent||Aa(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function kill(t,e){if(void 0===e&&(e="all"),!(t||e&&"all"!==e))return this._lazy=this._pt=0,this.parent?wb(this):this.scrollTrigger&&this.scrollTrigger.kill(!!I),this;if(this.timeline){var i=this.timeline.totalDuration();return this.timeline.killTweensOf(t,e,Zt&&!0!==Zt.vars.overwrite)._first||wb(this),this.parent&&i!==this.timeline.totalDuration()&&Ua(this,this._dur*this.timeline._tDur/i,0,1),this}var n,a,s,o,u,h,l,f=this._targets,c=t?Pt(t):f,d=this._ptLookup,p=this._pt;if((!e||"all"===e)&&function _arraysMatch(t,e){for(var r=t.length,i=r===e.length;i&&r--&&t[r]===e[r];);return r<0}(f,c))return"all"===e&&(this._pt=0),wb(this);for(n=this._op=this._op||[],"all"!==e&&(r(e)&&(u={},ja(e,function(t){return u[t]=1}),e=u),e=function _addAliasesToVars(t,e){var r,i,n,a,s=t[0]?ha(t[0]).harness:0,o=s&&s.aliases;if(!o)return e;for(i in r=bt({},e),o)if(i in r)for(n=(a=o[i].split(",")).length;n--;)r[a[n]]=r[i];return r}(f,e)),l=f.length;l--;)if(~c.indexOf(f[l]))for(u in a=d[l],"all"===e?(n[l]=e,o=a,s={}):(s=n[l]=n[l]||{},o=e),o)(h=a&&a[u])&&("kill"in h.d&&!0!==h.d.kill(u)||Ba(this,h,"_pt"),delete a[u]),"all"!==s&&(s[u]=1);return this._initted&&!this._pt&&p&&wb(this),this},Tween.to=function to(t,e,r){return new Tween(t,e,r)},Tween.from=function from(t,e){return Ya(1,arguments)},Tween.delayedCall=function delayedCall(t,e,r,i){return new Tween(e,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:t,onComplete:e,onReverseComplete:e,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},Tween.fromTo=function fromTo(t,e,r){return Ya(2,arguments)},Tween.set=function set(t,e){return e.duration=0,e.repeatDelay||(e.repeat=0),new Tween(t,e)},Tween.killTweensOf=function killTweensOf(t,e,r){return L.killTweensOf(t,e,r)},Tween}(qt);ta(te.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ja("staggerTo,staggerFrom,staggerFromTo",function(r){te[r]=function(){var t=new Gt,e=Ct.call(arguments,0);return e.splice("staggerFromTo"===r?5:4,0,0),t[r].apply(t,e)}});function qc(t,e,r){return t.setAttribute(e,r)}function yc(t,e,r,i){i.mSet(t,e,i.m.call(i.tween,r,i.mt),i)}var ie=function _setterPlain(t,e,r){return t[e]=r},ae=function _setterFunc(t,e,r){return t[e](r)},se=function _setterFuncWithParam(t,e,r,i){return t[e](i.fp,r)},ue=function _getSetter(t,e){return s(t[e])?ae:u(t[e])&&t.setAttribute?qc:ie},fe=function _renderPlain(t,e){return e.set(e.t,e.p,Math.round(1e6*(e.s+e.c*t))/1e6,e)},de=function _renderBoolean(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},pe=function _renderComplexString(t,e){var r=e._pt,i="";if(!t&&e.b)i=e.b;else if(1===t&&e.e)i=e.e;else{for(;r;)i=r.p+(r.m?r.m(r.s+r.c*t):Math.round(1e4*(r.s+r.c*t))/1e4)+i,r=r._next;i+=e.c}e.set(e.t,e.p,i,e)},_e=function _renderPropTweens(t,e){for(var r=e._pt;r;)r.r(t,r.d),r=r._next},ve=function _addPluginModifier(t,e,r,i){for(var n,a=this._pt;a;)n=a._next,a.p===i&&a.modifier(t,e,r),a=n},Te=function _killPropTweensOf(t){for(var e,r,i=this._pt;i;)r=i._next,i.p===t&&!i.op||i.op===t?Ba(this,i,"_pt"):i.dep||(e=1),i=r;return!e},be=function _sortPropTweensByPriority(t){for(var e,r,i,n,a=t._pt;a;){for(e=a._next,r=i;r&&r.pr>a.pr;)r=r._next;(a._prev=r?r._prev:n)?a._prev._next=a:i=a,(a._next=r)?r._prev=a:n=a,a=e}t._pt=i},we=(PropTween.prototype.modifier=function modifier(t,e,r){this.mSet=this.mSet||this.set,this.set=yc,this.m=t,this.mt=r,this.tween=e},PropTween);function PropTween(t,e,r,i,n,a,s,o,u){this.t=e,this.s=i,this.c=n,this.p=r,this.r=a||fe,this.d=s||this,this.set=o||ie,this.pr=u||0,(this._next=t)&&(t._prev=this)}ja(Tt+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(t){return dt[t]=1}),ht.TweenMax=ht.TweenLite=te,ht.TimelineLite=ht.TimelineMax=Gt,L=new Gt({sortChildren:!1,defaults:j,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),Y.stringFilter=Ib;function Gc(t){return(Oe[t]||Me).map(function(t){return t()})}function Hc(){var t=Date.now(),o=[];2<t-Ce&&(Gc("matchMediaInit"),ke.forEach(function(t){var e,r,i,n,a=t.queries,s=t.conditions;for(r in a)(e=h.matchMedia(a[r]).matches)&&(i=1),e!==s[r]&&(s[r]=e,n=1);n&&(t.revert(),i&&o.push(t))}),Gc("matchMediaRevert"),o.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Ce=t,Gc("matchMedia"))}var xe,ke=[],Oe={},Me=[],Ce=0,Pe=0,Se=((xe=Context.prototype).add=function add(t,i,n){function Gw(){var t,e=l,r=a.selector;return e&&e!==a&&e.data.push(a),n&&(a.selector=fb(n)),l=a,t=i.apply(a,arguments),s(t)&&a._r.push(t),l=e,a.selector=r,a.isReverted=!1,t}s(t)&&(n=i,i=t,t=s);var a=this;return a.last=Gw,t===s?Gw(a,function(t){return a.add(null,t)}):t?a[t]=Gw:Gw},xe.ignore=function ignore(t){var e=l;l=null,t(this),l=e},xe.getTweens=function getTweens(){var e=[];return this.data.forEach(function(t){return t instanceof Context?e.push.apply(e,t.getTweens()):t instanceof te&&!(t.parent&&"nested"===t.parent.data)&&e.push(t)}),e},xe.clear=function clear(){this._r.length=this.data.length=0},xe.kill=function kill(i,t){var n=this;if(i?function(){for(var t,e=n.getTweens(),r=n.data.length;r--;)"isFlip"===(t=n.data[r]).data&&(t.revert(),t.getChildren(!0,!0,!1).forEach(function(t){return e.splice(e.indexOf(t),1)}));for(e.map(function(t){return{g:t._dur||t._delay||t._sat&&!t._sat.vars.immediateRender?t.globalTime(0):-1/0,t:t}}).sort(function(t,e){return e.g-t.g||-1/0}).forEach(function(t){return t.t.revert(i)}),r=n.data.length;r--;)(t=n.data[r])instanceof Gt?"nested"!==t.data&&(t.scrollTrigger&&t.scrollTrigger.revert(),t.kill()):t instanceof te||!t.revert||t.revert(i);n._r.forEach(function(t){return t(i,n)}),n.isReverted=!0}():this.data.forEach(function(t){return t.kill&&t.kill()}),this.clear(),t)for(var e=ke.length;e--;)ke[e].id===this.id&&ke.splice(e,1)},xe.revert=function revert(t){this.kill(t||{})},Context);function Context(t,e){this.selector=e&&fb(e),this.data=[],this._r=[],this.isReverted=!1,this.id=Pe++,t&&this.add(t)}var De,Re=((De=MatchMedia.prototype).add=function add(t,e,r){v(t)||(t={matches:t});var i,n,a,s=new Se(0,r||this.scope),o=s.conditions={};for(n in l&&!s.selector&&(s.selector=l.selector),this.contexts.push(s),e=s.add("onMatch",e),s.queries=t)"all"===n?a=1:(i=h.matchMedia(t[n]))&&(ke.indexOf(s)<0&&ke.push(s),(o[n]=i.matches)&&(a=1),i.addListener?i.addListener(Hc):i.addEventListener("change",Hc));return a&&e(s,function(t){return s.add(null,t)}),this},De.revert=function revert(t){this.kill(t||{})},De.kill=function kill(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},MatchMedia);function MatchMedia(t){this.contexts=[],this.scope=t,l&&l.data.push(this)}var Ee={registerPlugin:function registerPlugin(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];e.forEach(function(t){return zb(t)})},timeline:function timeline(t){return new Gt(t)},getTweensOf:function getTweensOf(t,e){return L.getTweensOf(t,e)},getProperty:function getProperty(i,t,e,n){r(i)&&(i=Pt(i)[0]);var a=ha(i||{}).get,s=e?sa:ra;return"native"===e&&(e=""),i?t?s((mt[t]&&mt[t].get||a)(i,t,e,n)):function(t,e,r){return s((mt[t]&&mt[t].get||a)(i,t,e,r))}:i},quickSetter:function quickSetter(r,e,i){if(1<(r=Pt(r)).length){var n=r.map(function(t){return Fe.quickSetter(t,e,i)}),a=n.length;return function(t){for(var e=a;e--;)n[e](t)}}r=r[0]||{};var s=mt[e],o=ha(r),u=o.harness&&(o.harness.aliases||{})[e]||e,h=s?function(t){var e=new s;c._pt=0,e.init(r,i?t+i:t,c,0,[r]),e.render(1,e),c._pt&&_e(1,c)}:o.set(r,u);return s?h:function(t){return h(r,u,i?t+i:t,o,1)}},quickTo:function quickTo(t,i,e){function $x(t,e,r){return n.resetTo(i,t,e,r)}var r,n=Fe.to(t,ta(((r={})[i]="+=0.1",r.paused=!0,r.stagger=0,r),e||{}));return $x.tween=n,$x},isTweening:function isTweening(t){return 0<L.getTweensOf(t,!0).length},defaults:function defaults(t){return t&&t.ease&&(t.ease=jt(t.ease,j.ease)),wa(j,t||{})},config:function config(t){return wa(Y,t||{})},registerEffect:function registerEffect(t){var i=t.name,n=t.effect,e=t.plugins,a=t.defaults,r=t.extendTimeline;(e||"").split(",").forEach(function(t){return t&&!mt[t]&&!ht[t]&&T(i+" effect requires "+t+" plugin.")}),gt[i]=function(t,e,r){return n(Pt(t),ta(e||{},a),r)},r&&(Gt.prototype[i]=function(t,e,r){return this.add(gt[i](t,v(e)?e:(r=e)&&{},this),r)})},registerEase:function registerEase(t,e){Bt[t]=jt(e)},parseEase:function parseEase(t,e){return arguments.length?jt(t,e):Bt},getById:function getById(t){return L.getById(t)},exportRoot:function exportRoot(t,e){void 0===t&&(t={});var r,i,n=new Gt(t);for(n.smoothChildTiming=w(t.smoothChildTiming),L.remove(n),n._dp=0,n._time=n._tTime=L._time,r=L._first;r;)i=r._next,!e&&!r._dur&&r instanceof te&&r.vars.onComplete===r._targets[0]||Na(n,r,r._start-r._delay),r=i;return Na(L,n,0),n},context:function context(t,e){return t?new Se(t,e):l},matchMedia:function matchMedia(t){return new Re(t)},matchMediaRefresh:function matchMediaRefresh(){return ke.forEach(function(t){var e,r,i=t.conditions;for(r in i)i[r]&&(i[r]=!1,e=1);e&&t.revert()})||Hc()},addEventListener:function addEventListener(t,e){var r=Oe[t]||(Oe[t]=[]);~r.indexOf(e)||r.push(e)},removeEventListener:function removeEventListener(t,e){var r=Oe[t],i=r&&r.indexOf(e);0<=i&&r.splice(i,1)},utils:{wrap:function wrap(e,t,r){var i=t-e;return K(e)?ob(e,wrap(0,e.length),t):Za(r,function(t){return(i+(t-e)%i)%i+e})},wrapYoyo:function wrapYoyo(e,t,r){var i=t-e,n=2*i;return K(e)?ob(e,wrapYoyo(0,e.length-1),t):Za(r,function(t){return e+(i<(t=(n+(t-e)%n)%n||0)?n-t:t)})},distribute:hb,random:kb,snap:jb,normalize:function normalize(t,e,r){return St(t,e,0,1,r)},getUnit:_a,clamp:function clamp(e,r,t){return Za(t,function(t){return Mt(e,r,t)})},splitColor:Db,toArray:Pt,selector:fb,mapRange:St,pipe:function pipe(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];return function(t){return e.reduce(function(t,e){return e(t)},t)}},unitize:function unitize(e,r){return function(t){return e(parseFloat(t))+(r||_a(t))}},interpolate:function interpolate(e,i,t,n){var a=isNaN(e+i)?0:function(t){return(1-t)*e+t*i};if(!a){var s,o,u,h,l,f=r(e),c={};if(!0===t&&(n=1)&&(t=null),f)e={p:e},i={p:i};else if(K(e)&&!K(i)){for(u=[],h=e.length,l=h-2,o=1;o<h;o++)u.push(interpolate(e[o-1],e[o]));h--,a=function func(t){t*=h;var e=Math.min(l,~~t);return u[e](t-e)},t=i}else n||(e=bt(K(e)?[]:{},e));if(!u){for(s in i)$t.call(c,e,s,"get",i[s]);a=function func(t){return _e(t,c)||(f?e.p:e)}}}return Za(t,a)},shuffle:gb},install:R,effects:gt,ticker:It,updateRoot:Gt.updateRoot,plugins:mt,globalTimeline:L,core:{PropTween:we,globals:U,Tween:te,Timeline:Gt,Animation:qt,getCache:ha,_removeLinkedListItem:Ba,reverting:function reverting(){return I},context:function context(t){return t&&l&&(l.data.push(t),t._ctx=l),l},suppressOverwrites:function suppressOverwrites(t){return F=t}}};ja("to,from,fromTo,delayedCall,set,killTweensOf",function(t){return Ee[t]=te[t]}),It.add(Gt.updateRoot),c=Ee.to({},{duration:0});function Lc(t,e){for(var r=t._pt;r&&r.p!==e&&r.op!==e&&r.fp!==e;)r=r._next;return r}function Nc(t,a){return{name:t,headless:1,rawVars:1,init:function init(t,n,e){e._onInit=function(t){var e,i;if(r(n)&&(e={},ja(n,function(t){return e[t]=1}),n=e),a){for(i in e={},n)e[i]=a(n[i]);n=e}!function _addModifiers(t,e){var r,i,n,a=t._targets;for(r in e)for(i=a.length;i--;)(n=(n=t._ptLookup[i][r])&&n.d)&&(n._pt&&(n=Lc(n,r)),n&&n.modifier&&n.modifier(e[r],t,a[i],r))}(t,n)}}}}var Fe=Ee.registerPlugin({name:"attr",init:function init(t,e,r,i,n){var a,s,o;for(a in this.tween=r,e)o=t.getAttribute(a)||"",(s=this.add(t,"setAttribute",(o||0)+"",e[a],i,n,0,0,a)).op=a,s.b=o,this._props.push(a)},render:function render(t,e){for(var r=e._pt;r;)I?r.set(r.t,r.p,r.b,r):r.r(t,r.d),r=r._next}},{name:"endArray",headless:1,init:function init(t,e){for(var r=e.length;r--;)this.add(t,r,t[r]||0,e[r],0,0,0,0,0,1)}},Nc("roundProps",ib),Nc("modifiers"),Nc("snap",jb))||Ee;te.version=Gt.version=Fe.version="3.15.0",o=1,x()&&Lt();function xd(t,e){return e.set(e.t,e.p,Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function yd(t,e){return e.set(e.t,e.p,1===t?e.e:Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function zd(t,e){return e.set(e.t,e.p,t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function Ad(t,e){return e.set(e.t,e.p,1===t?e.e:t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function Bd(t,e){var r=e.s+e.c*t;e.set(e.t,e.p,~~(r+(r<0?-.5:.5))+e.u,e)}function Cd(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)}function Dd(t,e){return e.set(e.t,e.p,1!==t?e.b:e.e,e)}function Ed(t,e,r){return t.style[e]=r}function Fd(t,e,r){return t.style.setProperty(e,r)}function Gd(t,e,r){return t._gsap[e]=r}function Hd(t,e,r){return t._gsap.scaleX=t._gsap.scaleY=r}function Id(t,e,r,i,n){var a=t._gsap;a.scaleX=a.scaleY=r,a.renderTransform(n,a)}function Jd(t,e,r,i,n){var a=t._gsap;a[e]=r,a.renderTransform(n,a)}function Md(t,e){var r=this,i=this.target,n=i.style,a=i._gsap;if(t in ur&&n){if(this.tfm=this.tfm||{},"transform"===t)return _r.transform.split(",").forEach(function(t){return Md.call(r,t,e)});if(~(t=_r[t]||t).indexOf(",")?t.split(",").forEach(function(t){return r.tfm[t]=wr(i,t)}):this.tfm[t]=a.x?a[t]:wr(i,t),t===gr&&(this.tfm.zOrigin=a.zOrigin),0<=this.props.indexOf(mr))return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(gr,e,"")),t=mr}(n||e)&&this.props.push(t,e,n[t])}function Nd(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))}function Od(){var t,e,r=this.props,i=this.target,n=i.style,a=i._gsap;for(t=0;t<r.length;t+=3)r[t+1]?2===r[t+1]?i[r[t]](r[t+2]):i[r[t]]=r[t+2]:r[t+2]?n[r[t]]=r[t+2]:n.removeProperty("--"===r[t].substr(0,2)?r[t]:r[t].replace(cr,"-$1").toLowerCase());if(this.tfm){for(e in this.tfm)a[e]=this.tfm[e];a.svg&&(a.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),(t=je())&&t.isStart||n[mr]||(Nd(n),a.zOrigin&&n[gr]&&(n[gr]+=" "+a.zOrigin+"px",a.zOrigin=0,a.renderTransform()),a.uncache=1)}}function Pd(t,e){var r={target:t,props:[],revert:Od,save:Md};return t._gsap||Fe.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(t){return r.save(t)}),r}function Rd(t,e){var r=Le.createElementNS?Le.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Le.createElement(t);return r&&r.style?r:Le.createElement(t)}function Sd(t,e,r){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(cr,"-$1").toLowerCase())||i.getPropertyValue(e)||!r&&Sd(t,yr(e)||e,1)||""}function Vd(){(function _windowExists(){return"undefined"!=typeof window})()&&window.document&&(Ie=window,Le=Ie.document,Be=Le.documentElement,Ue=Rd("div")||{style:{}},Rd("div"),mr=yr(mr),gr=mr+"Origin",Ue.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ve=!!yr("perspective"),je=Fe.core.reverting,Ne=1)}function Wd(t){var e,r=t.ownerSVGElement,i=Rd("svg",r&&r.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0);n.style.display="block",i.appendChild(n),Be.appendChild(i);try{e=n.getBBox()}catch(t){}return i.removeChild(n),Be.removeChild(i),e}function Xd(t,e){for(var r=e.length;r--;)if(t.hasAttribute(e[r]))return t.getAttribute(e[r])}function Yd(e){var r,i;try{r=e.getBBox()}catch(t){r=Wd(e),i=1}return r&&(r.width||r.height)||i||(r=Wd(e)),!r||r.width||r.x||r.y?r:{x:+Xd(e,["x","cx","x1"])||0,y:+Xd(e,["y","cy","y1"])||0,width:0,height:0}}function Zd(t){return!(!t.getCTM||t.parentNode&&!t.ownerSVGElement||!Yd(t))}function $d(t,e){if(e){var r,i=t.style;e in ur&&e!==gr&&(e=mr),i.removeProperty?("ms"!==(r=e.substr(0,2))&&"webkit"!==e.substr(0,6)||(e="-"+e),i.removeProperty("--"===r?e:e.replace(cr,"-$1").toLowerCase())):i.removeAttribute(e)}}function _d(t,e,r,i,n,a){var s=new we(t._pt,e,r,0,1,a?Dd:Cd);return(t._pt=s).b=i,s.e=n,t._props.push(r),s}function ce(t,e,r,i){var n,a,s,o,u=parseFloat(r)||0,h=(r+"").trim().substr((u+"").length)||"px",l=Ue.style,f=dr.test(e),c="svg"===t.tagName.toLowerCase(),d=(c?"client":"offset")+(f?"Width":"Height"),p="px"===i,_="%"===i;if(i===h||!u||Tr[i]||Tr[h])return u;if("px"===h||p||(u=ce(t,e,r,"px")),o=t.getCTM&&Zd(t),(_||"%"===h)&&(ur[e]||~e.indexOf("adius")))return n=o?t.getBBox()[f?"width":"height"]:t[d],ka(_?u/n*100:u/100*n);if(l[f?"width":"height"]=100+(p?h:i),a="rem"!==i&&~e.indexOf("adius")||"em"===i&&t.appendChild&&!c?t:t.parentNode,o&&(a=(t.ownerSVGElement||{}).parentNode),a&&a!==Le&&a.appendChild||(a=Le.body),(s=a._gsap)&&_&&s.width&&f&&s.time===It.time&&!s.uncache)return ka(u/s.width*100);if(!_||"height"!==e&&"width"!==e)!_&&"%"!==h||br[Sd(a,"display")]||(l.position=Sd(t,"position")),a===t&&(l.position="static"),a.appendChild(Ue),n=Ue[d],a.removeChild(Ue),l.position="absolute";else{var m=t.style[e];t.style[e]=100+i,n=t[d],m?t.style[e]=m:$d(t,e)}return f&&_&&((s=ha(a)).time=It.time,s.width=a[d]),ka(p?n*u/100:n&&u?100/n*u:0)}function ee(t,e,r,i){if(!r||"none"===r){var n=yr(e,t,1),a=n&&Sd(t,n,1);a&&a!==r?(e=n,r=a):"borderColor"===e&&(r=Sd(t,"borderTopColor"))}var s,o,u,h,l,f,c,d,p,_,m,g=new we(this._pt,t.style,e,0,1,pe),v=0,y=0;if(g.b=r,g.e=i,r+="","var(--"===(i+="").substring(0,6)&&(i=Sd(t,i.substring(4,i.indexOf(")")))),"auto"===i&&(f=t.style[e],t.style[e]=i,i=Sd(t,e)||i,f?t.style[e]=f:$d(t,e)),Ib(s=[r,i]),i=s[1],u=(r=s[0]).match(nt)||[],(i.match(nt)||[]).length){for(;o=nt.exec(i);)c=o[0],p=i.substring(v,o.index),l?l=(l+1)%5:"rgba("!==p.substr(-5)&&"hsla("!==p.substr(-5)||(l=1),c!==(f=u[y++]||"")&&(h=parseFloat(f)||0,m=f.substr((h+"").length),"="===c.charAt(1)&&(c=ma(h,c)+m),d=parseFloat(c),_=c.substr((d+"").length),v=nt.lastIndex-_.length,_||(_=_||Y.units[e]||m,v===i.length&&(i+=_,g.e+=_)),m!==_&&(h=ce(t,e,f,_)||0),g._pt={_next:g._pt,p:p||1===y?p:",",s:h,c:d-h,m:l&&l<4||"zIndex"===e?Math.round:0});g.c=v<i.length?i.substring(v,i.length):""}else g.r="display"===e&&"none"===i?Dd:Cd;return st.test(i)&&(g.e=0),this._pt=g}function ge(t){var e=t.split(" "),r=e[0],i=e[1]||"50%";return"top"!==r&&"bottom"!==r&&"left"!==i&&"right"!==i||(t=r,r=i,i=t),e[0]=xr[r]||r,e[1]=xr[i]||i,e.join(" ")}function he(t,e){if(e.tween&&e.tween._time===e.tween._dur){var r,i,n,a=e.t,s=a.style,o=e.u,u=a._gsap;if("all"===o||!0===o)s.cssText="",i=1;else for(n=(o=o.split(",")).length;-1<--n;)r=o[n],ur[r]&&(i=1,r="transformOrigin"===r?gr:mr),$d(a,r);i&&($d(a,mr),u&&(u.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",Cr(a,1),u.uncache=1,Nd(s)))}}function le(t){return"matrix(1, 0, 0, 1, 0, 0)"===t||"none"===t||!t}function me(t){var e=Sd(t,mr);return le(e)?Or:e.substr(7).match(it).map(ka)}function ne(t,e){var r,i,n,a,s=t._gsap||ha(t),o=t.style,u=me(t);return s.svg&&t.getAttribute("transform")?"1,0,0,1,0,0"===(u=[(n=t.transform.baseVal.consolidate().matrix).a,n.b,n.c,n.d,n.e,n.f]).join(",")?Or:u:(u!==Or||t.offsetParent||t===Be||s.svg||(n=o.display,o.display="block",(r=t.parentNode)&&(t.offsetParent||t.getBoundingClientRect().width)||(a=1,i=t.nextElementSibling,Be.appendChild(t)),u=me(t),n?o.display=n:$d(t,"display"),a&&(i?r.insertBefore(t,i):r?r.appendChild(t):Be.removeChild(t))),e&&6<u.length?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)}function oe(t,e,r,i,n,a){var s,o,u,h=t._gsap,l=n||ne(t,!0),f=h.xOrigin||0,c=h.yOrigin||0,d=h.xOffset||0,p=h.yOffset||0,_=l[0],m=l[1],g=l[2],v=l[3],y=l[4],T=l[5],b=e.split(" "),w=parseFloat(b[0])||0,x=parseFloat(b[1])||0;r?l!==Or&&(o=_*v-m*g)&&(u=w*(-m/o)+x*(_/o)-(_*T-m*y)/o,w=w*(v/o)+x*(-g/o)+(g*T-v*y)/o,x=u):(w=(s=Yd(t)).x+(~b[0].indexOf("%")?w/100*s.width:w),x=s.y+(~(b[1]||b[0]).indexOf("%")?x/100*s.height:x)),i||!1!==i&&h.smooth?(y=w-f,T=x-c,h.xOffset=d+(y*_+T*g)-y,h.yOffset=p+(y*m+T*v)-T):h.xOffset=h.yOffset=0,h.xOrigin=w,h.yOrigin=x,h.smooth=!!i,h.origin=e,h.originIsAbsolute=!!r,t.style[gr]="0px 0px",a&&(_d(a,h,"xOrigin",f,w),_d(a,h,"yOrigin",c,x),_d(a,h,"xOffset",d,h.xOffset),_d(a,h,"yOffset",p,h.yOffset)),t.setAttribute("data-svg-origin",w+" "+x)}function re(t,e,r){var i=_a(e);return ka(parseFloat(e)+parseFloat(ce(t,"x",r+"px",i)))+i}function ye(t,e,i,n,a){var s,o,u=360,h=r(a),l=parseFloat(a)*(h&&~a.indexOf("rad")?hr:1)-n,f=n+l+"deg";return h&&("short"===(s=a.split("_")[1])&&(l%=u)!==l%180&&(l+=l<0?u:-u),"cw"===s&&l<0?l=(l+36e9)%u-~~(l/u)*u:"ccw"===s&&0<l&&(l=(l-36e9)%u-~~(l/u)*u)),t._pt=o=new we(t._pt,e,i,n,l,yd),o.e=f,o.u="deg",t._props.push(i),o}function ze(t,e){for(var r in e)t[r]=e[r];return t}function Ae(t,e,r){var i,n,a,s,o,u,h,l=ze({},r._gsap),f=r.style;for(n in l.svg?(a=r.getAttribute("transform"),r.setAttribute("transform",""),f[mr]=e,i=Cr(r,1),$d(r,mr),r.setAttribute("transform",a)):(a=getComputedStyle(r)[mr],f[mr]=e,i=Cr(r,1),f[mr]=a),ur)(a=l[n])!==(s=i[n])&&"perspective,force3D,transformOrigin,svgOrigin".indexOf(n)<0&&(o=_a(a)!==(h=_a(s))?ce(r,n,a,h):parseFloat(a),u=parseFloat(s),t._pt=new we(t._pt,i,n,o,u-o,xd),t._pt.u=h||0,t._props.push(n));ze(i,l)}var Ie,Le,Be,Ne,Ue,Ye,je,Ve,Xe=Bt.Power0,qe=Bt.Power1,Ge=Bt.Power2,Ze=Bt.Power3,We=Bt.Power4,$e=Bt.Linear,He=Bt.Quad,Qe=Bt.Cubic,Je=Bt.Quart,Ke=Bt.Quint,tr=Bt.Strong,er=Bt.Elastic,rr=Bt.Back,ir=Bt.SteppedEase,nr=Bt.Bounce,ar=Bt.Sine,sr=Bt.Expo,or=Bt.Circ,ur={},hr=180/Math.PI,lr=Math.PI/180,fr=Math.atan2,cr=/([A-Z])/g,dr=/(left|right|width|margin|padding|x)/i,pr=/[\s,\(]\S/,_r={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},mr="transform",gr=mr+"Origin",vr="O,Moz,ms,Ms,Webkit".split(","),yr=function _checkPropPrefix(t,e,r){var i=(e||Ue).style,n=5;if(t in i&&!r)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);n--&&!(vr[n]+t in i););return n<0?null:(3===n?"ms":0<=n?vr[n]:"")+t},Tr={deg:1,rad:1,turn:1},br={grid:1,flex:1},wr=function _get(t,e,r,i){var n;return Ne||Vd(),e in _r&&"transform"!==e&&~(e=_r[e]).indexOf(",")&&(e=e.split(",")[0]),ur[e]&&"transform"!==e?(n=Cr(t,i),n="transformOrigin"!==e?n[e]:n.svg?n.origin:Pr(Sd(t,gr))+" "+n.zOrigin+"px"):(n=t.style[e])&&"auto"!==n&&!i&&!~(n+"").indexOf("calc(")||(n=kr[e]&&kr[e](t,e,r)||Sd(t,e)||ia(t,e)||("opacity"===e?1:0)),r&&!~(n+"").trim().indexOf(" ")?ce(t,e,n,r)+r:n},xr={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},kr={clearProps:function clearProps(t,e,r,i,n){if("isFromStart"!==n.data){var a=t._pt=new we(t._pt,e,r,0,0,he);return a.u=i,a.pr=-10,a.tween=n,t._props.push(r),1}}},Or=[1,0,0,1,0,0],Mr={},Cr=function _parseTransform(t,e){var r=t._gsap||new Xt(t);if("x"in r&&!e&&!r.uncache)return r;var i,n,a,s,o,u,h,l,f,c,d,p,_,m,g,v,y,T,b,w,x,k,O,M,C,P,S,A,D,z,R,E,F=t.style,I=r.scaleX<0,L="deg",B=getComputedStyle(t),N=Sd(t,gr)||"0";return i=n=a=u=h=l=f=c=d=0,s=o=1,r.svg=!(!t.getCTM||!Zd(t)),B.translate&&("none"===B.translate&&"none"===B.scale&&"none"===B.rotate||(F[mr]=("none"!==B.translate?"translate3d("+(B.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==B.rotate?"rotate("+B.rotate+") ":"")+("none"!==B.scale?"scale("+B.scale.split(" ").join(",")+") ":"")+("none"!==B[mr]?B[mr]:"")),F.scale=F.rotate=F.translate="none"),m=ne(t,r.svg),r.svg&&(M=r.uncache?(C=t.getBBox(),N=r.xOrigin-C.x+"px "+(r.yOrigin-C.y)+"px",""):!e&&t.getAttribute("data-svg-origin"),oe(t,M||N,!!M||r.originIsAbsolute,!1!==r.smooth,m)),p=r.xOrigin||0,_=r.yOrigin||0,m!==Or&&(T=m[0],b=m[1],w=m[2],x=m[3],i=k=m[4],n=O=m[5],6===m.length?(s=Math.sqrt(T*T+b*b),o=Math.sqrt(x*x+w*w),u=T||b?fr(b,T)*hr:0,(f=w||x?fr(w,x)*hr+u:0)&&(o*=Math.abs(Math.cos(f*lr))),r.svg&&(i-=p-(p*T+_*w),n-=_-(p*b+_*x))):(E=m[6],z=m[7],S=m[8],A=m[9],D=m[10],R=m[11],i=m[12],n=m[13],a=m[14],h=(g=fr(E,D))*hr,g&&(M=k*(v=Math.cos(-g))+S*(y=Math.sin(-g)),C=O*v+A*y,P=E*v+D*y,S=k*-y+S*v,A=O*-y+A*v,D=E*-y+D*v,R=z*-y+R*v,k=M,O=C,E=P),l=(g=fr(-w,D))*hr,g&&(v=Math.cos(-g),R=x*(y=Math.sin(-g))+R*v,T=M=T*v-S*y,b=C=b*v-A*y,w=P=w*v-D*y),u=(g=fr(b,T))*hr,g&&(M=T*(v=Math.cos(g))+b*(y=Math.sin(g)),C=k*v+O*y,b=b*v-T*y,O=O*v-k*y,T=M,k=C),h&&359.9<Math.abs(h)+Math.abs(u)&&(h=u=0,l=180-l),s=ka(Math.sqrt(T*T+b*b+w*w)),o=ka(Math.sqrt(O*O+E*E)),g=fr(k,O),f=2e-4<Math.abs(g)?g*hr:0,d=R?1/(R<0?-R:R):0),r.svg&&(M=t.getAttribute("transform"),r.forceCSS=t.setAttribute("transform","")||!le(Sd(t,mr)),M&&t.setAttribute("transform",M))),90<Math.abs(f)&&Math.abs(f)<270&&(I?(s*=-1,f+=u<=0?180:-180,u+=u<=0?180:-180):(o*=-1,f+=f<=0?180:-180)),e=e||r.uncache,r.x=i-((r.xPercent=i&&(!e&&r.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-i)?-50:0)))?t.offsetWidth*r.xPercent/100:0)+"px",r.y=n-((r.yPercent=n&&(!e&&r.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-n)?-50:0)))?t.offsetHeight*r.yPercent/100:0)+"px",r.z=a+"px",r.scaleX=ka(s),r.scaleY=ka(o),r.rotation=ka(u)+L,r.rotationX=ka(h)+L,r.rotationY=ka(l)+L,r.skewX=f+L,r.skewY=c+L,r.transformPerspective=d+"px",(r.zOrigin=parseFloat(N.split(" ")[2])||!e&&r.zOrigin||0)&&(F[gr]=Pr(N)),r.xOffset=r.yOffset=0,r.force3D=Y.force3D,r.renderTransform=r.svg?Er:Ve?Rr:Sr,r.uncache=0,r},Pr=function _firstTwoOnly(t){return(t=t.split(" "))[0]+" "+t[1]},Sr=function _renderNon3DTransforms(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Rr(t,e)},Ar="0deg",Dr="0px",zr=") ",Rr=function _renderCSSTransforms(t,e){var r=e||this,i=r.xPercent,n=r.yPercent,a=r.x,s=r.y,o=r.z,u=r.rotation,h=r.rotationY,l=r.rotationX,f=r.skewX,c=r.skewY,d=r.scaleX,p=r.scaleY,_=r.transformPerspective,m=r.force3D,g=r.target,v=r.zOrigin,y="",T="auto"===m&&t&&1!==t||!0===m;if(v&&(l!==Ar||h!==Ar)){var b,w=parseFloat(h)*lr,x=Math.sin(w),k=Math.cos(w);w=parseFloat(l)*lr,b=Math.cos(w),a=re(g,a,x*b*-v),s=re(g,s,-Math.sin(w)*-v),o=re(g,o,k*b*-v+v)}_!==Dr&&(y+="perspective("+_+zr),(i||n)&&(y+="translate("+i+"%, "+n+"%) "),!T&&a===Dr&&s===Dr&&o===Dr||(y+=o!==Dr||T?"translate3d("+a+", "+s+", "+o+") ":"translate("+a+", "+s+zr),u!==Ar&&(y+="rotate("+u+zr),h!==Ar&&(y+="rotateY("+h+zr),l!==Ar&&(y+="rotateX("+l+zr),f===Ar&&c===Ar||(y+="skew("+f+", "+c+zr),1===d&&1===p||(y+="scale("+d+", "+p+zr),g.style[mr]=y||"translate(0, 0)"},Er=function _renderSVGTransforms(t,e){var r,i,n,a,s,o=e||this,u=o.xPercent,h=o.yPercent,l=o.x,f=o.y,c=o.rotation,d=o.skewX,p=o.skewY,_=o.scaleX,m=o.scaleY,g=o.target,v=o.xOrigin,y=o.yOrigin,T=o.xOffset,b=o.yOffset,w=o.forceCSS,x=parseFloat(l),k=parseFloat(f);c=parseFloat(c),d=parseFloat(d),(p=parseFloat(p))&&(d+=p=parseFloat(p),c+=p),c||d?(c*=lr,d*=lr,r=Math.cos(c)*_,i=Math.sin(c)*_,n=Math.sin(c-d)*-m,a=Math.cos(c-d)*m,d&&(p*=lr,s=Math.tan(d-p),n*=s=Math.sqrt(1+s*s),a*=s,p&&(s=Math.tan(p),r*=s=Math.sqrt(1+s*s),i*=s)),r=ka(r),i=ka(i),n=ka(n),a=ka(a)):(r=_,a=m,i=n=0),(x&&!~(l+"").indexOf("px")||k&&!~(f+"").indexOf("px"))&&(x=ce(g,"x",l,"px"),k=ce(g,"y",f,"px")),(v||y||T||b)&&(x=ka(x+v-(v*r+y*n)+T),k=ka(k+y-(v*i+y*a)+b)),(u||h)&&(s=g.getBBox(),x=ka(x+u/100*s.width),k=ka(k+h/100*s.height)),s="matrix("+r+","+i+","+n+","+a+","+x+","+k+")",g.setAttribute("transform",s),w&&(g.style[mr]=s)};ja("padding,margin,Width,Radius",function(e,r){var t="Right",i="Bottom",n="Left",o=(r<3?["Top",t,i,n]:["Top"+n,"Top"+t,i+t,i+n]).map(function(t){return r<2?e+t:"border"+t+e});kr[1<r?"border"+e:e]=function(e,t,r,i,n){var a,s;if(arguments.length<4)return a=o.map(function(t){return wr(e,t,r)}),5===(s=a.join(" ")).split(a[0]).length?a[0]:s;a=(i+"").split(" "),s={},o.forEach(function(t,e){return s[t]=a[e]=a[e]||a[(e-1)/2|0]}),e.init(t,s,n)}});var Fr,Ir,Lr,Br={name:"css",register:Vd,targetTest:function targetTest(t){return t.style&&t.nodeType},init:function init(t,e,i,n,a){var s,o,u,h,l,f,c,d,p,_,m,g,v,y,T,b,w,x=this._props,k=t.style,O=i.vars.startAt;for(c in Ne||Vd(),this.styles=this.styles||Pd(t),b=this.styles.props,this.tween=i,e)if("autoRound"!==c&&(o=e[c],!mt[c]||!cc(c,e,i,n,t,a)))if(l=typeof o,f=kr[c],"function"===l&&(l=typeof(o=o.call(i,n,t,a))),"string"===l&&~o.indexOf("random(")&&(o=rb(o)),f)f(this,t,c,o,i)&&(T=1);else if("--"===c.substr(0,2))s=(getComputedStyle(t).getPropertyValue(c)+"").trim(),o+="",Et.lastIndex=0,Et.test(s)||(d=_a(s),(p=_a(o))?d!==p&&(s=ce(t,c,s,p)+p):d&&(o+=d)),this.add(k,"setProperty",s,o,n,a,0,0,c),x.push(c),b.push(c,0,k[c]);else if("undefined"!==l){if(O&&c in O?(s="function"==typeof O[c]?O[c].call(i,n,t,a):O[c],r(s)&&~s.indexOf("random(")&&(s=rb(s)),_a(s+"")||"auto"===s||(s+=Y.units[c]||_a(wr(t,c))||""),"="===(s+"").charAt(1)&&(s=wr(t,c))):s=wr(t,c),h=parseFloat(s),(_="string"===l&&"="===o.charAt(1)&&o.substr(0,2))&&(o=o.substr(2)),u=parseFloat(o),c in _r&&("autoAlpha"===c&&(1===h&&"hidden"===wr(t,"visibility")&&u&&(h=0),b.push("visibility",0,k.visibility),_d(this,k,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),"scale"!==c&&"transform"!==c&&~(c=_r[c]).indexOf(",")&&(c=c.split(",")[0])),m=c in ur){if(this.styles.save(c),w=o,"string"===l&&"var(--"===o.substring(0,6)){if("calc("===(o=Sd(t,o.substring(4,o.indexOf(")")))).substring(0,5)){var M=t.style.perspective;t.style.perspective=o,o=Sd(t,"perspective"),M?t.style.perspective=M:$d(t,"perspective")}u=parseFloat(o)}if(g||((v=t._gsap).renderTransform&&!e.parseTransform||Cr(t,e.parseTransform),y=!1!==e.smoothOrigin&&v.smooth,(g=this._pt=new we(this._pt,k,mr,0,1,v.renderTransform,v,0,-1)).dep=1),"scale"===c)this._pt=new we(this._pt,v,"scaleY",v.scaleY,(_?ma(v.scaleY,_+u):u)-v.scaleY||0,xd),this._pt.u=0,x.push("scaleY",c),c+="X";else{if("transformOrigin"===c){b.push(gr,0,k[gr]),o=ge(o),v.svg?oe(t,o,0,y,0,this):((p=parseFloat(o.split(" ")[2])||0)!==v.zOrigin&&_d(this,v,"zOrigin",v.zOrigin,p),_d(this,k,c,Pr(s),Pr(o)));continue}if("svgOrigin"===c){oe(t,o,1,y,0,this);continue}if(c in Mr){ye(this,v,c,h,_?ma(h,_+o):o);continue}if("smoothOrigin"===c){_d(this,v,"smooth",v.smooth,o);continue}if("force3D"===c){v[c]=o;continue}if("transform"===c){Ae(this,o,t);continue}}}else c in k||(c=yr(c)||c);if(m||(u||0===u)&&(h||0===h)&&!pr.test(o)&&c in k)u=u||0,(d=(s+"").substr((h+"").length))!==(p=_a(o)||(c in Y.units?Y.units[c]:d))&&(h=ce(t,c,s,p)),this._pt=new we(this._pt,m?v:k,c,h,(_?ma(h,_+u):u)-h,m||"px"!==p&&"zIndex"!==c||!1===e.autoRound?xd:Bd),this._pt.u=p||0,m&&w!==o?(this._pt.b=s,this._pt.e=w,this._pt.r=Ad):d!==p&&"%"!==p&&(this._pt.b=s,this._pt.r=zd);else if(c in k)ee.call(this,t,c,s,_?_+o:o);else if(c in t)this.add(t,c,s||t[c],_?_+o:o,n,a);else if("parseTransform"!==c){S(c,o);continue}m||(c in k?b.push(c,0,k[c]):"function"==typeof t[c]?b.push(c,2,t[c]()):b.push(c,1,s||t[c])),x.push(c)}T&&be(this)},render:function render(t,e){if(e.tween._time||!je())for(var r=e._pt;r;)r.r(t,r.d),r=r._next;else e.styles.revert()},get:wr,aliases:_r,getSetter:function getSetter(t,e,r){var i=_r[e];return i&&i.indexOf(",")<0&&(e=i),e in ur&&e!==gr&&(t._gsap.x||wr(t,"x"))?r&&Ye===r?"scale"===e?Hd:Gd:(Ye=r||{})&&("scale"===e?Id:Jd):t.style&&!u(t.style[e])?Ed:~e.indexOf("-")?Fd:ue(t,e)},core:{_removeProperty:$d,_getMatrix:ne}};Fe.utils.checkPrefix=yr,Fe.core.getStyleSaver=Pd,Lr=ja((Fr="x,y,z,scale,scaleX,scaleY,xPercent,yPercent")+","+(Ir="rotation,rotationX,rotationY,skewX,skewY")+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(t){ur[t]=1}),ja(Ir,function(t){Y.units[t]="deg",Mr[t]=1}),_r[Lr[13]]=Fr+","+Ir,ja("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(t){var e=t.split(":");_r[e[1]]=Lr[e[0]]}),ja("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(t){Y.units[t]="px"}),Fe.registerPlugin(Br);var Nr=Fe.registerPlugin(Br)||Fe,Ur=Nr.core.Tween;e.Back=rr,e.Bounce=nr,e.CSSPlugin=Br,e.Circ=or,e.Cubic=Qe,e.Elastic=er,e.Expo=sr,e.Linear=$e,e.Power0=Xe,e.Power1=qe,e.Power2=Ge,e.Power3=Ze,e.Power4=We,e.Quad=He,e.Quart=Je,e.Quint=Ke,e.Sine=ar,e.SteppedEase=ir,e.Strong=tr,e.TimelineLite=Gt,e.TimelineMax=Gt,e.TweenLite=te,e.TweenMax=Ur,e.default=Nr,e.gsap=Nr;if (typeof(window)==="undefined"||window!==e){Object.defineProperty(e,"__esModule",{value:!0})} else {delete e.default}});
;
// Tbilisi, measured from 44.80 E, 41.71 N: x to the east, y to the south. Data: OpenStreetMap contributors, ODbL
const RIVER = [[-1.343,-7.161],[-1.43,-7.099],[-1.505,-7.026],[-1.56,-6.937],[-1.596,-6.835],[-1.613,-6.729],[-1.611,-6.622],[-1.589,-6.517],[-1.555,-6.413],[-1.518,-6.31],[-1.489,-6.205],[-1.472,-6.097],[-1.464,-5.988],[-1.465,-5.879],[-1.476,-5.771],[-1.498,-5.664],[-1.527,-5.558],[-1.558,-5.453],[-1.587,-5.347],[-1.618,-5.242],[-1.654,-5.139],[-1.696,-5.038],[-1.747,-4.942],[-1.809,-4.852],[-1.879,-4.769],[-1.955,-4.689],[-2.026,-4.607],[-2.092,-4.519],[-2.153,-4.428],[-2.213,-4.336],[-2.273,-4.244],[-2.33,-4.151],[-2.379,-4.053],[-2.415,-3.951],[-2.437,-3.844],[-2.446,-3.736],[-2.444,-3.627],[-2.432,-3.518],[-2.413,-3.41],[-2.389,-3.303],[-2.362,-3.196],[-2.333,-3.091],[-2.302,-2.985],[-2.269,-2.881],[-2.233,-2.777],[-2.195,-2.674],[-2.155,-2.572],[-2.111,-2.471],[-2.06,-2.374],[-2.001,-2.283],[-1.931,-2.199],[-1.855,-2.121],[-1.775,-2.046],[-1.696,-1.969],[-1.623,-1.889],[-1.558,-1.801],[-1.504,-1.707],[-1.46,-1.607],[-1.421,-1.504],[-1.381,-1.402],[-1.338,-1.301],[-1.292,-1.202],[-1.241,-1.104],[-1.188,-1.008],[-1.133,-0.913],[-1.079,-0.817],[-1.029,-0.72],[-0.984,-0.62],[-0.946,-0.517],[-0.919,-0.412],[-0.9,-0.305],[-0.88,-0.198],[-0.846,-0.095],[-0.797,0.002],[-0.738,0.093],[-0.673,0.181],[-0.61,0.271],[-0.551,0.363],[-0.492,0.455],[-0.425,0.54],[-0.345,0.612],[-0.253,0.668],[-0.154,0.713],[-0.051,0.751],[0.053,0.785],[0.157,0.82],[0.259,0.861],[0.357,0.91],[0.451,0.965],[0.537,1.03],[0.605,1.109],[0.649,1.204],[0.673,1.309],[0.687,1.418],[0.694,1.527],[0.696,1.637],[0.695,1.746],[0.7,1.855],[0.721,1.959],[0.763,2.058],[0.821,2.147],[0.896,2.216],[0.989,2.258],[1.093,2.278],[1.202,2.293],[1.31,2.31],[1.417,2.332],[1.52,2.366],[1.614,2.417],[1.695,2.485],[1.765,2.568],[1.828,2.657],[1.886,2.75],[1.949,2.839],[2.022,2.916],[2.11,2.971],[2.212,3.001],[2.32,3.015],[2.43,3.021],[2.539,3.025],[2.647,3.038],[2.752,3.065],[2.848,3.111],[2.931,3.178],[2.993,3.263],[3.032,3.362],[3.05,3.467],[3.059,3.576],[3.07,3.685],[3.087,3.793],[3.109,3.901],[3.141,4.004],[3.191,4.094],[3.266,4.162],[3.362,4.203],[3.468,4.226],[3.576,4.242],[3.685,4.257],[3.794,4.272],[3.903,4.286],[4.012,4.3],[4.121,4.313],[4.23,4.328],[4.338,4.343],[4.447,4.359],[4.556,4.375],[4.664,4.39],[4.773,4.401],[4.882,4.406],[4.991,4.414],[5.098,4.434],[5.203,4.464],[5.303,4.506],[5.392,4.562],[5.475,4.626],[5.564,4.679],[5.664,4.715],[5.77,4.742],[5.875,4.772],[5.973,4.814],[6.055,4.876],[6.126,4.955],[6.2,5.03],[6.288,5.088],[6.389,5.128],[6.494,5.158],[6.6,5.185],[6.706,5.214],[6.812,5.244],[6.917,5.276],[7.022,5.309],[7.127,5.34],[7.232,5.369],[7.339,5.395],[7.446,5.42],[7.553,5.447],[7.658,5.478],[7.76,5.516],[7.861,5.558],[7.961,5.605],[8.06,5.653],[8.157,5.703],[8.254,5.754]]; // the Mtkvari, km
const PLACES = {"vake":[-3.02,0.079],"saburtalo":[-4.012,-1.638],"didube":[-0.85,-1.8],"vera":[-1.431,0.467],"chughureti":[-0.048,-0.129],"mtatsminda":[-0.511,1.517],"sololaki":[-0.165,2.167],"avlabari":[1.397,1.929],"ortachala":[2.182,3.109],"isani":[2.834,2.432]}; // km
const STREETS = ["M-174 -475l9 -14 22 -63 4 -51 0 -22 -3 -1 -1 2M-137 -33l33 12 6 -1 2 -4 0 -9 -5 -21 -42 -83 -11 -29 -7 -12 -13 -16 -27 -25 -13 -21 -19 -47 -9 -36 -11 -31 -2 -24 8 -37 2 -20 -15 -94 -2 -28 2 -11M859 642l-51 -32 -32 -26 -21 -10 -15 -13 -10 -6 -19 -3 -8 -10 -60 -16 -29 -12 -75 -41 -46 -18 -69 -16 -99 -16 -10 -5 -7 -8 -7 -28 -7 -6 -35 6 -8 0 -1 -12 -25 -42 -5 -14 1 -8 -11 0 -10 -6 -12 -15 -21 -32 -8 -8 -22 -8 -46 -7 -5 -3 -16 -21 -5 -11 1 -39 -3 -18 -21 -18 -37 -26 -11 -13 -20 -8 -20 -13 -22 -36 -16 -17 -11 -25 -47 -24 -7 4 -3 7 -6 8 -35 0 -44 -18 -26 0 -40 -10 -10 -6 -22 -23 10 15 15 14 22 6 27 5 24 0 45 18 10 1 14 -2M168 237l18 24 13 21 7 7 14 2 4 -2 1 -2 -7 3 -10 -1 -7 -6 -29 -44M-97 -26l-3 4 -8 -2M-153 -40l-13 -9 -10 -17 -1 -5 2 -10 -8 -31 -13 3 19 26 -1 15 9 18 5 5 11 6M1063 237l-23 4 -22 1 -85 -10 -36 1 -62 12 -47 6 -13 6 -32 19 -24 8 -19 3 -95 1 -25 -3 -153 -38 -40 -5 -13 -5 -31 -18 -74 -18 0 2 13 3 0 5 2 -4 3 0 44 10 48 26 44 5 157 39 30 3 89 -2 21 -2 21 -7 34 -20 15 -6 106 -18 35 -1 77 9 39 -1 174 -42M-239 -358l17 67 18 46 11 17 24 22 18 23 10 19 7 21 19 35M-259 -578l-1 -20 4 -32 -1 -99M-261 -770l-2 44 2 103 -2 81 16 103 -1 24 -8 35 0 16 4 16 2 10 6 11 10 37 19 49 12 20 31 29 17 24 10 30 43 82 4 18 2 20 8 19 17 25M-66 33l21 29 19 12 20 8 11 13 33 23 24 20 4 18 -2 39 5 11 17 22 9 5 38 5 23 10 40 56 24 6 -2 -3M-353 -104l2 6 0 -6M-351 -105l-1 -11 -8 -9 -43 -4 -14 4 -12 13 -13 3 13 -2 12 -13 8 -2 50 4 7 7 -1 10M71 123l-3 -12 -5 -8 2 -5 -2 -3 -1 6 -28 -18 -42 -14 -32 -19 -20 -33 -16 -19 -9 -22 -1 -20 -4 -15 -25 -49M728 557l13 6 14 13 20 9 32 26 52 32M546 280l36 10 0 24 3 17 15 13 14 18 19 18 123 68 5 -9 -18 -1 -46 -24 -1 -1 -1 2M614 287l-27 -4 -2 -17 -4 15 -21 -2M-70 61l2 -2 0 -4 -3 5M-163 -24l10 -6 12 -1 3 -5 0 -10 9 -10 -14 13 -6 4 -1 5M76 171l-3 -42 2 4 1 12 -50 6 -6 6 -3 19 -4 5 -5 -6 -26 -53 -39 -42 -9 -1 -8 -4 21 10 35 38 18 35 11 28 5 -1 5 -27 6 -5 50 -7 3 2 15 38 7 8 19 6 12 7 -8 -6 -9 -3M-185 -468l-15 12 15 -10M-239 -358l0 -24 5 -19 29 -48 6 -6M-34 -764l-12 53 -24 63 -17 34 -11 37 -1 67 6 24 14 39 -18 -63 1 -66 10 -37 19 -38 22 -57 12 -56M-75 64l-4 3 -1 -1 2 5 4 4M-256 -575l-2 -8 -1 -21M-170 -486l-7 10 -4 2 -75 -101M167 229l29 21 34 1M609 -1l-12 14 -5 11 0 15 9 21 1 13 -11 34 -10 18 -2 9 0 23 7 28 1 11 -2 70M-108 38l-21 -36 -6 -17 -9 -12 -7 -2 -8 9 -6 12 -4 19 14 5 46 23 22 17 6 10 1 -2 4 -1 5 1 12 14 -2 1M246 383l-1 4 4 1 0 -5 -3 0M737 557l18 2 9 3 79 56 37 23 15 21 17 30M-456 -171l2 13 1 0 -1 -14 -55 7 2 2 2 12 1 0 50 -7 3 40 -4 57 7 1 39 -7 24 4 19 -7 33 0 9 4 19 16M-227 -195l-24 18 55 68M79 140l-3 -16 -11 -26M-261 -183l4 -3 -8 -10 -2 0 -187 24M-137 -32l26 9 12 6 5 4M-121 -30l-12 -5 -6 -5M213 308l5 5 6 17 23 39 1 6 -2 7M587 298l0 -7 25 0M694 412l-52 -28 -18 -15 -21 -26 -12 -10 -4 -15 0 -20M250 385l46 -7M582 330l-6 -2 13 7M32 1l-8 22 24 42 -4 -32 -10 -31 -5 -26 -10 -37 0 -8 -2 3 1 0M-200 -490l6 0 12 17 -16 13 -7 11M-199 -495l1 3 -6 10 -3 15M-129 -667l-1 -3 -4 3 -13 9 -3 6 8 30 1 14 -4 53 -21 61 -10 18M-193 -161l-2 -5 -4 0 -1 3 4 7 -25 16M57 84l-9 -19M-125 -656l14 8 15 12 17 8M422 268l91 24 15 8 22 15M-68 28l-6 5 6 -2 0 -3M595 44l-2 -16 4 -12 36 -41 -24 24M342 265l80 3M-165 -44l17 13M-137 -160l-14 -29 -6 -7 -12 -10M-140 -39l-3 -2 -13 -2M-21 -125l1 3 -1 3 3 0 7 13 3 1 3 -6 -9 -17 -7 -1 0 4M-242 -325l-8 -37 0 -12 2 -19 8 -21 34 -53 -1 -4M-261 -580l1 4 5 5 61 81M-44 -108l23 -11M-249 -347l3 13M-58 77l-14 -14 -10 0M-75 -91l31 -17M-688 -141l0 2 3 0 -1 -5 -3 1 1 2M-93 -18l-6 -30M-430 -161l169 -22M-45 -335l-13 -48 -21 -62M-629 -147l51 -6 7 -4 -8 -1 -107 14M-133 -652l2 -7 -1 -1 3 -7M-138 -20l-4 -8 3 -6 -1 -9 2 -3M-68 55l-6 -22M332 427l92 14 75 18 43 17 45 27 32 15 81 26 11 9 17 4M-448 -118l-5 -40 23 -3M-86 3l-7 -21M280 227l2 -16M320 261l22 4M287 256l-10 -2 3 -27M-208 -173l-19 -22M-191 -146l-2 -15M-190 -141l-4 -14 -4 0M-183 -112l-7 -29M-642 -145l13 -2M-138 -629l5 -23M-128 -57l17 -17 36 -17M-333 -71l-32 0 -22 7 -23 -4 -34 6 -8 -1 -3 1M222 294l-1 12M588 207l-1 -22 -7 -27 0 -11 2 -11 21 -62 0 -13 -8 -17M-206 -468l-31 47 -9 18 -6 28 3 28M329 262l-42 -6M-28 -275l-17 -60M24 -77l-4 -13 -15 -38 -11 -58 -22 -89M573 327l-14 -6M-451 -69l3 -40 -2 0M259 251l-29 0M-674 -141l32 -4M-566 -157l57 -8M209 251l-12 -1 -7 -4M345 263l-16 -1M-502 -164l1 11 2 1M583 279l-1 11 2 1M143 213l24 16M-113 -26l-15 -6M-67 -96l-12 5M277 254l-18 -3M465 280l-14 -5M318 421l4 3 10 3M-132 -141l-3 -12", "M737 129l-9 1 -143 -4M583 132l151 4 5 -2 20 47 14 25 13 51 -2 3 -5 4 -4 -2 3 -4M-147 -182l2 -2 -6 -5M177 -673l-19 -9 -1 -2 14 2 14 -5 8 -11 3 -8 16 -18M-193 -490l1 -5 16 -15 -11 25 -18 15 -2 -1M-692 -170l3 27M-686 -144l-3 -27M-219 441l-12 10 -17 9 -7 0 -12 -4 -24 15 -25 1 0 -32 5 0 20 8 2 -2 -10 -7 -4 -6 -7 -30 5 -5 19 -4 -11 -1 -22 3 -1 -5 3 -3 23 -10 6 -5 3 -7 1 -31 13 -19 9 -7 11 -2 21 5 13 1 4 -5 -3 -7 -5 -2 2 -4 6 -1 14 1 19 -9 13 2 47 -4 2 3 -6 6 1 2 11 -5 8 0 9 -9 16 -5 16 -8 6 -1 -1 -1 -15 -4 -12 1 0 -2 12 -2 32 -2 -2 16 -4 6 1 1 5 -4 3 -11 4 -6M777 256l-5 -1 1 -3 8 -2 3 1M802 251l3 2 -1 4 -14 1 -5 -10 3 -2 11 -2 3 2 -4 3M-137 -160l1 -12 -2 4 -3 0M-129 -667l8 -17 -6 10 -7 7M-80 -90l-23 6M272 381l46 -9 14 -4 98 12 10 8 21 6 19 9 12 0 41 12 32 8 18 9 40 11 3 0 9 -25 31 10 18 14 11 12 26 15 6 7 11 23 7 -1 -4 -12 0 -6 15 -32M350 226l4 3 0 3 2 -1 5 2M-263 -194l-5 -38 2 -11 -5 1 1 8 -65 9 -3 1 1 2M-241 -164l-6 5 12 2M-194 -165l0 -4 5 -3 28 5 25 -11 2 1 4 -2 34 -18 -12 -13 -36 -78 -30 -74 -15 -82 10 -24 9 -11 5 -10M-52 -104l-44 -93M-42 246l-14 -1 -16 -7 -8 3 0 -8 -5 -5M-169 6l-3 3 -19 -3 -33 6 -46 -10 -41 -7 2 -7 10 -13 6 -3 15 0M342 265l3 -2 0 -21 9 -10M-199 -455l13 -9 3 0 -8 24 16 82 27 65 35 76 5 9 6 6 -31 17 -2 5 -26 12 -28 -5 -13 5M324 367l-8 -3 -4 -4 -4 -31 -5 -9 -10 -12 -14 -9 -21 -9 -33 -4M348 30l-6 -7 -16 -10M815 246l-19 -3M-382 -239l6 0 34 14 -123 17 -27 11 -130 17 -1 -7 -10 -2 -1 -3 2 -2 43 -8 4 -3 -1 -3 -18 -3 -29 2 -19 -10 1 -4 8 -1 15 -12 9 -2 15 3 36 -4 89 -21 34 -24 5 -3 4 3 -6 -9 2 6M24 23l-4 12 -20 11 3 4 -11 11 1 1M100 231l-11 1 6 1M-68 30l44 -24M-219 441l13 -15 42 -13 14 -13 9 -3 10 -7 34 -13 20 -15 55 -9 27 -14 18 -5 9 -18 15 -2 8 -8 4 -2 10 -3 8 1 12 -6 18 4 33 2 8 4 6 -2 -1 4 3 -3 -1 -2 -6 3M-252 -348l0 17 2 -14M-221 -140l-103 17 -31 -2M77 -650l38 -23 27 5 8 -4 40 11 12 3 -11 -6 -2 1 0 2M77 -650l-8 16 -14 68 -4 29M10 186l-2 3 -21 9 1 12 -11 1 1 7 -15 6 5 4 50 -2 -2 -37 -1 -4M-114 -105l2 -8 -3 5 2 -1M784 245l-12 6 -13 16M-382 -239l4 -3 2 -5 5 -2 -1 -3 -13 0 -7 -3 -7 2 -2 -4 3 -9 -19 1 0 -2 13 -9 -1 -3 -13 -2 -18 4 -1 -2 11 -7 -2 -1 -8 3M-275 -29l1 -5 -4 -6M-397 -129l-7 -2 -3 -4 -9 -65M-270 -372l3 19 -4 4 -3 1 -4 -4 2 -13 -5 -4 -7 2 -5 13 -5 1 -4 -1 -2 -6 11 -19 -4 -9M348 30l-1 6 13 13 7 -1M-527 625l4 -8 26 -4 37 2 17 8 7 0 15 -4 14 -11 -3 12 4 4 10 5 7 19 27 6M-323 -472l-6 -15 1 -17 25 3 6 3 19 -6 12 -2 9 9M-79 -447l-6 2 -71 0 -3 5 -4 23 -23 4M-688 -139l4 27 2 0 -3 -27M609 2l15 13 11 5 8 2 32 3 7 3 6 7 2 7 0 8 -18 34 9 31 1 14M-878 171l4 -3 34 -11 13 -13 10 -19 27 -13 -4 -12 -12 -13 -6 -4 -11 -1 -2 -3 2 -3 9 -3 4 -4 -1 -17 2 -4 28 -11 1 -6 -3 -10 1 -4 5 -1 17 7 3 -2 -3 -9 1 -5 10 0 18 7 4 -2 1 -3 -2 -4 -7 -3 -41 -11 -8 -8 -25 -7 -30 -4 -12 -4 -4 -5 3 -6 5 -2 22 -1 9 3 24 2 17 -2 16 6 14 3 58 0 33 6 15 0M-249 -410l-21 36M-267 -373l1 -6 9 -15 2 0 0 5M-206 -467l21 -19 10 -22 11 -35 0 -89 -8 -31 -1 -16 2 -11 13 -37M761 439l14 -25 1 0 70 36 35 9 16 13 49 25 8 10M199 251l19 6 -1 13 -8 10M177 -673l11 6 0 3 -2 1M-833 530l16 0 53 -11 5 3 14 17 7 4 19 -2 17 4 11 1 28 15 7 1 4 -1 6 -5 5 -16 3 3 4 16 0 8 7 -7 3 -9 9 1 3 -2 -2 -9 -5 -7 1 -2 28 22 13 23 -2 1 -13 0 -7 9 -12 8 -5 9 0 3 79 35 8 -1 2 -15M-451 -109l-15 -1M0 -159l18 -7 14 2 13 -4 13 1 10 4 36 -12 19 1 2 -2 -1 -3 -22 -6 -2 -3 1 -2 41 4 2 -1 0 -3 -12 -4 0 -4 3 -2 37 -9 40 -2 17 -5 53 -28 39 -36 18 -14 -8 -1 -8 4 3 4 -5 7M91 -723l37 30 21 6 7 5 2 0 -3 -3 3 1M-96 -727l-25 43M-138 -124l-8 -8 2 1 3 -3M-216 -184l-42 -51 -12 1 4 35 -3 3M334 240l-5 23M-639 -28l41 23 38 6 7 2 2 3 0 9 4 11 9 7 3 12 5 2 4 -4 2 -4 -3 3 -5 1 -7 -11M-638 -30l0 -57M-455 -62l0 9 3 7 5 4 14 6 2 17 -1 2 25 -3 18 0 72 16 46 7 47 10 35 -7 21 5M-259 -586l95 -1M-501 -153l-6 4 5 -2M-251 -319l3 29 -4 9 -1 11 -13 27M680 -19l-26 0 -21 -7 -29 -34 9 -7 -176 114 -36 21 -25 -26 -2 -1 -7 7M695 -14l1 31 -8 11 -11 -6 -34 -1 -7 -3 -11 -5 -16 -14M689 30l8 -13 2 -30 5 -4 -2 -2 -11 0 0 4 8 1M689 59l4 -7 0 -9 -1 -8 -4 -7M318 366l4 2 -4 4 -24 4M408 66l3 3 2 15 4 4 -3 -3M682 114l-7 -30M813 -85l3 -35 -3 -6 -10 -12 -18 -11 -37 -18 -27 -9 -31 -6 -2 -1 0 -5 16 -7 2 -3 2 -41 -10 -19 -8 -5 -18 -9 -3 -12 -12 -10 -6 -11 -15 -4 -8 -9 -34 -17 -8 -6 -22 -23 -8 -16 -17 -22 -14 -12 -17 -2 -7 -6 0 -7 -5 -7 -7 -19 -17 -11 -14 -14 -26 -9 -38 -44 -22 -11 -2 -3 5 -24 -1 -7 -19 -10 -13 6 -8 -1 -8 -10 -14 -9 -11 0 -14 -6 -15 -9 -28 -22 -42 -19M273 273l4 -19M95 210l-1 -3 -3 0 -4 9 8 -6M-336 -160l89 1M-337 -173l1 13M-340 -187l3 14M-677 -82l-5 -2 -1 1 2 1 42 0 0 52M-521 34l6 -9 50 -37 33 -5M-390 -21l-16 -7 -18 -10 -6 -1 -3 3 -1 -6 -11 -2 -5 -5 -2 -6 0 -8M-639 -118l114 -15 7 -4 10 -11M414 82l-3 -16 2 -3 58 -38M557 221l-2 -4 -2 2 1 2 33 5M218 257l55 16M329 367l-4 0 -3 -7 2 9M-94 -125l71 128 -1 3M-96 -78l1 4 0 -3 4 -4 -5 3M-95 -74l6 10 -2 3M401 68l13 18M-407 608l20 -11 23 -9 25 2 30 -7 16 -9 1 -4 -1 -4 -15 -14 -4 -7 -3 -33 -4 -17 3 -23M808 -56l5 -9 0 -20M-267 -547l-8 3 -5 14 8 6 8 18 8 -1 2 -2 -6 -18M705 -19l6 -10 34 -15 50 0 13 -12M199 315l-16 6 -14 9 -1 4M320 352l-6 -29 20 -19 1 -31M-37 224l-15 0 -22 7 -11 -3M436 115l-2 -3 2 5 5 1 -6 -2M-309 -445l-9 -17M637 -23l12 6 37 0 5 2M-19 11l19 35M-315 -213l48 -6M-619 -83l36 -2 54 -7 63 -18M-162 -160l17 29 9 9M-280 -40l2 0 1 -8 -3 8M217 364l4 10 17 9M207 351l10 13M-417 -215l1 15M199 316l8 35M-94 -125l-16 9 -2 3M317 -111l-7 -17 -50 -50 -22 -42M631 -164l3 64 7 16 -28 17M196 -388l10 13 34 30 41 19 11 13 31 22M164 -441l6 4 5 -1 -11 -3 -113 -96M304 -68l-14 9 -5 8 -1 10 10 19 23 20 9 15M657 -53l7 8 18 8 4 3 5 15 -11 0M794 243l-7 1 -5 -2 -1 4 -3 3M-407 -132l-12 8M-338 -225l-3 2 26 10M-340 -225l-2 0 1 2 2 15 -2 10 1 11M-442 -293l-46 -26 -48 -18 -27 -6 -20 -9 -26 -7 -13 -2 -25 3 -16 -17 -9 -5 -72 -31 -93 -34M-435 -291l11 -7 16 -6 48 -4 10 -11 49 -67 4 1 3 6 -11 19 0 3 3 4 9 0 3 -4 3 -9 6 -2 4 3 -2 14 4 3 5 0 5 -6 -3 -13 1 -4M-622 -180l-67 9M429 106l-12 -18M553 214l-1 -5 -40 -45 -27 -35 -11 -5 -33 -6M-721 -86l-26 -2 -14 2 -45 -12 -21 -3 -17 12 -10 -2 -14 0M89 232l-10 -10 8 -6M401 68l12 -5M311 -83l6 -28M-174 -516l-11 14 -8 7 -4 -1M-70 -142l0 4 -3 3 6 -2M-328 -8l-62 -13M490 -259l13 12 33 23 60 27 20 12 9 8 6 13M-169 -168l4 3 3 5 0 -2M-407 -138l-1 10 5 2M199 -660l-11 -7 1 4M175 -438l9 -1 4 4 6 15 -2 22 4 10M-21 9l2 2 0 -3 -2 -4 -1 2 3 3M14 -16l15 -8M159 319l-4 10 1 2 5 0M-311 -5l-17 -3M291 -52l7 -12 9 -7 4 -12M-296 -414l-13 -31M-297 -402l1 -12M-21 4l35 -20M-298 -390l0 -8 -8 18 -5 8M335 269l0 4M-675 -113l36 -5 2 20M-683 -92l-1 -20M676 80l13 -21M291 -27l-3 -16 3 -9M641 -84l16 31M-267 -551l-2 1 3 5 -1 -6M-640 -30l2 2 -1 -3 -6 3M428 -297l9 11 40 14 13 13M342 -303l-3 -14 -5 -8 2 -2 20 5 12 8 40 2 7 7 13 8M-79 -161l9 19M-252 -331l1 12M594 -54l10 -6 -1 -1M-73 -135l-11 6M-102 -202l6 7 17 34M776 251l9 -3 -3 -6M317 320l-4 4 4 15M-683 -86l-38 0", "M246 388l19 19 33 18 29 7 52 5 8 4 17 0 21 2 52 16M113 19l-15 7 -3 0 -2 -3 0 3 3 0M412 61l-2 -1 -2 -12 -16 -15 -4 -2 -11 12M143 112l8 -14 14 -3 15 -14M352 224l7 -20 3 -14 10 -20M790 14l15 -34 -5 -4 -4 -13 -9 -7M729 138l-44 16M734 257l-1 -7 -9 -11 -2 -22 -4 -12 -6 -6 -5 -2 -3 -7 1 7 9 4M766 194l-46 17M-63 -664l40 26 -24 24 -3 10 40 12 28 20 16 24 14 12 3 -1M48 125l-6 -8 -1 2M457 198l-2 21 -22 -2 -13 4 -47 -55 3 -16 1 -20 -16 0M250 -227l-1 -12 -5 -12 -8 -8 -15 -6 -97 -13 -57 -2 0 19 7 4 1 2M-74 -350l26 6M-137 -445l0 13 12 33 22 2 5 0 58 -18 12 -7 13 -14 10 -5 16 -3 12 3M-53 -363l20 -6 12 6 11 -1 17 11 10 21 11 4 39 37 0 11M-267 -182l1 6 18 41M-296 -127l2 14M-742 -410l-107 50M-646 -177l7 59M-563 -188l-3 -9 2 -3 22 -8 7 -3 1 -2 -6 -2 -34 -1 -3 -2 -1 -3 4 -3 22 -5M-231 -280l3 16M379 243l10 3 34 3 123 31M-316 472l-37 -1 -69 13 -17 -1 -12 2 -13 -8 -21 -8 -19 -13 -9 -2 1 -3 8 -6 2 -5 -9 -12 -9 -6 -1 -3 18 -5 2 -5 -16 -2 -12 -5 -61 -45M50 67l-10 13 -6 2 3 1 -1 2 3 -5M745 498l38 26 11 -12 13 -29M42 -734l-23 44 -2 10 -40 42M1 -663l-22 -15 -6 -12 12 -13 6 -17 9 -14M-258 -618l3 -5 3 -1 -4 -6M-205 -587l-1 -37 -3 0 0 -110M-190 -312l29 -13M-250 307l-12 -4 -18 -10 -23 -28 -3 -7 12 0 3 -2 5 -3 7 -10 19 -3 40 -13 13 -6 15 -2 3 -3 2 -15 7 -5 22 -3 13 -8 -1 -2 0 2M-751 -732l-8 14 -19 0 -19 -4 -10 -12 -3 -1 -9 -1 -27 -8 -42 -6 -1 -2 0 -11 -3 -6 -31 -26 0 -3 7 -9M-163 67l-6 11 -7 0 -6 4 -9 -4 -9 4 -11 24 -45 2 -12 -2M81 -167l-3 13 3 7 -5 15 -3 25 1 8M804 45l-2 2 23 16 -8 32 5 28 -4 21 13 20 9 31 4 25M804 45l11 -19M92 -190l-9 -17 -10 -11M-262 -695l-31 -1 1 32 6 2 7 14 0 4M94 89l14 13 14 8M-560 53l2 -5 -1 -4 -8 2 -12 -2 -4 -4 -4 6 -12 1 -9 4 -11 -7 -7 -8 -24 -7 -36 6 -42 -21M-560 53l6 -5 12 -2 2 -4M94 89l-5 -2 -9 -13 -13 -9 -7 -10 -3 21 -2 1M76 -255l11 28 7 6 4 0 0 3M-371 -725l0 9 15 4 35 16 26 0M265 106l-6 -15 -5 -4 -6 -2 6 -15 -3 -8 -6 -8 2 -13 15 -20 4 -11 -7 -7 -9 -18 5 -10 25 -20 2 1 2 3M292 150l11 -9 -7 -9M292 150l7 12 2 13M690 47l-15 6 -14 -4 -11 2 -1 -4 -13 -13 2 -13M866 392l-55 -28 -5 1 10 1M273 588l38 0M468 -698l24 -26M-186 -731l27 9M49 -536l-7 9 -7 14 7 0 6 2 17 14M111 143l7 16 5 27 7 -13 -9 1M753 455l54 28M203 233l-5 18M116 198l3 1 2 -5 -2 5M-31 221l-2 -14 -6 -15 -5 -9 -7 -4 -7 -9 -6 -4 -5 -13M-383 -18l-3 30 42 6 2 -12 -42 -6M587 318l3 -3 5 0 -8 -3M695 415l-7 11 -1 10 -5 5M-581 -126l-3 -26M-264 -91l-30 -9M-16 -116l6 16 8 -4 -6 1 -2 -2M-192 63l2 -2 2 -15 10 -25 -18 -2 -34 4 -22 -6 1 -10M18 226l26 -5 7 -3 3 5 3 1 12 1 5 -3 -16 -6 -6 -20 -14 -11 -5 -1 -13 5 -4 0M17 -67l-4 -3 -15 -34M111 143l5 -13 24 -11 4 -5M164 156l15 3 3 -2 11 12 4 -4 8 -3 0 -20 4 -1 36 18 7 9 4 0 1 2 -2 18 3 10 1 3 10 2M77 -45l-7 2 -9 12 4 4 7 1 1 6 -20 3 -21 10M-1 88l2 7 1 -1 3 1M790 14l25 12M-26 -272l34 -7 27 9 20 -3 12 1M-379 93l-70 -10 0 -1 9 -4 0 -6 -36 -18 28 2 13 -3 -12 -5 -21 -17 -17 -21 -1 -3 4 -3 -2 -2M-46 -300l-43 -75 -25 -70M-550 -231l2 -7 8 -8M297 48l8 -21 14 -11 7 -1M680 135l1 21 -28 10 34 -11 5 5 12 30M555 217l32 -9M869 236l-30 7 -24 3M435 116l-2 8 1 5 2 -12M-160 -257l-32 30M416 -22l14 20 -13 8 -16 15 -2 7 12 17 -5 -7M229 -216l-26 -8 -44 -3 -27 8 -27 2 -22 -4 -62 17M-8 -193l27 -10M265 106l10 7 12 4 5 15 4 0M24 -443l4 -11 9 -10 13 -12 15 -9 2 -6 -2 -6M77 13l7 2 10 -1M-225 -534l8 -9 5 -9 1 -35M95 210l4 -2 2 -7 9 -4M-832 -317l7 -2 28 6 23 -7 -75 -40M356 129l-7 -9 4 -10 -4 -10 -1 -10 -10 -12 -24 -15 -6 -7 -9 -6M-317 -4l-3 26 46 5 5 -31 5 -14 -1 -1 -8 2 -3 -2 -3 -7 5 -3M234 582l-22 -3 -7 6 -14 -2 -7 1 -10 -1 -4 -3M255 585l-19 -2M257 586l6 2 -6 -3M169 578l-1 -4 -3 -4 -8 -5 -5 0 -6 3 -16 -4 -9 7 -4 0 -5 -13 -5 -5 -4 -1 -7 8 -5 -7 -2 -15 -3 -3 -13 -7 -2 -8 0 -10 4 -9 -8 -7 6 -1 6 -3 2 -3 0 -4 4 -1 -6 -4 5 -1 -1 -1 -11 -6 27 -10 -9 0 -14 -4 11 -6M-627 -237l-10 -8M-293 -751l0 55 -2 0M-406 -716l-27 -14M612 291l92 -2 18 -2 18 -6 15 9 3 5 17 -7 57 -2M-184 -91l-1 3 -65 22 -11 -3M-163 67l-6 -3 6 -16 38 24 18 1 0 -9 -30 1M-96 -586l37 11M-44 -719l17 5 12 9M-15 126l24 -17 4 0 -4 -2 -8 -12M76 -255l-37 15 -17 27M597 88l7 -2 -5 -4M762 264l-19 11 -22 7 -19 3 -46 1M588 207l52 -29 13 38 -2 19 -26 -3 -1 -16 -5 -26M-28 -275l45 109M-56 -374l-40 10M-406 -716l35 0M468 -698l-41 -39M320 -279l61 61 -58 13 -38 -40M-112 88l5 -15 13 -2 9 4 5 -6M-803 -133l35 12 74 10 10 -1M74 12l-3 -5 -2 -9 -3 -2 -14 -2 -13 4 0 2M416 -22l-17 -18 -21 -13 -21 -20 -17 -5 -29 -5M-192 63l-2 2 -4 2 -11 0 -1 6 -5 5 -12 3 -7 -1 -3 6 -9 6 -14 4 -12 -2 -4 8 3 3 5 1M-227 -263l1 0 6 9M881 335l-51 -25 2 -24M-590 -184l7 59M-665 -727l27 6 38 14 23 7 28 0 22 3 12 4 2 3 8 1 10 -2 1 -5 -8 -11 0 -3 28 -35M-171 9l-5 5 -2 7M-188 -432l6 -6 5 -1 0 -3 -5 4M845 -82l-11 23 -29 39M-137 -184l-2 -29 12 -10 11 -6M282 211l-37 -8 -36 -13 -3 1 0 6 -38 3 -7 -11 -17 3 -7 5 -10 3M-239 -358l62 -15M-102 43l-18 22M295 309l4 1 -9 -4M113 19l6 4 28 -3 7 -3 12 -8 3 -5 2 -5 -3 -9 1 -10 9 2 7 -1 6 -4M467 221l2 -2 -2 -8 -7 -14M506 290l-2 6 2 -6M164 156l-10 6 -20 5 -3 4M199 251l4 -18M-94 -125l-6 -5 -17 -31 2 -7 -2 -25M-164 -624l-42 0M560 279l-5 -3 5 -19 1 -23 -4 -13M315 321l-6 -2 -10 -9M-640 -358l-11 10 3 5 -28 25 -29 2 -38 -6 -31 2M-535 45l2 3 -2 1 -5 -7M451 276l-6 37 0 19 12 3 3 6M-211 -128l-132 23 -2 6 3 2 17 0 31 -3M693 50l16 2 7 -4 3 -6 5 4 7 28 -1 37 4 11 -3 -11 0 -13M309 211l1 -12 -9 -24M28 -74l21 2 32 12 6 7 -1 9 44 0 -6 12 -9 8 -12 7 -7 1 -23 -4M21 -88l43 -5 10 -6M467 221l-12 -2M-264 -91l-2 9 5 13M-112 88l-1 7 7 2 13 11 16 20 8 25M212 358l-2 4 3 -3 -6 -9M-173 41l4 3 14 -28M41 80l6 3 10 1M684 240l-33 -5 -3 32 0 19M202 107l-22 -26M802 47l-29 47 -32 24 -7 4 1 3 3 -5M700 200l-47 16M24 103l6 -9 -4 0 2 3M-83 71l-16 -7 -8 0M460 251l-5 1 -21 -6 2 7M-137 -12l-18 28M-768 -126l4 -23 2 -4 7 -6 16 -5 47 -6M-665 -282l-20 -21 -19 -13M-206 -58l21 -1 9 -4M-225 -54l-5 -14 52 -16M463 152l8 4 12 15 3 12 -3 4 -6 0 7 1 2 -3 0 -5M206 197l-3 36M418 244l-37 -4M42 117l-18 -14 -4 4M449 178l5 -3 23 12M543 221l-42 -6 -10 -4 1 -10 -33 -7 1 2 2 0M-212 -624l1 55M-144 -225l0 -8 0 8M126 395l3 17 0 22 -9 3 -10 -1 -23 14M-2 -213l18 3 6 -3M235 -89l-5 10 -16 19 -10 33 -4 5M475 344l-15 -3M417 361l-1 18M813 544l24 14 80 25M-312 -636l28 3 5 -11 10 1 6 -10M744 369l-7 2 -5 0 -37 -20 -4 2 -5 12 -5 0 -48 -36 -38 -14M829 320l-20 41 1 3M485 345l19 -49M235 -89l7 -11 23 -27 29 -16M169 133l14 -9 45 -41 4 0 13 3 3 -1M-209 -624l-43 0M604 86l13 4 20 1 32 -7M420 221l10 18M-276 -57l28 1 6 1 4 4 5 0 27 -7M539 273l-84 -21M-184 34l11 7M148 192l19 8M21 76l13 6M-205 31l13 0M169 133l9 12 4 8 0 4M287 417l-21 -11 -17 -19M151 -47l-1 -1 -6 3 7 -2 1 -19 19 -18 27 -5 28 -1 9 1M543 274l-17 -9 4 3 -1 2M5 89l21 5M464 375l7 -16 4 -15M422 358l-6 -1 0 4 6 -3 30 8 16 12 13 6 -7 16M734 265l2 6 -2 -13M740 281l23 -13M460 251l15 -3 14 0 13 4 24 13M617 61l12 3 13 -2 7 -6 1 -5M16 75l5 1 -5 -3 -1 2 1 -2M-250 29l39 2 3 2 3 -3 -3 -3 -3 4M446 149l-9 -13 -3 -6 -18 -2 -8 2 -9 -4 -22 4M461 152l-15 -3 4 3 13 0M806 365l-44 -4 -14 5M431 -1l21 26 11 6 -10 -6 -21 -28 -2 1M-245 -121l-3 -14M459 194l-10 -16M-390 -634l9 11 31 14 15 16 64 43M-482 -658l54 9 24 2 8 4 6 9 45 -2 7 -3 26 3M-509 -683l13 15 8 7 6 3M116 130l6 -20M-229 -259l9 51 9 16 23 19M-274 27l24 2M-250 19l-92 -13 2 -15M-344 18l24 4M-163 48l-6 -4 -2 7 0 12M316 586l-1 -1 -4 2 2 2 3 -3 15 -5 28 4 51 23M391 34l16 14 2 14M145 113l12 8 12 12M556 277l-17 -4M21 -203l30 -8M-139 -213l-5 -11M210 362l-11 7 -4 17 -2 2 -18 -4 -8 4 -7 6 -34 1M607 229l-20 -3M625 232l-18 -3M728 244l-44 -4M-176 -451l1 -9 -2 -3M-144 -233l-34 -51 -29 -66 -5 -15M705 197l-5 3 6 -2M-645 -256l-20 -26M556 273l-2 3 -10 -2M783 524l30 20M-50 -604l-9 29M653 166l-11 4M130 -44l14 -1"]; // main, secondary, small; units of 10 m
;
// All the words of the site in three languages. After a change run: node concept/build.mjs (it writes them into the pages)
const T = {
  ka: {
    // the title and the two lines Google shows; place: the address for Google (build.mjs)
    pages: {
      home: { title: 'უძრავი ქონების სააგენტო თბილისში | Velar Estate', desc: 'ბინების, სახლებისა და საინვესტიციო ქონების ყიდვა, გაყიდვა და გაქირავება თბილისში. ასევე ქონების მართვა, რემონტი და დახმარება ბინადრობის ნებართვაზე.' },
      services: { title: 'უძრავი ქონების სერვისები თბილისში | Velar Estate', desc: 'ყიდვა, გაყიდვა და გაქირავება, ქონების მართვა, რემონტი, ბინადრობის ნებართვა, იურიდიული მხარე, გადასახადები და ინვესტიცია თბილისში.' },
      review: { title: 'როგორ ვიმუშავეთ? | Velar Estate', desc: 'დაგვიტოვეთ შეფასება Google-ზე.' },
    },
    place: { streetAddress: 'ათონელის ქუჩა 18/22', addressLocality: 'თბილისი' },
    code: 'ქარ', address: 'ათონელის ქუჩა 18/22, 0108 თბილისი', hours: 'ღიაა 24 საათი', reviews: 'შეფასებები', revPrev: 'წინა შეფასება', revNext: 'შემდეგი შეფასება', allReviews: 'ყველა შეფასება Google-ზე', leave: 'დაგვიტოვეთ შეფასება', howDid: 'როგორ\nვიმუშავეთ?', r1: '„ზაურთან ერთად ძველ თბილისში ბინა ვიყიდე. კარგი ვარიანტი შემომთავაზა, ჩემს ბიუჯეტში, და გარიგება ერთ კვირაში დავხურეთ. გირჩევთ.“', r2: '„თბილისში მცხოვრები უცხოელებისთვის სახლის ყიდვის ყველა ეტაპის მოგვარება ყოველთვის იოლი არ არის. ირაკლიმ ყოველი ნაბიჯი მოგვიგვარა: ბანკებთან კონტაქტი, ნოტარიუსი, სახლის ნახვა და ბევრი სხვა …“', r3: '„ბოლო ორი ბინა ამ სააგენტოს დახმარებით ვიქირავე და ყოველთვის შესანიშნავი გამოცდილება მქონდა. ნამდვილად გირჩევთ!“', r4: '„შესანიშნავი მომსახურება! ზაურის დახმარების გარეშე საცხოვრებელს ვერ ვიპოვიდი. სანდო და პატიოსანი, გულმოდგინე, შრომისმოყვარე, ინგლისურიც შესანიშნავი …“', r5: '„საუკეთესო მომსახურება, სანდო, სწრაფი და ხარისხიანი. მადლობა“', r6: '„… ინტუიციურად გრძნობს, რა გჭირდება, და ქაოსურ ბაზარზე ზუსტად ის ბინა იპოვა. ხელმოწერის შემდეგაც ზრუნავს, რომ ყველაფერი კარგად გქონდეს …“', r7: '„შესანიშნავი გამოცდილება! განსაკუთრებული მადლობა ირაკლის შრომისა და მხარდაჭერისთვის. იდეალური ადგილის პოვნაში დაგვეხმარა და მთელი პროცესი მარტივი და უსტრესო გახადა …“', r8: '„უცხოელი წყვილი ვართ, ახლახან გადმოვედით თბილისში. ოთხ სხვადასხვა აგენტთან ათზე მეტი ბინის ნახვის შემდეგ ძალიან გაგვიხარდა ზაურის გაცნობა. ზუსტად ის გვაპოვნინა, რასაც ვეძებდით …“', r9: '„სწრაფად და ზედმეტი თავის ტკივილის გარეშე მიპოვა იდეალური ბინა. ზუსტად ის იყო, რასაც ვეძებდი, და ფანტასტიკურ ადგილასაა. ნამდვილად გირჩევთ!“', services: 'სერვისები', about: 'ჩვენ შესახებ', team: 'ჩვენი გუნდი', faq: 'კითხვები', agency: 'უძრავი ქონების სააგენტო თბილისში', call: 'დაგვირეკეთ', contact: 'კონტაქტი', menu: 'მენიუ', close: 'დახურვა', nav: 'მთავარი მენიუ', lang: 'ენა', dark: 'მუქი რეჟიმი', light: 'ღია რეჟიმი', h1: 'უძრავი ქონების\nსააგენტო\nთბილისში', lead: 'ბინების, სახლებისა და საინვესტიციო ქონების ყიდვა, გაყიდვა და გაქირავება', write: 'მოგვწერეთ WhatsApp-ზე',
    sales: 'ყიდვა, გაყიდვა,\nგაქირავება', salesText: 'ყიდით, აქირავებთ, ყიდულობთ თუ ქირაობთ, ვიწყებთ კონსულტაციით და გარიგებას ბოლომდე მივყვებით.', sales1: 'ბინები', sales2: 'სახლები', sales3: 'კომერციული ფართები', sales4: 'მიწები',
    renovation: 'რემონტი და\nინტერიერის დიზაინი', renovationText: 'შეიძლება ძველი ბინა გაქვთ გასაახლებელი, ან ახალი იყიდეთ და ჯერ მხოლოდ კარკასია. ინტერიერს ჩვენი დიზაინერი თქვენთან ერთად დაგეგმავს, რემონტს კი ჩვენივე ხელოსნები გააკეთებენ.', renovation1: 'ინტერიერის დიზაინი', renovation2: 'რემონტი',
    management: 'ქონების\nმენეჯმენტი', managementText: 'შეიძლება თბილისში ცხოვრობთ და რამდენიმე ქონების მართვისთვის ვერ იცლით, ან საზღვარგარეთ ხართ და საქართველოში საერთოდ არ ჩამოდიხართ. ორივე შემთხვევაში თქვენ მხოლოდ ქირას იღებთ, დანარჩენს ჩვენ ვაკეთებთ: მოიჯარის შერჩევიდან ქონების მოვლის ჩათვლით.', management1: 'მოიჯარის შერჩევა', management2: 'ქირავნობის ხელშეკრულება', management3: 'ქირის მიღება', management4: 'მოვლა და შეკეთება',
    legal: 'იურიდიული დახმარება', legalText: 'იურისტის ცალკე ძებნა არ დაგჭირდებათ. ყველაფერს, რაც უძრავ ქონებას ეხება, ჩვენი ადვოკატები აგვარებენ.', legal1: 'საბუთების შემოწმება', legal2: 'ხელშეკრულებები', legal3: 'ქონების რეგისტრაცია', legal4: 'მინდობილობა',
    residency: 'ბინადრობა და\nრელოკაცია', residencyText: 'შეიძლება საქართველოში სამუშაოდ გადმოდიხართ, ოჯახთან ერთად ჩამოდიხართ, ან აქ ქონება იყიდეთ და დარჩენა გინდათ. ყველა შემთხვევაში გვერდით ვართ: საბანკო ანგარიშის გახსნიდან ბინადრობის ნებართვის ჩათვლით.', residency1: 'საბანკო ანგარიში', residency2: 'საბუთების თარგმნა', residency3: 'ბინადრობის ნებართვა',
    tax: 'ბიზნესისა და საგადასახადო მომსახურება', taxText: 'შეიძლება საქართველოში ახალ კომპანიას ხსნით, ან უკვე მუშაობთ და საგადასახადო სტატუსი გაქვთ გასარკვევი. საბუთებსა და ბუღალტერიას ჩვენ მივხედავთ.', tax1: 'ბიზნესის რეგისტრაცია', tax2: 'საგადასახადო კონსულტაცია', tax3: 'ბუღალტერია', tax4: 'დეკლარაციები და ანგარიშგება',
    invest: 'ინვესტიცია', investText: 'უძრავი ქონება ძალიან დეტალიზებული სფეროა. ინვესტირების მრავალი გზა არსებობს, ამიტომ თქვენი გეგმის, საჭიროებისა და ფინანსური შესაძლებლობების მიხედვით ვირჩევთ იმას, რომელიც თქვენ ყველაზე მეტად შეგეფერებათ.', invest1: 'მშენებარე ქონება', invest2: 'გასაქირავებელი ქონება', invest3: 'კომერციული ფართები', invest4: 'მიწები',
    story: 'მათთვის, ვინც თბილისში უძრავი ქონების სააგენტოსგან მეტს ელის. Velar Estate იმ კლიენტებისთვის შეიქმნა, ვინც ქონებაზე რთულ გადაწყვეტილებას იღებს: ბინისა და სახლის ყიდვიდან სტრატეგიულ გაყიდვამდე და გრძელვადიან ინვესტიციამდე. ბაზარს უბნების დონეზე ვიცნობთ და საქმეს მოწესრიგებულად მივყვებით, რომ ადგილობრივმა და უცხოელმა კლიენტებმა მკაფიოდ და დარწმუნებით იმოქმედონ.',
    zaur: 'ზაურ ვაშაკიძე', zaurArea: 'საბროკერო მიმართულების ხელმძღვანელი', irakli: 'ირაკლი ციქურიშვილი', irakliArea: 'კომერციული ინვესტიციების ხელმძღვანელი', rezi: 'რეზი არევაძე', reziArea: 'დეველოპერული პროექტების ხელმძღვანელი' },
  en: {
    // the title and the two lines Google shows; place: the address for Google (build.mjs)
    pages: {
      home: { title: 'Real Estate Agency in Tbilisi | Velar Estate', desc: 'Buying, selling and renting apartments, homes and investment property in Tbilisi. We also handle property management, renovation and residency in Georgia.' },
      services: { title: 'Property Services in Tbilisi, Georgia | Velar Estate', desc: 'Sales and rentals, property management, renovation, residency permits, legal checks, tax and investment advice in Tbilisi, Georgia.' },
      review: { title: 'How Did We Do? | Velar Estate', desc: 'Leave us a review on Google.' },
    },
    place: { streetAddress: 'Atoneli St 18/22', addressLocality: 'Tbilisi' },
    code: 'Eng', address: 'Atoneli St 18/22, 0108 Tbilisi', hours: 'Open 24 hours', reviews: 'Reviews', revPrev: 'Previous review', revNext: 'Next review', allReviews: 'All reviews on Google', leave: 'Leave us a review', howDid: 'How Did\nWe Do?', r1: '“I worked with Zaur for purchasing apartment in Old Tbilisi. he offered good option, in my budget and we closed deal in a week. Recommended.”', r2: '“As expats in Tbilisi it\'s not always easy to organize all steps in buying a home in Tbilisi. Irakli organized every step for us, from contacts with banks, notary, visiting the house, and much more …”', r3: '“I’ve rented my last two apartments through this agency and have always had a great experience. Highly recommended!”', r4: '“Excellent service! I could NOT have found a place without Zaur\'s assistance. Trustworthy/Honest, diligent, hardworking, excellent English …”', r5: '“The best service: reliable, fast and high quality. Thank you”', r6: '“… he feels intuitevly what you need and was able to find the exact property in the chaotic market. He makes sure you are doing well even after you sign …”', r7: '“Great experience! Special thanks to Irakli for all the hard work and support. He helped us find the perfect location and made the whole process smooth and stress-free …”', r8: '“We’re an expat couple who recently moved to Tbilisi. After seeing 10+ flats with four different agents, we were so happy to come across Zaur. He helped us find exactly what we were looking for …”', r9: '“He found me the perfect apartment quickly and with no hassle. It matched exactly what I was looking for and is in a fantastic location. I can definitely recommend him!”', services: 'Services', about: 'About Us', team: 'Our Team', faq: 'Questions', agency: 'Real estate agency in Tbilisi', call: 'Call us', contact: 'Contact', menu: 'Menu', close: 'Close', nav: 'Main menu', lang: 'Language', dark: 'Dark mode', light: 'Light mode', h1: 'Real Estate\nAgency\nIn Tbilisi', lead: 'Buying, selling and renting apartments, homes and investment property', write: 'Message us on WhatsApp',
    sales: 'Sales &\nRentals', salesText: 'Whether you are selling, renting out, buying or renting, we start with a consultation and stay with you until the keys change hands.', sales1: 'Apartments', sales2: 'Houses', sales3: 'Commercial property', sales4: 'Land',
    renovation: 'Renovation &\nInterior Design', renovationText: 'You may have an old flat that needs renovating, or a new one that is still unfinished. Our designer plans the interior with you, and our own builders do the work.', renovation1: 'Interior design', renovation2: 'Renovation',
    management: 'Property\nManagement', managementText: 'If you live abroad, leave your property to us. We find tenants, collect the rent and keep everything in good order.', management1: 'Finding tenants', management2: 'Rental agreement', management3: 'Rent collection', management4: 'Upkeep and repairs',
    legal: 'Legal Support', legalText: 'No need to find a separate lawyer. Our legal team takes care of everything related to real estate.', legal1: 'Due diligence', legal2: 'Contracts', legal3: 'Property registration', legal4: 'Power of attorney',
    residency: 'Residency &\nRelocation', residencyText: 'You may be moving to Georgia for work, coming with your family, or you have bought property here and want to stay. In every case we are by your side, from opening a bank account to your residence permit.', residency1: 'Bank account', residency2: 'Document translation', residency3: 'Residence permit',
    tax: 'Tax & Business Setup', taxText: 'You may be opening a new company in Georgia, or already running one and unsure about your tax status. Either way, we take care of the paperwork and accounting.', tax1: 'Business registration', tax2: 'Tax advice', tax3: 'Accounting', tax4: 'Tax returns and reporting',
    invest: 'Investment Consulting', investText: 'Real estate is a very detailed field. There are dozens of ways to invest in it, so we look at your plans, your finances and your timeline, and find the one that fits you.', invest1: 'Off-plan property', invest2: 'Rental property', invest3: 'Commercial property', invest4: 'Land',
    story: 'Created for clients who expect more from a real estate agency in Tbilisi. Velar Estate was built for clients navigating complex property decisions, from buying apartments and homes to strategic sales and long-term investment planning. We combine neighborhood-level market knowledge with disciplined execution, helping local and international clients move with clarity and confidence.',
    zaur: 'Zaur Vashakidze', zaurArea: 'Head of Residential Sales & Rentals', irakli: 'Irakli Tsikurishvili', irakliArea: 'Head of Commercial Investments', rezi: 'Rezi Arevadze', reziArea: 'Head of Development Projects' },
  ru: {
    // the title and the two lines Google shows; place: the address for Google (build.mjs)
    pages: {
      home: { title: 'Агентство недвижимости в Тбилиси | Velar Estate', desc: 'Покупка, продажа и аренда квартир, домов и инвестиционной недвижимости в Тбилиси. Также управление недвижимостью, ремонт и помощь с ВНЖ в Грузии.' },
      services: { title: 'Услуги в сфере недвижимости в Тбилиси | Velar Estate', desc: 'Покупка, продажа и аренда, управление недвижимостью, ремонт, ВНЖ в Грузии, юридическая проверка, налоги и инвестиции в Тбилиси.' },
      review: { title: 'Как мы поработали? | Velar Estate', desc: 'Оставьте отзыв в Google.' },
    },
    place: { streetAddress: 'ул. Атонели 18/22', addressLocality: 'Тбилиси' },
    code: 'Рус', address: 'ул. Атонели 18/22, 0108 Тбилиси', hours: 'Открыто круглосуточно', reviews: 'Отзывы', revPrev: 'Предыдущий отзыв', revNext: 'Следующий отзыв', allReviews: 'Все отзывы в Google', leave: 'Оставить отзыв', howDid: 'Как мы\nпоработали?', r1: '«Работали с Зауром над покупкой квартиры в Старом Тбилиси. Он предложил хороший вариант в рамках моего бюджета, и мы закрыли сделку за неделю. Рекомендую.»', r2: '«Экспатам в Тбилиси не всегда просто организовать все этапы покупки жилья. Ираклий организовал для нас каждый шаг: контакты с банками, нотариуса, осмотр дома и многое другое …»', r3: '«Две последние квартиры снимаю через это агентство, и опыт всегда был отличным. Очень рекомендую!»', r4: '«Отличный сервис! Без помощи Заура жильё найти бы НЕ удалось. Надёжный и честный, старательный, трудолюбивый, с отличным английским …»', r5: '«Лучшее обслуживание: надёжное, быстрое и качественное. Спасибо»', r6: '«… интуитивно чувствует, что вам нужно, и сумел найти именно тот вариант на хаотичном рынке. Он заботится, чтобы у вас всё было хорошо, даже после подписания …»', r7: '«Отличный опыт! Особая благодарность Ираклию за труд и поддержку. Он помог нам найти идеальное место и сделал весь процесс лёгким и спокойным …»', r8: '«Мы пара экспатов, недавно переехали в Тбилиси. Посмотрев больше 10 квартир с четырьмя разными агентами, мы были очень рады встретить Заура. Он помог нам найти именно то, что мы искали …»', r9: '«Он быстро и без хлопот нашёл мне идеальную квартиру. Она точно соответствует тому, что было нужно, и находится в прекрасном месте. Однозначно рекомендую!»', services: 'Услуги', about: 'О нас', team: 'Наша команда', faq: 'Вопросы', agency: 'Агентство недвижимости в Тбилиси', call: 'Позвонить', contact: 'Контакты', menu: 'Меню', close: 'Закрыть', nav: 'Главное меню', lang: 'Язык', dark: 'Тёмная тема', light: 'Светлая тема', h1: 'Агентство\nнедвижимости\nв Тбилиси', lead: 'Покупка, продажа и аренда квартир, домов и инвестиционной недвижимости', write: 'Написать в WhatsApp',
    sales: 'Продажа\nи аренда', salesText: 'Продаёте, сдаёте, покупаете или снимаете: начинаем с консультации и ведём сделку до конца.', sales1: 'Квартиры', sales2: 'Дома', sales3: 'Коммерческая недвижимость', sales4: 'Земельные участки',
    renovation: 'Ремонт\nи интерьер', renovationText: 'Возможно, у вас старая квартира, которую пора обновить, или новая, где пока только каркас. Наш дизайнер продумает интерьер вместе с вами, а ремонт сделают наши мастера.', renovation1: 'Дизайн интерьера', renovation2: 'Ремонт',
    management: 'Управление\nнедвижимостью', managementText: 'Если вы живёте далеко, доверьте свою недвижимость нам. Мы находим арендаторов, получаем арендную плату и следим, чтобы всё было в порядке.', management1: 'Поиск арендаторов', management2: 'Договор аренды', management3: 'Получение арендной платы', management4: 'Уход и ремонт',
    legal: 'Юридическая поддержка', legalText: 'Искать юриста отдельно не придётся. Всё, что касается недвижимости, берут на себя наши адвокаты.', legal1: 'Проверка документов', legal2: 'Договоры', legal3: 'Регистрация недвижимости', legal4: 'Доверенность',
    residency: 'ВНЖ\nи переезд', residencyText: 'Возможно, вы переезжаете в Грузию по работе, приезжаете с семьёй или купили здесь недвижимость и хотите остаться. В любом случае мы рядом: от открытия банковского счёта до вида на жительство.', residency1: 'Банковский счёт', residency2: 'Перевод документов', residency3: 'Вид на жительство',
    tax: 'Налоги и бизнес', taxText: 'Возможно, вы открываете в Грузии новую компанию или уже работаете и хотите разобраться с налоговым статусом. Документы и бухгалтерию берём на себя.', tax1: 'Регистрация бизнеса', tax2: 'Налоговые консультации', tax3: 'Бухгалтерия', tax4: 'Декларации и отчётность',
    invest: 'Инвестиции', investText: 'В недвижимости очень много деталей. Способов инвестировать десятки, поэтому мы учитываем ваши планы, финансы и сроки и подбираем тот, который подходит именно вам.', invest1: 'Строящиеся объекты', invest2: 'Жильё под аренду', invest3: 'Коммерческая недвижимость', invest4: 'Земельные участки',
    story: 'Для тех, кто ждёт от агентства недвижимости в Тбилиси большего. Velar Estate создано для клиентов, которым предстоят непростые решения: от покупки квартиры или дома до стратегической продажи и планирования долгосрочных инвестиций. Мы знаем рынок на уровне отдельных районов и чётко ведём каждое дело, чтобы местные и зарубежные клиенты действовали с ясностью и уверенностью.',
    zaur: 'Заур Вашакидзе', zaurArea: 'Руководитель отдела продаж и аренды жилья', irakli: 'Ираклий Цикуришвили', irakliArea: 'Руководитель отдела коммерческих инвестиций', rezi: 'Рези Аревадзе', reziArea: 'Руководитель отдела девелоперских проектов' }
};
;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const store = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const read = k => { try { return localStorage.getItem(k); } catch { return null; } };
// Georgian titles in Mtavruli: Noto only has it as separate letters, so the text itself is swapped
const mtav = s => s.replace(/[\u10d0-\u10f0]/g, c => String.fromCodePoint(c.codePointAt(0) + 0xbc0));

const head = $('.head'), strip = $('.strip'), sheet = $('.sheet'), langs = $('.langs'), langBtn = $('.lang-btn');
let lang = root.lang; // every language has its own address: /ka/ /en/ /ru/ (build.mjs)

/* ---------- the green line ----------
   Stands under the section you are in, goes to whatever you point at, then returns. At the top there is none.
   The front end arrives before the back end, so it stretches across the gap instead of sliding like a tab. */
// each word stands for everything under it; offer is the page of the services
const WORD = { reviews: 'about', faq: 'contact', offer: 'services' };
const edge = { l: 0, r: 0 };
let current = null, pointed = null, jumping = false;
const cellOf = sec => $(`.cell[data-sec="${sec}"]`, strip);
const mark = $('.mark');
const draw = () => { mark.style.transform = `translateX(${edge.l}px) scaleX(${(edge.r - edge.l) / 100})`; };
// the word itself, without the padding around it
const span = cell => { const s = getComputedStyle(cell); return [cell.offsetLeft + parseFloat(s.paddingLeft), cell.offsetLeft + cell.offsetWidth - parseFloat(s.paddingRight)]; };

function moveLine(instant) {
  const cell = pointed || cellOf(current || 'top');
  const none = !cell.offsetWidth || cell.dataset.sec === 'top'; // on phones the sections live in the menu
  const mid = (edge.l + edge.r) / 2, shown = edge.r - edge.l > 1;
  gsap.killTweensOf(edge);
  const [l, r] = none ? [mid, mid] : span(cell); // leaving: it closes where it stands
  if (!none && !shown) edge.l = edge.r = (l + r) / 2; // appearing: it opens under the word
  if (instant || calm.matches) { Object.assign(edge, { l, r }); return draw(); }
  const right = l + r > edge.l + edge.r;
  const far = Math.min(1, Math.abs(l - edge.l) / 700); // longer trips take a little longer
  const lead = .17 + far * .05, trail = lead + .06 + far * .02; // under .3s in all: the header is for use, not for show
  gsap.to(edge, { l, duration: right ? trail : lead, ease: 'power3.out', onUpdate: draw });
  gsap.to(edge, { r, duration: right ? lead : trail, ease: 'power3.out', onUpdate: draw });
}
const point = (cell, instant) => { if (pointed !== cell) { pointed = cell; moveLine(instant); } };

strip.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && !listed) point(e.target.closest('.cell')); });
strip.addEventListener('pointerleave', () => { if (!listed) point(null); });
strip.addEventListener('focusin', e => { if (e.target.matches(':focus-visible') && !listed) point(e.target.closest('.cell'), true); }); // keyboard: no waiting
strip.addEventListener('focusout', () => { if (!listed && pointed) point(null); });

// which section is on screen
const sections = $$('main section');
function track() {
  if (jumping) return;
  const line = innerHeight * .4;
  setCurrent(sections.findLast(s => s.getBoundingClientRect().top <= line)?.id || 'top');
}
function setCurrent(sec) {
  sec = WORD[sec] || sec;
  if (sec === current) return;
  current = sec;
  $$('[data-sec]').forEach(a => a.dataset.sec === sec ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  moveLine();
}
addEventListener('scroll', track, { passive: true });
// a click goes straight to its section: the line must not stop at every word on the way
let jumpTimer;
const land = () => { clearTimeout(jumpTimer); jumping = false; track(); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const sec = a.hash.slice(1); if (!cellOf(WORD[sec] || sec)) return; // the list of the services: not the header's business
  jumping = true; clearTimeout(jumpTimer); jumpTimer = setTimeout(land, 1600);
  setCurrent(sec);
});
addEventListener('scrollend', land);
// taking over the scroll by hand cancels the jump
['wheel', 'touchmove'].forEach(t => addEventListener(t, () => { if (jumping) land(); }, { passive: true }));

/* ---------- language ---------- */
function setLang(l) {
  lang = l; root.lang = l;
  const t = T[l];
  document.title = t.pages[root.dataset.page].title;
  $$('[data-t]').forEach(el => {
    const s = t[el.dataset.t], caps = 'title' in el.dataset && l === 'ka';
    const now = caps ? mtav(s) : s; if (el.textContent !== now) el.textContent = now; // the page already comes with its words
    const act = el.closest('a, button'); // screen readers get the ordinary letters
    if (act && !act.dataset.label) caps ? act.setAttribute('aria-label', s.replace(/\n/g, ' ')) : act.removeAttribute('aria-label');
  });
  $$('[data-label]').forEach(el => el.setAttribute('aria-label', el === langBtn ? `${t.lang}: ${t.code}` : t[el.dataset.label]));
  $$('[data-lang]').forEach(b => b.dataset.lang === l ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  labelMode(); moveLine(true);
  document.dispatchEvent(new Event('velar:lang'));
}
// the globe really turns: its meridians run round behind the edge and come back. Every 60 degrees it looks the same again
const globe = { at: 0, to: 0 }, arcs = $$('.globe .turn');
function turnGlobe(deg) {
  if (calm.matches) return;
  globe.to += deg;
  gsap.to(globe, { at: globe.to, duration: .5 + deg / 400, ease: 'power3.out', overwrite: true, onUpdate() {
    const d = [0, 60, 120].map(a => { const x = 9.5 * Math.sin(((a + globe.at) % 180 - 90) * Math.PI / 180); return `M12 2.5A${Math.abs(x).toFixed(2)} 9.5 0 0 ${x > 0 ? 1 : 0} 12 21.5`; }).join('');
    arcs.forEach(p => p.setAttribute('d', d));
  } });
}
let listed = false;
function openLangs(open, instant) {
  if (open === listed) return;
  listed = open;
  langBtn.setAttribute('aria-expanded', open);
  langs.classList.toggle('now', !!instant); langs.classList.toggle('on', open);
  if (open) {
    langs.style.left = span(langBtn)[1] - langs.offsetWidth + 'px'; // ends where the content ends
    point(langBtn); turnGlobe(60);
  } else { pointed = null; moveLine(); }
}
langBtn.addEventListener('click', e => openLangs(!listed, !e.detail));
document.addEventListener('pointerdown', e => { if (listed && !e.target.closest('.langs, .lang-btn')) openLangs(false); });
head.addEventListener('keydown', e => {
  if (!listed) return;
  if (e.key === 'Escape') { openLangs(false, true); langBtn.focus(); }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const items = $$('a', langs), i = items.indexOf(document.activeElement), n = items.length;
    items[e.key === 'ArrowDown' ? (i + 1) % n : (i - 1 + n) % n].focus();
  }
});
langs.addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('.langs, .lang-btn')) openLangs(false); });
// The languages are links to the same page in another language. A plain click changes the words in place, so you stay where you were reading, and the address follows
function changeLang(l) {
  const to = $(`[data-lang="${l}"]`, langs).href;
  history.replaceState(history.state, '', to + location.hash);
  setLang(l);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]'); if (!b || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const l = b.dataset.lang; store('velar-lang', l); // remembered for the front door (site/index.html)
  if (l !== lang) { turnGlobe(180); changeLang(l); }
  openLangs(false, !e.detail);
  if (!sheet.open) langBtn.focus({ preventScroll: true });
});
// Back to a page left in another language: it takes the language chosen since
addEventListener('pageshow', e => {
  const l = read('velar-lang');
  if (T[l] && l !== lang && (e.persisted || performance.getEntriesByType('navigation')[0]?.type === 'back_forward')) changeLang(l);
});

/* ---------- light and dark ---------- */
const labelMode = () => $$('.mode-btn').forEach(b => b.setAttribute('aria-label', T[lang][root.dataset.mode === 'dark' ? 'light' : 'dark']));
const box = el => { const r = el.getBoundingClientRect(); return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px)`; };
let turning = null, wanted = root.dataset.mode; // the page changes a moment after the click, so a second click must go by what was asked for
// while the new ground opens, the browser gives every click to <html>: finish at once and pass the click on
document.addEventListener('click', e => {
  if (!turning || e.target !== root) return;
  turning.skipTransition();
  turning.finished.then(() => document.elementFromPoint(e.clientX, e.clientY)?.closest('a, button')?.click());
});
document.addEventListener('click', e => {
  const b = e.target.closest('.mode-btn'); if (!b) return;
  const next = wanted = wanted === 'dark' ? 'light' : 'dark', from = box(b);
  const flip = () => { root.dataset.mode = next; store('velar-mode', next); labelMode(); document.dispatchEvent(new Event('velar:mode')); };
  if (!document.startViewTransition || calm.matches || sheet.open) return flip();
  const turn = turning = document.startViewTransition(flip);
  turn.finished.finally(() => { if (turning === turn) turning = null; });
  turn.ready.then(() =>
    root.animate({ clipPath: [from, 'inset(0 0 0 0)'] }, { duration: 620, easing: 'cubic-bezier(.7, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' })
  ).catch(() => {}); // skipped by a second click: the mode itself has already changed
});

/* ---------- phone menu: the movement itself is in site.css, under .sheet.on ---------- */
const menuBtn = $('.menu-btn', strip);
let sheetTimer;
function openSheet() {
  clearTimeout(sheetTimer);
  if (!sheet.open) { sheet.showModal(); sheet.offsetWidth; } // drawn once shut, so there is something to move from
  sheet.classList.add('on'); turnGlobe(60);
}
function closeSheet() {
  if (!sheet.open) return;
  sheet.classList.remove('on'); clearTimeout(sheetTimer);
  if (calm.matches) return sheet.close();
  sheetTimer = setTimeout(() => sheet.close(), 400); // as long as the ground takes to lift
}
menuBtn.addEventListener('click', openSheet);
$('.close').addEventListener('click', () => sheet.classList.contains('on') ? closeSheet() : openSheet()); // tapped again on the way up: it comes back
sheet.addEventListener('cancel', e => { e.preventDefault(); closeSheet(); });
$$('.sheet-nav a').forEach(a => a.addEventListener('click', closeSheet));

/* ---------- start ---------- */
setLang(lang);
track();
new ResizeObserver(() => { openLangs(false); moveLine(true); if (sheet.open && menuBtn.offsetWidth === 0) { sheet.classList.remove('on'); sheet.close(); } }).observe(head);
document.fonts.ready.then(() => moveLine(true));
;
/* ---------- WhatsApp button ----------
   Looks like the bottom of a WhatsApp chat. Examples are typed into it and sent: the round mark goes down,
   the arrow flies off, the message leaves upwards. One quick round, then a new one now and then.
   It is one plain link: nothing can be typed, and nothing is passed on to WhatsApp (user, 2026-12-24). */
(() => {
  // the greeting, then what people write about (list by the user, 2026-12-27)
  const SAY = {
    ka: ['გამარჯობა', 'ბინის ყიდვა მინდა', 'ბინის გაქირავება მინდა', 'დაინტერესებული ვარ ინვესტირებით', 'ბინის გაყიდვა მინდა', 'კონსულტაციის გავლა მინდა თქვენთან'],
    en: ['Hello', "I'd like to buy a flat", "I'd like to rent out my flat", "I'm interested in investing", "I'd like to sell my flat", "I'd like to book a consultation"],
    ru: ['Здравствуйте', 'хочу купить квартиру', 'хочу сдать квартиру', 'интересуют инвестиции', 'хочу продать квартиру', 'хочу записаться на консультацию']
  };
  const link = $('.wa'), ghost = $('.ghost', link), shown = $('b', ghost), caret = $('i', ghost), button = $('.send', link), arrow = $('.fly', link);
  let i = 1, long = true, timer = 0, ready = false, count = 0, sending = null;

  const upper = s => lang === 'ka' ? s : s[0].toUpperCase() + s.slice(1); // Georgian has no capital at the start of a sentence
  const full = k => `${SAY[lang][0]}, ${SAY[lang][k]}`;
  const text = k => long ? full(k) : upper(SAY[lang][k]);
  const wait = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };

  // the greeting is shown where most of the examples fit with it
  function fit() {
    const was = shown.textContent, all = SAY[lang].slice(1);
    long = all.filter((_, k) => { shown.textContent = full(k + 1); return shown.offsetWidth + 6 <= ghost.clientWidth; }).length > all.length / 2;
    shown.textContent = was;
  }
  // a line longer than the field moves to the left under the cursor, as in a real one
  function put(s) {
    shown.textContent = s;
    const x = Math.min(0, ghost.clientWidth - 6 - shown.offsetWidth);
    gsap.set([shown, caret], { x }); ghost.classList.toggle('over', x < 0);
  }
  function rest() { clearTimeout(timer); sending?.kill(); sending = null; gsap.set(shown, { clearProps: 'all' }); put(text(i)); link.classList.remove('typing'); }
  function type(n) {
    const s = text(i); put(s.slice(0, n));
    if (n < s.length) return wait(() => type(n + 1), s[n] === ' ' ? 90 : 34 + (n * 7) % 5 * 9); // uneven, like a hand
    wait(() => { link.classList.remove('typing'); wait(send, count < 5 || ghost.classList.contains('over') ? 500 : 5500); }, 900); // a line that is cut never stays for long
  }
  // the arrow leaves through the right edge of the button and the next one comes in from the left
  function fly() {
    if (calm.matches) return;
    gsap.killTweensOf(arrow);
    gsap.timeline().to(arrow, { x: 38, duration: .26, ease: 'power2.in' }).set(arrow, { x: -38 }).to(arrow, { x: 0, duration: .42, ease: 'power3.out', clearProps: 'transform' }, '+=.1');
  }
  function send() {
    button.classList.add('press'); setTimeout(() => button.classList.remove('press'), 130);
    fly();
    sending = gsap.timeline({ onComplete: next }).to(shown, { y: -34, duration: .34, ease: 'power2.in' }, .1).to(shown, { opacity: 0, duration: .16, ease: 'none' }, .28);
  }
  function next() {
    sending = null; gsap.set(shown, { clearProps: 'all' }); put(''); link.classList.add('typing');
    i = i % (SAY[lang].length - 1) + 1; count++; wait(() => type(1), 420);
  }
  function start() {
    fit(); i = 1; count = 0;
    if (calm.matches) return rest();
    rest(); link.classList.add('typing'); put(''); wait(() => type(1), 250);
  }

  link.addEventListener('click', fly);
  new IntersectionObserver(([e]) => { if (!ready || calm.matches) return; rest(); if (e.isIntersecting) { wait(send, 1500); } }).observe(link);
  document.addEventListener('velar:ready', () => { if (!ready) { ready = true; start(); } });
  document.addEventListener('velar:lang', () => { if (ready) start(); });
  let w = 0;
  new ResizeObserver(() => { if (w && w !== link.offsetWidth && ready) { fit(); rest(); if (!calm.matches) wait(send, 2500); } w = link.offsetWidth; }).observe(link);
})();
;
/* ---------- titles ----------
   One rule for every title on the page: it comes out of the ground from its first line down, soft as the dusk of the phone menu.
   Tried on the first screen, then taken for all of them (user, 2026-12-24); before that the words came up one by one.
   Once for each title. No line under it (the user turned that down). */
const titles = (() => {
  const first = $('#top h1'), lead = $('.hero-text p'), button = $('.wa');
  const seen = new Set(), playing = new Map();
  let all = [], opening = null;

  const hide = el => { el.classList.add('dawning'); el.style.setProperty('--seen', '-90%'); };
  function rest(el) { playing.get(el)?.kill(); playing.delete(el); el.classList.remove('dawning'); el.style.removeProperty('--seen'); }
  function dawn(el, duration, delay = 0) {
    playing.get(el)?.kill(); hide(el);
    const t = gsap.fromTo(el, { '--seen': '-90%' }, { '--seen': '100%', duration, delay, ease: 'sine.inOut', onComplete: rest, onCompleteParams: [el] });
    playing.set(el, t); return t;
  }

  /* opening: the title and then the sentence, one after the other like one wave (site.css, .early: they start before the scripts are here); then the button opens out of its icon. The sentence must not be wiped sideways like the button (user) */
  function open() {
    root.classList.add('early'); root.classList.remove('intro');
    const a = button.getBoundingClientRect(), b = $('svg', button).getBoundingClientRect(), mid = b.left + b.width / 2 - a.left, r = a.height / 2;
    const shut = `inset(0px ${Math.max(0, a.width - mid - r)}px 0px ${Math.max(0, mid - r)}px round ${r}px)`;
    const gone = (first.getAnimations()[0]?.currentTime ?? 0) / 1000; // how far the title is
    opening = gsap.timeline({ onComplete: finish, delay: -Math.min(gone, .9) })
      .to({}, { duration: 1.6 }, 0) // the sentence ends at 1.55
      .fromTo(button, { opacity: 0 }, { opacity: 1, duration: .2, ease: 'none' }, .9)
      .fromTo(button, { clipPath: shut }, { clipPath: `inset(0px 0px 0px 0px round ${r}px)`, duration: .7, ease: 'power3.inOut' }, 1);
  }
  function finish() {
    root.classList.remove('intro', 'early'); opening?.kill(); opening = null;
    seen.add(first); rest(first); rest(lead); if (calm.matches) all.forEach(el => { seen.add(el); rest(el); });
    button.style.clipPath = button.style.opacity = '';
    document.dispatchEvent(new Event('velar:ready'));
  }
  // another language: the new words come quickly
  function again() {
    if (calm.matches) return;
    for (const el of all) { const y = el.getBoundingClientRect().top; if (seen.has(el) && y >= 0 && y <= innerHeight) dawn(el, .5); }
  }

  const show = (el, wait) => { if (!seen.has(el)) { seen.add(el); dawn(el, 1, wait); } };
  const eye = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { eye.unobserve(e.target); show(e.target); } }), { rootMargin: '0px 0px -16% 0px' });
  function start() {
    all = $$('h1[data-title], h2[data-title], #about h3[data-title]');
    all.forEach(el => {
      el.setAttribute('aria-label', T[lang][el.dataset.t].replace(/\n/g, ' ')); // screen readers get the ordinary letters, not Mtavruli
      if (el === first || seen.has(el) || calm.matches) return rest(el);
      hide(el); if (!('held' in el.dataset)) eye.observe(el); // data-held: another script says when (about.js)
    });
  }
  document.addEventListener('velar:lang', () => { if (all.length) start(); });
  return { start, open, finish, again, show, dawn };
})();
;
/* ---------- the current of the Mtkvari ----------
   Pale and deep streaks of water carried down the river, quicker in the middle than at the banks.
   Runs only while the map can be seen; with reduced motion the river stands still. */
const flow = (() => {
  const canvas = $('.flow'), c = canvas.getContext('2d'), STEP = 4;
  let line = [], total = 0, half = 3, dpr = 1, streaks = [], foam, deep, shown = 0, seen = true, running = false;

  // one streak: where its head is, how long, which side of the middle (-1 to 1), how fast (px a second)
  const drop = at => { const lane = Math.random() * 1.8 - .9; return { at, long: 18 + Math.random() ** 2 * 72, lane, v: (40 + Math.random() * 20) * (1.35 - .6 * Math.abs(lane)), sway: Math.random() * 6.3, deep: Math.random() < .36, thick: 1.5 + Math.random() * 1.1, a: .75 + Math.random() * .25 }; };

  /* the river as hero.js draws it (soft bends through the middles of pts): a point every few pixels, with the direction across it */
  function set(pts, width, w, h) {
    dpr = Math.min(2, devicePixelRatio || 1); canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    half = width / 2; line = [pts[0]];
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let from = pts[0], last = from, left = STEP;
    const go = to => { let d = Math.hypot(to[0] - last[0], to[1] - last[1]); while (d >= left) { const t = left / d; last = [last[0] + (to[0] - last[0]) * t, last[1] + (to[1] - last[1]) * t]; line.push(last); d -= left; left = STEP; } left -= d; last = to; };
    for (let i = 1; i < pts.length - 1; i++) {
      const q = pts[i], to = mid(q, pts[i + 1]);
      for (let t = .125; t <= 1; t += .125) { const u = 1 - t; go([u * u * from[0] + 2 * u * t * q[0] + t * t * to[0], u * u * from[1] + 2 * u * t * q[1] + t * t * to[1]]); }
      from = to;
    }
    go(pts.at(-1)); total = (line.length - 1) * STEP;
    line = line.map(([x, y], i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [x, y, (a[1] - b[1]) / n, (b[0] - a[0]) / n]; });
    streaks = Array.from({ length: Math.round(total / 17) }, (_, i) => drop((i + Math.random()) * 17)); tint();
  }
  const tint = () => { const css = getComputedStyle(canvas); foam = css.color; deep = css.getPropertyValue('--deep'); draw(); };
  // the ends fall between the points, not on them: a streak that steps from point to point jerks when it is slow
  function stroke(s, from, to) {
    from = Math.max(0, from / STEP); to = Math.min(line.length - 1, to / STEP); if (to <= from) return;
    const put = f => {
      const i = Math.min(line.length - 2, Math.floor(f)), t = f - i, a = line[i], b = line[i + 1], off = (s.lane + .16 * Math.sin(f * .11 + s.sway)) * (half - s.thick / 2 - .4);
      c.lineTo(a[0] + (b[0] - a[0]) * t + (a[2] + (b[2] - a[2]) * t) * off, a[1] + (b[1] - a[1]) * t + (a[3] + (b[3] - a[3]) * t) * off);
    };
    c.beginPath(); put(from); for (let i = Math.floor(from) + 1; i < to; i++) put(i); put(to); c.stroke();
  }
  function draw() {
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height);
    c.lineCap = c.lineJoin = 'round';
    const end = total * shown - 6;
    for (const s of streaks) { // thinner towards both ends: the middle is drawn twice
      const head = Math.min(s.at, end); if (head <= 0) continue;
      c.strokeStyle = s.deep ? deep : foam; c.lineWidth = s.thick; c.globalAlpha = s.a * .6; stroke(s, s.at - s.long, head); stroke(s, s.at - s.long * .76, Math.min(end, s.at - s.long * .2));
    }
    c.globalAlpha = 1;
  }
  function tick(time, ms) {
    const dt = Math.min(ms, 60) / 1000;
    streaks.forEach((s, i) => { s.at += s.v * dt; if (s.at - s.long > total) streaks[i] = drop(0); });
    draw();
  }
  function update() {
    const go = seen && !calm.matches && shown > 0; if (go === running) return;
    running = go; go ? gsap.ticker.add(tick) : gsap.ticker.remove(tick);
  }
  document.addEventListener('velar:mode', () => { if (line.length) tint(); });
  calm.addEventListener('change', update);
  return { set, draw, show: v => { shown = v; update(); if (!running) draw(); }, see: v => { seen = v; update(); } };
})();
;
/* ---------- a district lights up ----------
   The mouse comes to a name: light runs out of the name along the real streets of the district, like current,
   and then burns steadily while the mouse is there: no beating, no flicker (the user turned that down). Once it has spread, nothing is redrawn. */
const lights = (() => {
  const box = $('.lights'), spark = $('.spark'), root = document.documentElement, STEP = 6, LEVELS = 14, CELL = 5;
  // the streets as lines of points, in hundredths of a kilometre
  const lines = STREETS.flatMap(d => d.split('M').slice(1).map(p => {
    const [a, b = ''] = p.split('l'), n = b.match(/-?\d+/g) || []; let [x, y] = a.match(/-?\d+/g).map(Number);
    const q = [[x, y]]; for (let i = 0; i + 1 < n.length; i += 2) q.push([x += +n[i], y += +n[i + 1]]); return q;
  }));
  const boxes = lines.map(q => [Math.min(...q.map(v => v[0])), Math.min(...q.map(v => v[1])), Math.max(...q.map(v => v[0])), Math.max(...q.map(v => v[1]))]);
  const away = (r, x, y) => Math.hypot(Math.max(r[0] - x, 0, x - r[2]), Math.max(r[1] - y, 0, y - r[3])); // how far a point is from a name
  let on = null;

  /* every street near the name as points a few pixels apart; t is how far the light has to go to reach each.
     It starts on the streets closest to the name, passes from street to street at the crossings, and keeps to its own bank of the river */
  function near({ r }, m, reach) {
    const far = (x, y) => away(r, x, y), k = m.s / 100, home = m.bank((r[0] + r[2]) / 2, (r[1] + r[3]) / 2);
    const found = [], cross = new Map();
    const lim = reach * 1.2, L = (r[0] - lim - m.ox) / k, T = (r[1] - lim - m.oy) / k, R = (r[2] + lim - m.ox) / k, B = (r[3] + lim - m.oy) / k;
    for (const [i0, line] of lines.entries()) {
      const b = boxes[i0]; if (b[0] > R || b[2] < L || b[1] > B || b[3] < T) continue;
      const q = [], knots = []; let along = 0, best = 1e9, at = 0;
      for (let i = 0; i < line.length; i++) {
        const x = m.ox + line[i][0] * k, y = m.oy + line[i][1] * k, a = q.at(-1);
        const d = a ? Math.hypot(x - a[0], y - a[1]) : 0, n = Math.max(1, Math.ceil(d / STEP));
        for (let j = a ? 1 : n; j <= n; j++) {
          const u = j / n, px = a ? a[0] + (x - a[0]) * u : x, py = a ? a[1] + (y - a[1]) * u : y; along += d / n;
          const f = far(px, py), dry = f < reach * 1.2 && m.bank(px, py) === home; if (dry && f < best) { best = f; at = along; }
          q.push([px, py, along, dry, f]);
        }
        knots.push([line[i].join(), along]);
      }
      if (best < reach) found.push({ q, knots, from: best < reach * .3 ? [[best, at]] : [], own: [best * 1.4, at] });
    }
    const time = (p, l) => p.from.reduce((t, [t0, l0]) => Math.min(t, t0 + Math.abs(l - l0)), 1e9);
    for (let round = 0, news = true; news && round < 12; round++) {
      news = false;
      for (const p of found) for (const [key, l] of p.knots) { const t = time(p, l); if (t < (cross.get(key) ?? 1e9) - .5) cross.set(key, t); }
      for (const p of found) for (const [key, l] of p.knots) { const t = cross.get(key); if (t < reach * 2.4 && t < time(p, l) - .5) { p.from.push([t, l]); news = true; } }
    }
    for (const p of found) if (!p.from.length) p.from.push(p.own); // a street that meets none of the others lights by itself
    return found.map(p => p.q.map(([x, y, l, dry, f]) => [x, y, Math.min(time(p, l), f * 2), dry])); // a long way round does not keep a near street waiting
  }

  /* how much of the light each place keeps, one value for every few pixels. It dies away evenly with the distance from the name, towards the headline and the bottom edge,
     and towards the next district: a street belongs to the name it is nearest to, so Mtatsminda does not run into Sololaki */
  function veil(label, m, reach, x, y, w, h) {
    const el = document.createElement('canvas'), W = el.width = Math.ceil(w / CELL), H = el.height = Math.ceil(h / CELL), c = el.getContext('2d'), img = c.createImageData(W, H);
    const side = r => m.bank((r[0] + r[2]) / 2, (r[1] + r[3]) / 2), home = side(label.r), next = m.names.filter(n => n !== label && side(n.r) === home).map(n => n.r);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const px = x + (i + .5) * CELL, py = y + (j + .5) * CELL, own = away(label.r, px, py); if (own >= reach) continue;
      let other = 1e9; for (const r of next) { const d = away(r, px, py); if (d < other) other = d; }
      const room = Math.min(1, Math.max(0, (other - own) / (reach * .36))); if (!room) continue;
      img.data[(j * W + i) * 4 + 3] = 255 * (1 - (own / reach) ** 2) ** 1.5 * room * room * (3 - 2 * room) * m.fade(px, py);
    }
    c.putImageData(img, 0, 0); return el;
  }

  function draw(l) {
    const { c, dpr } = l;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, l.el.width, l.el.height);
    c.setTransform(dpr, 0, 0, dpr, -l.x * dpr, -l.y * dpr); c.lineJoin = 'round';
    const paths = Array.from({ length: LEVELS + 1 }, () => new Path2D());
    // the head of the light comes up softly and a little brighter; behind it everything burns the same
    const bright = ([, , t, dry]) => { const d = l.front - t; return dry && d > 0 ? Math.round(Math.min(1, d / 48) * (.8 + .2 * Math.exp(-(((d - 48) / 34) ** 2))) * LEVELS) : 0; };
    for (const q of l.streets) {
      let was = 0;
      for (let i = 1; i < q.length; i++) {
        const v = bright(q[i][2] > q[i - 1][2] ? q[i] : q[i - 1]);
        if (v) { if (v !== was) paths[v].moveTo(q[i - 1][0], q[i - 1][1]); paths[v].lineTo(q[i][0], q[i][1]); }
        was = v;
      }
    }
    // a green tube with a pale wire in it; the glow around it is the filter in the stylesheet
    for (const [width, colour, a] of [[2.6, l.go, .85], [1.1, l.core, 1]])
      paths.forEach((p, v) => { if (v) { c.globalAlpha = a * v / LEVELS; c.lineWidth = width; c.strokeStyle = colour; c.stroke(p); } });
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'destination-in'; c.imageSmoothingQuality = 'high'; c.drawImage(l.mask, l.x, l.y, l.mask.width * CELL, l.mask.height * CELL);
    c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.globalAlpha = .34; // a soft edge out of seven rectangles
    for (const { r } of l.names) for (let g = 0; g < 7; g++) c.fillRect(r[0] - 1 - g * 1.6, r[1] + 3 - g * 1.3, r[2] - r[0] + 2 + g * 3.2, r[3] - r[1] - 6 + g * 2.6);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }

  function light(label, m, unseen) {
    if (label === on?.label) return;
    off(); if (!label) return;
    const { r } = label, reach = Math.max(60, Math.min(160, m.s * 1.42)), css = getComputedStyle(box), el = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1);
    const x = Math.floor(r[0] - reach - 12), y = Math.floor(r[1] - reach - 12), w = Math.ceil(r[2] + reach + 12) - x, h = Math.ceil(r[3] + reach + 12) - y;
    el.width = w * dpr; el.height = h * dpr; el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; box.append(el); if (unseen) el.style.opacity = .01; else { label.el.classList.add('lit'); root.classList.add('sparked'); }
    const l = on = { label, el, c: el.getContext('2d'), dpr, x, y, reach, names: m.names, streets: label.streets ??= near(label, m, reach), // worked out once for each name; a new layout makes new names
      mask: label.mask ??= veil(label, m, reach, x, y, w, h), front: 0, go: css.getPropertyValue('--go'), core: css.color };
    const full = 160 + l.streets.reduce((t, q) => q.reduce((u, v) => v[3] && Math.hypot(v[0] - (r[0] + r[2]) / 2, v[1] - (r[1] + r[3]) / 2) < reach * 1.3 ? Math.max(u, v[2]) : u, t), 0);
    if (calm.matches || unseen) { l.front = full; draw(l); return; }
    l.run = gsap.to(l, { front: full, duration: 1.3, ease: 'power1.out', onUpdate: draw, onUpdateParams: [l] });
  }
  /* a browser is slow the first time it draws a light: one is drawn unseen while the page opens, so the first name answers at once */
  function warm(label, m) { if (!label || calm.matches) return; light(label, m, true); const { el } = on; on = null; setTimeout(() => el.remove(), 200); }
  function off(now) {
    if (!on) return; const { el, run, label } = on; on = null; label.el.classList.remove('lit'); root.classList.remove('sparked');
    if (now || calm.matches) { run?.kill(); el.remove(); } else gsap.to(el, { opacity: 0, duration: .5, ease: 'power1.inOut', onComplete: () => { run.kill(); el.remove(); } });
  }
  return { light, off, warm, point: (x, y) => { spark.style.transform = `translate(${x}px, ${y}px)`; } };
})();
;
/* ---------- what is drawn in lines ----------
   The icons of the services, for the main page (services.js) and the page of the services (offer.js), and the outline of a card of the main page.
   A card is made of lines, so it comes in as a line: its outline is drawn from the corner by the icon, both ways round, then the icon and the name.
   After that the green detail of an icon moves once when it is asked to, without jumps: it leaves from where it stands and ends where it began. */
const lines = (() => {
  // every line counts as 100 long (pathLength), whatever its size. With a length of 1 the offset was rounded and the line appeared in one jump
  const hidden = { strokeDasharray: '100 120', strokeDashoffset: 102 };
  const moves = {
    sales: (t, q) => t.to(q('.do'), { rotation: 32, svgOrigin: '33 33', duration: .34, ease: 'power2.inOut' }).to(q('.do'), { rotation: 0, duration: .5, ease: 'power2.inOut' }, '+=.06'),
    renovation: (t, q) => t.fromTo(q('.go'), { strokeDasharray: '100 120', strokeDashoffset: 0 }, { strokeDashoffset: -102, duration: .28, ease: 'power1.in' }).to(q('.do'), { y: 5, duration: .24, ease: 'power2.inOut' }, 0).to(q('.do'), { y: 0, duration: .5, ease: 'power2.out' }).fromTo(q('.go'), hidden, { strokeDashoffset: 0, duration: .8, ease: 'sine.inOut', stagger: .1, immediateRender: false }, .32),
    management: (t, q) => t.to(q('.leaf'), { scale: .3, svgOrigin: i => i ? '48 42' : '48 50', duration: .28, ease: 'power2.inOut' }).to(q('.do'), { scaleY: .55, svgOrigin: '48 57', duration: .28, ease: 'power2.inOut' }, 0).to(q('.do'), { scaleY: 1, duration: .8, ease: 'power2.out' }, .3).to(q('.leaf'), { scale: 1, duration: .8, ease: 'power2.out', stagger: .14 }, .36),
    legal: (t, q) => t.fromTo(q('.do'), { strokeDasharray: '100 120', strokeDashoffset: 0 }, { strokeDashoffset: -102, duration: .32, ease: 'power1.in' }).fromTo(q('.do'), hidden, { strokeDashoffset: 0, duration: .95, ease: 'sine.inOut', immediateRender: false }, '+=.05'),
    residency: (t, q) => t.fromTo(q('.do path'), { strokeDasharray: '100 120', strokeDashoffset: 0 }, { strokeDashoffset: -102, duration: .36, ease: 'power1.in' }).to(q('.do circle'), { scale: 0, svgOrigin: '48 51', duration: .24, ease: 'power2.in' }, 0).fromTo(q('.do path'), hidden, { strokeDashoffset: 0, duration: .9, ease: 'sine.inOut', immediateRender: false }, .41).to(q('.do circle'), { scale: 1, duration: .32, ease: 'power2.out' }, 1.02),
    tax: (t, q) => t.to(q('.do'), { scaleX: .3, svgOrigin: '53 70', duration: .42, ease: 'power2.inOut' }).to(q('.do'), { scaleX: 1, duration: .5, ease: 'power2.inOut' }, '+=.22'),
    invest: (t, q) => t.to(q('.floor'), { scaleY: 0, transformOrigin: '50% 100%', duration: .28, ease: 'power2.in' }).to(q('.hook'), { y: -6, duration: .3, ease: 'power2.inOut' }, 0).to(q('.hook'), { y: 0, duration: .7, ease: 'power2.inOut' }, .34).to(q('.floor'), { scaleY: 1, duration: .75, ease: 'power2.inOut' }, .36)
  };
  const running = new Map();
  function move(card, at = 0) {
    if (calm.matches || card.matches('.waiting, .entering, .drawing') || running.get(card)?.isActive()) return;
    const t = gsap.timeline({ delay: at }); moves[card.dataset.k](t, gsap.utils.selector(card)); running.set(card, t);
  }

  // the icon draws itself: first the white lines, then the green detail
  function icon(t, card, at) {
    const all = $$('.icon [pathLength]', card), floor = $('.floor', card);
    t.fromTo(all.filter(l => !l.matches('.go')), hidden, { strokeDashoffset: 0, duration: 1, ease: 'sine.inOut' }, at)
      .fromTo(all.filter(l => l.matches('.go')), hidden, { strokeDashoffset: 0, duration: .65, ease: 'sine.inOut' }, at + .65);
    if (floor) t.fromTo(floor, { opacity: 0 }, { opacity: 1, duration: .5, ease: 'none' }, at + .75);
    return t;
  }

  const NS = 'http://www.w3.org/2000/svg';
  function enter(card, at) {
    const frame = document.createElementNS(NS, 'svg'), rect = document.createElementNS(NS, 'rect');
    frame.setAttribute('class', 'frame'); frame.setAttribute('aria-hidden', 'true');
    for (const [k, v] of Object.entries({ pathLength: 100, width: '100%', height: '100%', rx: 17.5 })) rect.setAttribute(k, v);
    frame.append(rect); card.append(frame); card.style.setProperty('--at', at + 's'); card.classList.replace('waiting', 'entering');
    const name = $('.name', card), rest = $$('.knob', card), way = { v: 0 };
    const trace = () => { rect.style.strokeDasharray = way.v > 99.8 ? 'none' : `${way.v} ${100 - way.v}`; rect.style.strokeDashoffset = way.v / 2; };
    trace();
    icon(gsap.timeline({ delay: at, onComplete() {
      card.style.transition = 'none'; card.classList.remove('entering'); frame.remove(); // the real border takes over in the same frame
      gsap.set([name, ...rest, ...$$('.icon *', card)], { clearProps: 'all' }); card.offsetWidth; card.style.transition = '';
    } }), card, .2)
      .to(way, { v: 100, duration: 1.05, ease: 'power2.inOut', onUpdate: trace }, 0)
      .fromTo(name, { yPercent: 110, clipPath: 'inset(-20% 0% 110% 0%)' }, { yPercent: 0, clipPath: 'inset(-20% 0% -20% 0%)', duration: .75, ease: 'power3.out' }, .4)
      .fromTo(rest, { opacity: 0 }, { opacity: 1, duration: .6, ease: 'none' }, .6);
  }

  // each one comes in when it is on screen itself, one after another also when they arrive together
  function watch(cards, come) {
    if (calm.matches) return;
    let next = 0;
    const eye = new IntersectionObserver(all => all.forEach(e => {
      if (!e.isIntersecting) return;
      const now = performance.now() / 1000, at = Math.max(0, next - now); next = now + at + .11;
      eye.unobserve(e.target); come(e.target, at);
    }), { rootMargin: '0px 0px -13% 0px' });
    cards.forEach(card => { card.classList.add('waiting'); eye.observe(card); });
  }
  return { move, icon, enter, watch };
})();
;
/* ---------- services on the main page ----------
   All seven services. Every card is a link to its place on the page of the services; how they come in and move is in lines.js */
(() => {
  const cards = $$('.cards .card'), wide = matchMedia('(min-width: 900px)');
  lines.watch(cards, lines.enter);
  cards.forEach(card => card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) lines.move(card); }));
})();
;
/* ---------- about ----------
   In reading order: the title (titles.js), the story, the small heading, then the cards.
   The faces come first and at once: a card must never leave an empty place on the page while it is scrolled to (user), so it starts as soon as it shows.
   Under the mouse the photo comes closer and opens out downwards, the words make room for it
   and the other people step back (all in site.css). The photo does not follow the mouse and no text unfolds (user). */
(() => {
  const people = $$('.person'), story = $('.story');

  // the story opens like the titles: soft as dusk, from its first line down (user chose it over lines that rise). A tall text on a phone takes a little longer
  function tell(wait) {
    story.classList.replace('waiting', 'dawning');
    gsap.fromTo(story, { '--seen': '-90%' }, { '--seen': '100%', delay: wait, duration: story.offsetHeight > 100 ? 1.45 : 1.2, ease: 'sine.inOut', onComplete() { story.classList.remove('dawning'); story.style.removeProperty('--seen'); } });
  }

  // the photo is there at once and settles, the card opens out below it, and the name is written
  function enter(card, at) {
    const rest = card.offsetHeight - $('.pic', card).offsetHeight, open = r => `inset(0px 0px ${r}px 0px round 22px)`;
    gsap.timeline({ delay: at, onStart: () => card.classList.remove('waiting'), onComplete: () => { card.dataset.in = ''; } })
      .fromTo(card, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'sine.out', clearProps: 'opacity' }, 0)
      .fromTo($('img', card), { scale: 1.08 }, { scale: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transform' }, 0)
      .fromTo(card, { clipPath: open(rest) }, { clipPath: open(0), duration: .9, ease: 'power3.inOut', clearProps: 'clipPath' }, .25)
      .fromTo($$('h4, p', card), { opacity: 0 }, { opacity: 1, duration: .45, ease: 'none', stagger: .1, clearProps: 'opacity' }, .7);
  }
  if (!calm.matches) {
    // each thing starts as soon as it is on screen, but never before the thing above it (user): title, story, small heading, cards
    const h2 = $('#about h2'), h3 = $('#about h3'), now = () => performance.now() / 1000;
    let next = 0, told = false;
    story.classList.add('waiting');
    function begin() {
      const a = h2.getBoundingClientRect(), b = story.getBoundingClientRect(), above = a.bottom < 0; // above: come to from below, the title is already past
      if (told || !(above ? b.bottom > 0 && b.top < innerHeight : a.top < innerHeight * .98)) return;
      told = true; const wait = above ? 0 : .4; next = now() + wait + (story.offsetHeight > 100 ? .42 : .28); tell(wait);
    }
    const eye = new IntersectionObserver(all => (begin(), all).forEach(e => {
      if (!e.isIntersecting) return;
      eye.unobserve(e.target); if (e.target === story) return;
      if (e.target === h2) return titles.show(h2, 0);
      const at = Math.max(0, next - now()); next = now() + at + (e.target === h3 ? .28 : .1); // the small heading comes softly: the first face must not outrun it
      if (e.target === h3) titles.show(h3, at);
      else $('img', e.target).decode().catch(() => {}).then(() => enter(e.target, at)); // an empty card must not open
    }), { rootMargin: '0px 0px -2% 0px' });
    [h2, story, h3].forEach(x => eye.observe(x)); people.forEach(card => { card.classList.add('waiting'); eye.observe(card); });
  }
  // screen readers get the ordinary letters, not Mtavruli
  const label = () => $$('#about h3, #about h4').forEach(h => h.setAttribute('aria-label', T[lang][h.dataset.t]));
  document.addEventListener('velar:lang', label); label();
})();
;
/* ---------- reviews ----------
   The title, the score, then the cards. The stars light up one after another, as they are given.
   The row goes on by one card every few seconds and never ends: the cards stand in it three times, and at rest it steps back unseen into the middle set.
   It is an ordinary scrolling row, so a finger, a trackpad and the keyboard move it too. It waits under the mouse, under a finger, with the keyboard in it, off the screen and in a hidden tab. */
(() => {
  const row = $('.voices'), rate = $('.rate'), own = $$('.voice', row), n = own.length;
  const copy = () => own.map(v => { const c = v.cloneNode(true); c.setAttribute('aria-hidden', 'true'); return c; });
  row.prepend(...copy()); row.append(...copy());
  const all = [...row.children];
  const step = () => all[1].getBoundingClientRect().left - all[0].getBoundingClientRect().left;
  const at = () => Math.round(row.scrollLeft / step());
  let index = n, tween = null, timer = 0, rest = 0, held = false, seen = false, inside = false;

  const place = i => { index = i; row.scrollLeft = i * step(); };
  const middle = () => { const i = at(); place(n + (i % n + n) % n); }; // the same cards stand there, nothing is seen to change
  function to(i) {
    tween?.kill(); index = i;
    if (calm.matches) return place(i), middle();
    row.classList.add('going');
    tween = gsap.to(row, { scrollLeft: i * step(), duration: .8, ease: 'power2.inOut', onComplete() { tween = null; middle(); row.classList.remove('going'); } });
  }
  function turn(by) {
    if (!tween) middle(); // pressed quickly, it goes on from where it is; near the end of the copies it steps back by a whole set
    else { tween.kill(); const s = index + by > 2 * n + 2 ? -n : index + by < 1 ? n : 0; row.scrollLeft += s * step(); index += s; }
    to(index + by);
  }
  const stay = () => matchMedia('(min-width: 900px)').matches ? 3500 : 5000; // one card at a time on phones: it needs longer to be read
  function wait(ms = stay()) { clearTimeout(timer); if (!calm.matches) timer = setTimeout(() => { if (seen && !inside && !held && !document.hidden && !row.matches(':focus-within, :focus-visible')) turn(1); wait(); }, ms); }

  // a finger takes the row over at any moment; when it has come to rest the row goes back to its own pace
  row.addEventListener('touchstart', () => { held = true; tween?.kill(); tween = null; }, { passive: true });
  const free = () => { held = false; settle(); wait(6000); };
  row.addEventListener('touchend', free); row.addEventListener('touchcancel', free);
  function settle() { clearTimeout(rest); rest = setTimeout(() => { if (held || tween) return; row.classList.contains('going') ? to(at()) : middle(); }, 160); }
  row.addEventListener('scroll', () => { if (!tween) settle(); }, { passive: true });
  row.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { tween?.kill(); tween = null; settle(); wait(6000); } }, { passive: true });
  row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') inside = true; });
  row.addEventListener('pointerleave', () => { if (inside) { inside = false; wait(1500); } });
  $('.prev', rate).addEventListener('click', () => { turn(-1); wait(6000); });
  $('.next', rate).addEventListener('click', () => { turn(1); wait(6000); });
  new ResizeObserver(() => { tween?.kill(); tween = null; row.classList.remove('going'); place(n + (index % n + n) % n); }).observe(row);
  new IntersectionObserver(l => { const was = seen; seen = l.at(-1).isIntersecting; if (seen && !was) wait(); }, { threshold: .5 }).observe(row);
  place(n);

  /* how it comes in. A card is there at once (no empty place while scrolling) and its words come softly from the first line down */
  if (calm.matches) return;
  const h2 = $('#reviews h2'), score = $('.score');
  const now = () => gsap.globalTimeline.time();
  let next = 0; // nothing starts before what stands above it
  [score, rate, ...all].forEach(x => x.classList.add('waiting'));
  const fade = (el, at) => gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: .45, delay: at, ease: 'sine.out', clearProps: 'opacity', onStart: () => el.classList.remove('waiting') });
  const play = new Map([
    [h2, () => { titles.show(h2, 0); return .25; }],
    [score, at => {
      fade(score, at);
      gsap.fromTo($$('.stars svg'), { opacity: .18, scale: .7 }, { opacity: 1, scale: 1, duration: .4, delay: at + .3, ease: 'power2.out', stagger: .09, clearProps: 'all' });
      return .2;
    }],
    [row, at => {
      // every card that shows, from the left edge of the screen on: the half card in the margin too, or it would stand there before the others (user)
      const shown = all.filter(v => { const b = v.getBoundingClientRect(), show = b.right > 0 && b.left < innerWidth; if (!show) v.classList.remove('waiting'); return show; });
      shown.forEach((v, i) => { fade(v, at + i * .14); titles.dawn($('p', v), 1.2, at + i * .14 + .1); });
      return .4;
    }],
    [rate, at => { fade(rate, at); return 0; }],
  ]);
  const order = [...play.keys()];
  const eye = new IntersectionObserver(list => list.filter(e => e.isIntersecting).sort((a, b) => order.indexOf(a.target) - order.indexOf(b.target)).forEach(e => {
    eye.unobserve(e.target);
    const at = Math.max(0, next - now()); next = now() + at + play.get(e.target)(at);
  }), { rootMargin: '0px 0px -2% 0px' });
  order.forEach(el => eye.observe(el));
})();
;
/* ---------- contact ----------
   The business card is laid down on the page: it comes in from below a little turned and comes to rest straight.
   Then the number arrives in the groups people say it in (+995, 568, 91, 91, 35), and the ways to reach us are ruled one after another. */
(() => {
  const card = $('.vcard'), num = $('.num'), rows = $$('.ways li');
  if (calm.matches) return;
  const once = (el, margin, f) => new IntersectionObserver((all, me) => { if (all.some(e => e.isIntersecting)) { me.disconnect(); f(); } }, { rootMargin: `0px 0px ${margin} 0px` }).observe(el);
  card.classList.add('waiting'); rows.forEach(r => r.classList.add('waiting'));

  const beside = matchMedia('(min-width: 900px)').matches;
  let laid = 0;
  once(card, '-22%', () => {
    laid = gsap.globalTimeline.time();
    if (beside) rule(.6);
    card.classList.remove('waiting');
    gsap.timeline()
      .fromTo(card, { opacity: 0 }, { opacity: 1, duration: .3, ease: 'none', clearProps: 'opacity' }, 0)
      .fromTo(card, { y: 120, rotation: -5 }, { y: 0, rotation: 0, duration: 1.15, ease: 'power3.out', clearProps: 'transform' }, 0)
      .fromTo($$('.logo, small', card), { opacity: 0 }, { opacity: 1, duration: .6, ease: 'none', stagger: .12, clearProps: 'opacity' }, .45)
      .fromTo($('.where', card), { opacity: 0 }, { opacity: 1, duration: .6, ease: 'none', clearProps: 'opacity' }, 1.5); // after the number, in reading order
    $$('span', num).forEach((g, i) => gsap.fromTo(g, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out', delay: .75 + [0, .2, .42, .56, .7][i], clearProps: 'all' }));
  });
  // beside the card the rows are ruled after it. On phones they are whole buttons under it: each opens out of its icon when they are reached, like the field of the first screen
  function rule(at) {
    rows.forEach((r, i) => gsap.timeline({ delay: at + i * .13, onStart: () => r.classList.remove('waiting') })
      .fromTo(r, { '--ruled': 0 }, { '--ruled': 1, duration: .8, ease: 'power3.inOut', clearProps: '--ruled' }, 0)
      .fromTo(r.firstElementChild, { opacity: 0 }, { opacity: 1, duration: .5, ease: 'none', clearProps: 'opacity' }, .15));
  }
  if (!beside) once($('.ways'), '-14%', () => rows.forEach((r, i) => {
    const at = Math.max(0, .6 - (laid && gsap.globalTimeline.time() - laid)); // both on screen at once (from the menu): the card lands first. The browser may report the buttons before the card, then laid is still 0
    const a = r.firstElementChild, w = a.offsetWidth - 60;
    gsap.timeline({ delay: at + i * .14, onStart: () => r.classList.remove('waiting') })
      .fromTo(a, { opacity: 0 }, { opacity: 1, duration: .2, ease: 'none', clearProps: 'opacity' }, 0)
      .fromTo(a, { clipPath: `inset(0px ${w}px 0px 0px round 30px)` }, { clipPath: 'inset(0px 0px 0px 0px round 30px)', duration: .75, ease: 'power3.inOut', clearProps: 'clipPath' }, .05);
  }));
})();
;
/* ---------- first screen: the Mtkvari ----------
   Opening: the river runs down from the top of the screen, seen through the glass of the header, streets spread from it, each district is named as the river passes.
   Scroll: the map goes slowly pale. On wide screens it stays where it is meanwhile. On phones it lies under the text, leaves with the page and goes pale only when it reaches the header. */
(() => {
  const hero = $('#top'), stage = $('.stage'), text = $('.hero-text'), h1 = $('h1', hero);
  const canvas = $('.streets'), ctx = canvas.getContext('2d'), river = $('.river path'), names = $('.names'), map = $('.map'), wash = $('.wash');
  const NAMES = {
    ka: { vake: 'ვაკე', saburtalo: 'საბურთალო', didube: 'დიდუბე', vera: 'ვერა', chughureti: 'ჩუღურეთი', mtatsminda: 'მთაწმინდა', sololaki: 'სოლოლაკი', avlabari: 'ავლაბარი', ortachala: 'ორთაჭალა', isani: 'ისანი' },
    en: { vake: 'Vake', saburtalo: 'Saburtalo', didube: 'Didube', vera: 'Vera', chughureti: 'Chughureti', mtatsminda: 'Mtatsminda', sololaki: 'Sololaki', avlabari: 'Avlabari', ortachala: 'Ortachala', isani: 'Isani' },
    ru: { vake: 'Ваке', saburtalo: 'Сабуртало', didube: 'Дидубе', vera: 'Вера', chughureti: 'Чугурети', mtatsminda: 'Мтацминда', sololaki: 'Сололаки', avlabari: 'Авлабари', ortachala: 'Ортачала', isani: 'Исани' }
  };
  const net = document.createElement('canvas'), streets = STREETS.map(d => new Path2D(d));
  const intro = { draw: 1, spread: 1 };
  const big = matchMedia('(min-width: 900px)'); // the same line the stylesheet draws
  const clamp = gsap.utils.clamp(0, 1);
  let w, h, top, wide, s, ox, oy, pts = [], labels = [], words = [], shore = 0, dpr = 1, opened = false;

  function layout() {
    w = hero.clientWidth; h = stage.offsetHeight; top = head.offsetHeight; wide = big.matches;
    if (wide) { // the map keeps clear of the headline and fits between the header and the bottom edge
      const edge = w - Math.max(0, text.offsetLeft - 56); // on large screens the map stays with the text, only the streets run on
      s = Math.max(40, Math.min((h - top - 100) / 5.98, (edge - 69 - text.offsetLeft - h1.offsetWidth) / 6.45));
      ox = edge - 3.43 * s;
      const gap = text.offsetLeft + h1.offsetWidth + 40 - (ox - 4.02 * s - 50); // Saburtalo, the name nearest the headline, needs air
      ox += Math.min(Math.max(0, gap), Math.max(0, text.offsetLeft - 56));
      const right = text.offsetLeft + Math.max(...[...text.children].map(e => e.offsetWidth)); // the names stand in the middle of the room between the text and the edge of the screen
      ox = Math.max(ox, Math.min((right + w) / 2 + .589 * s, w - 2.834 * s - 70)); oy = (top + h) / 2 + 6 - .15 * s;
    } else { // the map fills the screen: the river goes from the header, behind the text, to the bottom right corner
      shore = text.offsetTop + text.offsetHeight;
      s = Math.min((h - top) / 14.2, (w - 10) / 6.9);
      ox = w - 3.3 * s; oy = h - 4.4 * s;
    }
    hero.style.setProperty('--shore', shore + 'px');
    const all = RIVER.map(([x, y]) => [ox + x * s, oy + y * s]);
    const a = Math.max(0, all.findIndex(q => q[1] > -40) - 1), b = all.findIndex(q => q[0] > w + 30);
    pts = all.slice(a, b < 0 ? undefined : b + 1);
    placeNames(); drawNet(); drawRiver(); flow.set(pts, wide ? 11 : 9, w, h); paint(); reveal();
  }

  /* names: moved off the river if they touch it, left out if there is no room */
  /* a name stands inside its district, not always in the middle of it: Didube is by Tsereteli avenue, nearer to Chughureti (map.js);
     on phones the names at the sides are kept 12px from the edge of the screen, over the part of the district that is on it */
  const PHONE = { saburtalo: [-4.012, -1.12], vake: [-3.02, .079], avlabari: [1.9, 1.85], ortachala: [2.3, 3.5], isani: [2.834, 2.432] };
  function placeNames() {
    lights.off(true); names.replaceChildren(); labels = [];
    words = [...text.children].map(e => [text.offsetLeft + e.offsetLeft - 10, text.offsetTop + e.offsetTop - 14, text.offsetLeft + e.offsetLeft + e.offsetWidth + 24, text.offsetTop + e.offsetTop + e.offsetHeight + 8]);
    const hit = (r, q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1];
    const wet = r => pts.some(([x, y]) => x > r[0] - 9 && x < r[2] + 9 && y > r[1] - 8 && y < r[3] + 8);
    for (const id of ['vake', 'didube', 'mtatsminda', 'avlabari', 'saburtalo', 'vera', 'chughureti', 'sololaki', 'ortachala', 'isani']) {
      const el = document.createElement('span'), word = NAMES[lang][id];
      el.textContent = lang === 'ka' ? mtav(word) : word; names.append(el);
      const nw = el.offsetWidth, nh = el.offsetHeight;
      const [px, py] = !wide && PHONE[id] || PLACES[id], cy = oy + py * s;
      const cx = !wide && PHONE[id] ? Math.min(Math.max(ox + px * s, 12 + nw / 2), w - 12 - nw / 2) : ox + px * s;
      const box = (dx, dy) => [cx + dx - nw / 2, cy + dy - nh / 2, cx + dx + nw / 2, cy + dy + nh / 2];
      const fits = r => r[0] >= 6 && r[2] <= w - 6 && r[1] >= (wide ? top + 12 : shore + 44) && r[3] <= h - 10 && !words.some(q => hit(r, q)) && !labels.some(l => hit(r, l.r)) && !wet(r);
      let r = null;
      for (const d of [0, 4, 8, 14, 20, 26]) { r = [[0, d], [d, 0], [-d, 0], [0, -d]].map(q => box(...q)).find(fits); if (r) break; }
      if (!r) { el.remove(); continue; }
      el.style.left = r[0] + 'px'; el.style.top = r[1] + 'px';
      let near = 0, best = 1e9; pts.forEach(([x, y], i) => { const q = Math.hypot(x - cx, y - cy); if (q < best) { best = q; near = i; } });
      labels.push({ el, r, at: near / (pts.length - 1) });
    }
  }

  /* streets: drawn once, then uncovered by a widening stroke along the river */
  function drawNet() {
    dpr = Math.min(2, devicePixelRatio || 1);
    for (const c of [canvas, net]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const c = net.getContext('2d'), k = s / 100;
    c.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox, dpr * oy);
    c.strokeStyle = getComputedStyle(canvas).color; c.lineJoin = 'round';
    streets.forEach((p, i) => { c.lineWidth = (i ? 1 : 1.8) / k; c.stroke(p); });
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    labels.forEach(({ r }) => c.clearRect(r[0] - 6, r[1] - 3, r[2] - r[0] + 12, r[3] - r[1] + 6));
    // fades out towards the text
    const x0 = text.offsetLeft, cw = w - 2 * x0;
    c.globalCompositeOperation = 'destination-in';
    if (wide) { const g = c.createLinearGradient(x0 + cw * .32, 0, x0 + cw * .55, 0); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, w, h); } // on phones the veil of the stylesheet does it
    { const e = c.createLinearGradient(0, h, 0, h - 70); e.addColorStop(0, '#0000'); e.addColorStop(1, '#000'); c.fillStyle = e; c.fillRect(0, 0, w, h); } // no hard edge when the page scrolls
    c.globalCompositeOperation = 'source-over';
  }
  function paint() {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (intro.spread <= 0) return;
    if (intro.spread < 1) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.lineCap = ctx.lineJoin = 'round';
      const reach = 2 * Math.max(w * .8, h) * intro.spread ** 2, n = pts.length - 1;
      for (let k = 0; k < 6; k++) { // the longer the river has been there, the further the city has spread
        const end = Math.floor(n * (intro.draw - k * .09)); if (end < 1) break;
        ctx.beginPath(); pts.slice(0, end + 1).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
        ctx.lineWidth = 30 + (reach * (k + 1)) / 6; ctx.stroke();
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-in';
    }
    ctx.drawImage(net, 0, 0); ctx.globalCompositeOperation = 'source-over';
  }

  function drawRiver() {
    const q = pts;
    let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;
    for (let i = 1; i < q.length - 1; i++) d += `Q${q[i][0].toFixed(1)} ${q[i][1].toFixed(1)} ${((q[i][0] + q[i + 1][0]) / 2).toFixed(1)} ${((q[i][1] + q[i + 1][1]) / 2).toFixed(1)}`;
    river.setAttribute('d', d + `L${q.at(-1).map(v => v.toFixed(1)).join(' ')}`);
  }
  function reveal() {
    river.style.strokeDasharray = intro.draw < 1 ? '1 1' : 'none'; river.style.strokeDashoffset = 1 - intro.draw; flow.show(intro.draw);
    const up = wide && !calm.matches ? scrollY : 0; // the text goes up past the map, and a name steps aside for it
    labels.forEach(({ el, r, at }) => el.classList.toggle('on', (intro.draw >= 1 || intro.draw > at + .02) && !(up && words.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] - up + 24 && r[3] > q[1] - up - 24))));
  }

  /* scroll: the map goes pale while the text leaves; nothing on it moves or changes */
  function scrolled() {
    const t = clamp((scrollY - (wide ? 0 : shore - top)) / (h * .6)), pale = 1 - t * t * (3 - 2 * t);
    map.style.opacity = calm.matches ? 1 : pale; wash.style.opacity = pale; reveal(); flow.see(pale > .02 && scrollY < h); if (pale < .5 || scrollY > h) lights.off();
  }

  /* the mouse at a name lights the streets of the district (lights.js); only for a mouse, a touch screen has none of it */
  function lit(e, pad) {
    const b = map.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let best = pad, found = null;
    if (intro.spread >= 1 && !e.target.closest('.wa, .hero-text p, h1')) for (const l of labels) {
      const [x0, y0, x1, y1] = l.r, q = Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
      if (q < best && l.el.classList.contains('on')) { best = q; found = l; }
    }
    lights.light(found, place());
    return found;
  }
  const place = () => ({ s, ox, oy, names: labels, bank, fade: (px, py) => clamp((h - py) / 70) * (wide ? clamp((px - text.offsetLeft - (w - 2 * text.offsetLeft) * .32) / ((w - 2 * text.offsetLeft) * .23)) : 1) });
  const bank = (x, y) => { // which side of the river
    let i = 0, best = 1e9; pts.forEach((q, j) => { const v = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (v < best) { best = v; i = j; } });
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; return (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) > 0;
  };
  hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { lights.point(e.clientX, e.clientY); lit(e, 14); } });
  hero.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') lights.off(); });

  function open() {
    opened = true;
    if (calm.matches || scrollY > 40 || document.hidden) return finish();
    titles.open();
    gsap.to(intro, { draw: 1, duration: 1.9, ease: 'power2.inOut', onUpdate: reveal });
    gsap.to(intro, { spread: 1, duration: 2.5, ease: 'none', onUpdate: paint });
  }
  function finish() { gsap.killTweensOf(intro); intro.draw = intro.spread = 1; paint(); reveal(); titles.finish(); }

  intro.draw = intro.spread = 0;
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(() => { titles.start(); layout(); scrolled(); if (matchMedia('(hover: hover)').matches) lights.warm(labels[0], place()); open(); }); // nothing is measured before the real letters are here
  addEventListener('scroll', () => { if (opened) scrolled(); }, { passive: true });
  const again = () => { if (!opened) return; layout(); scrolled(); finish(); };
  let size = '';
  new ResizeObserver(() => { const now = stage.offsetWidth + 'x' + stage.offsetHeight, first = !size; if (now === size) return; size = now; if (!first) again(); }).observe(stage);
  big.addEventListener('change', again);
  document.addEventListener('velar:lang', () => { again(); titles.again(); });
  document.addEventListener('velar:mode', () => { if (opened) { drawNet(); paint(); } });
  calm.addEventListener('change', () => { if (opened) { finish(); scrolled(); } });
})();
