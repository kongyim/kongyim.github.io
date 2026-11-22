import{r as X9,a as Q9,b as ee,g as K9,c as J9,P as Fn,j as o,H as vl,u as $9,d as F9,M as W9,i as I9,B as P9,e as e3,C as t3,f as n3,R as a3}from"./diagram-DQw8C_hl.js";import{p as l3,s as E2}from"./yaml-C5iBwdGQ.js";(function(){const w=document.createElement("link").relList;if(w&&w.supports&&w.supports("modulepreload"))return;for(const O of document.querySelectorAll('link[rel="modulepreload"]'))u(O);new MutationObserver(O=>{for(const S of O)if(S.type==="childList")for(const V of S.addedNodes)V.tagName==="LINK"&&V.rel==="modulepreload"&&u(V)}).observe(document,{childList:!0,subtree:!0});function N(O){const S={};return O.integrity&&(S.integrity=O.integrity),O.referrerPolicy&&(S.referrerPolicy=O.referrerPolicy),O.crossOrigin==="use-credentials"?S.credentials="include":O.crossOrigin==="anonymous"?S.credentials="omit":S.credentials="same-origin",S}function u(O){if(O.ep)return;O.ep=!0;const S=N(O);fetch(O.href,S)}})();var Uc={exports:{}},gi={},qc={exports:{}},Hc={};var M2;function i3(){return M2||(M2=1,(function(r){function w(H,F){var W=H.length;H.push(F);e:for(;0<W;){var be=W-1>>>1,me=H[be];if(0<O(me,F))H[be]=F,H[W]=me,W=be;else break e}}function N(H){return H.length===0?null:H[0]}function u(H){if(H.length===0)return null;var F=H[0],W=H.pop();if(W!==F){H[0]=W;e:for(var be=0,me=H.length,Vt=me>>>1;be<Vt;){var Dt=2*(be+1)-1,Pn=H[Dt],mt=Dt+1,xn=H[mt];if(0>O(Pn,W))mt<me&&0>O(xn,Pn)?(H[be]=xn,H[mt]=W,be=mt):(H[be]=Pn,H[Dt]=W,be=Dt);else if(mt<me&&0>O(xn,W))H[be]=xn,H[mt]=W,be=mt;else break e}}return F}function O(H,F){var W=H.sortIndex-F.sortIndex;return W!==0?W:H.id-F.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var S=performance;r.unstable_now=function(){return S.now()}}else{var V=Date,Y=V.now();r.unstable_now=function(){return V.now()-Y}}var C=[],L=[],E=1,j=null,_=3,f=!1,m=!1,x=!1,T=!1,X=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,M=typeof setImmediate<"u"?setImmediate:null;function K(H){for(var F=N(L);F!==null;){if(F.callback===null)u(L);else if(F.startTime<=H)u(L),F.sortIndex=F.expirationTime,w(C,F);else break;F=N(L)}}function re(H){if(x=!1,K(H),!m)if(N(C)!==null)m=!0,ke||(ke=!0,at());else{var F=N(L);F!==null&&fe(re,F.startTime-H)}}var ke=!1,ne=-1,tn=5,Le=-1;function ft(){return T?!0:!(r.unstable_now()-Le<tn)}function dt(){if(T=!1,ke){var H=r.unstable_now();Le=H;var F=!0;try{e:{m=!1,x&&(x=!1,R(ne),ne=-1),f=!0;var W=_;try{t:{for(K(H),j=N(C);j!==null&&!(j.expirationTime>H&&ft());){var be=j.callback;if(typeof be=="function"){j.callback=null,_=j.priorityLevel;var me=be(j.expirationTime<=H);if(H=r.unstable_now(),typeof me=="function"){j.callback=me,K(H),F=!0;break t}j===N(C)&&u(C),K(H)}else u(C);j=N(C)}if(j!==null)F=!0;else{var Vt=N(L);Vt!==null&&fe(re,Vt.startTime-H),F=!1}}break e}finally{j=null,_=W,f=!1}F=void 0}}finally{F?at():ke=!1}}}var at;if(typeof M=="function")at=function(){M(dt)};else if(typeof MessageChannel<"u"){var nn=new MessageChannel,an=nn.port2;nn.port1.onmessage=dt,at=function(){an.postMessage(null)}}else at=function(){X(dt,0)};function fe(H,F){ne=X(function(){H(r.unstable_now())},F)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(H){H.callback=null},r.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):tn=0<H?Math.floor(1e3/H):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(H){switch(_){case 1:case 2:case 3:var F=3;break;default:F=_}var W=_;_=F;try{return H()}finally{_=W}},r.unstable_requestPaint=function(){T=!0},r.unstable_runWithPriority=function(H,F){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var W=_;_=H;try{return F()}finally{_=W}},r.unstable_scheduleCallback=function(H,F,W){var be=r.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?be+W:be):W=be,H){case 1:var me=-1;break;case 2:me=250;break;case 5:me=1073741823;break;case 4:me=1e4;break;default:me=5e3}return me=W+me,H={id:E++,callback:F,priorityLevel:H,startTime:W,expirationTime:me,sortIndex:-1},W>be?(H.sortIndex=W,w(L,H),N(C)===null&&H===N(L)&&(x?(R(ne),ne=-1):x=!0,fe(re,W-be))):(H.sortIndex=me,w(C,H),m||f||(m=!0,ke||(ke=!0,at()))),H},r.unstable_shouldYield=ft,r.unstable_wrapCallback=function(H){var F=_;return function(){var W=_;_=F;try{return H.apply(this,arguments)}finally{_=W}}}})(Hc)),Hc}var O2;function s3(){return O2||(O2=1,qc.exports=i3()),qc.exports}var C2;function c3(){if(C2)return gi;C2=1;var r=s3(),w=X9(),N=Q9();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function O(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function S(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function V(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Y(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function C(e){if(S(e)!==e)throw Error(u(188))}function L(e){var t=e.alternate;if(!t){if(t=S(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return C(l),e;if(i===a)return C(l),t;i=i.sibling}throw Error(u(188))}if(n.return!==a.return)n=l,a=i;else{for(var s=!1,c=l.child;c;){if(c===n){s=!0,n=l,a=i;break}if(c===a){s=!0,a=l,n=i;break}c=c.sibling}if(!s){for(c=i.child;c;){if(c===n){s=!0,n=i,a=l;break}if(c===a){s=!0,a=i,n=l;break}c=c.sibling}if(!s)throw Error(u(189))}}if(n.alternate!==a)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function E(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=E(e),t!==null)return t;e=e.sibling}return null}function j(e,t,n,a,l,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,l,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&j(e.child,t,n,a,l,i))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function f(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function m(e){var t=[null,null],n=_(e);return n===null||x(t,e,n.child,{foundSelf:!1}),t}function x(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&x(e,t,n.child,a))return!0;n=n.sibling}return!1}function T(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var X=null,R=null;function M(e,t,n){return e===n?!0:e===t?(X=e,!0):!1}function K(e,t,n){return e===n?(R=e,!1):e===t?(R!==null&&(X=e),!0):!1}function re(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ke(e,t,n){for(var a=0,l=e;l;l=n(l))a++;l=0;for(var i=t;i;i=n(i))l++;for(;0<a-l;)e=n(e),a--;for(;0<l-a;)t=n(t),l--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var ne=Object.assign,tn=Symbol.for("react.element"),Le=Symbol.for("react.transitional.element"),ft=Symbol.for("react.portal"),dt=Symbol.for("react.fragment"),at=Symbol.for("react.strict_mode"),nn=Symbol.for("react.profiler"),an=Symbol.for("react.consumer"),fe=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),be=Symbol.for("react.memo"),me=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),Dt=Symbol.for("react.legacy_hidden"),Pn=Symbol.for("react.memo_cache_sentinel"),mt=Symbol.for("react.view_transition"),xn=Symbol.for("react.recoverable"),Na=Symbol.iterator;function q(e){return e===null||typeof e!="object"?null:(e=Na&&e[Na]||e["@@iterator"],typeof e=="function"?e:null)}var Ce=Symbol.for("react.client.reference");function Ie(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case dt:return"Fragment";case nn:return"Profiler";case at:return"StrictMode";case F:return"Suspense";case W:return"SuspenseList";case Vt:return"Activity";case mt:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ft:return"Portal";case fe:return e.displayName||"Context";case an:return(e._context.displayName||"Context")+".Consumer";case H:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case be:return t=e.displayName||null,t!==null?t:Ie(e.type)||"Memo";case me:t=e._payload,e=e._init;try{return Ie(e(t))}catch{}}return null}var ea=Array.isArray,J=w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le=N.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ta={pending:!1,data:null,method:null,action:null},t0=[],Ta=-1;function Gt(e){return{current:e}}function Ze(e){0>Ta||(e.current=t0[Ta],t0[Ta]=null,Ta--)}function Se(e,t){Ta++,t0[Ta]=e.current,e.current=t}var Yt=Gt(null),wl=Gt(null),bn=Gt(null),xi=Gt(null);function bi(e,t){switch(Se(bn,t),Se(wl,e),Se(Yt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Hf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Hf(t),e=Lf(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ze(Yt),Se(Yt,e)}function ja(){Ze(Yt),Ze(wl),Ze(bn)}function n0(e){var t=e.memoizedState;t!==null&&(hl._currentValue=t.memoizedState,Se(xi,e)),t=Yt.current;var n=Lf(t,e.type);t!==n&&(Se(wl,e),Se(Yt,n))}function wi(e){wl.current===e&&(Ze(Yt),Ze(wl)),xi.current===e&&(Ze(xi),hl._currentValue=ta)}var a0,ao;function wn(e){if(a0===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);a0=t&&t[1]||"",ao=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+a0+e+ao}var l0=!1;function i0(e,t){if(!e||l0)return"";l0=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var A=function(){throw Error()};if(Object.defineProperty(A.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(A,[])}catch(D){var h=D}Reflect.construct(e,[],A)}else{try{A.call()}catch(D){h=D}A=!1;try{var k=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),A=!0,new e}finally{A&&(k!==void 0?Object.defineProperty(e.prototype,"props",k):delete e.prototype.props)}}}else{try{throw Error()}catch(D){h=D}(A=e())&&typeof A.catch=="function"&&A.catch(function(){})}}catch(D){if(D&&h&&typeof D.stack=="string")return[D.stack,h.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),s=i[0],c=i[1];if(s&&c){var d=s.split(`
`),y=c.split(`
`);for(l=a=0;a<d.length&&!d[a].includes("DetermineComponentFrameRoot");)a++;for(;l<y.length&&!y[l].includes("DetermineComponentFrameRoot");)l++;if(a===d.length||l===y.length)for(a=d.length-1,l=y.length-1;1<=a&&0<=l&&d[a]!==y[l];)l--;for(;1<=a&&0<=l;a--,l--)if(d[a]!==y[l]){if(a!==1||l!==1)do if(a--,l--,0>l||d[a]!==y[l]){var b=`
`+d[a].replace(" at new "," at ");return e.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",e.displayName)),b}while(1<=a&&0<=l);break}}}finally{l0=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?wn(n):""}function $2(e,t){switch(e.tag){case 26:case 27:case 5:return wn(e.type);case 16:return wn("Lazy");case 13:return e.child!==t&&t!==null?wn("Suspense Fallback"):wn("Suspense");case 19:return wn("SuspenseList");case 0:case 15:return i0(e.type,!1);case 11:return i0(e.type.render,!1);case 1:return i0(e.type,!0);case 31:return wn("Activity");case 30:return wn("ViewTransition");default:return""}}function lo(e){try{var t="",n=null;do t+=$2(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var s0=Object.prototype.hasOwnProperty,c0=r.unstable_scheduleCallback,o0=r.unstable_cancelCallback,F2=r.unstable_shouldYield,W2=r.unstable_requestPaint,pt=r.unstable_now,I2=r.unstable_getCurrentPriorityLevel,io=r.unstable_ImmediatePriority,so=r.unstable_UserBlockingPriority,Si=r.unstable_NormalPriority,P2=r.unstable_LowPriority,co=r.unstable_IdlePriority,ed=r.log,td=r.unstable_setDisableYieldValue,Sl=null,ht=null;function Sn(e){if(typeof ed=="function"&&td(e),ht&&typeof ht.setStrictMode=="function")try{ht.setStrictMode(Sl,e)}catch{}}var gt=Math.clz32?Math.clz32:ld,nd=Math.log,ad=Math.LN2;function ld(e){return e>>>=0,e===0?32:31-(nd(e)/ad|0)|0}var zi=256,Ai=262144,Ni=4194304;function na(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ti(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?l=na(a):(s&=c,s!==0?l=na(s):n||(n=c&~e,n!==0&&(l=na(n))))):(c=a&~i,c!==0?l=na(c):s!==0?l=na(s):n||(n=a&~e,n!==0&&(l=na(n)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:l}function zl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function oo(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-gt(n),l=1<<a;t|=e[a],n&=~l}return t}function id(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uo(){var e=Ni;return Ni<<=1,(Ni&62914560)===0&&(Ni=4194304),e}function u0(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Al(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function sd(e,t,n,a,l,i){var s=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var c=e.entanglements,d=e.expirationTimes,y=e.hiddenUpdates;for(n=s&~n;0<n;){var b=31-gt(n),A=1<<b;c[b]=0,d[b]=-1;var h=y[b];if(h!==null)for(y[b]=null,b=0;b<h.length;b++){var k=h[b];k!==null&&(k.lane&=-536870913)}n&=~A}a!==0&&ro(e,a,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function ro(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-gt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function fo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-gt(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function mo(e,t){var n=t&-t;return n=(n&42)!==0?1:r0(n),(n&(e.suspendedLanes|t))!==0?0:n}function r0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function f0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function po(){var e=le.p;return e!==0?e:(e=window.event,e===void 0?32:w2(e.type))}function ho(e,t){var n=le.p;try{return le.p=e,t()}finally{le.p=n}}var ln=Math.random().toString(36).slice(2),Xe="__reactFiber$"+ln,lt="__reactProps$"+ln,Ea="__reactContainer$"+ln,go="__reactEvents$"+ln,cd="__reactListeners$"+ln,od="__reactHandles$"+ln,yo="__reactResources$"+ln,Nl="__reactMarker$"+ln,ji="__reactLoad$"+ln;function Ei(e){delete e[Xe],delete e[lt],delete e[cd],delete e[od]}function aa(e){var t;if(t=e[Xe])return t;for(var n=e.parentNode;n;){if(t=n[Ea]||n[Xe]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=n2(e);e!==null;){if(n=e[Xe])return n;e=n2(e)}return t}e=n,n=e.parentNode}return null}function Ma(e){if(e=e[Xe]||e[Ea]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Tl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Oa(e){var t=e[yo];return t||(t=e[yo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Be(e){e[Nl]=!0}function vo(e){e[ji]=void 0}var ko=new Set,xo={};function la(e,t){Ca(e,t),Ca(e+"Capture",t)}function Ca(e,t){for(xo[e]=t,e=0;e<t.length;e++)ko.add(t[e])}var ud=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bo={},wo={};function rd(e){return s0.call(wo,e)?!0:s0.call(bo,e)?!1:ud.test(e)?wo[e]=!0:(bo[e]=!0,!1)}var de=!1;function So(){var e=de;return de=!1,e}function Mi(e,t,n){if(rd(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Oi(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function sn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function yt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function zo(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function fd(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){n=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function d0(e){if(!e._valueTracker){var t=zo(e)?"checked":"value";e._valueTracker=fd(e,t,""+e[t])}}function Ao(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=zo(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var dd=/[\n"\\]/g;function At(e){return e.replace(dd,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function m0(e,t,n,a,l,i,s,c){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+yt(t)):e.value!==""+yt(t)&&(e.value=""+yt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?p0(e,yt(e.value)):p0(e,yt(t)):n!=null?p0(e,yt(n)):a!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+yt(c):e.removeAttribute("name")}function No(e,t,n,a,l,i,s,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){d0(e);return}n=n!=null?""+yt(n):"",t=t!=null?""+yt(t):n,c||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),d0(e)}function p0(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function _a(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+yt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function To(e,t,n){if(t!=null&&(t=""+yt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+yt(n):""}function jo(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(u(92));if(ea(a)){if(1<a.length)throw Error(u(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=yt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),d0(e)}function Da(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var md=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Eo(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||md.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Mo(e,t,n){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",de=!0);for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&(Eo(e,l,a),de=!0)}else for(var i in t)t.hasOwnProperty(i)&&Eo(e,i,t[i])}function h0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var pd=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),hd=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ci(e){return hd.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Zt(){}var g0=null;function y0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ra=null,Ua=null;function Oo(e){var t=Ma(e);if(t&&(e=t.stateNode)){var n=e[lt]||null;e:switch(e=t.stateNode,t.type){case"input":if(m0(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+At(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[lt]||null;if(!l)throw Error(u(90));m0(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Ao(a)}break e;case"textarea":To(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&_a(e,!!n.multiple,t,!1)}}}var v0=!1;function Co(e,t,n){if(v0)return e(t,n);v0=!0;try{var a=e(t);return a}finally{if(v0=!1,(Ra!==null||Ua!==null)&&(C1(),Ra&&(t=Ra,e=Ua,Ua=Ra=null,Oo(t),e)))for(t=0;t<e.length;t++)Oo(e[t])}}function jl(e,t){var n=e.stateNode;if(n===null)return null;var a=n[lt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var cn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),k0=!1;if(cn)try{var El={};Object.defineProperty(El,"passive",{get:function(){k0=!0}}),window.addEventListener("test",El,El),window.removeEventListener("test",El,El)}catch{k0=!1}var zn=null,x0=null,_i=null;function _o(){if(_i)return _i;var e,t=x0,n=t.length,a,l="value"in zn?zn.value:zn.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var s=n-e;for(a=1;a<=s&&t[n-a]===l[i-a];a++);return _i=l.slice(e,1<a?1-a:void 0)}function Di(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ri(){return!0}function Do(){return!1}function Pe(e){function t(n,a,l,i,s){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ri:Do,this.isPropagationStopped=Do,this}return ne(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ri)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ri)},persist:function(){},isPersistent:Ri}),t}var An={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ui=Pe(An),Ml=ne({},An,{view:0,detail:0}),gd=Pe(Ml),b0,w0,Ol,qi=ne({},Ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:z0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ol&&(Ol&&e.type==="mousemove"?(b0=e.screenX-Ol.screenX,w0=e.screenY-Ol.screenY):w0=b0=0,Ol=e),b0)},movementY:function(e){return"movementY"in e?e.movementY:w0}}),Ro=Pe(qi),yd=ne({},qi,{dataTransfer:0}),vd=Pe(yd),kd=ne({},Ml,{relatedTarget:0}),S0=Pe(kd),xd=ne({},An,{animationName:0,elapsedTime:0,pseudoElement:0}),bd=Pe(xd),wd=ne({},An,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Sd=Pe(wd),zd=ne({},An,{data:0}),Uo=Pe(zd),Ad={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Nd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Td={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Td[e])?!!t[e]:!1}function z0(){return jd}var Ed=ne({},Ml,{key:function(e){if(e.key){var t=Ad[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Di(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Nd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:z0,charCode:function(e){return e.type==="keypress"?Di(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Di(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Md=Pe(Ed),Od=ne({},qi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qo=Pe(Od),Cd=ne({},An,{submitter:0}),_d=Pe(Cd),Dd=ne({},Ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:z0}),Rd=Pe(Dd),Ud=ne({},An,{propertyName:0,elapsedTime:0,pseudoElement:0}),qd=Pe(Ud),Hd=ne({},qi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ld=Pe(Hd),Bd=ne({},An,{newState:0,oldState:0,source:0}),Vd=Pe(Bd),Gd=[9,13,27,32],A0=cn&&"CompositionEvent"in window,Cl=null;cn&&"documentMode"in document&&(Cl=document.documentMode);var Yd=cn&&"TextEvent"in window&&!Cl,Ho=cn&&(!A0||Cl&&8<Cl&&11>=Cl),Lo=" ",Bo=!1;function Vo(e,t){switch(e){case"keyup":return Gd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Go(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var qa=!1;function Zd(e,t){switch(e){case"compositionend":return Go(t);case"keypress":return t.which!==32?null:(Bo=!0,Lo);case"textInput":return e=t.data,e===Lo&&Bo?null:e;default:return null}}function Xd(e,t){if(qa)return e==="compositionend"||!A0&&Vo(e,t)?(e=_o(),_i=x0=zn=null,qa=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ho&&t.locale!=="ko"?null:t.data;default:return null}}var Qd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Qd[e.type]:t==="textarea"}function Zo(e,t,n,a){Ra?Ua?Ua.push(a):Ua=[a]:Ra=a,t=H1(t,"onChange"),0<t.length&&(n=new Ui("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var _l=null,Dl=null;function Kd(e){Cf(e,0)}function Hi(e){var t=Tl(e);if(Ao(t))return e}function Xo(e,t){if(e==="change")return t}var Qo=!1;if(cn){var N0;if(cn){var T0="oninput"in document;if(!T0){var Ko=document.createElement("div");Ko.setAttribute("oninput","return;"),T0=typeof Ko.oninput=="function"}N0=T0}else N0=!1;Qo=N0&&(!document.documentMode||9<document.documentMode)}function Jo(){_l&&(_l.detachEvent("onpropertychange",$o),Dl=_l=null)}function $o(e){if(e.propertyName==="value"&&Hi(Dl)){var t=[];Zo(t,Dl,e,y0(e)),Co(Kd,t)}}function Jd(e,t,n){e==="focusin"?(Jo(),_l=t,Dl=n,_l.attachEvent("onpropertychange",$o)):e==="focusout"&&Jo()}function $d(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Hi(Dl)}function Fd(e,t){if(e==="click")return Hi(t)}function Wd(e,t){if(e==="input"||e==="change")return Hi(t)}function Id(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var vt=typeof Object.is=="function"?Object.is:Id;function Rl(e,t){if(vt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!s0.call(t,l)||!vt(e[l],t[l]))return!1}return!0}function j0(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Fo(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wo(e,t){var n=Fo(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Fo(n)}}function Io(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Io(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Po(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=j0(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=j0(e.document)}return t}function E0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Pd=cn&&"documentMode"in document&&11>=document.documentMode,Ha=null,M0=null,Ul=null,O0=!1;function eu(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;O0||Ha==null||Ha!==j0(a)||(a=Ha,"selectionStart"in a&&E0(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ul&&Rl(Ul,a)||(Ul=a,a=H1(M0,"onSelect"),0<a.length&&(t=new Ui("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Ha)))}function ia(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var La={animationend:ia("Animation","AnimationEnd"),animationiteration:ia("Animation","AnimationIteration"),animationstart:ia("Animation","AnimationStart"),transitionrun:ia("Transition","TransitionRun"),transitionstart:ia("Transition","TransitionStart"),transitioncancel:ia("Transition","TransitionCancel"),transitionend:ia("Transition","TransitionEnd")},C0={},tu={};cn&&(tu=document.createElement("div").style,"AnimationEvent"in window||(delete La.animationend.animation,delete La.animationiteration.animation,delete La.animationstart.animation),"TransitionEvent"in window||delete La.transitionend.transition);function sa(e){if(C0[e])return C0[e];if(!La[e])return e;var t=La[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in tu)return C0[e]=t[n];return e}var nu=sa("animationend"),au=sa("animationiteration"),lu=sa("animationstart"),e5=sa("transitionrun"),t5=sa("transitionstart"),n5=sa("transitioncancel"),iu=sa("transitionend"),su=new Map,_0="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_0.push("scrollEnd");function Rt(e,t){su.set(e,t),la(t,[e])}var a5=0;function on(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Lt.identifierPrefix;var n=a5++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function cu(e){if(e==null||typeof e=="string")return e;var t=null,n=il;if(n!==null)for(var a=0;a<n.length;a++){var l=e[n[a]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function un(e,t){return e=cu(e),t=cu(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Li=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Nt=[],Ba=0,D0=0;function Bi(){for(var e=Ba,t=D0=Ba=0;t<e;){var n=Nt[t];Nt[t++]=null;var a=Nt[t];Nt[t++]=null;var l=Nt[t];Nt[t++]=null;var i=Nt[t];if(Nt[t++]=null,a!==null&&l!==null){var s=a.pending;s===null?l.next=l:(l.next=s.next,s.next=l),a.pending=l}i!==0&&ou(n,l,i)}}function Vi(e,t,n,a){Nt[Ba++]=e,Nt[Ba++]=t,Nt[Ba++]=n,Nt[Ba++]=a,D0|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function R0(e,t,n,a){return Vi(e,t,n,a),Gi(e)}function ca(e,t){return Vi(e,null,null,t),Gi(e)}function ou(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-gt(n),e=i.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),i):null}function Gi(e){if(50<li)throw li=0,O1=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Va={};function l5(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function it(e,t,n,a){return new l5(e,t,n,a)}function U0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function rn(e,t){var n=e.alternate;return n===null?(n=it(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function uu(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Yi(e,t,n,a,l,i){var s=0;if(a=e,typeof a=="function")U0(a)&&(s=1);else if(typeof a=="string")s=C9(e,n,Yt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Vt:return e=it(31,n,t,l),e.elementType=Vt,e.lanes=i,e;case dt:return oa(n.children,l,i,t);case at:s=8,l|=24;break;case nn:return e=it(12,n,t,l|2),e.elementType=nn,e.lanes=i,e;case F:return e=it(13,n,t,l),e.elementType=F,e.lanes=i,e;case W:return e=it(19,n,t,l),e.elementType=W,e.lanes=i,e;case Dt:case mt:return e=l|32,e=it(30,n,t,e),e.elementType=mt,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case fe:s=10;break e;case an:s=9;break e;case H:s=11;break e;case be:s=14;break e;case me:s=16,a=null;break e}s=29,n=Error(u(130,e===null?"null":typeof e,"")),a=null}return t=it(s,n,t,l),t.elementType=e,t.type=a,t.lanes=i,t}function oa(e,t,n,a){return e=it(7,e,a,t),e.lanes=n,e}function q0(e,t,n){return e=it(6,e,null,t),e.lanes=n,e}function ru(e){var t=it(18,null,null,0);return t.stateNode=e,t}function H0(e,t,n){return t=it(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var fu=new WeakMap;function Tt(e,t){if(typeof e=="object"&&e!==null){var n=fu.get(e);return n!==void 0?n:(t={value:e,source:t,stack:lo(t)},fu.set(e,t),t)}return{value:e,source:t,stack:lo(t)}}var Ga=[],Ya=0,Zi=null,ql=0,jt=[],Et=0,Nn=null,Xt=1,Qt="";function fn(e,t){Ga[Ya++]=ql,Ga[Ya++]=Zi,Zi=e,ql=t}function du(e,t,n){jt[Et++]=Xt,jt[Et++]=Qt,jt[Et++]=Nn,Nn=e;var a=Xt;e=Qt;var l=32-gt(a)-1;a&=~(1<<l),n+=1;var i=32-gt(t)+l;if(30<i){var s=l-l%5;i=(a&(1<<s)-1).toString(32),a>>=s,l-=s,Xt=1<<32-gt(t)+l|n<<l|a,Qt=i+e}else Xt=1<<i|n<<l|a,Qt=e}function Xi(e){e.return!==null&&(fn(e,1),du(e,1,0))}function L0(e){for(;e===Zi;)Zi=Ga[--Ya],Ga[Ya]=null,ql=Ga[--Ya],Ga[Ya]=null;for(;e===Nn;)Nn=jt[--Et],jt[Et]=null,Qt=jt[--Et],jt[Et]=null,Xt=jt[--Et],jt[Et]=null}function mu(e,t){jt[Et++]=Xt,jt[Et++]=Qt,jt[Et++]=Nn,Xt=t.id,Qt=t.overflow,Nn=e}var Ve=null,ze=null,ae=!1,Tn=null,Mt=!1,B0=Error(u(519));function jn(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Hl(Tt(t,e)),B0}function pu(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Xe]=e,t[lt]=a,n){case"dialog":se("cancel",t),se("close",t);break;case"iframe":case"object":case"embed":se("load",t);break;case"video":case"audio":for(n=0;n<si.length;n++)se(si[n],t);break;case"source":se("error",t);break;case"img":case"image":case"link":se("error",t),se("load",t);break;case"details":se("toggle",t);break;case"input":se("invalid",t),No(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":se("invalid",t);break;case"textarea":se("invalid",t),jo(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Uf(t.textContent,n)?(a.popover!=null&&(se("beforetoggle",t),se("toggle",t)),a.onScroll!=null&&se("scroll",t),a.onScrollEnd!=null&&se("scrollend",t),a.onClick!=null&&(t.onclick=Zt),t=!0):t=!1,t||jn(e,!0)}function Qi(e){for(Ve=e.return;Ve;)switch(Ve.tag){case 5:case 31:case 13:Mt=!1;return;case 27:case 3:Mt=!0;return;default:Ve=Ve.return}}function Za(e){if(e!==Ve)return!1;if(!ae)return Qi(e),ae=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||gc(e.type,e.memoizedProps)),n=!n),n&&ze&&jn(e),Qi(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));ze=t2(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));ze=t2(e)}else t===27?(t=ze,Zn(e.type)?(e=Ac,Ac=null,ze=e):ze=t):ze=Ve?Ct(e.stateNode.nextSibling):null;return!0}function ua(){ze=Ve=null,ae=!1}function V0(){var e=Tn;return e!==null&&(ot===null?ot=e:ot.push.apply(ot,e),Tn=null),e}function Hl(e){Tn===null?Tn=[e]:Tn.push(e)}var G0=Gt(null),ra=null,dn=null;function En(e,t,n){Se(G0,t._currentValue),t._currentValue=n}function mn(e){e._currentValue=G0.current,Ze(G0)}function Ki(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Y0(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var s=l.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=l;for(var d=0;d<t.length;d++)if(c.context===t[d]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Ki(i.return,n,e),a||(s=null);break e}i=c.next}}else if(l.tag===18){if(s=l.return,s===null)throw Error(u(341));s.lanes|=n,i=s.alternate,i!==null&&(i.lanes|=n),Ki(s,n,e),s=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,s=l.alternate,s!==null&&(s.lanes|=n),Ki(l.return,n,e),s=l.child,s=s!==null?s.sibling:null):s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===e){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}}function fa(e,t,n,a){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var s=l.alternate;if(s===null)throw Error(u(387));if(s=s.memoizedProps,s!==null){var c=l.type;vt(l.pendingProps.value,s.value)||(e!==null?e.push(c):e=[c])}}else if(l===xi.current){if(s=l.alternate,s===null)throw Error(u(387));s.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(hl):e=[hl])}l=l.return}return e!==null&&Y0(t,e,n,a),t.flags|=262144,e!==null}function Ji(e){for(e=e.firstContext;e!==null;){if(!vt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function da(e){ra=e,dn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Qe(e){return hu(ra,e)}function $i(e,t){return ra===null&&da(e),hu(e,t)}function hu(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},dn===null){if(e===null)throw Error(u(308));dn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else dn=dn.next=t;return n}var i5=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},s5=r.unstable_scheduleCallback,c5=r.unstable_NormalPriority,_e={$$typeof:fe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Z0(){return{controller:new i5,data:new Map,refCount:0}}function Ll(e){e.refCount--,e.refCount===0&&s5(c5,function(){e.controller.abort()})}function gu(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var Bl=null;function o5(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Vl=null,X0=0,ma=0,Xa=null;function u5(e,t){if(Vl===null){var n=Vl=[];X0=0,ma=cc(),Xa={status:"pending",value:void 0,then:function(a){n.push(a)}}}return X0++,t.then(yu,yu),t}function yu(){if(--X0===0&&(Bl=null,Vl!==null)){Xa!==null&&(Xa.status="fulfilled");var e=Vl;Vl=null,ma=0,Xa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function r5(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var vu=J.S;J.S=function(e,t){if(ff=pt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&u5(e,t),Bl!==null)for(var n=ul;n!==null;)gu(n,Bl),n=n.next;if(n=e.types,n!==null){for(var a=ul;a!==null;)gu(a,n),a=a.next;if(ma!==0){a=Bl,a===null&&(a=Bl=[]);for(var l=0;l<n.length;l++){var i=n[l];a.indexOf(i)===-1&&a.push(i)}}}vu!==null&&vu(e,t)};var pa=Gt(null);function Q0(){var e=pa.current;return e!==null?e:we.pooledCache}function Fi(e,t){t===null?Se(pa,pa.current):Se(pa,t.pool)}function ku(){var e=Q0();return e===null?null:{parent:_e._currentValue,pool:e}}var Qa=Error(u(460)),K0=Error(u(474)),Wi=Error(u(542)),Ii={then:function(){}};function xu(e){return e=e.status,e==="fulfilled"||e==="rejected"}function bu(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Zt,Zt),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Su(e),e===void 0&&!("reason"in t)?Error(u(600)):e;default:if(typeof t.status=="string")t.then(Zt,Zt);else{if(e=we,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Su(e),e}throw ga=t,Qa}}function ha(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ga=n,Qa):n}}var ga=null;function wu(){if(ga===null)throw Error(u(459));var e=ga;return ga=null,e}function Su(e){if(e===Qa||e===Wi)throw Error(u(483))}var Ka=null,Gl=0;function Pi(e){var t=Gl;return Gl+=1,Ka===null&&(Ka=[]),bu(Ka,e,t)}function Mn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function e1(e,t){throw t.$$typeof===tn?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function zu(e){function t(g,p){if(e){var v=g.deletions;v===null?(g.deletions=[p],g.flags|=16):v.push(p)}}function n(g,p){if(!e)return null;for(;p!==null;)t(g,p),p=p.sibling;return null}function a(g){for(var p=new Map;g!==null;)g.key===null?p.set(g.index,g):p.set(g.key,g),g=g.sibling;return p}function l(g,p){return g=rn(g,p),g.index=0,g.sibling=null,g}function i(g,p,v){return g.index=v,e?(v=g.alternate,v!==null?(v=v.index,v<p?(g.flags|=2,p):v):(g.flags|=134217730,p)):(g.flags|=1048576,p)}function s(g){return e&&g.alternate===null&&(g.flags|=134217730),g}function c(g,p,v,z){return p===null||p.tag!==6?(p=q0(v,g.mode,z),p.return=g,p):(p=l(p,v),p.return=g,p)}function d(g,p,v,z){var B=v.type;return B===dt?(g=b(g,p,v.props.children,z,v.key),Mn(g,v),g):p!==null&&(p.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===me&&ha(B)===p.type)?(p=l(p,v.props),Mn(p,v),p.return=g,p):(p=Yi(v.type,v.key,v.props,null,g.mode,z),Mn(p,v),p.return=g,p)}function y(g,p,v,z){return p===null||p.tag!==4||p.stateNode.containerInfo!==v.containerInfo||p.stateNode.implementation!==v.implementation?(p=H0(v,g.mode,z),p.return=g,p):(p=l(p,v.children||[]),p.return=g,p)}function b(g,p,v,z,B){return p===null||p.tag!==7?(p=oa(v,g.mode,z,B),p.return=g,p):(p=l(p,v),p.return=g,p)}function A(g,p,v){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=q0(""+p,g.mode,v),p.return=g,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Le:return v=Yi(p.type,p.key,p.props,null,g.mode,v),Mn(v,p),v.return=g,v;case ft:return p=H0(p,g.mode,v),p.return=g,p;case me:return p=ha(p),A(g,p,v)}if(ea(p)||q(p))return p=oa(p,g.mode,v,null),p.return=g,p;if(typeof p.then=="function")return A(g,Pi(p),v);if(p.$$typeof===fe)return A(g,$i(g,p),v);e1(g,p)}return null}function h(g,p,v,z){var B=p!==null?p.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return B!==null?null:c(g,p,""+v,z);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Le:return v.key===B?d(g,p,v,z):null;case ft:return v.key===B?y(g,p,v,z):null;case me:return v=ha(v),h(g,p,v,z)}if(ea(v)||q(v))return B!==null?null:b(g,p,v,z,null);if(typeof v.then=="function")return h(g,p,Pi(v),z);if(v.$$typeof===fe)return h(g,p,$i(g,v),z);e1(g,v)}return null}function k(g,p,v,z,B){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return g=g.get(v)||null,c(p,g,""+z,B);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case Le:return g=g.get(z.key===null?v:z.key)||null,d(p,g,z,B);case ft:return g=g.get(z.key===null?v:z.key)||null,y(p,g,z,B);case me:return z=ha(z),k(g,p,v,z,B)}if(ea(z)||q(z))return g=g.get(v)||null,b(p,g,z,B,null);if(typeof z.then=="function")return k(g,p,v,Pi(z),B);if(z.$$typeof===fe)return k(g,p,v,$i(p,z),B);e1(p,z)}return null}function D(g,p,v,z){for(var B=null,oe=null,Q=p,$=p=0,Ue=null;Q!==null&&$<v.length;$++){Q.index>$?(Ue=Q,Q=null):Ue=Q.sibling;var ue=h(g,Q,v[$],z);if(ue===null){Q===null&&(Q=Ue);break}e&&Q&&ue.alternate===null&&t(g,Q),p=i(ue,p,$),oe===null?B=ue:oe.sibling=ue,oe=ue,Q=Ue}if($===v.length)return n(g,Q),ae&&fn(g,$),B;if(Q===null){for(;$<v.length;$++)Q=A(g,v[$],z),Q!==null&&(p=i(Q,p,$),oe===null?B=Q:oe.sibling=Q,oe=Q);return ae&&fn(g,$),B}for(Q=a(Q);$<v.length;$++)Ue=k(Q,g,$,v[$],z),Ue!==null&&(e&&(ue=Ue.alternate,ue!==null&&Q.delete(ue.key===null?$:ue.key)),p=i(Ue,p,$),oe===null?B=Ue:oe.sibling=Ue,oe=Ue);return e&&Q.forEach(function($n){return t(g,$n)}),ae&&fn(g,$),B}function Z(g,p,v,z){if(v==null)throw Error(u(151));for(var B=null,oe=null,Q=p,$=p=0,Ue=null,ue=v.next();Q!==null&&!ue.done;$++,ue=v.next()){Q.index>$?(Ue=Q,Q=null):Ue=Q.sibling;var $n=h(g,Q,ue.value,z);if($n===null){Q===null&&(Q=Ue);break}e&&Q&&$n.alternate===null&&t(g,Q),p=i($n,p,$),oe===null?B=$n:oe.sibling=$n,oe=$n,Q=Ue}if(ue.done)return n(g,Q),ae&&fn(g,$),B;if(Q===null){for(;!ue.done;$++,ue=v.next())ue=A(g,ue.value,z),ue!==null&&(p=i(ue,p,$),oe===null?B=ue:oe.sibling=ue,oe=ue);return ae&&fn(g,$),B}for(Q=a(Q);!ue.done;$++,ue=v.next())ue=k(Q,g,$,ue.value,z),ue!==null&&(e&&(Ue=ue.alternate,Ue!==null&&Q.delete(Ue.key===null?$:Ue.key)),p=i(ue,p,$),oe===null?B=ue:oe.sibling=ue,oe=ue);return e&&Q.forEach(function(Z9){return t(g,Z9)}),ae&&fn(g,$),B}function P(g,p,v,z){if(typeof v=="object"&&v!==null&&v.type===dt&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Le:e:{for(var B=v.key;p!==null;){if(p.key===B){if(B=v.type,B===dt){if(p.tag===7){n(g,p.sibling),z=l(p,v.props.children),Mn(z,v),z.return=g,g=z;break e}}else if(p.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===me&&ha(B)===p.type){n(g,p.sibling),z=l(p,v.props),Mn(z,v),z.return=g,g=z;break e}n(g,p);break}else t(g,p);p=p.sibling}v.type===dt?(z=oa(v.props.children,g.mode,z,v.key),Mn(z,v),z.return=g,g=z):(z=Yi(v.type,v.key,v.props,null,g.mode,z),Mn(z,v),z.return=g,g=z)}return s(g);case ft:e:{for(B=v.key;p!==null;){if(p.key===B)if(p.tag===4&&p.stateNode.containerInfo===v.containerInfo&&p.stateNode.implementation===v.implementation){n(g,p.sibling),z=l(p,v.children||[]),z.return=g,g=z;break e}else{n(g,p);break}else t(g,p);p=p.sibling}z=H0(v,g.mode,z),z.return=g,g=z}return s(g);case me:return v=ha(v),P(g,p,v,z)}if(ea(v))return D(g,p,v,z);if(q(v)){if(B=q(v),typeof B!="function")throw Error(u(150));return v=B.call(v),Z(g,p,v,z)}if(typeof v.then=="function")return P(g,p,Pi(v),z);if(v.$$typeof===fe)return P(g,p,$i(g,v),z);e1(g,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,p!==null&&p.tag===6?(n(g,p.sibling),z=l(p,v),z.return=g,g=z):(n(g,p),z=q0(v,g.mode,z),z.return=g,g=z),s(g)):n(g,p)}return function(g,p,v,z){try{Gl=0;var B=P(g,p,v,z);return Ka=null,B}catch(Q){if(Q===Qa||Q===Wi)throw Q;var oe=it(29,Q,null,g.mode);return oe.lanes=z,oe.return=g,oe}}}var ya=zu(!0),Au=zu(!1),On=!1;function J0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $0(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Cn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _n(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(pe&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=Gi(e),ou(e,null,n),t}return Vi(e,a,t,n),Gi(e)}function Yl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,fo(e,n)}}function F0(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var s={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=s:i=i.next=s,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var W0=!1;function Zl(){if(W0){var e=Xa;if(e!==null)throw e}}function Xl(e,t,n,a){W0=!1;var l=e.updateQueue;On=!1;var i=l.firstBaseUpdate,s=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var d=c,y=d.next;d.next=null,s===null?i=y:s.next=y,s=d;var b=e.alternate;b!==null&&(b=b.updateQueue,c=b.lastBaseUpdate,c!==s&&(c===null?b.firstBaseUpdate=y:c.next=y,b.lastBaseUpdate=d))}if(i!==null){var A=l.baseState;s=0,b=y=d=null,c=i;do{var h=c.lane&-536870913,k=h!==c.lane;if(k?(ce&h)===h:(a&h)===h){h!==0&&h===ma&&(W0=!0),b!==null&&(b=b.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var D=e,Z=c;h=t;var P=n;switch(Z.tag){case 1:if(D=Z.payload,typeof D=="function"){A=D.call(P,A,h);break e}A=D;break e;case 3:D.flags=D.flags&-65537|128;case 0:if(D=Z.payload,h=typeof D=="function"?D.call(P,A,h):D,h==null)break e;A=ne({},A,h);break e;case 2:On=!0}}h=c.callback,h!==null&&(e.flags|=64,k&&(e.flags|=8192),k=l.callbacks,k===null?l.callbacks=[h]:k.push(h))}else k={lane:h,tag:c.tag,payload:c.payload,callback:c.callback,next:null},b===null?(y=b=k,d=A):b=b.next=k,s|=h;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;k=c,c=k.next,k.next=null,l.lastBaseUpdate=k,l.shared.pending=null}}while(!0);b===null&&(d=A),l.baseState=d,l.firstBaseUpdate=y,l.lastBaseUpdate=b,i===null&&(l.shared.lanes=0),Bn|=s,e.lanes=s,e.memoizedState=A}}function Nu(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function Tu(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Nu(n[e],t)}var Dn=Gt(null),t1=Gt(0);function ju(e,t){e=vn,Se(t1,e),Se(Dn,t),vn=e|t.baseLanes}function I0(){Se(t1,vn),Se(Dn,Dn.current)}function P0(){vn=t1.current,Ze(Dn),Ze(t1)}var Ke=Gt(null),We=null;function Rn(e){var t=e.alternate;Se(Je,Je.current&1),Se(Ke,e),We===null&&(t===null||Dn.current!==null||t.memoizedState!==null)&&(We=e)}function es(e){Se(Je,Je.current),Se(Ke,e),We===null&&(We=e)}function Eu(e){e.tag===22?(Se(Je,Je.current),Se(Ke,e),We===null&&(We=e)):Un()}function Un(){Se(Je,Je.current),Se(Ke,Ke.current)}function kt(e){Ze(Ke),We===e&&(We=null),Ze(Je)}var Je=Gt(0);function Ql(e,t){Se(Ke,Ke.current),Se(Je,t)}function ts(e){Ze(Je),Ze(Ke),We===e&&(We=null)}function n1(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Sc(n)||zc(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var pn=0,I=null,xe=null,De=null,a1=!1,Ja=!1,va=!1,l1=0,Kl=0,$a=null,f5=0;function je(){throw Error(u(321))}function ns(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!vt(e[n],t[n]))return!1;return!0}function as(e,t,n,a,l,i){return pn=i,I=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,J.H=e===null||e.memoizedState===null?dr:mr,va=!1,i=n(a,l),va=!1,Ja&&(i=Ou(t,n,a,l)),Mu(e),i}function Mu(e){J.H=f1;var t=xe!==null&&xe.next!==null;if(pn=0,De=xe=I=null,a1=!1,Kl=0,$a=null,t)throw Error(u(300));e===null||Re||(e=e.dependencies,e!==null&&Ji(e)&&(Re=!0))}function Ou(e,t,n,a){I=e;var l=0;do{if(Ja&&($a=null),Kl=0,Ja=!1,25<=l)throw Error(u(301));if(l+=1,De=xe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}J.H=k5,i=t(n,a)}while(Ja);return i}function d5(){var e=J.H,t=e.useState()[0];return t=typeof t.then=="function"?Jl(t):t,e=e.useState()[0],(xe!==null?xe.memoizedState:null)!==e&&(I.flags|=1024),t}function ls(){var e=l1!==0;return l1=0,e}function is(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ss(e){if(a1){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}a1=!1}pn=0,De=xe=I=null,Ja=!1,Kl=l1=0,$a=null}function et(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return De===null?I.memoizedState=De=e:De=De.next=e,De}function Me(){if(xe===null){var e=I.alternate;e=e!==null?e.memoizedState:null}else e=xe.next;var t=De===null?I.memoizedState:De.next;if(t!==null)De=t,xe=e;else{if(e===null)throw I.alternate===null?Error(u(467)):Error(u(310));xe=e,e={memoizedState:xe.memoizedState,baseState:xe.baseState,baseQueue:xe.baseQueue,queue:xe.queue,next:null},De===null?I.memoizedState=De=e:De=De.next=e}return De}function i1(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Jl(e){var t=Kl;return Kl+=1,$a===null&&($a=[]),e=bu($a,e,t),t=I,(De===null?t.memoizedState:De.next)===null&&(t=t.alternate,J.H=t===null||t.memoizedState===null?dr:mr),e}function s1(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Jl(e);if(e.$$typeof===xn)return;if(e.$$typeof===fe)return Qe(e)}throw Error(u(438,String(e)))}function cs(e){var t=null,n=I.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=I.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=i1(),I.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=Pn;return t.index++,n}function hn(e,t){return typeof t=="function"?t(e):t}function c1(e){var t=Me();return os(t,xe,e)}function os(e,t,n){var a=e.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=n;var l=e.baseQueue,i=a.pending;if(i!==null){if(l!==null){var s=l.next;l.next=i.next,i.next=s}t.baseQueue=l=i,a.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var c=s=null,d=null,y=t,b=!1;do{var A=y.lane&-536870913;if(A!==y.lane?(ce&A)===A:(pn&A)===A){var h=y.revertLane;if(h===0)d!==null&&(d=d.next={lane:0,revertLane:0,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null}),A===ma&&(b=!0);else if((pn&h)===h){y=y.next,h===ma&&(b=!0);continue}else A={lane:0,revertLane:y.revertLane,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},d===null?(c=d=A,s=i):d=d.next=A,I.lanes|=h,Bn|=h;A=y.action,va&&n(i,A),i=y.hasEagerState?y.eagerState:n(i,A)}else h={lane:A,revertLane:y.revertLane,gesture:y.gesture,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},d===null?(c=d=h,s=i):d=d.next=h,I.lanes|=A,Bn|=A;y=y.next}while(y!==null&&y!==t);if(d===null?s=i:d.next=c,!vt(i,e.memoizedState)&&(Re=!0,b&&(n=Xa,n!==null)))throw n;e.memoizedState=i,e.baseState=s,e.baseQueue=d,a.lastRenderedState=i}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function us(e){var t=Me(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var s=l=l.next;do i=e(i,s.action),s=s.next;while(s!==l);vt(i,t.memoizedState)||(Re=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function Cu(e,t,n){var a=I,l=Me(),i=ae;if(i){if(n===void 0)throw Error(u(407));n=n()}else n=t();var s=!vt((xe||l).memoizedState,n);if(s&&(l.memoizedState=n,Re=!0),l=l.queue,ds(Ru.bind(null,a,l,e),[e]),e=l.getSnapshot!==t||s||De!==null&&(De.memoizedState.tag&1)!==0,Fa(e?9:8,{destroy:void 0},Du.bind(null,a,l,n,t),null),e){if(a.flags|=2048,we===null)throw Error(u(349));i||(pn&127)!==0||_u(a,t,n)}return n}function _u(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=I.updateQueue,t===null?(t=i1(),I.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Du(e,t,n,a){t.value=n,t.getSnapshot=a,Uu(t)&&qu(e)}function Ru(e,t,n){return n(function(){Uu(t)&&qu(e)})}function Uu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!vt(e,n)}catch{return!0}}function qu(e){var t=ca(e,2);t!==null&&ut(t,e,2)}function rs(e){var t=et();if(typeof e=="function"){var n=e;if(e=n(),va){Sn(!0);try{n()}finally{Sn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hn,lastRenderedState:e},t}function Hu(e,t,n,a){return e.baseState=n,os(e,xe,typeof a=="function"?a:hn)}function m5(e,t,n,a,l){if(r1(e))throw Error(u(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};J.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,Lu(t,i)):(i.next=n.next,t.pending=n.next=i)}}function Lu(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var i=J.T,s={};s.types=i!==null?i.types:null,J.T=s;try{var c=n(l,a),d=J.S;d!==null&&d(s,c),Bu(e,t,c)}catch(y){fs(e,t,y)}finally{i!==null&&s.types!==null&&(i.types=s.types),J.T=i}}else try{i=n(l,a),Bu(e,t,i)}catch(y){fs(e,t,y)}}function Bu(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Vu(e,t,a)},function(a){return fs(e,t,a)}):Vu(e,t,n)}function Vu(e,t,n){t.status="fulfilled",t.value=n,Gu(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Lu(e,n)))}function fs(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Gu(t),t=t.next;while(t!==a)}e.action=null}function Gu(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Yu(e,t){return t}function Zu(e,t){if(ae){var n=we.formState;if(n!==null){e:{var a=I;if(ae){if(ze){t:{for(var l=ze,i=Mt;l.nodeType!==8;){if(!i){l=null;break t}if(l=Ct(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){ze=Ct(l.nextSibling),a=l.data==="F!";break e}}jn(a)}a=!1}a&&(t=n[0])}}return n=et(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yu,lastRenderedState:t},n.queue=a,n=ur.bind(null,I,a),a.dispatch=n,a=rs(!1),i=ys.bind(null,I,!1,a.queue),a=et(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=m5.bind(null,I,l,i,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function Xu(e){var t=Me();return Qu(t,xe,e)}function Qu(e,t,n){if(t=os(e,t,Yu)[0],e=c1(hn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Jl(t)}catch(s){throw s===Qa?Wi:s}else a=t;t=Me();var l=t.queue,i=l.dispatch;return n!==t.memoizedState&&(I.flags|=2048,Fa(9,{destroy:void 0},p5.bind(null,l,n),null)),[a,i,e]}function p5(e,t){e.action=t}function Ku(e){var t=Me(),n=xe;if(n!==null)return Qu(t,n,e);Me(),t=t.memoizedState,n=Me();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Fa(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=I.updateQueue,t===null&&(t=i1(),I.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Ju(){return Me().memoizedState}function o1(e,t,n,a){var l=et();I.flags|=e,l.memoizedState=Fa(1|t,{destroy:void 0},n,a===void 0?null:a)}function u1(e,t,n,a){var l=Me();a=a===void 0?null:a;var i=l.memoizedState.inst;xe!==null&&a!==null&&ns(a,xe.memoizedState.deps)?l.memoizedState=Fa(t,i,n,a):(I.flags|=e,l.memoizedState=Fa(1|t,i,n,a))}function $u(e,t){o1(8390656,8,e,t)}function ds(e,t){u1(2048,8,e,t)}function h5(e){I.flags|=4;var t=I.updateQueue;if(t===null)t=i1(),I.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Fu(e){var t=Me().memoizedState;return h5({ref:t,nextImpl:e}),function(){if((pe&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Wu(e,t){return u1(4,2,e,t)}function Iu(e,t){return u1(4,4,e,t)}function Pu(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function er(e,t,n){n=n!=null?n.concat([e]):null,u1(4,4,Pu.bind(null,t,e),n)}function ms(){}function tr(e,t){var n=Me();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&ns(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function nr(e,t){var n=Me();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&ns(t,a[1]))return a[0];if(a=e(),va){Sn(!0);try{e()}finally{Sn(!1)}}return n.memoizedState=[a,t],a}function ps(e,t,n){return n===void 0||(pn&1073741824)!==0&&(ce&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=mf(),I.lanes|=e,Bn|=e,n)}function ar(e,t,n,a){return vt(n,t)?n:Dn.current!==null?(e=ps(e,n,a),vt(e,t)||(Re=!0),e):(pn&106)===0||(pn&1073741824)!==0&&(ce&261930)===0?(Re=!0,e.memoizedState=n):(e=mf(),I.lanes|=e,Bn|=e,t)}function lr(e,t,n,a,l){var i=le.p;le.p=i!==0&&8>i?i:8;var s=J.T,c={};c.types=s!==null?s.types:null,J.T=c,ys(e,!1,t,n);try{var d=l(),y=J.S;if(y!==null&&y(c,d),d!==null&&typeof d=="object"&&typeof d.then=="function"){var b=r5(d,a);$l(e,t,b,St(e))}else $l(e,t,a,St(e))}catch(A){$l(e,t,{then:function(){},status:"rejected",reason:A},St())}finally{le.p=i,s!==null&&c.types!==null&&(s.types=c.types),J.T=s}}function g5(){}function hs(e,t,n,a){if(e.tag!==5)throw Error(u(476));var l=ir(e).queue;lr(e,l,t,ta,n===null?g5:function(){return sr(e),n(a)})}function ir(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ta,baseState:ta,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hn,lastRenderedState:ta},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function sr(e){var t=ir(e);t.next===null&&(t=e.alternate.memoizedState),$l(e,t.next.queue,{},St())}function gs(){return Qe(hl)}function cr(){return Me().memoizedState}function or(){return Me().memoizedState}function y5(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=St();e=Cn(n);var a=_n(t,e,n);a!==null&&(ut(a,t,n),Yl(a,t,n)),t={cache:Z0()},e.payload=t;return}t=t.return}}function v5(e,t,n){var a=St();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},r1(e)?rr(t,n):(n=R0(e,t,n,a),n!==null&&(ut(n,e,a),fr(n,t,a)))}function ur(e,t,n){var a=St();$l(e,t,n,a)}function $l(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(r1(e))rr(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,c=i(s,n);if(l.hasEagerState=!0,l.eagerState=c,vt(c,s))return Vi(e,t,l,0),we===null&&Bi(),!1}catch{}if(n=R0(e,t,l,a),n!==null)return ut(n,e,a),fr(n,t,a),!0}return!1}function ys(e,t,n,a){if(a={lane:2,revertLane:cc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},r1(e)){if(t)throw Error(u(479))}else t=R0(e,n,a,2),t!==null&&ut(t,e,2)}function r1(e){var t=e.alternate;return e===I||t!==null&&t===I}function rr(e,t){Ja=a1=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function fr(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,fo(e,n)}}var f1={readContext:Qe,use:s1,useCallback:je,useContext:je,useEffect:je,useImperativeHandle:je,useLayoutEffect:je,useInsertionEffect:je,useMemo:je,useReducer:je,useRef:je,useState:je,useDebugValue:je,useDeferredValue:je,useTransition:je,useSyncExternalStore:je,useId:je,useHostTransitionStatus:je,useFormState:je,useActionState:je,useOptimistic:je,useMemoCache:je,useCacheRefresh:je,useEffectEvent:je},dr={readContext:Qe,use:s1,useCallback:function(e,t){return et().memoizedState=[e,t===void 0?null:t],e},useContext:Qe,useEffect:$u,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,o1(4194308,4,Pu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return o1(4194308,4,e,t)},useInsertionEffect:function(e,t){o1(4,2,e,t)},useMemo:function(e,t){var n=et();t=t===void 0?null:t;var a=e();if(va){Sn(!0);try{e()}finally{Sn(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=et();if(n!==void 0){var l=n(t);if(va){Sn(!0);try{n(t)}finally{Sn(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=v5.bind(null,I,e),[a.memoizedState,e]},useRef:function(e){var t=et();return e={current:e},t.memoizedState=e},useState:function(e){e=rs(e);var t=e.queue,n=ur.bind(null,I,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ms,useDeferredValue:function(e,t){var n=et();return ps(n,e,t)},useTransition:function(){var e=rs(!1);return e=lr.bind(null,I,e.queue,!0,!1),et().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=I,l=et();if(ae){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),we===null)throw Error(u(349));(ce&127)!==0||_u(a,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,$u(Ru.bind(null,a,i,e),[e]),a.flags|=2048,Fa(9,{destroy:void 0},Du.bind(null,a,i,n,t),null),n},useId:function(){var e=et(),t=we.identifierPrefix;if(ae){var n=Qt,a=Xt;n=(a&~(1<<32-gt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=l1++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=f5++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:gs,useFormState:Zu,useActionState:Zu,useOptimistic:function(e){var t=et();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ys.bind(null,I,!0,n),n.dispatch=t,[e,t]},useMemoCache:cs,useCacheRefresh:function(){return et().memoizedState=y5.bind(null,I)},useEffectEvent:function(e){var t=et(),n={impl:e};return t.memoizedState=n,function(){if((pe&2)!==0)throw Error(u(440));return n.impl.apply(void 0,arguments)}}},mr={readContext:Qe,use:s1,useCallback:tr,useContext:Qe,useEffect:ds,useImperativeHandle:er,useInsertionEffect:Wu,useLayoutEffect:Iu,useMemo:nr,useReducer:c1,useRef:Ju,useState:function(){return c1(hn)},useDebugValue:ms,useDeferredValue:function(e,t){var n=Me();return ar(n,xe.memoizedState,e,t)},useTransition:function(){var e=c1(hn)[0],t=Me().memoizedState;return[typeof e=="boolean"?e:Jl(e),t]},useSyncExternalStore:Cu,useId:cr,useHostTransitionStatus:gs,useFormState:Xu,useActionState:Xu,useOptimistic:function(e,t){var n=Me();return Hu(n,xe,e,t)},useMemoCache:cs,useCacheRefresh:or,useEffectEvent:Fu},k5={readContext:Qe,use:s1,useCallback:tr,useContext:Qe,useEffect:ds,useImperativeHandle:er,useInsertionEffect:Wu,useLayoutEffect:Iu,useMemo:nr,useReducer:us,useRef:Ju,useState:function(){return us(hn)},useDebugValue:ms,useDeferredValue:function(e,t){var n=Me();return xe===null?ps(n,e,t):ar(n,xe.memoizedState,e,t)},useTransition:function(){var e=us(hn)[0],t=Me().memoizedState;return[typeof e=="boolean"?e:Jl(e),t]},useSyncExternalStore:Cu,useId:cr,useHostTransitionStatus:gs,useFormState:Ku,useActionState:Ku,useOptimistic:function(e,t){var n=Me();return xe!==null?Hu(n,xe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:cs,useCacheRefresh:or,useEffectEvent:Fu};function vs(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:ne({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ks={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=St(),l=Cn(a);l.payload=t,n!=null&&(l.callback=n),t=_n(e,l,a),t!==null&&(ut(t,e,a),Yl(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=St(),l=Cn(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=_n(e,l,a),t!==null&&(ut(t,e,a),Yl(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=St(),a=Cn(n);a.tag=2,t!=null&&(a.callback=t),t=_n(e,a,n),t!==null&&(ut(t,e,n),Yl(t,e,n))}};function pr(e,t,n,a,l,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,s):t.prototype&&t.prototype.isPureReactComponent?!Rl(n,a)||!Rl(l,i):!0}function hr(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&ks.enqueueReplaceState(t,t.state,null)}function ka(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=ne({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function gr(e){Li(e)}function yr(e){console.error(e)}function vr(e){Li(e)}function d1(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function kr(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function xs(e,t,n){return n=Cn(n),n.tag=3,n.payload={element:null},n.callback=function(){d1(e,t)},n}function xr(e){return e=Cn(e),e.tag=3,e}function br(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;e.payload=function(){return l(i)},e.callback=function(){kr(t,n,a)}}var s=n.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){kr(t,n,a),typeof l!="function"&&(Vn===null?Vn=new Set([this]):Vn.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function x5(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&fa(t,n,l,!0),n=Ke.current,n!==null){switch(n.tag){case 31:case 13:case 19:return We===null?_1():n.alternate===null&&Ee===0&&(Ee=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===Ii?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),lc(e,a,l)),!1;case 22:return n.flags|=65536,a===Ii?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),lc(e,a,l)),!1}throw Error(u(435,n.tag))}return lc(e,a,l),_1(),!1}if(ae)return t=Ke.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==B0&&(e=Error(u(422),{cause:a}),Hl(Tt(e,n)))):(a!==B0&&(t=Error(u(423),{cause:a}),Hl(Tt(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=Tt(a,n),l=xs(e.stateNode,a,l),F0(e,l),Ee!==4&&(Ee=2)),!1;var i=Error(u(520),{cause:a});if(i=Tt(i,n),ai===null?ai=[i]:ai.push(i),Ee!==4&&(Ee=2),t===null)return!0;a=Tt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=xs(n.stateNode,a,e),F0(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Vn===null||!Vn.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=xr(l),br(l,e,n,a),F0(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var bs=Error(u(461)),Re=!1;function qe(e,t,n,a){t.child=e===null?Au(t,null,n,a):ya(t,e.child,n,a)}function wr(e,t,n,a,l){n=n.render;var i=t.ref;if("ref"in a){var s={};for(var c in a)c!=="ref"&&(s[c]=a[c])}else s=a;return da(t),a=as(e,t,n,s,i,l),c=ls(),e!==null&&!Re?(is(e,t,l),gn(e,t,l)):(ae&&c&&Xi(t),t.flags|=1,qe(e,t,a,l),t.child)}function Sr(e,t,n,a,l){if(e===null){var i=n.type;return typeof i=="function"&&!U0(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,zr(e,t,i,a,l)):(e=Yi(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Es(e,l)){var s=i.memoizedProps;if(n=n.compare,n=n!==null?n:Rl,n(s,a)&&e.ref===t.ref)return gn(e,t,l)}return t.flags|=1,e=rn(i,a),e.ref=t.ref,e.return=t,t.child=e}function zr(e,t,n,a,l){if(e!==null){var i=e.memoizedProps;if(Rl(i,a)&&e.ref===t.ref)if(Re=!1,t.pendingProps=a=i,Es(e,l))(e.flags&131072)!==0&&(Re=!0);else return t.lanes=e.lanes,gn(e,t,l)}return ws(e,t,n,a,l)}function Ar(e,t,n,a){var l=a.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,t.child=null;return Nr(e,t,i,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Fi(t,i!==null?i.cachePool:null),i!==null?ju(t,i):I0(),Eu(t);else return a=t.lanes=536870912,Nr(e,t,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(Fi(t,i.cachePool),ju(t,i),Un(),t.memoizedState=null):(e!==null&&Fi(t,null),I0(),Un());return qe(e,t,l,n),t.child}function Fl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Nr(e,t,n,a,l){var i=Q0();return i=i===null?null:{parent:_e._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&Fi(t,null),I0(),Eu(t),e!==null&&fa(e,t,a,!0),t.childLanes=l,null}function m1(e,t){return t=p1({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Tr(e,t,n){return ya(t,e.child,null,n),e=m1(t,t.pendingProps),e.flags|=2,kt(t),t.memoizedState=null,e}function b5(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ae){if(a.mode==="hidden")return e=m1(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Fl(null,e);if(es(t),(e=ze)?(e=e2(e,Mt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Nn!==null?{id:Xt,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},n=ru(e),n.return=t,t.child=n,Ve=t,ze=null)):e=null,e===null)throw jn(t);return t.lanes=536870912,null}return m1(t,a)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(es(t),l)if(t.flags&256)t.flags&=-257,t=Tr(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(Re||fa(e,t,n,!1),l=(n&e.childLanes)!==0,Re||l){if(Dn.current===null){if(a=we,a!==null&&(s=mo(a,n),s!==0&&s!==i.retryLane))throw i.retryLane=s,ca(e,s),ut(a,e,s),bs;_1()}t=Tr(e,t,n)}else e=i.treeContext,ze=Ct(s.nextSibling),Ve=t,ae=!0,Tn=null,Mt=!1,e!==null&&mu(t,e),t=m1(t,a),t.flags|=134221824;return t}return e=rn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Wa(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(u(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function ws(e,t,n,a,l){return da(t),n=as(e,t,n,a,void 0,l),a=ls(),e!==null&&!Re?(is(e,t,l),gn(e,t,l)):(ae&&a&&Xi(t),t.flags|=1,qe(e,t,n,l),t.child)}function jr(e,t,n,a,l,i){return da(t),t.updateQueue=null,n=Ou(t,a,n,l),Mu(e),a=ls(),e!==null&&!Re?(is(e,t,i),gn(e,t,i)):(ae&&a&&Xi(t),t.flags|=1,qe(e,t,n,i),t.child)}function Er(e,t,n,a,l){if(da(t),t.stateNode===null){var i=Va,s=n.contextType;typeof s=="object"&&s!==null&&(i=Qe(s)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ks,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},J0(t),s=n.contextType,i.context=typeof s=="object"&&s!==null?Qe(s):Va,i.state=t.memoizedState,s=n.getDerivedStateFromProps,typeof s=="function"&&(vs(t,n,s,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&ks.enqueueReplaceState(i,i.state,null),Xl(t,a,i,l),Zl(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,d=ka(n,c);i.props=d;var y=i.context,b=n.contextType;s=Va,typeof b=="object"&&b!==null&&(s=Qe(b));var A=n.getDerivedStateFromProps;b=typeof A=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,b||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||y!==s)&&hr(t,i,a,s),On=!1;var h=t.memoizedState;i.state=h,Xl(t,a,i,l),Zl(),y=t.memoizedState,c||h!==y||On?(typeof A=="function"&&(vs(t,n,A,a),y=t.memoizedState),(d=On||pr(t,n,d,a,h,y,s))?(b||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=y),i.props=a,i.state=y,i.context=s,a=d):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,$0(e,t),s=t.memoizedProps,b=ka(n,s),i.props=b,A=t.pendingProps,h=i.context,y=n.contextType,d=Va,typeof y=="object"&&y!==null&&(d=Qe(y)),c=n.getDerivedStateFromProps,(y=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==A||h!==d)&&hr(t,i,a,d),On=!1,h=t.memoizedState,i.state=h,Xl(t,a,i,l),Zl();var k=t.memoizedState;s!==A||h!==k||On||e!==null&&e.dependencies!==null&&Ji(e.dependencies)?(typeof c=="function"&&(vs(t,n,c,a),k=t.memoizedState),(b=On||pr(t,n,b,a,h,k,d)||e!==null&&e.dependencies!==null&&Ji(e.dependencies))?(y||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,k,d),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,k,d)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=k),i.props=a,i.state=k,i.context=d,a=b):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,Wa(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=ya(t,e.child,null,l),t.child=ya(t,null,n,l)):qe(e,t,n,l),t.memoizedState=i.state,e=t.child):e=gn(e,t,l),e}function Mr(e,t,n,a){return ua(),t.flags|=256,qe(e,t,n,a),t.child}var Ss={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function zs(e){return{baseLanes:e,cachePool:ku()}}function As(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=wt),e}function Or(e,t,n){var a=t.pendingProps,l=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(Je.current&2)!==0),s&&(l=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(ae){if(l?Rn(t):Un(),(e=ze)?(e=e2(e,Mt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Nn!==null?{id:Xt,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},n=ru(e),n.return=t,t.child=n,Ve=t,ze=null)):e=null,e===null)throw jn(t);return zc(e)?t.lanes=32:t.lanes=536870912,null}return i=a.children,a=a.fallback,l?(Un(),l=t.mode,i=p1({mode:"hidden",children:i},l),a=oa(a,l,n,null),i.return=t,a.return=t,i.sibling=a,t.child=i,a=t.child,a.memoizedState=zs(n),a.childLanes=As(e,s,n),t.memoizedState=Ss,Fl(null,a)):(Rn(t),Ns(t,i))}var c=e.memoizedState;if(c!==null){var d=c.dehydrated;if(d!==null)return w5(e,t,i,s,a,d,c,n)}return l?(Un(),l=a.fallback,i=t.mode,c=e.child,d=c.sibling,a=rn(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,d!==null?l=rn(d,l):(l=oa(l,i,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,Fl(null,a),a=t.child,l=e.child.memoizedState,l===null?l=zs(n):(i=l.cachePool,i!==null?(c=_e._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=ku(),l={baseLanes:l.baseLanes|n,cachePool:i}),a.memoizedState=l,a.childLanes=As(e,s,n),t.memoizedState=Ss,Fl(e.child,a)):(Rn(t),n=e.child,e=n.sibling,n=rn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Ns(e,t){return t=p1({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function p1(e,t){return e=it(22,e,null,t),e.lanes=0,e}function h1(e,t,n){return ya(t,e.child,null,n),e=Ns(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function w5(e,t,n,a,l,i,s,c){if(n)return t.flags&256?(Rn(t),t.flags&=-257,h1(e,t,c)):t.memoizedState!==null?(Un(),t.child=e.child,t.flags|=128,null):(Un(),i=l.fallback,s=t.mode,l=p1({mode:"visible",children:l.children},s),i=oa(i,s,c,null),i.flags|=2,l.return=t,i.return=t,l.sibling=i,t.child=l,ya(t,e.child,null,c),l=t.child,l.memoizedState=zs(c),l.childLanes=As(e,a,c),t.memoizedState=Ss,Fl(null,l));if(Rn(t),zc(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var d=a.dgst;return a=d,a!==""&&(l=Error(u(419)),l.stack="",l.digest=a,Hl({value:l,source:null,stack:null})),h1(e,t,c)}if(Re||fa(e,t,c,!1),a=(c&e.childLanes)!==0,Re||a){if(Dn.current!==null)return h1(e,t,c);if(a=we,a!==null&&(l=mo(a,c),l!==0&&l!==s.retryLane))throw s.retryLane=l,ca(e,l),ut(a,e,l),bs;return Sc(i)||_1(),h1(e,t,c)}return Sc(i)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,ze=Ct(i.nextSibling),Ve=t,ae=!0,Tn=null,Mt=!1,e!==null&&mu(t,e),t=Ns(t,l.children),t.flags|=134221824,t)}function Cr(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Ki(e.return,t,n)}function _r(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&n1(n)===null&&(t=e),e=e.sibling}return t}function g1(e,t,n,a,l,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=a,s.tail=n,s.tailMode=l,s.treeForkCount=i)}function Ts(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function js(e,t,n){var a=t.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var s=Je.current;if(t.flags&128)return Ql(t,s),null;var c=(s&2)!==0;if(c?(s=s&1|2,t.flags|=128):s&=1,Ql(t,s),l==="backwards"&&e!==null?(Ts(e),qe(e,t,a,n),Ts(e)):qe(e,t,a,n),a=ae?ql:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cr(e,n,t);else if(e.tag===19)Cr(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":n=_r(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null,Ts(t)),g1(t,!0,l,null,i,a);break;case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&n1(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}g1(t,!0,n,null,i,a);break;case"together":g1(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=_r(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),g1(t,!1,l,n,i,a)}return t.child}function Dr(e,t,n){var a=t.pendingProps;return En(t,t.type,a.value),qe(e,t,a.children,n),t.child}function gn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Bn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(fa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=rn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=rn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Es(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ji(e)))}function S5(e,t,n){switch(t.tag){case 3:bi(t,t.stateNode.containerInfo),En(t,_e,e.memoizedState.cache),ua();break;case 27:case 5:n0(t);break;case 4:bi(t,t.stateNode.containerInfo);break;case 10:En(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,es(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Rn(t),t.flags|=128,null;a=fa(e,t,n,!1);var l=t.child.childLanes;return a||(n&l)!==0?Or(e,t,n):(Rn(t),e=gn(e,t,n),e!==null?e.sibling:null)}Rn(t);break;case 19:if(t.flags&128)return js(e,t,n);if(l=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(fa(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return js(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Ql(t,Je.current),a)break;return null;case 22:return t.lanes=0,Ar(e,t,n,t.pendingProps);case 24:En(t,_e,e.memoizedState.cache)}return gn(e,t,n)}function Rr(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Re=!0;else{if(!Es(e,n)&&(t.flags&128)===0)return Re=!1,S5(e,t,n);Re=(e.flags&131072)!==0}else Re=!1,ae&&(t.flags&1048576)!==0&&du(t,ql,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=ha(t.elementType),t.type=e,typeof e=="function")U0(e)?(a=ka(e,a),t.tag=1,t=Er(null,t,e,a,n)):(t.tag=0,t=ws(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===H){t.tag=11,t=wr(null,t,e,a,n);break e}else if(l===be){t.tag=14,t=Sr(null,t,e,a,n);break e}else if(l===fe){t.tag=10,t.type=e,t=Dr(null,t,n);break e}}throw t=Ie(e)||e,Error(u(306,t,""))}}return t;case 0:return ws(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=ka(a,t.pendingProps),Er(e,t,a,l,n);case 3:e:{if(bi(t,t.stateNode.containerInfo),e===null)throw Error(u(387));a=t.pendingProps;var i=t.memoizedState;l=i.element,$0(e,t),Xl(t,a,null,n);var s=t.memoizedState;if(a=s.cache,En(t,_e,a),a!==i.cache&&Y0(t,[_e],n,!0),Zl(),a=s.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Mr(e,t,a,n);break e}else if(a!==l){l=Tt(Error(u(424)),t),Hl(l),t=Mr(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,ze=Ct(e.firstChild),Ve=t,ae=!0,Tn=null,Mt=!0,n=Au(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(ua(),a===l){t=gn(e,t,n);break e}qe(e,t,a,n)}t=t.child}return t;case 26:return Wa(e,t),e===null?(n=c2(t.type,null,t.pendingProps,null))?t.memoizedState=n:ae||(t.stateNode=Bf(t.type,t.pendingProps,bn.current,t)):t.memoizedState=c2(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return n0(t),e===null&&ae&&(a=t.stateNode=a2(t.type,t.pendingProps,bn.current),Ve=t,Mt=!0,l=ze,Zn(t.type)?(Ac=l,ze=Ct(a.firstChild)):ze=l),qe(e,t,t.pendingProps.children,n),Wa(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ae&&((l=a=ze)&&(a=y9(a,t.type,t.pendingProps,Mt),a!==null?(t.stateNode=a,Ve=t,ze=Ct(a.firstChild),Mt=!1,l=!0):l=!1),l||jn(t)),n0(t),l=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,a=i.children,gc(l,i)?a=null:s!==null&&gc(l,s)&&(t.flags|=32),t.memoizedState!==null&&(l=as(e,t,d5,null,null,n),hl._currentValue=l),Wa(e,t),qe(e,t,a,n),t.child;case 6:return e===null&&ae&&((e=n=ze)&&(n=v9(n,t.pendingProps,Mt),n!==null?(t.stateNode=n,Ve=t,ze=null,e=!0):e=!1),e||jn(t)),null;case 13:return Or(e,t,n);case 4:return bi(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ya(t,null,a,n):qe(e,t,a,n),t.child;case 11:return wr(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,Wa(e,t),qe(e,t,a,n),t.child;case 8:return qe(e,t,t.pendingProps.children,n),t.child;case 12:return qe(e,t,t.pendingProps.children,n),t.child;case 10:return Dr(e,t,n);case 9:return l=t.type._context,a=t.pendingProps.children,da(t),l=Qe(l),a=a(l),t.flags|=1,qe(e,t,a,n),t.child;case 14:return Sr(e,t,t.type,t.pendingProps,n);case 15:return zr(e,t,t.type,t.pendingProps,n);case 19:return js(e,t,n);case 31:return b5(e,t,n);case 22:return Ar(e,t,n,t.pendingProps);case 24:return da(t),a=Qe(_e),e===null?(l=Q0(),l===null&&(l=we,i=Z0(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),t.memoizedState={parent:a,cache:l},J0(t),En(t,_e,l)):((e.lanes&n)!==0&&($0(e,t),Xl(t,null,null,n),Zl()),l=e.memoizedState,i=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),En(t,_e,a)):(a=i.cache,En(t,_e,a),a!==l.cache&&Y0(t,[_e],n,!0))),qe(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:ae&&Xi(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:Wa(e,t),qe(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function yn(e){e.flags|=4}function Ms(e,t,n,a,l){var i;if((i=(e.mode&32)!==0)&&(i=n===null?f2(t,a):f2(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),i){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(yf())e.flags|=8192;else throw ga=Ii,K0}else e.flags&=-16777217}function Ur(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!d2(t))if(yf())e.flags|=8192;else throw ga=Ii,K0}function y1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?uo():536870912,e.lanes|=t,nl|=t)}function Wl(e,t){if(!ae)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ae(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function z5(e,t,n){var a=t.pendingProps;switch(L0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ae(t),null;case 1:return Ae(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),mn(_e),ja(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Za(t)?yn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,V0())),Ae(t),null;case 26:var l=t.type,i=t.memoizedState;return e===null?(yn(t),i!==null?(Ae(t),Ur(t,i)):(Ae(t),Ms(t,l,null,a,n))):i?i!==e.memoizedState?(yn(t),Ae(t),Ur(t,i)):(Ae(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&yn(t),Ae(t),Ms(t,l,e,a,n)),null;case 27:if(wi(t),n=bn.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&yn(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return Ae(t),t.subtreeFlags&=-33554433,null}e=Yt.current,Za(t)?pu(t):(e=a2(l,a,n),t.stateNode=e,yn(t))}return Ae(t),t.subtreeFlags&=-33554433,null;case 5:if(wi(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&yn(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return Ae(t),t.subtreeFlags&=-33554433,null}if(i=Yt.current,Za(t))pu(t);else{var s=oi(bn.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?s.createElement("select",{is:a.is}):s.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?s.createElement(l,{is:a.is}):s.createElement(l)}}i[Xe]=t,i[lt]=a;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(Fe(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&yn(t)}}return Ae(t),t.subtreeFlags&=-33554433,Ms(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&yn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(u(166));if(e=bn.current,Za(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=Ve,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Xe]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Uf(e.nodeValue,n)),e||jn(t,!0)}else e=oi(e).createTextNode(a),e[Xe]=t,t.stateNode=e}return Ae(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Za(t),n!==null){if(e===null){if(!a)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[Xe]=t}else ua(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ae(t),e=!1}else n=V0(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(kt(t),t):(kt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return Ae(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Za(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(u(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(u(317));l[Xe]=t}else ua(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ae(t),l=!1}else l=V0(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(kt(t),t):(kt(t),null)}return kt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),y1(t,t.updateQueue),Ae(t),null);case 4:return ja(),e===null&&fc(t.stateNode.containerInfo),t.flags|=67108864,Ae(t),null;case 10:return mn(t.type),Ae(t),null;case 19:if(ts(t),a=t.memoizedState,a===null)return Ae(t),null;if(l=(t.flags&128)!==0,i=a.rendering,i===null)if(l)Wl(a,!1);else{if(Ee!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=n1(e),i!==null){for(t.flags|=128,Wl(a,!1),e=i.updateQueue,t.updateQueue=e,y1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)uu(n,e),n=n.sibling;return Ql(t,Je.current&1|2),ae&&fn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&pt()>E1&&(t.flags|=128,l=!0,Wl(a,!1),t.lanes=4194304)}else{if(!l)if(e=n1(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,y1(t,e),Wl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!ae)return Ae(t),null}else 2*pt()-a.renderingStartTime>E1&&n!==536870912&&(t.flags|=128,l=!0,Wl(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(e=a.last,e!==null?e.sibling=i:t.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=pt(),e.sibling=null,i=Je.current,i=l?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||ae?Ql(t,i):(n=i,Se(Ke,t),Se(Je,n),We===null&&(We=t)),ae&&fn(t,a.treeForkCount),e}return Ae(t),null;case 22:case 23:return kt(t),P0(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Ae(t),t.subtreeFlags&6&&(t.flags|=8192)):Ae(t),n=t.updateQueue,n!==null&&y1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Ze(pa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),mn(_e),Ae(t),null;case 25:return null;case 30:return t.flags|=33554432,Ae(t),null}throw Error(u(156,t.tag))}function A5(e,t){switch(L0(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return mn(_e),ja(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return wi(t),null;case 31:if(t.memoizedState!==null){if(kt(t),t.alternate===null)throw Error(u(340));ua()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(kt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));ua()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ts(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ja(),null;case 10:return mn(t.type),null;case 22:case 23:return kt(t),P0(),e!==null&&Ze(pa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return mn(_e),null;case 25:return null;default:return null}}function qr(e,t){switch(L0(t),t.tag){case 3:mn(_e),ja();break;case 26:case 27:case 5:wi(t);break;case 4:ja();break;case 31:t.memoizedState!==null&&kt(t);break;case 13:kt(t);break;case 19:ts(t);break;case 10:mn(t.type);break;case 22:case 23:kt(t),P0(),e!==null&&Ze(pa);break;case 24:mn(_e)}}function Il(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var i=n.create,s=n.inst;a=i(),s.destroy=a}n=n.next}while(n!==l)}}catch(c){ye(t,t.return,c)}}function qn(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&e)===e){var s=a.inst,c=s.destroy;if(c!==void 0){s.destroy=void 0,l=t;var d=n,y=c;try{y()}catch(b){ye(l,d,b)}}}a=a.next}while(a!==i)}}catch(b){ye(t,t.return,b)}}function Hr(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Tu(t,n)}catch(a){ye(e,e.return,a)}}}function Lr(e,t,n){n.props=ka(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){ye(e,t,a)}}function Kt(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,i=on(e.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=Kf(i)),a=l.ref;break;case 7:if(e.stateNode===null){var s=new zt(e);j(e.child,!1,h9,s,void 0,void 0),e.stateNode=s}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(c){ye(e,t,c)}}function $e(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){ye(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){ye(e,t,l)}else n.current=null}function v1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Pf(e.stateNode,t[n])}function Br(e){for(var t=e.return;t!==null&&(Cs(t)&&Pf(e.stateNode,t.stateNode),!Os(t));)t=t.return}function Pl(e){for(var t=e.return;t!==null&&(Cs(t)&&g9(e.stateNode,t.stateNode),!Os(t));)t=t.return}function Os(e){return e.tag===5||e.tag===3||e.tag===27}function Cs(e){return e&&e.tag===7&&e.stateNode!==null}function _s(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){ye(e,e.return,l)}}function Ds(e,t,n){try{var a=e.stateNode;W5(a,e.type,n,t),a[lt]=t}catch(l){ye(e,e.return,l)}}function Vr(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zn(e.type)||e.tag===4}function Rs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Vr(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Us(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(l),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Zt)),v1(e,a),de=!0;else if(l!==4&&(l===27&&(v1(e,a),a=null,Zn(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Us(e,t,n,a),e=e.sibling;e!==null;)Us(e,t,n,a),e=e.sibling}function k1(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?n.insertBefore(l,t):n.appendChild(l),v1(e,a),de=!0;else if(l!==4&&(l===27&&(v1(e,a),a=null,Zn(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(k1(e,t,n,a),e=e.sibling;e!==null;)k1(e,t,n,a),e=e.sibling}function Gr(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Fe(t,a,n),t[Xe]=e,t[lt]=n}catch(i){ye(e,e.return,i)}}var x1=!1,xt=null;function Yr(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(x1=!0)}var Jt=null;function Zr(){var e=Jt;return Jt=null,e}var st=0;function Ia(e,t,n,a,l){return st=0,Xr(e.child,t,n,a,l)}function Xr(e,t,n,a,l){for(var i=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(a!==null){var c=kc(s);a.push(c),c.view&&(i=!0)}else i||kc(s).view&&(i=!0);x1=!0,Xf(s,st===0?t:t+"_"+st,n),st++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||Xr(e.child,t,n,a,l)&&(i=!0));e=e.sibling}return i}function $t(e,t){for(;e!==null;)e.tag===5?Qf(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||$t(e.child,t)),e=e.sibling}function b1(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(b1(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(u(544));var n=t.name;t=un(t.default,t.share),t!=="none"&&(Ia(e,n,t,null,!1)||$t(e.child,!1))}e=e.sibling}}function qs(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,l=on(a,n),i=un(a.default,n.paired?a.share:a.enter);i!=="none"?Ia(e,l,i,null,!1)?(b1(e),n.paired||t||sl(e,a.onEnter)):$t(e.child,!1):b1(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)qs(e,t),e=e.sibling;else b1(e)}function Hs(e){if(xt!==null&&xt.size!==0){var t=xt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=t.get(a);if(l!==void 0){var i=un(n.default,n.share);if(i!=="none"&&(Ia(e,a,i,null,!1)?(i=e.stateNode,l.paired=i,i.paired=l,sl(e,n.onShare)):$t(e.child,!1)),t.delete(a),t.size===0)break}}}Hs(e)}e=e.sibling}}}function Ls(e){if(e.tag===30){var t=e.memoizedProps,n=on(t,e.stateNode),a=xt!==null?xt.get(n):void 0,l=un(t.default,a!==void 0?t.share:t.exit);l!=="none"&&(Ia(e,n,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,xt.delete(n),sl(e,t.onShare)):sl(e,t.onExit):$t(e.child,!1)),xt!==null&&Hs(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ls(e),e=e.sibling;else xt!==null&&Hs(e)}function Qr(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=on(t,e.stateNode);t=un(t.default,t.update),e.flags&=-5,t!=="none"&&Ia(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Qr(e);e=e.sibling}}function Bs(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,$t(e.child,!1))}Bs(e)}e=e.sibling}}function w1(e){if(e.tag===30)e.stateNode.paired=null,$t(e.child,!1),Bs(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)w1(e),e=e.sibling;else Bs(e)}function Kr(e){for(e=e.child;e!==null;)e.tag===30?$t(e.child,!1):(e.subtreeFlags&33554432)!==0&&Kr(e),e=e.sibling}function Vs(e,t,n,a,l,i,s){for(var c=!1;t!==null;){if(t.tag===5){var d=t.stateNode;if(i!==null&&st<i.length){var y=i[st],b=kc(d);(y.view||b.view)&&(c=!0);var A;if(A=(e.flags&4)===0)if(b.clip)A=!0;else{A=y.rect;var h=b.rect;A=A.y!==h.y||A.x!==h.x||A.height!==h.height||A.width!==h.width}A&&(e.flags|=4),b.abs?b=!y.abs:(y=y.rect,b=b.rect,b=y.height!==b.height||y.width!==b.width),b&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Xf(d,st===0?n:n+"_"+st,l),c&&(e.flags&4)!==0||(Jt===null&&(Jt=[]),Jt.push(d,st===0?a:a+"_"+st,t.memoizedProps)),st++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:Vs(e,t.child,n,a,l,i,s)&&(c=!0));t=t.sibling}return c}function Jr(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,l=on(n,a),i=un(n.default,n.update),s;s=e.memoizedState,e.memoizedState=null,a=e;var c=e.child;st=0,l=Vs(a,c,l,l,i,s,!1),(e.flags&4)!==0&&l&&sl(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Jr(e);e=e.sibling}}var Ge=!1,he=!1,Ft=!1,Gs=!1,$r=typeof WeakSet=="function"?WeakSet:Set,Ye=null,Wt=!1,ei=!1,S1=!1,Ys=!1;function N5(e,t,n){if(e=e.containerInfo,pc=gl,e=Po(e),E0(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var i=l.anchorOffset,s=l.focusNode;l=l.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var c=0,d=-1,y=-1,b=0,A=0,h=e,k=null;t:for(;;){for(var D;h!==a||i!==0&&h.nodeType!==3||(d=c+i),h!==s||l!==0&&h.nodeType!==3||(y=c+l),h.nodeType===3&&(c+=h.nodeValue.length),(D=h.firstChild)!==null;)k=h,h=D;for(;;){if(h===e)break t;if(k===a&&++b===i&&(d=c),k===s&&++A===l&&(y=c),(D=h.nextSibling)!==null)break;h=k,k=h.parentNode}h=D}a=d===-1||y===-1?null:{start:d,end:y}}else a=null}a=a||{start:0,end:0}}else a=null;for(hc={focusedElem:e,selectionRange:a},gl=!1,n=(n&335544064)===n,Ye=t,t=n?9270:1024;Ye!==null;){if(e=Ye,n&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)n&&Ls(a[i]);if(e.alternate===null&&(e.flags&2)!==0)n&&Yr(e),z1(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Ls(a),z1(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Yr(e),z1(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,Ye=a):(n&&Qr(e),z1(n))}}xt=null}function z1(e){for(;Ye!==null;){var t=Ye,n=e,a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var i=t.stateNode;try{var s=ka(t.type,l);n=i.getSnapshotBeforeUpdate(s,a),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){ye(t,t.return,c)}}break;case 3:if((l&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)wc(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":wc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=on(a.memoizedProps,a.stateNode),l=t.memoizedProps,l=un(l.default,l.update),l!=="none"&&Ia(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(u(163))}if(a=t.sibling,a!==null){a.return=t.return,Ye=a;break}Ye=t.return}}function Fr(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:It(e,n),a&4&&Il(5,n);break;case 1:if(It(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(s){ye(n,n.return,s)}else{var l=ka(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){ye(n,n.return,s)}}a&64&&Hr(n),a&512&&Kt(n,n.return);break;case 3:if(It(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Tu(e,t)}catch(s){ye(n,n.return,s)}}break;case 27:t===null&&a&4&&Gr(n);case 26:case 5:It(e,n),t===null&&a&4&&_s(n),a&512&&Kt(n,n.return);break;case 12:It(e,n);break;case 31:It(e,n),a&4&&ef(e,n);break;case 13:It(e,n),a&4&&tf(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=H5.bind(null,n),k9(e,n))));break;case 22:if(a=n.memoizedState!==null||Ge,!a){var i=t!==null&&t.memoizedState!==null||he;t=Ge,l=he,Ge=a,(he=i)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Ht(e,n,a)):It(e,n),Ge=t,he=l}break;case 30:It(e,n),a&512&&Kt(n,n.return);break;case 7:a&512&&Kt(n,n.return);default:It(e,n)}}function Zs(e,t){for(e=e.child;e!==null;)Wr(e,t),e=e.sibling}function Wr(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,i=e.memoizedProps.style,s=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(d){ye(e,e.return,d)}Xs(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,de=!0}catch(d){ye(e,e.return,d)}break;case 18:try{var c=e.stateNode;t?Zf(c,!0):Zf(e.stateNode,!1)}catch(d){ye(e,e.return,d)}break;case 22:case 23:e.memoizedState===null&&Zs(e,t);break;default:Zs(e,t)}}function Xs(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:Wr(n,a);break e;case 22:n.memoizedState===null&&Xs(n,a);break e;default:Xs(n,a)}}e=e.sibling}}function Ir(e){var t=e.alternate;t!==null&&(e.alternate=null,Ir(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ei(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ne=null,ct=!1;function Ut(e,t,n){for(n=n.child;n!==null;)Pr(e,t,n),n=n.sibling}function Pr(e,t,n){if(ht&&typeof ht.onCommitFiberUnmount=="function")try{ht.onCommitFiberUnmount(Sl,n)}catch{}switch(n.tag){case 26:he||$e(n,t),Ut(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!he&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:he||$e(n,t),Pl(n);var a=Ne,l=ct;Zn(n.type)&&(Ne=n.stateNode,ct=!1),Ut(e,t,n),l2(n.stateNode,n.type,n.memoizedProps),Ne=a,ct=l;break;case 5:he||$e(n,t),Pl(n);case 6:if(n.tag===6&&Pl(n),a=Ne,l=ct,Ne=null,Ut(e,t,n),Ne=a,ct=l,Ne!==null)if(ct)try{(Ne.nodeType===9?Ne.body:Ne.nodeName==="HTML"?Ne.ownerDocument.body:Ne).removeChild(n.stateNode),de=!0}catch(i){ye(n,t,i)}else try{Ne.removeChild(n.stateNode),de=!0}catch(i){ye(n,t,i)}break;case 18:Ne!==null&&(ct?(e=Ne,Yf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),yl(e)):Yf(Ne,n.stateNode));break;case 4:a=Ne,l=ct,Ne=n.stateNode.containerInfo,ct=!0,Ut(e,t,n),Ne=a,ct=l;break;case 0:case 11:case 14:case 15:qn(2,n,t),he||qn(4,n,t),Ut(e,t,n);break;case 1:he||($e(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Lr(n,t,a)),Ut(e,t,n);break;case 21:Ut(e,t,n);break;case 22:he=(a=he)||n.memoizedState!==null,Ut(e,t,n),he=a;break;case 30:$e(n,t),Ut(e,t,n);break;case 7:he||$e(n,t),Ut(e,t,n);break;default:Ut(e,t,n)}}function ef(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{yl(e)}catch(n){ye(t,t.return,n)}}}function tf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{yl(e)}catch(n){ye(t,t.return,n)}}function T5(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new $r),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new $r),t;default:throw Error(u(435,e.tag))}}function A1(e,t){var n=T5(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=L5.bind(null,e,a);a.then(l,l)}})}function tt(e,t,n){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l],s=e,c=t,d=c;e:for(;d!==null;){switch(d.tag){case 27:if(Zn(d.type)){Ne=d.stateNode,ct=!1;break e}break;case 5:Ne=d.stateNode,ct=!1;break e;case 3:case 4:Ne=d.stateNode.containerInfo,ct=!0;break e}d=d.return}if(Ne===null)throw Error(u(160));Pr(s,c,i),Ne=null,ct=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)nf(t,e,n),t=t.sibling}var qt=null;function nf(e,t,n){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var s=a[i];s.ref.impl=s.nextImpl}tt(t,e,n),nt(e),l&4&&(qn(3,e,e.return),Il(3,e),qn(5,e,e.return));break;case 1:tt(t,e,n),nt(e),l&512&&(he||a===null||$e(a,a.return)),l&64&&Ge&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(i=qt,tt(t,e,n),nt(e),l&512&&(he||a===null||$e(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(Ge)e.stateNode=Bf(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,l=i.ownerDocument||i;t:switch(t){case"title":a=l.getElementsByTagName("title")[0],(!a||a[Nl]||a[Xe]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector("head > title"))),Fe(a,t,n),a[Xe]=e,Be(a),t=a;break e;case"link":if(i=r2("link","href",l).get(t+(n.href||""))){for(s=0;s<i.length;s++)if(a=i[s],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(s,1);break t}}a=l.createElement(t),Fe(a,t,n),l.head.appendChild(a);break;case"meta":if(i=r2("meta","content",l).get(t+(n.content||""))){for(s=0;s<i.length;s++)if(a=i[s],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(s,1);break t}}a=l.createElement(t),Fe(a,t,n),l.head.appendChild(a);break;default:throw Error(u(468,t))}a[Xe]=e,Be(a),t=a}e.stateNode=t}else Ge||Ec(i,e.type,e.stateNode);else e.stateNode=u2(i,n,e.memoizedProps);else l!==n?(l===null?(t=a.stateNode,t===null||he||t.parentNode.removeChild(t)):l.count--,n===null?Ge||Ec(i,e.type,e.stateNode):u2(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Ds(e,e.memoizedProps,a.memoizedProps);break;case 27:tt(t,e,n),nt(e),l&512&&(he||a===null||$e(a,a.return)),a!==null&&l&4&&Ds(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=Ft,Ft=!1,tt(t,e,n),Ft=i,nt(e),l&512&&(he||a===null||$e(a,a.return)),e.flags&32){t=e.stateNode;try{Da(t,""),de=!0}catch(b){ye(e,e.return,b)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,Ds(e,t,a!==null?a.memoizedProps:t)),l&1024&&(Gs=!0);break;case 6:if(tt(t,e,n),nt(e),l&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,de=!0}catch(b){ye(e,e.return,b)}}break;case 3:if(de=!1,B1=null,i=qt,qt=ui(t.containerInfo),tt(t,e,n),qt=i,nt(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{yl(t.containerInfo)}catch(b){ye(e,e.return,b)}Gs&&(Gs=!1,af(e)),de=!1;break;case 4:l=Ft,Ft=Ge,a=So(),i=qt,qt=ui(e.stateNode.containerInfo),tt(t,e,n),nt(e),qt=i,de&&ei&&(S1=!0),de=a,Ft=l;break;case 12:tt(t,e,n),nt(e);break;case 31:tt(t,e,n),nt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,A1(e,t)));break;case 13:tt(t,e,n),nt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(j1=pt()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,A1(e,t)));break;case 22:i=e.memoizedState!==null,s=a!==null&&a.memoizedState!==null;var c=Ge,d=he,y=Ft;Ge=c||i,Ft=y||i,he=d||s,tt(t,e,n),he=d,Ft=y,Ge=c,nt(e),l&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||a===null||s||Ge||he||(t=s||he,n=Ge,a=he,Ge=i||Ge,he=t,Hn(e,2),Ge=n,he=a),!i&&Ft||Zs(e,i)),l&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,A1(e,n))));break;case 19:tt(t,e,n),nt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,A1(e,t)));break;case 30:l&512&&(he||a===null||$e(a,a.return)),l=So(),i=ei,s=(n&335544064)===n,c=e.memoizedProps,ei=s&&un(c.default,c.update)!=="none",tt(t,e,n),nt(e),s&&a!==null&&de&&(e.flags|=4),ei=i,de=l;break;case 21:break;case 7:l&512&&(he||a===null||$e(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:tt(t,e,n),nt(e)}}function nt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Vr(a)){n=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(Cs(l)){var i=l.stateNode;a===null?a=[i]:a.push(i)}if(Os(l))break;l=l.return}var s=a;if(n==null)throw Error(u(160));switch(n.tag){case 27:var c=n.stateNode,d=Rs(e);k1(e,d,c,s);break;case 5:var y=n.stateNode;n.flags&32&&(Da(y,""),n.flags&=-33);var b=Rs(e);k1(e,b,y,s);break;case 3:case 4:var A=n.stateNode.containerInfo,h=Rs(e);Us(e,h,A,s);break;default:throw Error(u(161))}}catch(k){ye(e,e.return,k)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function af(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;af(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gl=!0,t.reset(),gl=!1),e=e.sibling}}function Pa(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)lf(t,e),t=t.sibling;else Jr(t)}function lf(e,t){var n=e.alternate;if(n===null)qs(e,!1);else switch(e.tag){case 3:if(Ys=Wt=!1,Zr(),Pa(t,e),!Wt&&!S1){if(e=Jt,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var l=e[a+1];Qf(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ys=!0}Jt=null;break;case 5:Pa(t,e);break;case 4:a=Wt,Wt=!1,Pa(t,e),Wt&&(S1=!0),Wt=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?qs(e,!1):Pa(t,e));break;case 30:a=Wt,l=Zr(),Wt=!1,Pa(t,e),Wt&&(e.flags|=4);var i=e.memoizedProps,s=e.stateNode;t=on(i,s),s=on(n.memoizedProps,s);var c=un(i.default,i.update);c==="none"?t=!1:(i=n.memoizedState,n.memoizedState=null,n=e.child,st=0,t=Vs(e,n,t,s,c,i,!0),st!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(sl(e,e.memoizedProps.onUpdate),Jt=l):l!==null&&(l.push.apply(l,Jt),Jt=l),Wt=(e.flags&32)!==0?!0:a;break;default:Pa(t,e)}}function It(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Fr(e,t.alternate,t),t=t.sibling}function Hn(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:qn(4,n,n.return),Hn(n,a);break;case 1:$e(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&Lr(n,n.return,l),Hn(n,a);break;case 27:(a&2)!==0&&l2(n.stateNode,n.type,n.memoizedProps);case 5:$e(n,n.return),n.tag!==5&&n.tag!==27||Pl(n),Hn(n,a);break;case 6:Pl(n);break;case 26:$e(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||he||l.parentNode.removeChild(l),Hn(n,a);break;case 22:n.memoizedState===null&&Hn(n,a);break;case 30:$e(n,n.return),Hn(n,a);break;case 7:$e(n,n.return);default:Hn(n,a)}e=e.sibling}}function Ht(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,l=e,i=t,s=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:Ht(l,i,n),Il(4,i);break;case 1:if(Ht(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(b){ye(a,a.return,b)}if(a=i,l=a.updateQueue,l!==null){var d=a.stateNode;try{var y=l.shared.hiddenCallbacks;if(y!==null)for(l.shared.hiddenCallbacks=null,l=0;l<y.length;l++)Nu(y[l],d)}catch(b){ye(a,a.return,b)}}c&&s&64&&Hr(i),Kt(i,i.return);break;case 27:(n&2)!==0&&Gr(i);case 5:i.tag!==5&&i.tag!==27||Br(i),Ht(l,i,n),c&&a===null&&s&4&&_s(i),Kt(i,i.return);break;case 6:Br(i);break;case 26:d=i.stateNode,i.memoizedState!==null||d===null||Ge||Ec(ui(d.ownerDocument),i.type,d),Ht(l,i,n),c&&a===null&&s&4&&_s(i),Kt(i,i.return);break;case 12:Ht(l,i,n);break;case 31:Ht(l,i,n),c&&s&4&&ef(l,i);break;case 13:Ht(l,i,n),c&&s&4&&tf(l,i);break;case 22:i.memoizedState===null&&Ht(l,i,n),Kt(i,i.return);break;case 30:Ht(l,i,n),Kt(i,i.return);break;case 7:Kt(i,i.return);default:Ht(l,i,n)}t=t.sibling}}function Qs(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ll(n))}function Ks(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ll(e))}function Ot(e,t,n,a){var l=(n&335544064)===n;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)sf(e,t,n,a),t=t.sibling;else l&&Kr(t)}function sf(e,t,n,a){var l=(n&335544064)===n;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&w1(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Ot(e,t,n,a),i&2048&&Il(9,t);break;case 1:Ot(e,t,n,a);break;case 3:Ot(e,t,n,a),l&&Ys&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&Ll(i)));break;case 12:if(i&2048){Ot(e,t,n,a),i=t.stateNode;try{var s=t.memoizedProps,c=s.id,d=s.onPostCommit;typeof d=="function"&&d(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(y){ye(t,t.return,y)}}else Ot(e,t,n,a);break;case 31:Ot(e,t,n,a);break;case 13:Ot(e,t,n,a);break;case 23:break;case 22:s=t.stateNode,c=t.alternate,t.memoizedState!==null?(l&&c!==null&&c.memoizedState===null&&w1(c),s._visibility&2?Ot(e,t,n,a):ti(e,t)):(l&&c!==null&&c.memoizedState!==null&&w1(t),s._visibility&2?Ot(e,t,n,a):(s._visibility|=2,el(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Qs(c,t);break;case 24:Ot(e,t,n,a),i&2048&&Ks(t.alternate,t);break;case 30:l&&(i=t.alternate,i!==null&&($t(i.child,!0),$t(t.child,!0))),Ot(e,t,n,a);break;default:Ot(e,t,n,a)}}function el(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,s=t,c=n,d=a,y=s.flags;switch(s.tag){case 0:case 11:case 15:el(i,s,c,d,l),Il(8,s);break;case 23:break;case 22:var b=s.stateNode;s.memoizedState!==null?b._visibility&2?el(i,s,c,d,l):ti(i,s):(b._visibility|=2,el(i,s,c,d,l)),l&&y&2048&&Qs(s.alternate,s);break;case 24:el(i,s,c,d,l),l&&y&2048&&Ks(s.alternate,s);break;default:el(i,s,c,d,l)}t=t.sibling}}function ti(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:ti(n,a),l&2048&&Qs(a.alternate,a);break;case 24:ti(n,a),l&2048&&Ks(a.alternate,a);break;default:ti(n,a)}t=t.sibling}}var xa=8192;function ba(e,t,n){if(e.subtreeFlags&xa)for(e=e.child;e!==null;)cf(e,t,n),e=e.sibling}function cf(e,t,n){switch(e.tag){case 26:ba(e,t,n),e.flags&xa&&(e.memoizedState!==null?_9(n,qt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&p2(n,e)));break;case 5:ba(e,t,n),e.flags&xa&&(e=e.stateNode,(t&335544128)===t&&p2(n,e));break;case 3:case 4:var a=qt;qt=ui(e.stateNode.containerInfo),ba(e,t,n),qt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=xa,xa=16777216,ba(e,t,n),xa=a):ba(e,t,n));break;case 30:if((e.flags&xa)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,xt===null&&(xt=new Map),xt.set(a,l)}ba(e,t,n);break;default:ba(e,t,n)}}function of(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ni(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Ye=a,rf(a,e)}of(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)uf(e),e=e.sibling}function uf(e){switch(e.tag){case 0:case 11:case 15:ni(e),e.flags&2048&&qn(9,e,e.return);break;case 3:ni(e);break;case 12:ni(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,N1(e)):ni(e);break;default:ni(e)}}function N1(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Ye=a,rf(a,e)}of(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:qn(8,t,t.return),N1(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,N1(t));break;default:N1(t)}e=e.sibling}}function rf(e,t){for(;Ye!==null;){var n=Ye;switch(n.tag){case 0:case 11:case 15:qn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ll(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Ye=a;else e:for(n=e;Ye!==null;){a=Ye;var l=a.sibling,i=a.return;if(Ir(a),a===n){Ye=null;break e}if(l!==null){l.return=i,Ye=l;break e}Ye=i}}}var j5={getCacheForType:function(e){var t=Qe(_e),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Qe(_e).controller.signal}},E5=typeof WeakMap=="function"?WeakMap:Map,pe=0,we=null,ie=null,ce=0,ge=0,bt=null,Ln=!1,tl=!1,Js=!1,vn=0,Ee=0,Bn=0,wa=0,T1=0,wt=0,nl=0,ai=null,ot=null,$s=!1,j1=0,ff=0,E1=1/0,M1=null,Vn=null,Te=0,Lt=null,Sa=null,Pt=0,Fs=0,Ws=null,df=null,al=null,ll=null,il=null,li=0,O1=null;function St(){return(pe&2)!==0&&ce!==0?ce&-ce:J.T!==null?cc():po()}function mf(){if(wt===0)if((ce&536870912)===0||ae){var e=Ai;Ai<<=1,(Ai&3932160)===0&&(Ai=262144),wt=e}else wt=536870912;return e=Ke.current,e!==null&&(e.flags|=32),wt}function sl(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=Kf(on(e.memoizedProps,n))),ll===null&&(ll=[]),ll.push(t.bind(null,a))}}function ut(e,t,n){(e===we&&(ge===2||ge===9)||e.cancelPendingCommit!==null)&&(cl(e,0),Gn(e,ce,wt,!1)),Al(e,n),((pe&2)===0||e!==we)&&(e===we&&((pe&2)===0&&(wa|=n),Ee===4&&Gn(e,ce,wt,!1)),en(e))}function pf(e,t,n){if((pe&6)!==0)throw Error(u(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||zl(e,t),l=a?C5(e,t):Ps(e,t,!0),i=a;do{if(l===0){tl&&!a&&Gn(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!M5(n)){l=Ps(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var c=e;l=ai;var d=c.current.memoizedState.isDehydrated;if(d&&(cl(c,s).flags|=256),s=Ps(c,s,!1),s!==2&&s!==6){if(Js&&!d){c.errorRecoveryDisabledLanes|=i,wa|=i,l=4;break e}i=ot,ot=l,i!==null&&(ot===null?ot=i:ot.push.apply(ot,i))}l=s}if(i=!1,l!==2)continue}}if(l===1){cl(e,0),Gn(e,t,0,!0);break}e:{switch(a=e,i=l,i){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Gn(a,t,wt,!Ln);break e;case 2:ot=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(l=j1+300-pt(),10<l)){if(Gn(a,t,wt,!Ln),Ti(a,0,!0)!==0)break e;Pt=t,a.timeoutHandle=vc(hf.bind(null,a,n,ot,M1,$s,t,wt,wa,nl,Ln,i,"Throttled",-0,0),l);break e}hf(a,n,ot,M1,$s,t,wt,wa,nl,Ln,i,null,-0,0)}}break}while(!0);en(e)}function hf(e,t,n,a,l,i,s,c,d,y,b,A,h,k){e.timeoutHandle=-1;var D=t.subtreeFlags,Z=(i&335544064)===i;if(A=null,(Z||D&8192||(D&16785408)===16785408)&&(A={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zt},xt=null,cf(t,i,A),Z&&(D=A,Z=e.containerInfo,Z=(Z.nodeType===9?Z:Z.ownerDocument).__reactViewTransition,Z!=null&&(D.count++,D.waitingForViewTransition=!0,D=di.bind(D),Z.finished.then(D,D))),D=(i&62914560)===i?j1-pt():(i&4194048)===i?ff-pt():0,D=D9(A,D),D!==null)){Pt=i,e.cancelPendingCommit=D(Sf.bind(null,e,t,i,n,a,l,s,c,d,y,b,A,null,h,k)),Gn(e,i,s,!y);return}Sf(e,t,i,n,a,l,s,c,d,y,b,A)}function M5(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!vt(i(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Gn(e,t,n,a){t=oo(e,t),t&=~T1,t&=~wa,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var i=31-gt(l),s=1<<i;a[i]=-1,l&=~s}n!==0&&ro(e,n,t)}function C1(){return(pe&6)===0?(ii(0),!1):!0}function Is(){if(ie!==null){if(ge===0)var e=ie.return;else e=ie,dn=ra=null,ss(e),Ka=null,Gl=0,e=ie;for(;e!==null;)qr(e.alternate,e),e=e.return;ie=null}}function cl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,e9(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Pt=0,Is(),we=e,ie=n=rn(e.current,null),ce=t,ge=0,bt=null,Ln=!1,tl=zl(e,t),Js=!1,nl=wt=T1=wa=Bn=Ee=0,ot=ai=null,$s=!1,vn=oo(e,t),Bi(),n}function gf(e,t){I=null,J.H=f1,t===Qa||t===Wi?(t=wu(),ge=3):t===K0?(t=wu(),ge=4):ge=t===bs?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,bt=t,ie===null&&(Ee=1,d1(e,Tt(t,e.current)))}function yf(){var e=Ke.current;return e===null?!0:(ce&4194048)===ce?We===null:(ce&62914560)===ce||(ce&536870912)!==0?e===We:!1}function vf(){var e=J.H;return J.H=f1,e===null?f1:e}function kf(){var e=J.A;return J.A=j5,e}function _1(){Ee=4,Ln||(ce&4194048)!==ce&&Ke.current!==null||(tl=!0),(Bn&134217727)===0&&(wa&134217727)===0||we===null||Gn(we,ce,wt,!1)}function Ps(e,t,n){var a=pe;pe|=2;var l=vf(),i=kf();(we!==e||ce!==t)&&(M1=null,cl(e,t)),t=!1;var s=Ee;e:do try{if(ge!==0&&ie!==null){var c=ie,d=bt;switch(ge){case 8:Is(),s=6;break e;case 3:case 2:case 9:case 6:Ke.current===null&&(t=!0);var y=ge;if(ge=0,bt=null,ol(e,c,d,y),n&&tl){s=0;break e}break;default:y=ge,ge=0,bt=null,ol(e,c,d,y)}}O5(),s=Ee;break}catch(b){gf(e,b)}while(!0);return t&&e.shellSuspendCounter++,dn=ra=null,pe=a,J.H=l,J.A=i,ie===null&&(we=null,ce=0,Bi()),s}function O5(){for(;ie!==null;)xf(ie)}function C5(e,t){var n=pe;pe|=2;var a=vf(),l=kf();we!==e||ce!==t?(M1=null,E1=pt()+500,cl(e,t)):tl=zl(e,t);e:do try{if(ge!==0&&ie!==null){t=ie;var i=bt;t:switch(ge){case 1:ge=0,bt=null,ol(e,t,i,1);break;case 2:case 9:if(xu(i)){ge=0,bt=null,bf(t);break}t=function(){ge!==2&&ge!==9||we!==e||(ge=7),en(e)},i.then(t,t);break e;case 3:ge=7;break e;case 4:ge=5;break e;case 7:xu(i)?(ge=0,bt=null,bf(t)):(ge=0,bt=null,ol(e,t,i,7));break;case 5:var s=null;switch(ie.tag){case 26:s=ie.memoizedState;case 5:case 27:var c=ie;if(s?d2(s):c.stateNode.complete){ge=0,bt=null;var d=c.sibling;if(d!==null)ie=d;else{var y=c.return;y!==null?(ie=y,D1(y)):ie=null}break t}}ge=0,bt=null,ol(e,t,i,5);break;case 6:ge=0,bt=null,ol(e,t,i,6);break;case 8:Is(),Ee=6;break e;default:throw Error(u(462))}}_5();break}catch(b){gf(e,b)}while(!0);return dn=ra=null,J.H=a,J.A=l,pe=n,ie!==null?0:(we=null,ce=0,Bi(),Ee)}function _5(){for(;ie!==null&&!F2();)xf(ie)}function xf(e){var t=Rr(e.alternate,e,vn);e.memoizedProps=e.pendingProps,t===null?D1(e):ie=t}function bf(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=jr(n,t,t.pendingProps,t.type,void 0,ce);break;case 11:t=jr(n,t,t.pendingProps,t.type.render,t.ref,ce);break;case 5:ss(t);var a=t;a===Ve&&(ae?(Qi(a),a.tag===5&&a.stateNode!=null&&(ze=a.stateNode)):(Qi(a),ae=!0));default:qr(n,t),t=ie=uu(t,vn),t=Rr(n,t,vn)}e.memoizedProps=e.pendingProps,t===null?D1(e):ie=t}function ol(e,t,n,a){dn=ra=null,ss(t),Ka=null,Gl=0;var l=t.return;try{if(x5(e,l,t,n,ce)){Ee=1,d1(e,Tt(n,e.current)),ie=null;return}}catch(i){if(l!==null)throw ie=l,i;Ee=1,d1(e,Tt(n,e.current)),ie=null;return}t.flags&32768?(ae||a===1?e=!0:tl||(ce&536870912)!==0?e=!1:(Ln=e=!0,(a===2||a===9||a===3||a===6)&&(a=Ke.current,a!==null&&a.tag===13&&(a.flags|=16384))),wf(t,e)):D1(t)}function D1(e){var t=e;do{if((t.flags&32768)!==0){wf(t,Ln);return}e=t.return;var n=z5(t.alternate,t,vn);if(n!==null){ie=n;return}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);Ee===0&&(Ee=5)}function wf(e,t){do{var n=A5(e.alternate,e);if(n!==null){n.flags&=32767,ie=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ie=e;return}ie=e=n}while(e!==null);Ee=6,ie=null}function Sf(e,t,n,a,l,i,s,c,d,y,b,A){e.cancelPendingCommit=null;do R1();while(Te!==0);if((pe&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));e===we&&(ie=we=null,ce=0),Sa=t,Lt=e,Pt=n,Ws=l,df=a,D5(e,t,n,s,c,d,A)}}function D5(e,t,n,a,l,i,s){var c=t.lanes|t.childLanes;if(Fs=c,c|=D0,sd(e,n,c,a,l,i),ll=null,(n&335544064)===n?(il=o5(e),a=10262):(il=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,B5(Si,function(){return ac(),null})):(e.callbackNode=null,e.callbackPriority=0),x1=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=J.T,J.T=null,l=le.p,le.p=2,i=pe,pe|=4;try{N5(e,t,n)}finally{pe=i,le.p=l,J.T=a}}Te=1,x1?al=s9(s,e.containerInfo,il,ec,tc,U5,nc,ac,R5):(ec(),tc(),nc())}function R5(e){if(Te!==0){var t=Lt.onRecoverableError;t(e,{componentStack:null})}}function U5(){Te===3&&(Te=0,lf(Sa,Lt),Te=4)}function ec(){if(Te===1){Te=0;var e=Lt,t=Sa,n=Pt,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=J.T,J.T=null;var l=le.p;le.p=2;var i=pe;pe|=4;try{ei=S1=!1,nf(t,e,n),n=hc;var s=Po(e.containerInfo),c=n.focusedElem,d=n.selectionRange;if(s!==c&&c&&c.ownerDocument&&Io(c.ownerDocument.documentElement,c)){if(d!==null&&E0(c)){var y=d.start,b=d.end;if(b===void 0&&(b=y),"selectionStart"in c)c.selectionStart=y,c.selectionEnd=Math.min(b,c.value.length);else{var A=c.ownerDocument||document,h=A&&A.defaultView||window;if(h.getSelection){var k=h.getSelection(),D=c.textContent.length,Z=Math.min(d.start,D),P=d.end===void 0?Z:Math.min(d.end,D);!k.extend&&Z>P&&(s=P,P=Z,Z=s);var g=Wo(c,Z),p=Wo(c,P);if(g&&p&&(k.rangeCount!==1||k.anchorNode!==g.node||k.anchorOffset!==g.offset||k.focusNode!==p.node||k.focusOffset!==p.offset)){var v=A.createRange();v.setStart(g.node,g.offset),k.removeAllRanges(),Z>P?(k.addRange(v),k.extend(p.node,p.offset)):(v.setEnd(p.node,p.offset),k.addRange(v))}}}}for(A=[],k=c;k=k.parentNode;)k.nodeType===1&&A.push({element:k,left:k.scrollLeft,top:k.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<A.length;c++){var z=A[c];z.element.scrollLeft=z.left,z.element.scrollTop=z.top}}gl=!!pc,hc=pc=null}finally{pe=i,le.p=l,J.T=a}}e.current=t,Te=2}}function tc(){if(Te===2){Te=0;var e=Lt,t=Sa,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=J.T,J.T=null;var a=le.p;le.p=2;var l=pe;pe|=4;try{Fr(e,t.alternate,t)}finally{pe=l,le.p=a,J.T=n}}Te=3}}function nc(){if(Te===4||Te===3){Te=0;var e=al;al=null,W2();var t=Lt,n=Sa,a=Pt,l=df,i=(a&335544064)===a?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?Te=5:(Te=0,Sa=Lt=null,zf(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(Vn=null),f0(a),n=n.stateNode,ht&&typeof ht.onCommitFiberRoot=="function")try{ht.onCommitFiberRoot(Sl,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=J.T,i=le.p,le.p=2,J.T=null;try{for(var s=t.onRecoverableError,c=0;c<l.length;c++){var d=l[c];s(d.value,{componentStack:d.stack})}}finally{J.T=n,le.p=i}}if(l=ll,s=il,il=null,l!==null&&(ll=null,s===null&&(s=[]),e!==null))for(d=0;d<l.length;d++)n=(0,l[d])(s),n!==void 0&&e.finished.finally(n);(Pt&3)!==0&&R1(),en(t),i=t.pendingLanes,(a&261930)!==0&&(i&42)!==0?t===O1?li++:(li=0,O1=t):(li=0,O1=null),ii(0)}}function zf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ll(t)))}function R1(){return al!==null&&(al.skipTransition(),al=null),ec(),tc(),nc(),ac()}function ac(){if(Te!==5)return!1;var e=Lt,t=Fs;Fs=0;var n=f0(Pt),a=J.T,l=le.p;try{le.p=32>n?32:n,J.T=null,n=Ws,Ws=null;var i=Lt,s=Pt;if(Te=0,Sa=Lt=null,Pt=0,(pe&6)!==0)throw Error(u(331));var c=pe;if(pe|=4,uf(i.current),sf(i,i.current,s,n),pe=c,ii(0,!1),ht&&typeof ht.onPostCommitFiberRoot=="function")try{ht.onPostCommitFiberRoot(Sl,i)}catch{}return!0}finally{le.p=l,J.T=a,zf(e,t)}}function Af(e,t,n){t=Tt(n,t),t=xs(e.stateNode,t,2),e=_n(e,t,2),e!==null&&(Al(e,2),en(e))}function ye(e,t,n){if(e.tag===3)Af(e,e,n);else for(;t!==null;){if(t.tag===3){Af(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Vn===null||!Vn.has(a))){e=Tt(n,e),n=xr(2),a=_n(t,n,2),a!==null&&(br(n,a,t,e),Al(a,2),en(a));break}}t=t.return}}function lc(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new E5;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Js=!0,l.add(n),e=q5.bind(null,e,t,n),t.then(e,e))}function q5(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,we===e&&(ce&n)===n&&((Ee===4||Ee===3&&(ce&62914560)===ce&&300>pt()-j1)&&(pe&2)===0?cl(e,0):T1|=n,nl===ce&&(nl=0)),en(e)}function Nf(e,t){t===0&&(t=uo()),e=ca(e,t),e!==null&&(Al(e,t),en(e))}function H5(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Nf(e,n)}function L5(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(u(314))}a!==null&&a.delete(t),Nf(e,n)}function B5(e,t){return c0(e,t)}var ul=null,rl=null,ic=!1,U1=!1,sc=!1,Yn=0;function en(e){e!==rl&&e.next===null&&(rl===null?ul=rl=e:rl=rl.next=e),U1=!0,ic||(ic=!0,G5())}function ii(e,t){if(!sc&&U1){sc=!0;do for(var n=!1,a=ul;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var s=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-gt(42|e)+1)-1,i&=l&~(s&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Mf(a,i))}else i=ce,i=Ti(a,a===we?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||zl(a,i)||(n=!0,Mf(a,i));a=a.next}while(n);sc=!1}}function V5(){Tf()}function Tf(){U1=ic=!1;var e=0;Yn!==0&&P5()&&(e=Yn);for(var t=pt(),n=null,a=ul;a!==null;){var l=a.next,i=jf(a,t);i===0?(a.next=null,n===null?ul=l:n.next=l,l===null&&(rl=n)):(n=a,(e!==0||(i&3)!==0)&&(U1=!0)),a=l}Te!==0&&Te!==5||ii(e),Yn!==0&&(Yn=0)}function jf(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-gt(i),c=1<<s,d=l[s];d===-1?((c&n)===0||(c&a)!==0)&&(l[s]=id(c,t)):d<=t&&(e.expiredLanes|=c),i&=~c}if(t=we,n=ce,n=Ti(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(ge===2||ge===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&o0(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||zl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&o0(a),f0(n)){case 2:case 8:n=so;break;case 32:n=Si;break;case 268435456:n=co;break;default:n=Si}return a=Ef.bind(null,e),n=c0(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&o0(a),e.callbackPriority=2,e.callbackNode=null,2}function Ef(e,t){if(Te!==0&&Te!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(R1()&&e.callbackNode!==n)return null;var a=ce;return a=Ti(e,e===we?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(pf(e,a,t),jf(e,pt()),e.callbackNode!=null&&e.callbackNode===n?Ef.bind(null,e):null)}function Mf(e,t){if(R1())return null;pf(e,t,!0)}function G5(){t9(function(){(pe&6)!==0?c0(io,V5):Tf()})}function cc(){if(Yn===0){var e=ma;e===0&&(e=zi,zi<<=1,(zi&261888)===0&&(zi=256)),Yn=e}return Yn}function Of(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ci(e)}function Y5(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var i=Of((l[lt]||null).action),s=a.submitter;s&&(t=(t=s[lt]||null)?Of(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var c=new Ui("action","action",null,a,l);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Yn!==0){var d=new FormData(l,s);hs(n,{pending:!0,data:d,method:l.method,action:i},null,d)}}else typeof i=="function"&&(c.preventDefault(),d=new FormData(l,s),hs(n,{pending:!0,data:d,method:l.method,action:i},i,d))},currentTarget:l}]})}}for(var oc=0;oc<_0.length;oc++){var uc=_0[oc],Z5=uc.toLowerCase(),X5=uc[0].toUpperCase()+uc.slice(1);Rt(Z5,"on"+X5)}Rt(nu,"onAnimationEnd"),Rt(au,"onAnimationIteration"),Rt(lu,"onAnimationStart"),Rt("dblclick","onDoubleClick"),Rt("focusin","onFocus"),Rt("focusout","onBlur"),Rt(e5,"onTransitionRun"),Rt(t5,"onTransitionStart"),Rt(n5,"onTransitionCancel"),Rt(iu,"onTransitionEnd"),Ca("onMouseEnter",["mouseout","mouseover"]),Ca("onMouseLeave",["mouseout","mouseover"]),Ca("onPointerEnter",["pointerout","pointerover"]),Ca("onPointerLeave",["pointerout","pointerover"]),la("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),la("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),la("onBeforeInput",["compositionend","keypress","textInput","paste"]),la("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),la("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),la("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var si="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Q5=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(si));function Cf(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var s=a.length-1;0<=s;s--){var c=a[s],d=c.instance,y=c.currentTarget;if(c=c.listener,d!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=y;try{i(l)}catch(b){Li(b)}l.currentTarget=null,i=d}else for(s=0;s<a.length;s++){if(c=a[s],d=c.instance,y=c.currentTarget,c=c.listener,d!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=y;try{i(l)}catch(b){Li(b)}l.currentTarget=null,i=d}}}}function se(e,t){var n=t[go];n===void 0&&(n=t[go]=new Set);var a=e+"__bubble";n.has(a)||(_f(t,e,2,!1),n.add(a))}function rc(e,t,n){var a=0;t&&(a|=4),_f(n,e,a,t)}var q1="_reactListening"+Math.random().toString(36).slice(2);function fc(e){if(!e[q1]){e[q1]=!0,ko.forEach(function(n){n!=="selectionchange"&&(Q5.has(n)||rc(n,!1,e),rc(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[q1]||(t[q1]=!0,rc("selectionchange",!1,t))}}function _f(e,t,n,a){switch(w2(t)){case 2:var l=H9;break;case 8:l=L9;break;default:l=Oc}n=l.bind(null,t,n,e),l=void 0,!k0||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function dc(e,t,n,a,l){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var s=a.tag;if(s===3||s===4){var c=a.stateNode.containerInfo;if(c===l)break;if(s===4)for(s=a.return;s!==null;){var d=s.tag;if((d===3||d===4)&&s.stateNode.containerInfo===l)return;s=s.return}for(;c!==null;){if(s=aa(c),s===null)return;if(d=s.tag,d===5||d===6||d===26||d===27){a=i=s;continue e}c=c.parentNode}}a=a.return}Co(function(){var y=i,b=y0(n),A=[];e:{var h=su.get(e);if(h!==void 0){var k=Ui,D=e;switch(e){case"keypress":if(Di(n)===0)break e;case"keydown":case"keyup":k=Md;break;case"focusin":D="focus",k=S0;break;case"focusout":D="blur",k=S0;break;case"beforeblur":case"afterblur":k=S0;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=Ro;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=vd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=Rd;break;case nu:case au:case lu:k=bd;break;case iu:k=qd;break;case"scroll":case"scrollend":k=gd;break;case"wheel":k=Ld;break;case"copy":case"cut":case"paste":k=Sd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=qo;break;case"submit":k=_d;break;case"toggle":case"beforetoggle":k=Vd}var Z=(t&4)!==0,P=!Z&&(e==="scroll"||e==="scrollend"),g=Z?h!==null?h+"Capture":null:h;Z=[];for(var p=y,v;p!==null;){var z=p;if(v=z.stateNode,z=z.tag,z!==5&&z!==26&&z!==27||v===null||g===null||(z=jl(p,g),z!=null&&Z.push(ci(p,z,v))),P)break;p=p.return}0<Z.length&&(h=new k(h,D,null,n,b),A.push({event:h,listeners:Z}))}}if((t&7)===0){e:{if(k=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",k&&n!==g0&&(D=n.relatedTarget||n.fromElement)&&(aa(D)||D[Ea]))break e;(h||k)&&(D=b.window===b?b:(k=b.ownerDocument)?k.defaultView||k.parentWindow:window,h?(k=n.relatedTarget||n.toElement,h=y,k=k?aa(k):null,k!==null&&(P=S(k),Z=k.tag,k!==P||Z!==5&&Z!==27&&Z!==6)&&(k=null)):(h=null,k=y),h!==k&&(Z=Ro,z="onMouseLeave",g="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(Z=qo,z="onPointerLeave",g="onPointerEnter",p="pointer"),P=h==null?D:Tl(h),v=k==null?D:Tl(k),D=new Z(z,p+"leave",h,n,b),D.target=P,D.relatedTarget=v,z=null,aa(b)===y&&(Z=new Z(g,p+"enter",k,n,b),Z.target=v,Z.relatedTarget=P,z=Z),P=z,Z=h&&k?ke(h,k,K5):null,h!==null&&Df(A,D,h,Z,!1),k!==null&&P!==null&&Df(A,P,k,Z,!0)))}e:{if(h=y?Tl(y):window,k=h.nodeName&&h.nodeName.toLowerCase(),k==="select"||k==="input"&&h.type==="file")var B=Xo;else if(Yo(h))if(Qo)B=Wd;else{B=$d;var oe=Jd}else k=h.nodeName,!k||k.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?y&&h0(y.elementType)&&(B=Xo):B=Fd;if(B&&(B=B(e,y))){Zo(A,B,n,b);break e}oe&&oe(e,h,y)}switch(oe=y?Tl(y):window,e){case"focusin":(Yo(oe)||oe.contentEditable==="true")&&(Ha=oe,M0=y,Ul=null);break;case"focusout":Ul=M0=Ha=null;break;case"mousedown":O0=!0;break;case"contextmenu":case"mouseup":case"dragend":O0=!1,eu(A,n,b);break;case"selectionchange":if(Pd)break;case"keydown":case"keyup":eu(A,n,b)}var Q;if(A0)e:{switch(e){case"compositionstart":var $="onCompositionStart";break e;case"compositionend":$="onCompositionEnd";break e;case"compositionupdate":$="onCompositionUpdate";break e}$=void 0}else qa?Vo(e,n)&&($="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&($="onCompositionStart");$&&(Ho&&n.locale!=="ko"&&(qa||$!=="onCompositionStart"?$==="onCompositionEnd"&&qa&&(Q=_o()):(zn=b,x0="value"in zn?zn.value:zn.textContent,qa=!0)),oe=H1(y,$),0<oe.length&&($=new Uo($,e,null,n,b),A.push({event:$,listeners:oe}),Q?$.data=Q:(Q=Go(n),Q!==null&&($.data=Q)))),(Q=Yd?Zd(e,n):Xd(e,n))&&($=H1(y,"onBeforeInput"),0<$.length&&(oe=new Uo("onBeforeInput","beforeinput",null,n,b),A.push({event:oe,listeners:$}),oe.data=Q)),Y5(A,e,y,n,b)}Cf(A,t)})}function ci(e,t,n){return{instance:e,listener:t,currentTarget:n}}function H1(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=jl(e,n),l!=null&&a.unshift(ci(e,l,i)),l=jl(e,t),l!=null&&a.push(ci(e,l,i))),e.tag===3)return a;e=e.return}return[]}function K5(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Df(e,t,n,a,l){for(var i=t._reactName,s=[];n!==null&&n!==a;){var c=n,d=c.alternate,y=c.stateNode;if(c=c.tag,d!==null&&d===a)break;c!==5&&c!==26&&c!==27||y===null||(d=y,l?(y=jl(n,i),y!=null&&s.unshift(ci(n,y,d))):l||(y=jl(n,i),y!=null&&s.push(ci(n,y,d)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var J5=/\r\n?/g,$5=/\u0000|\uFFFD/g;function Rf(e){return(typeof e=="string"?e:""+e).replace(J5,`
`).replace($5,"")}function Uf(e,t){return t=Rf(t),Rf(e)===t}function ve(e,t,n,a,l,i){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Da(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Da(e,""+a);else return;break;case"className":Oi(e,"class",a);break;case"tabIndex":Oi(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Oi(e,n,a);break;case"style":Mo(e,a,i);return;case"data":if(t!=="object"){Oi(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Ci(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&ve(e,t,"name",l.name,l,null),ve(e,t,"formEncType",l.formEncType,l,null),ve(e,t,"formMethod",l.formMethod,l,null),ve(e,t,"formTarget",l.formTarget,l,null)):(ve(e,t,"encType",l.encType,l,null),ve(e,t,"method",l.method,l,null),ve(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Ci(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Zt);return;case"onScroll":a!=null&&se("scroll",e);return;case"onScrollEnd":a!=null&&se("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(u(60));i?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Ci(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":se("beforetoggle",e),se("toggle",e),Mi(e,"popover",a);break;case"xlinkActuate":sn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":sn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":sn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":sn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":sn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":sn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":sn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":sn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":sn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Mi(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=pd.get(n)||n,Mi(e,n,a);else return}de=!0}function mc(e,t,n,a,l,i){switch(n){case"style":Mo(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(u(60));i?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Da(e,a);else if(typeof a=="number"||typeof a=="bigint")Da(e,""+a);else return;break;case"onScroll":a!=null&&se("scroll",e);return;case"onScrollEnd":a!=null&&se("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Zt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!xo.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),i=n.slice(2,l?n.length-7:void 0),t=e[lt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(i,t,l),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(i,a,l);break e}de=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):Mi(e,n,a)}return}de=!0}function Fe(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":se("error",e),se("load",e);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var s=n[i];if(s!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:ve(e,t,i,s,n,null)}}l&&ve(e,t,"srcSet",n.srcSet,n,null),a&&ve(e,t,"src",n.src,n,null);return;case"input":se("invalid",e);var c=i=s=l=null,d=null,y=null;for(a in n)if(n.hasOwnProperty(a)){var b=n[a];if(b!=null)switch(a){case"name":l=b;break;case"type":s=b;break;case"checked":d=b;break;case"defaultChecked":y=b;break;case"value":i=b;break;case"defaultValue":c=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(u(137,t));break;default:ve(e,t,a,b,n,null)}}No(e,i,c,d,y,s,l,!1);return;case"select":se("invalid",e),a=s=i=null;for(l in n)if(n.hasOwnProperty(l)&&(c=n[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":s=c;break;case"multiple":a=c;default:ve(e,t,l,c,n,null)}t=i,n=s,e.multiple=!!a,t!=null?_a(e,!!a,t,!1):n!=null&&_a(e,!!a,n,!0);return;case"textarea":se("invalid",e),i=l=a=null;for(s in n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case"value":a=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(u(91));break;default:ve(e,t,s,c,n,null)}jo(e,a,l,i);return;case"option":for(d in n)n.hasOwnProperty(d)&&(a=n[d],a!=null)&&(d==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":ve(e,t,d,a,n,null));return;case"dialog":se("beforetoggle",e),se("toggle",e),se("cancel",e),se("close",e);break;case"iframe":case"object":se("load",e);break;case"video":case"audio":for(a=0;a<si.length;a++)se(si[a],e);break;case"image":se("error",e),se("load",e);break;case"details":se("toggle",e);break;case"embed":case"source":case"link":se("error",e),se("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(y in n)if(n.hasOwnProperty(y)&&(a=n[y],a!=null))switch(y){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:ve(e,t,y,a,n,null)}return;default:if(h0(t)){for(b in n)n.hasOwnProperty(b)&&(a=n[b],a!==void 0&&mc(e,t,b,a,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!=null&&ve(e,t,c,a,n,null))}var F5={};function W5(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,s=null,c=null,d=null,y=null,b=null;for(k in n){var A=n[k];if(n.hasOwnProperty(k)&&A!=null)switch(k){case"checked":break;case"value":break;case"defaultValue":d=A;default:a.hasOwnProperty(k)||ve(e,t,k,null,a,A)}}for(var h in a){var k=a[h];if(A=n[h],a.hasOwnProperty(h)&&(k!=null||A!=null))switch(h){case"type":k!==A&&(de=!0),i=k;break;case"name":k!==A&&(de=!0),l=k;break;case"checked":k!==A&&(de=!0),y=k;break;case"defaultChecked":k!==A&&(de=!0),b=k;break;case"value":k!==A&&(de=!0),s=k;break;case"defaultValue":k!==A&&(de=!0),c=k;break;case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(u(137,t));break;default:k!==A&&ve(e,t,h,k,a,A)}}m0(e,s,c,d,y,b,i,l);return;case"select":k=s=c=h=null;for(i in n)if(d=n[i],n.hasOwnProperty(i)&&d!=null)switch(i){case"value":break;case"multiple":k=d;default:a.hasOwnProperty(i)||ve(e,t,i,null,a,d)}for(l in a)if(i=a[l],d=n[l],a.hasOwnProperty(l)&&(i!=null||d!=null))switch(l){case"value":i!==d&&(de=!0),h=i;break;case"defaultValue":i!==d&&(de=!0),c=i;break;case"multiple":i!==d&&(de=!0),s=i;default:i!==d&&ve(e,t,l,i,a,d)}t=c,n=s,a=k,h!=null?_a(e,!!n,h,!1):!!a!=!!n&&(t!=null?_a(e,!!n,t,!0):_a(e,!!n,n?[]:"",!1));return;case"textarea":k=h=null;for(c in n)if(l=n[c],n.hasOwnProperty(c)&&l!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:ve(e,t,c,null,a,l)}for(s in a)if(l=a[s],i=n[s],a.hasOwnProperty(s)&&(l!=null||i!=null))switch(s){case"value":l!==i&&(de=!0),h=l;break;case"defaultValue":l!==i&&(de=!0),k=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(u(91));break;default:l!==i&&ve(e,t,s,l,a,i)}To(e,h,k);return;case"option":for(var D in n)h=n[D],n.hasOwnProperty(D)&&h!=null&&!a.hasOwnProperty(D)&&(D==="selected"?e.selected=!1:ve(e,t,D,null,a,h));for(d in a)h=a[d],k=n[d],a.hasOwnProperty(d)&&h!==k&&(h!=null||k!=null)&&(d==="selected"?(h!==k&&(de=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol"):ve(e,t,d,h,a,k));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Z in n)h=n[Z],n.hasOwnProperty(Z)&&h!=null&&!a.hasOwnProperty(Z)&&ve(e,t,Z,null,a,h);for(y in a)if(h=a[y],k=n[y],a.hasOwnProperty(y)&&h!==k&&(h!=null||k!=null))switch(y){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(u(137,t));break;default:ve(e,t,y,h,a,k)}return;default:if(h0(t)){for(var P in n)h=n[P],n.hasOwnProperty(P)&&h!==void 0&&!a.hasOwnProperty(P)&&mc(e,t,P,void 0,a,h);for(b in a)h=a[b],k=n[b],!a.hasOwnProperty(b)||h===k||h===void 0&&k===void 0||mc(e,t,b,h,a,k);return}}for(var g in n)h=n[g],n.hasOwnProperty(g)&&h!=null&&!a.hasOwnProperty(g)&&ve(e,t,g,null,a,h);for(A in a)h=a[A],k=n[A],!a.hasOwnProperty(A)||h===k||h==null&&k==null||ve(e,t,A,h,a,k)}function qf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function I5(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],i=l.transferSize,s=l.initiatorType,c=l.duration;if(i&&c&&qf(s)){for(s=0,c=l.responseEnd,a+=1;a<n.length;a++){var d=n[a],y=d.startTime;if(y>c)break;var b=d.transferSize,A=d.initiatorType;b&&qf(A)&&(d=d.responseEnd,s+=b*(d<c?1:(c-y)/(d-y)))}if(--a,t+=8*(i+s)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var pc=null,hc=null;function oi(e){return e.nodeType===9?e:e.ownerDocument}function Hf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lf(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Bf(e,t,n,a){return n=oi(n).createElement(e),n[Xe]=a,n[lt]=t,Fe(n,e,t),Be(n),n}function gc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var yc=null;function P5(){var e=window.event;return e&&e.type==="popstate"?e===yc?!1:(yc=e,!0):(yc=null,!1)}var vc=typeof setTimeout=="function"?setTimeout:void 0,e9=typeof clearTimeout=="function"?clearTimeout:void 0,Vf=typeof Promise=="function"?Promise:void 0,Gf=typeof requestAnimationFrame=="function"?requestAnimationFrame:vc,t9=typeof queueMicrotask=="function"?queueMicrotask:typeof Vf<"u"?function(e){return Vf.resolve(null).then(e).catch(n9)}:vc;function n9(e){setTimeout(function(){throw e})}function Zn(e){return e==="head"}function Yf(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),yl(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Nc(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Nc(n);for(var i=n.firstChild;i;){var s=i.nextSibling,c=i.nodeName;i[Nl]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=s}}else n==="body"&&Nc(e.ownerDocument.body);n=l}while(n);yl(t)}function Zf(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function Xf(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var l=a=0;l<t.length;l++){var i=t[l];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Qf(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function a9(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function kc(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return a9(t,n,e)}function l9(e){return e.documentElement.clientHeight}function i9(e){this.addEventListener("load",e),this.addEventListener("error",e)}function s9(e,t,n,a,l,i,s,c,d){var y=t.nodeType===9?t:t.ownerDocument;try{var b=y.startViewTransition({update:function(){var h=y.defaultView,k=h.navigation&&h.navigation.transition,D=y.fonts.status;a();var Z=[];if(D==="loaded"&&(l9(y),y.fonts.status==="loading"&&Z.push(y.fonts.ready)),D=Z.length,e!==null)for(var P=e.suspenseyImages,g=0,p=0;p<P.length;p++){var v=P[p];if(!v.complete){var z=v.getBoundingClientRect();if(0<z.bottom&&0<z.right&&z.top<h.innerHeight&&z.left<h.innerWidth){if(g+=m2(v),g>V1){Z.length=D;break}v=new Promise(i9.bind(v)),Z.push(v)}}}if(0<Z.length)return h=Promise.race([Promise.all(Z),new Promise(function(B){return setTimeout(B,500)})]).then(l,l),(k?Promise.allSettled([k.finished,h]):h).then(i,i);if(l(),k)return k.finished.then(i,i);i()},types:n});y.__reactViewTransition=b;var A=[];return b.ready.then(function(){for(var h=y.documentElement.getAnimations({subtree:!0}),k=0;k<h.length;k++){var D=h[k],Z=D.effect,P=Z.pseudoElement;if(P!=null&&P.startsWith("::view-transition")){A.push(D),D=Z.getKeyframes();for(var g=P=void 0,p=!0,v=0;v<D.length;v++){var z=D[v],B=z.width;if(P===void 0)P=B;else if(P!==B){p=!1;break}if(B=z.height,g===void 0)g=B;else if(g!==B){p=!1;break}delete z.width,delete z.height,z.transform==="none"&&delete z.transform}p&&P!==void 0&&g!==void 0&&(Z.setKeyframes(D),p=getComputedStyle(Z.target,Z.pseudoElement),p.width!==P||p.height!==g)&&(p=D[0],p.width=P,p.height=g,p=D[D.length-1],p.width=P,p.height=g,Z.setKeyframes(D))}}s()},function(h){y.__reactViewTransition===b&&(y.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&d(h)}finally{a(),l(),s()}}),b.finished.finally(function(){for(var h=0;h<A.length;h++)A[h].cancel();y.__reactViewTransition===b&&(y.__reactViewTransition=null),c()}),b}catch{return a(),l(),s(),null}}function za(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}za.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:ne({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},za.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var i=n[l].effect;i!==null&&i.target===e&&i.pseudoElement===t&&a.push(n[l])}return a},za.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Kf(e){return{name:e,group:new za("group",e),imagePair:new za("image-pair",e),old:new za("old",e),new:new za("new",e)}}function zt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}zt.prototype.addEventListener=function(e,t,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if($f(i,e,t,n)===-1){var s=this,c=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(d){s.removeEventListener(e,t,n),typeof t=="function"?t.call(this,d):t.handleEvent(d)}),a!==null&&(l=s.removeEventListener.bind(s,e,t,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=fl(n),i.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:c,cleanup:l}),j(this._fragmentFiber.child,!1,c9,e,c,a)}this._eventListeners=i}};function c9(e,t,n,a){return T(e).addEventListener(t,n,a),!1}zt.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=$f(a,e,t,n),t!==-1)){var l=a[t];n=l.attachedListener;var i=l.cleanup;l=fl(l.optionsOrUseCapture),j(this._fragmentFiber.child,!1,o9,e,n,l),a.splice(t,1),i!==null&&i()}};function o9(e,t,n,a){return T(e).removeEventListener(t,n,a),!1}function fl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Jf(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function $f(e,t,n,a){if(e.length===0)return-1;a=Jf(a);for(var l=0;l<e.length;l++){var i=e[l];if(i.type===t&&i.listener===n&&Jf(i.optionsOrUseCapture)===a)return l}return-1}zt.prototype.dispatchEvent=function(e){var t=_(this._fragmentFiber);if(t===null)return!0;t=T(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var i=n[l];a.addEventListener(i.type,i.attachedListener,fl(i.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(l=0;l<n.length;l++)i=n[l],a.removeEventListener(i.type,i.attachedListener,fl(i.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)},zt.prototype.focus=function(e){j(this._fragmentFiber.child,!0,Ff,e,void 0,void 0)};function Ff(e,t){return e.tag===6?!1:(e=T(e),x9(e,t))}zt.prototype.focusLast=function(e){var t=[];j(this._fragmentFiber.child,!0,xc,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Ff(t[n],e);n--);};function xc(e,t){return t.push(e),!1}zt.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=T(e),e=oi(e).activeElement,e!==null&&j(this._fragmentFiber.child,!1,u9,e,void 0,void 0))};function u9(e,t){return e.tag===6?!1:(e=T(e),e===t||e.contains(t)?(t.blur(),!0):!1)}zt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),j(this._fragmentFiber.child,!1,r9,e,void 0,void 0)};function r9(e,t){return e.tag===6||(e=T(e),t.observe(e)),!1}zt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),j(this._fragmentFiber.child,!1,f9,e,void 0,void 0);for(var n=t=0;n<Bt.length;n++){var a=Bt[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Bt[t++]=a}Bt.length=t}};function f9(e,t){return e.tag===6||(e=T(e),t.unobserve(e)),!1}var Bt=[],bc=!1;function d9(e,t,n){Bt.push({fragmentInstance:e,observer:t,instance:n}),bc||(bc=!0,b9(function(){bc=!1;var a=Bt;Bt=[];for(var l=0;l<a.length;l++){var i=a[l];i.observer.unobserve(i.instance)}}))}zt.prototype.getClientRects=function(){var e=[];return j(this._fragmentFiber.child,!1,m9,e,void 0,void 0),e};function m9(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=T(e),t.push.apply(t,e.getClientRects());return!1}zt.prototype.getRootNode=function(e){var t=_(this._fragmentFiber);return t===null?this:T(t).getRootNode(e)},zt.prototype.compareDocumentPosition=function(e){var t=_(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];j(this._fragmentFiber.child,!1,xc,n,void 0,void 0);var a=T(t);if(n.length===0){if(n=a,f(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var l=a=n.compareDocumentPosition(e);return n===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=m(t)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=T(n).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=T(n[0]),l=T(n[n.length-1]);var i=f(this._fragmentFiber)?t.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),c=l.compareDocumentPosition(e),d=s&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&s&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||i&&l===e||d||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!i&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||p9(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function p9(e,t,n,a,l){var i=aa(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){n=!0;break e}i=i.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;e:{for(i=t,t=_(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===n)&&(t=ke(n,i,re),t===null?t=!1:(j(t,!0,M,i,n),i=X,X=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===a)&&(t=ke(a,i,re),t===null?t=!1:(j(t,!0,K,i,a),i=X,R=X=null,t=i!==null)),t):!1}function Wf(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}zt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var t=[];j(this._fragmentFiber.child,!1,xc,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=m(this._fragmentFiber);if(a=n?a[1]||a[0]||_(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=T(a),Wf(e,n);return}if(a=T(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var l=t[a];l.tag===6?(l=T(l),Wf(l,n)):T(l).scrollIntoView(e),a+=n?-1:1}};function h9(e,t){return e=T(e),If(e,t),!1}function If(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Pf(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.addEventListener(l.type,l.attachedListener,fl(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){for(var s=0,c=0;c<Bt.length;c++){var d=Bt[c];(d.fragmentInstance!==t||d.observer!==i||d.instance!==e)&&(Bt[s++]=d)}Bt.length=s,i.observe(e)}),If(e,t))}function g9(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.removeEventListener(l.type,l.attachedListener,fl(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?d9(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function wc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":wc(n),Ei(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function y9(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Nl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Ct(e.nextSibling),e===null)break}return null}function v9(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ct(e.nextSibling),e===null))return null;return e}function e2(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ct(e.nextSibling),e===null))return null;return e}function Sc(e){return e.data==="$?"||e.data==="$~"}function zc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function k9(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Ct(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Ac=null;function t2(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ct(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function n2(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function x9(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function b9(e){Gf(function(){Gf(function(t){return e(t)})})}function a2(e,t,n){switch(t=oi(n),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function l2(e,t,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&ve(e,t,a,null,F5,l)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Zt&&(e.onclick=null),Ei(e)}function Nc(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ei(e)}var _t=new Map,i2=new Set;function ui(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var kn=le.d;le.d={f:w9,r:S9,D:z9,C:A9,L:N9,m:T9,X:E9,S:j9,M:M9};function w9(){var e=kn.f(),t=C1();return e||t}function S9(e){var t=Ma(e);t!==null&&t.tag===5&&t.type==="form"?sr(t):kn.r(e)}var dl=typeof document>"u"?null:document;function s2(e,t,n){var a=dl;if(a&&typeof t=="string"&&t){var l=At(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),i2.has(l)||(i2.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),Fe(t,"link",e),Be(t),a.head.appendChild(t)))}}function z9(e){kn.D(e),s2("dns-prefetch",e,null)}function A9(e,t){kn.C(e,t),s2("preconnect",e,t)}function N9(e,t,n){kn.L(e,t,n);var a=dl;if(a&&e&&t){var l='link[rel="preload"][as="'+At(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+At(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+At(n.imageSizes)+'"]')):l+='[href="'+At(e)+'"]';var i=l;switch(t){case"style":i=ml(e);break;case"script":i=pl(e)}if(!(_t.has(i)||(e=ne({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),_t.set(i,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(ri(i))||t==="script"&&a.querySelector(fi(i))))){var s=a.createElement("link");Fe(s,"link",e),t==="style"&&(s[ji]=!0,s.onload=s.onerror=function(){vo(s)}),Be(s),a.head.appendChild(s)}}}function T9(e,t){kn.m(e,t);var n=dl;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+At(a)+'"][href="'+At(e)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=pl(e)}if(!_t.has(i)&&(e=ne({rel:"modulepreload",href:e},t),_t.set(i,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(fi(i)))return}a=n.createElement("link"),Fe(a,"link",e),Be(a),n.head.appendChild(a)}}}function j9(e,t,n){kn.S(e,t,n);var a=dl;if(a&&e){var l=Oa(a).hoistableStyles,i=ml(e);t=t||"default";var s=l.get(i);if(!s){var c={loading:0,preload:null};if(s=a.querySelector(ri(i)))c.loading=5;else{e=ne({rel:"stylesheet",href:e,"data-precedence":t},n),(n=_t.get(i))&&Tc(e,n);var d=s=a.createElement("link");Be(d),Fe(d,"link",e),d._p=new Promise(function(y,b){d.onload=y,d.onerror=b}),d.addEventListener("load",function(){c.loading|=1}),d.addEventListener("error",function(){c.loading|=2}),c.loading|=4,L1(s,t,a)}s={type:"stylesheet",instance:s,count:1,state:c},l.set(i,s)}}}function E9(e,t){kn.X(e,t);var n=dl;if(n&&e){var a=Oa(n).hoistableScripts,l=pl(e),i=a.get(l);i||(i=n.querySelector(fi(l)),i||(e=ne({src:e,async:!0},t),(t=_t.get(l))&&jc(e,t),i=n.createElement("script"),Be(i),Fe(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function M9(e,t){kn.M(e,t);var n=dl;if(n&&e){var a=Oa(n).hoistableScripts,l=pl(e),i=a.get(l);i||(i=n.querySelector(fi(l)),i||(e=ne({src:e,async:!0,type:"module"},t),(t=_t.get(l))&&jc(e,t),i=n.createElement("script"),Be(i),Fe(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function c2(e,t,n,a){var l=(l=bn.current)?ui(l):null;if(!l)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=ml(n.href),t=Oa(l).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ml(n.href);var i=Oa(l).hoistableStyles,s=i.get(e);if(s||(l=l.ownerDocument||l,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=l.querySelector(ri(e)))?i._p||(s.instance=i,s.state.loading=5):(i=_t.get(e),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},_t.set(e,i)),O9(l,e,i,s.state))),t&&a===null)throw Error(u(528,""));return s}if(t&&a!==null)throw Error(u(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=pl(n),t=Oa(l).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function ml(e){return'href="'+At(e)+'"'}function ri(e){return'link[rel="stylesheet"]['+e+"]"}function o2(e){return ne({},e,{"data-precedence":e.precedence,precedence:null})}function O9(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[ji]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[ji]=!0,t.onload=t.onerror=vo.bind(null,t),Fe(t,"link",n),Be(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function pl(e){return'[src="'+At(e)+'"]'}function fi(e){return"script[async]"+e}function u2(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+At(n.href)+'"]');if(a)return t.instance=a,Be(a),a;var l=ne({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Be(a),Fe(a,"style",l),L1(a,n.precedence,e),t.instance=a;case"stylesheet":l=ml(n.href);var i=e.querySelector(ri(l));if(i)return t.state.loading|=4,t.instance=i,Be(i),i;a=o2(n),(l=_t.get(l))&&Tc(a,l),i=(e.ownerDocument||e).createElement("link"),Be(i);var s=i;return s._p=new Promise(function(c,d){s.onload=c,s.onerror=d}),Fe(i,"link",a),t.state.loading|=4,L1(i,n.precedence,e),t.instance=i;case"script":return i=pl(n.src),(l=e.querySelector(fi(i)))?(t.instance=l,Be(l),l):(a=n,(l=_t.get(i))&&(a=ne({},n),jc(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),Be(l),Fe(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,L1(a,n.precedence,e));return t.instance}function L1(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,s=0;s<a.length;s++){var c=a[s];if(c.dataset.precedence===t)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Tc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function jc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var B1=null;function r2(e,t,n){if(B1===null){var a=new Map,l=B1=new Map;l.set(n,a)}else l=B1,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var i=n[l];if(!(i[Nl]||i[Xe]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var c=a.get(s);c?c.push(i):a.set(s,[i])}}return a}function Ec(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function C9(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function f2(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function d2(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function m2(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function p2(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=m2(t),e.suspenseyImages.push(t)),e=R9.bind(e),t.decode().then(e,e))}function _9(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=ml(a.href),i=t.querySelector(ri(l));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=di.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=i,Be(i);return}i=t.ownerDocument||t,a=o2(a),(l=_t.get(l))&&Tc(a,l),i=i.createElement("link"),Be(i);var s=i;s._p=new Promise(function(c,d){s.onload=c,s.onerror=d}),Fe(i,"link",a),n.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=di.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var V1=0;function D9(e,t){return e.stylesheets&&e.count===0&&Y1(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&Y1(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&V1===0&&(V1=62500*I5());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Y1(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>V1?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function h2(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Y1(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function di(){this.count--,h2(this)}function R9(){this.imgCount--,h2(this)}var G1=null;function Y1(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,G1=new Map,t.forEach(U9,e),G1=null,di.call(e))}function U9(e,t){if(!(t.state.loading&4)){var n=G1.get(e);if(n)var a=n.get(null);else{n=new Map,G1.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var s=l[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(n.set(s.dataset.precedence,s),a=s)}a&&n.set(null,a)}l=t.instance,s=l.getAttribute("data-precedence"),i=n.get(s)||a,i===a&&n.set(null,l),n.set(s,l),this.count++,a=di.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var hl={$$typeof:fe,Provider:null,Consumer:null,_currentValue:ta,_currentValue2:ta,_threadCount:0};function q9(e,t,n,a,l,i,s,c,d){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=u0(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=u0(0),this.hiddenUpdates=u0(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=d,this.transitionTypes=null,this.incompleteTransitions=new Map}function g2(e,t,n,a,l,i,s,c,d,y,b,A){return e=new q9(e,t,n,s,d,y,b,A,c),t=1,i===!0&&(t|=24),i=it(3,null,null,t),e.current=i,i.stateNode=e,t=Z0(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},J0(i),e}function y2(e){return e?(e=Va,e):Va}function v2(e,t,n,a,l,i){l=y2(l),a.context===null?a.context=l:a.pendingContext=l,a=Cn(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=_n(e,a,t),n!==null&&(ut(n,e,t),Yl(n,e,t))}function k2(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Mc(e,t){k2(e,t),(e=e.alternate)&&k2(e,t)}function x2(e){if(e.tag===13||e.tag===31){var t=ca(e,67108864);t!==null&&ut(t,e,67108864),Mc(e,67108864)}}function b2(e){if(e.tag===13||e.tag===31){var t=St();t=r0(t);var n=ca(e,t);n!==null&&ut(n,e,t),Mc(e,t)}}var gl=!0;function H9(e,t,n,a){var l=J.T;J.T=null;var i=le.p;try{le.p=2,Oc(e,t,n,a)}finally{le.p=i,J.T=l}}function L9(e,t,n,a){var l=J.T;J.T=null;var i=le.p;try{le.p=8,Oc(e,t,n,a)}finally{le.p=i,J.T=l}}function Oc(e,t,n,a){if(gl){var l=Cc(a);if(l===null)dc(e,t,a,Z1,n),S2(e,a);else if(V9(l,e,t,n,a))a.stopPropagation();else if(S2(e,a),t&4&&-1<B9.indexOf(e)){for(;l!==null;){var i=Ma(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=na(i.pendingLanes);if(s!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;s;){var d=1<<31-gt(s);c.entanglements[1]|=d,s&=~d}en(i),(pe&6)===0&&(E1=pt()+500,ii(0))}}break;case 31:case 13:c=ca(i,2),c!==null&&ut(c,i,2),C1(),Mc(i,2)}if(i=Cc(a),i===null&&dc(e,t,a,Z1,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else dc(e,t,a,null,n)}}function Cc(e){return e=y0(e),_c(e)}var Z1=null;function _c(e){if(Z1=null,e=aa(e),e!==null){var t=S(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=V(t),e!==null)return e;e=null}else if(n===31){if(e=Y(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Z1=e,null}function w2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(I2()){case io:return 2;case so:return 8;case Si:case P2:return 32;case co:return 268435456;default:return 32}default:return 32}}var Dc=!1,Xn=null,Qn=null,Kn=null,mi=new Map,pi=new Map,Jn=[],B9="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function S2(e,t){switch(e){case"focusin":case"focusout":Xn=null;break;case"dragenter":case"dragleave":Qn=null;break;case"mouseover":case"mouseout":Kn=null;break;case"pointerover":case"pointerout":mi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":pi.delete(t.pointerId)}}function hi(e,t,n,a,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Ma(t),t!==null&&x2(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function V9(e,t,n,a,l){switch(t){case"focusin":return Xn=hi(Xn,e,t,n,a,l),!0;case"dragenter":return Qn=hi(Qn,e,t,n,a,l),!0;case"mouseover":return Kn=hi(Kn,e,t,n,a,l),!0;case"pointerover":var i=l.pointerId;return mi.set(i,hi(mi.get(i)||null,e,t,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,pi.set(i,hi(pi.get(i)||null,e,t,n,a,l)),!0}return!1}function z2(e){var t=aa(e.target);if(t!==null){var n=S(t);if(n!==null){if(t=n.tag,t===13){if(t=V(n),t!==null){e.blockedOn=t,ho(e.priority,function(){b2(n)});return}}else if(t===31){if(t=Y(n),t!==null){e.blockedOn=t,ho(e.priority,function(){b2(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function X1(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Cc(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);g0=a,n.target.dispatchEvent(a),g0=null}else return t=Ma(n),t!==null&&x2(t),e.blockedOn=n,!1;t.shift()}return!0}function A2(e,t,n){X1(e)&&n.delete(t)}function G9(){Dc=!1,Xn!==null&&X1(Xn)&&(Xn=null),Qn!==null&&X1(Qn)&&(Qn=null),Kn!==null&&X1(Kn)&&(Kn=null),mi.forEach(A2),pi.forEach(A2)}function Q1(e,t){e.blockedOn===t&&(e.blockedOn=null,Dc||(Dc=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,G9)))}var K1=null;function N2(e){K1!==e&&(K1=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){K1===e&&(K1=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(_c(a||n)===null)continue;break}var i=Ma(n);i!==null&&(e.splice(t,3),t-=3,hs(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function yl(e){function t(d){return Q1(d,e)}Xn!==null&&Q1(Xn,e),Qn!==null&&Q1(Qn,e),Kn!==null&&Q1(Kn,e),mi.forEach(t),pi.forEach(t);for(var n=0;n<Jn.length;n++){var a=Jn[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Jn.length&&(n=Jn[0],n.blockedOn===null);)z2(n),n.blockedOn===null&&Jn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],s=l[lt]||null;if(typeof i=="function")s||N2(n);else if(s){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,s=i[lt]||null)c=s.formAction;else if(_c(l)!==null)continue}else c=s.action;typeof c=="function"?n[a+1]=c:(n.splice(a,3),a-=3),N2(n)}}}function T2(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return l=s})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Rc(e){this._internalRoot=e}J1.prototype.render=Rc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var n=t.current,a=St();v2(n,a,e,t,null,null)},J1.prototype.unmount=Rc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;v2(e.current,2,null,e,null,null),C1(),t[Ea]=null}};function J1(e){this._internalRoot=e}J1.prototype.unstable_scheduleHydration=function(e){if(e){var t=po();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Jn.length&&t!==0&&t<Jn[n].priority;n++);Jn.splice(n,0,e),n===0&&z2(e)}};var j2=w.version;if(j2!=="19.3.1")throw Error(u(527,j2,"19.3.1"));le.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=L(t),e=e!==null?E(e):null,e=e===null?null:e.stateNode,e};var Y9={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:J,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $1=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$1.isDisabled&&$1.supportsFiber)try{Sl=$1.inject(Y9),ht=$1}catch{}}return gi.createRoot=function(e,t){if(!O(e))throw Error(u(299));var n=!1,a="",l=gr,i=yr,s=vr;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=g2(e,1,!1,null,null,n,a,null,l,i,s,T2),e[Ea]=t.current,fc(e),new Rc(t)},gi.hydrateRoot=function(e,t,n){if(!O(e))throw Error(u(299));var a=!1,l="",i=gr,s=yr,c=vr,d=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(s=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(d=n.formState)),t=g2(e,1,!0,t,n??null,a,l,d,i,s,c,T2),t.context=y2(null),n=t.current,a=St(),a=r0(a),l=Cn(a),l.callback=null,_n(n,l,a),n=a,t.current.lanes=n,Al(t,n),en(t),e[Ea]=t.current,fc(e),new J1(t)},gi.version="19.3.1",gi}var _2;function o3(){if(_2)return Uc.exports;_2=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(w){console.error(w)}}return r(),Uc.exports=c3(),Uc.exports}var u3=o3();const r3=`apiVersion: v1
kind: Namespace
metadata:
  name: url-shortener
`,f3=`apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
  namespace: url-shortener
data:
  REDIS_ADDR: "redis.url-shortener.svc.cluster.local:6379"
`,d3=`apiVersion: v1
kind: Service
metadata:
  name: postgres
  namespace: url-shortener
spec:
  type: ClusterIP
  selector:
    app: postgres
  ports:
    - name: postgres
      port: 5432
      targetPort: 5432
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: postgres
  namespace: url-shortener
spec:
  serviceName: postgres
  replicas: 1
  selector:
    matchLabels:
      app: postgres
  template:
    metadata:
      labels:
        app: postgres
    spec:
      terminationGracePeriodSeconds: 30
      containers:
        - name: postgres
          image: postgres:17-alpine
          imagePullPolicy: IfNotPresent
          ports:
            - containerPort: 5432
              name: postgres
          env:
            - name: POSTGRES_USER
              value: app
            - name: POSTGRES_DB
              value: urlshortener
            - name: POSTGRES_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: url-shortener-db
                  key: POSTGRES_PASSWORD
            - name: PGDATA
              value: /var/lib/postgresql/data/pgdata
          volumeMounts:
            - name: pgdata
              mountPath: /var/lib/postgresql/data
          readinessProbe:
            exec:
              command: ["pg_isready", "-U", "app", "-d", "urlshortener"]
            initialDelaySeconds: 3
            periodSeconds: 5
            timeoutSeconds: 2
          resources:
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              cpu: 500m
              memory: 512Mi
  volumeClaimTemplates:
    - metadata:
        name: pgdata
      spec:
        accessModes: ["ReadWriteOnce"]
        storageClassName: standard
        resources:
          requests:
            storage: 1Gi
`,m3=`apiVersion: v1
kind: Service
metadata:
  name: redis
  namespace: url-shortener
spec:
  type: ClusterIP
  selector:
    app: redis
  ports:
    - name: redis
      port: 6379
      targetPort: 6379
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: redis
  namespace: url-shortener
spec:
  replicas: 1
  selector:
    matchLabels:
      app: redis
  template:
    metadata:
      labels:
        app: redis
    spec:
      containers:
        - name: redis
          image: redis:7-alpine
          imagePullPolicy: IfNotPresent
          args: ["--save", "", "--appendonly", "no"]
          ports:
            - containerPort: 6379
              name: redis
          readinessProbe:
            tcpSocket:
              port: 6379
            periodSeconds: 5
          livenessProbe:
            tcpSocket:
              port: 6379
            initialDelaySeconds: 10
            periodSeconds: 10
          resources:
            requests:
              cpu: 50m
              memory: 64Mi
            limits:
              cpu: 250m
              memory: 256Mi
`,p3=`apiVersion: batch/v1
kind: Job
metadata:
  name: db-migrate-001
  namespace: url-shortener
spec:
  backoffLimit: 2
  template:
    metadata:
      labels:
        app: db-migrate
    spec:
      restartPolicy: Never
      containers:
        - name: migrate
          image: postgres:17-alpine
          imagePullPolicy: IfNotPresent
          command: ["psql"]
          args:
            - "-X"
            - "-v"
            - "ON_ERROR_STOP=1"
            - "-f"
            - "/sql/001_create_urls.up.sql"
          env:
            - name: PGHOST
              value: postgres.url-shortener.svc.cluster.local
            - name: PGPORT
              value: "5432"
            - name: PGUSER
              value: app
            - name: PGDATABASE
              value: urlshortener
            - name: PGPASSWORD
              valueFrom:
                secretKeyRef:
                  name: url-shortener-db
                  key: POSTGRES_PASSWORD
          volumeMounts:
            - name: migration-sql
              mountPath: /sql
              readOnly: true
          resources:
            requests:
              cpu: 25m
              memory: 32Mi
            limits:
              cpu: 100m
              memory: 128Mi
      volumes:
        - name: migration-sql
          configMap:
            name: db-migration-sql
`,h3=`apiVersion: v1
kind: Service
metadata:
  name: api
  namespace: url-shortener
spec:
  type: ClusterIP
  selector:
    app: api
  ports:
    - name: http
      port: 8080
      targetPort: http
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  namespace: url-shortener
spec:
  replicas: 2
  revisionHistoryLimit: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      terminationGracePeriodSeconds: 20
      containers:
        - name: api
          image: go-url-shortener:k8s-v1
          imagePullPolicy: Never
          ports:
            - name: http
              containerPort: 8080
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: url-shortener-db
                  key: DATABASE_URL
            - name: REDIS_ADDR
              valueFrom:
                configMapKeyRef:
                  name: api-config
                  key: REDIS_ADDR
          startupProbe:
            httpGet:
              path: /health
              port: http
            periodSeconds: 2
            failureThreshold: 15
            timeoutSeconds: 1
          livenessProbe:
            httpGet:
              path: /health
              port: http
            periodSeconds: 10
            timeoutSeconds: 2
            failureThreshold: 3
          readinessProbe:
            httpGet:
              path: /readyz
              port: http
            periodSeconds: 5
            timeoutSeconds: 2
            failureThreshold: 2
            successThreshold: 1
          resources:
            requests:
              cpu: 50m
              memory: 64Mi
            limits:
              cpu: 250m
              memory: 256Mi
          securityContext:
            allowPrivilegeEscalation: false
            capabilities:
              drop: ["ALL"]
            seccompProfile:
              type: RuntimeDefault
`,g3=`# infrastructure/k8s/kind-config.yaml
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
  - role: control-plane
`;const y3=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Y2=(...r)=>r.filter((w,N,u)=>!!w&&w.trim()!==""&&u.indexOf(w)===N).join(" ").trim();var v3={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const k3=ee.forwardRef(({color:r="currentColor",size:w=24,strokeWidth:N=2,absoluteStrokeWidth:u,className:O="",children:S,iconNode:V,...Y},C)=>ee.createElement("svg",{ref:C,...v3,width:w,height:w,stroke:r,strokeWidth:u?Number(N)*24/Number(w):N,className:Y2("lucide",O),...Y},[...V.map(([L,E])=>ee.createElement(L,E)),...Array.isArray(S)?S:[S]]));const te=(r,w)=>{const N=ee.forwardRef(({className:u,...O},S)=>ee.createElement(k3,{ref:S,iconNode:w,className:Y2(`lucide-${y3(r)}`,u),...O}));return N.displayName=`${r}`,N};const x3=te("ArrowDownToLine",[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]]);const Kc=te("Boxes",[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]]);const b3=te("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);const Z2=te("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);const w3=te("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);const S3=te("Container",[["path",{d:"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z",key:"1t2lqe"}],["path",{d:"M10 21.9V14L2.1 9.1",key:"o7czzq"}],["path",{d:"m10 14 11.9-6.9",key:"zm5e20"}],["path",{d:"M14 19.8v-8.1",key:"159ecu"}],["path",{d:"M18 17.5V9.4",key:"11uown"}]]);const D2=te("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);const z3=te("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);const R2=te("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);const X2=te("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);const A3=te("FileJson",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]]);const N3=te("FileKey",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["circle",{cx:"10",cy:"16",r:"2",key:"4ckbqe"}],["path",{d:"m16 10-4.5 4.5",key:"7p3ebg"}],["path",{d:"m15 11 1 1",key:"1bsyx3"}]]);const T3=te("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);const Ic=te("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);const j3=te("Folder",[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]);const E3=te("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);const M3=te("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);const U2=te("HardDrive",[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]]);const O3=te("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);const Q2=te("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);const C3=te("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]);const _3=te("Maximize",[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]);const D3=te("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);const q2=te("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);const R3=te("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);const U3=te("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);const H2=te("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);const q3=te("Scan",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);const H3=te("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);const L3=te("Server",[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]]);const Jc=te("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);const B3=te("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);const V3=te("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);const G3=te("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);const Y3=te("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);const Z3=te("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);const vi=te("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);const K2=te("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);const X3=te("UserRound",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]);const Q3=te("Workflow",[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2",key:"by2w9f"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4",key:"xkn7yn"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2",key:"1cgmvn"}]]);const bl=te("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),He=r=>r!==null&&typeof r=="object"&&!Array.isArray(r)?r:{},In=r=>Array.isArray(r)?r:[],G=r=>typeof r=="string"?r:"",U=(r,...w)=>w.reduce((N,u)=>He(N)[u],r),Oe=r=>In(r).map(He),I1=r=>Object.fromEntries(Object.entries(He(r)).filter(w=>typeof w[1]=="string")),Aa=new Set(["Deployment","StatefulSet","DaemonSet","ReplicaSet","Pod","Job","CronJob"]),Pc=new Set(["Namespace","PersistentVolume","StorageClass","ClusterRole","ClusterRoleBinding","CustomResourceDefinition","Node","IngressClass","PriorityClass","VolumeAttachment","CSIDriver","CSINode","MutatingWebhookConfiguration","ValidatingWebhookConfiguration","APIService"]),K3=new Set([...Aa,...Pc,"Service","Ingress","NetworkPolicy","ConfigMap","Secret","PersistentVolumeClaim","ServiceAccount","Role","RoleBinding","Endpoints","EndpointSlice","HorizontalPodAutoscaler","PodDisruptionBudget"]);function $c(r,w,N,u="v1"){return JSON.stringify([u.includes("/")?u.split("/")[0]:"",r,N,w])}function kl(r){return r.kind==="Pod"?r.raw:He(r.kind==="CronJob"?U(r.raw,"spec","jobTemplate","spec","template"):U(r.raw,"spec","template"))}function eo(r){return He(kl(r).spec)}function ki(r){const w=eo(r);return[...Oe(w.containers),...Oe(w.initContainers),...Oe(w.ephemeralContainers)]}function Lc(r,w,N=!1){const u=He(r),O=He(u.matchLabels),S=In(u.matchExpressions);return!N&&!Object.keys(O).length&&!S.length||Object.entries(O).some(([V,Y])=>typeof Y!="string"||w[V]!==Y)?!1:S.every(V=>{const Y=He(V),C=G(Y.key),L=In(Y.values);if(!C)return!1;switch(Y.operator){case"In":return Object.hasOwn(w,C)&&L.includes(w[C]);case"NotIn":return!Object.hasOwn(w,C)||!L.includes(w[C]);case"Exists":return Object.hasOwn(w,C);case"DoesNotExist":return!Object.hasOwn(w,C);default:return!1}})}const L2={Deployment:"apps/v1",StatefulSet:"apps/v1",ReplicaSet:"apps/v1",DaemonSet:"apps/v1",Job:"batch/v1",CronJob:"batch/v1",StorageClass:"storage.k8s.io/v1",IngressClass:"networking.k8s.io/v1"};function J3(r){const w={resources:[],edges:[],issues:r.flatMap(f=>f.issues),clusters:r.flatMap(f=>f.clusters)},N=new Map,u=(f,m)=>{f.warnings.includes(m)||(f.warnings.push(m),w.issues.push({id:`graph:${w.issues.length}`,severity:"warning",message:m,resourceId:f.id,fileId:f.fileId,document:f.document}))},O=new Map(r.flatMap(f=>f.resources).filter(f=>f.kind==="CustomResourceDefinition").map(f=>[`${G(U(f.raw,"spec","group"))}/${G(U(f.raw,"spec","names","kind"))}`,U(f.raw,"spec","scope")==="Cluster"]));for(const f of r.flatMap(m=>m.resources)){const m={...f,warnings:[...f.warnings]};if(O.get(`${m.apiVersion.split("/")[0]}/${m.kind}`)&&(m.namespace="",m.id=$c(m.kind,m.name,"",m.apiVersion)),N.has(m.id)){u(N.get(m.id),`Duplicate ${m.kind} ${m.name} in ${m.filename}, document ${m.document}. First definition from ${N.get(m.id).filename} is used; remove or rename the duplicate.`);continue}w.resources.push(m),N.set(m.id,m)}const S=[...w.resources],V=(f,m,x)=>w.resources.find(T=>T.kind===f&&T.name===m&&T.namespace===x&&!T.virtual),Y=(f,m,x,T,X)=>{const R=m.missing?"missing":x,M=JSON.stringify([f.id,m.id,R,T]),K=w.edges.find(re=>re.id===M);K?K.evidence.includes(X)||K.evidence.push(X):w.edges.push({id:M,source:f.id,target:m.id,type:R,label:T,evidence:[X]})},C=(f,m,x,T,X=f.namespace,R="References")=>{if(!x)return;const M=Pc.has(m)?"":X;let K=V(m,x,M);if(K||(K={id:$c(m,x,M,L2[m]||"v1"),kind:m,name:x,namespace:M,apiVersion:L2[m]||"v1",raw:{},fileId:"",filename:"Not defined in imported files",document:0,labels:{},missing:!0,warnings:["Referenced resource is not defined in the imported manifests. It may exist in your cluster."]},w.resources.push(K),N.set(K.id,K)),K.missing){const re=S.filter(ke=>ke.kind===m&&ke.name===x&&ke.namespace!==M).map(ke=>ke.namespace);u(f,`Unresolved ${m} “${x}”${M?` in namespace “${M}”`:""}. Import its manifest${re.length?`; found in ${re.join(", ")}, but this reference cannot cross namespaces`:" or verify it already exists in the cluster"}.`)}return Y(f,K,"reference",R,T),K},L=(f,m,x,T,X)=>{const R={...f,id:`${f.id}:${X}`,kind:m,name:x,raw:T,apiVersion:G(T.apiVersion)||"v1",virtual:!0,labels:I1(U(T,"metadata","labels")),warnings:[]};return w.resources.push(R),N.set(R.id,R),R},E=S.filter(f=>Aa.has(f.kind));for(const f of S){if(f.namespace){const m=V("Namespace",f.namespace,"");m&&Y(m,f,"ownership","Namespace",`metadata.namespace = ${f.namespace}`)}for(const m of Oe(U(f.raw,"metadata","ownerReferences"))){const x=V(G(m.kind),G(m.name),f.namespace);x&&(!m.uid||!U(x.raw,"metadata","uid")||m.uid===U(x.raw,"metadata","uid"))&&Y(x,f,"ownership","Owns",`metadata.ownerReferences: ${G(m.kind)}/${G(m.name)}`)}if(Aa.has(f.kind)&&f.kind!=="Pod"&&Object.keys(kl(f)).length){const m=S.filter(x=>x.kind==="Pod"&&x.namespace===f.namespace&&(Oe(U(x.raw,"metadata","ownerReferences")).some(T=>T.name===f.name&&T.kind===f.kind)||!In(U(x.raw,"metadata","ownerReferences")).length&&Lc(U(f.raw,"spec","selector"),x.labels)));if(m.length)for(const x of m)w.edges.some(T=>T.source===f.id&&T.target===x.id)||Y(f,x,"selector","Matches Pod","Controller selector matches Pod labels; ownership is not confirmed without ownerReferences.");else{const x=L(f,"Pod",`${f.name} · pods`,{apiVersion:"v1",kind:"Pod",...kl(f)},"pod-template");Y(f,x,"ownership","Pod template",f.kind==="CronJob"?"spec.jobTemplate.spec.template; represents future Job Pods, not a running Pod.":"spec.template; inferred template, not a running Pod.")}}if(f.kind==="Service"){const m=He(U(f.raw,"spec","selector"));if(Object.keys(m).length){let x=0;for(const T of E)T.namespace===f.namespace&&Lc({matchLabels:m},I1(U(kl(T),"metadata","labels")))&&(x++,Y(f,T,"selector","Selects",`spec.selector ${JSON.stringify(m)} matches ${T.kind==="Pod"?"metadata.labels":"Pod template labels"} in namespace ${f.namespace}.`));x||u(f,`Service selector ${JSON.stringify(m)} matches no Pods or workload templates in namespace ${f.namespace}. Check labels and namespaces.`)}}if(f.kind==="Ingress"){const m=(x,T)=>{const X=G(U(x,"service","name"))||G(U(x,"serviceName")),R=U(x,"service","port","number")??U(x,"service","port","name")??U(x,"servicePort"),M=C(f,"Service",X,`${T} → Service ${X}, port ${String(R??"unspecified")}`,f.namespace,"Routes to");M&&!M.missing&&R!==void 0&&!Oe(U(M.raw,"spec","ports")).some(K=>K.port===R||K.name===R)&&u(f,`Ingress backend ${X} refers to port ${String(R)}, which is not exposed by the Service.`),U(x,"resource")&&u(f,"Ingress resource backend is not a Service; inspect its resource reference manually.")};m(U(f.raw,"spec","defaultBackend")??U(f.raw,"spec","backend"),"Default backend");for(const x of Oe(U(f.raw,"spec","rules")))for(const T of Oe(U(x,"http","paths")))m(T.backend,`${G(x.host)||"*"}${G(T.path)||"/"}`);for(const x of Oe(U(f.raw,"spec","tls")))C(f,"Secret",G(x.secretName),"spec.tls.secretName",f.namespace,"TLS certificate")}if(f.kind==="NetworkPolicy")for(const m of E)m.namespace===f.namespace&&Lc(U(f.raw,"spec","podSelector"),I1(U(kl(m),"metadata","labels")),!0)&&Y(f,m,"selector","Policy applies",`spec.podSelector ${JSON.stringify(U(f.raw,"spec","podSelector")??{})}; selects Pods in ${f.namespace}, not an assertion that traffic is allowed.`);if(Aa.has(f.kind)){for(const x of ki(f)){for(const T of Oe(x.env))C(f,"ConfigMap",G(U(T,"valueFrom","configMapKeyRef","name")),`Container ${G(x.name)} env ${G(T.name)}: configMapKeyRef, key ${G(U(T,"valueFrom","configMapKeyRef","key"))}`),C(f,"Secret",G(U(T,"valueFrom","secretKeyRef","name")),`Container ${G(x.name)} env ${G(T.name)}: secretKeyRef, key ${G(U(T,"valueFrom","secretKeyRef","key"))}`);for(const T of Oe(x.envFrom))C(f,"ConfigMap",G(U(T,"configMapRef","name")),`Container ${G(x.name)} envFrom.configMapRef`),C(f,"Secret",G(U(T,"secretRef","name")),`Container ${G(x.name)} envFrom.secretRef`)}const m=eo(f);for(const x of Oe(m.volumes)){C(f,"ConfigMap",G(U(x,"configMap","name")),`volumes.${G(x.name)}.configMap`),C(f,"Secret",G(U(x,"secret","secretName")),`volumes.${G(x.name)}.secret`),C(f,"PersistentVolumeClaim",G(U(x,"persistentVolumeClaim","claimName")),`volumes.${G(x.name)}.persistentVolumeClaim`,f.namespace,"Mounts");for(const T of Oe(U(x,"projected","sources")))C(f,"ConfigMap",G(U(T,"configMap","name")),`volumes.${G(x.name)}.projected.configMap`),C(f,"Secret",G(U(T,"secret","name")),`volumes.${G(x.name)}.projected.secret`)}for(const x of Oe(m.imagePullSecrets))C(f,"Secret",G(x.name),"spec.imagePullSecrets",f.namespace,"Image credentials");if(C(f,"ServiceAccount",G(m.serviceAccountName)||G(m.serviceAccount),"Pod spec.serviceAccountName",f.namespace,"Runs as"),f.kind==="StatefulSet"){C(f,"Service",G(U(f.raw,"spec","serviceName")),"spec.serviceName: StatefulSet governing service",f.namespace,"Governing Service");for(const[x,T]of Oe(U(f.raw,"spec","volumeClaimTemplates")).entries()){const X=L(f,"PersistentVolumeClaim",`${G(U(T,"metadata","name"))||"unnamed"} · template`,{...T,kind:"PersistentVolumeClaim",apiVersion:"v1"},`claim:${x}`);Y(f,X,"ownership","Claim template","spec.volumeClaimTemplates creates one PVC per StatefulSet Pod; no PV binding is assumed."),C(X,"StorageClass",G(U(T,"spec","storageClassName")),"volumeClaimTemplates.spec.storageClassName","","Storage class")}}}if(f.kind==="PersistentVolumeClaim"&&(C(f,"PersistentVolume",G(U(f.raw,"spec","volumeName")),"spec.volumeName explicitly names the bound volume","","Bound volume"),C(f,"StorageClass",G(U(f.raw,"spec","storageClassName")),"spec.storageClassName","","Storage class")),f.kind==="PersistentVolume"&&(C(f,"PersistentVolumeClaim",G(U(f.raw,"spec","claimRef","name")),"spec.claimRef explicitly reserves this volume",G(U(f.raw,"spec","claimRef","namespace"))||"default","Claim reference"),C(f,"StorageClass",G(U(f.raw,"spec","storageClassName")),"spec.storageClassName","","Storage class")),f.kind==="ServiceAccount")for(const m of[...Oe(f.raw.secrets),...Oe(f.raw.imagePullSecrets)])C(f,"Secret",G(m.name),"ServiceAccount secret reference")}const j=S.filter(f=>f.kind==="Service"),_=(f,m,x,T)=>{if(typeof x!="string"||x.length>2048||/\s|\$\(/.test(x))return;const X=/(?:HOST|ADDR|URL|URI|ENDPOINT|SERVER)(?:$|_)/i.test(m);let R=x;try{/^[a-z][a-z\d+.-]*:\/\//i.test(x)?R=new URL(x).hostname:R=x.split("/")[0].replace(/:\d+$/,"")}catch{return}if(R=R.toLowerCase().replace(/\.$/,""),!X&&!R.includes(".svc"))return;const M=R.split(".");if(!(M.length===1||M.length===2||M.length===3&&M[2]==="svc"||M.length===5&&M.slice(2).join(".")==="svc.cluster.local"))return;const K=M[1]||f.namespace,re=j.find(ke=>ke.name===M[0]&&ke.namespace===K);re&&Y(f,re,"inferred","Inferred dependency",`${T}, key ${m}: host matches Service ${re.name} in namespace ${K}. Heuristic only; not proof of network traffic.`)};for(const f of S){if(f.kind==="ConfigMap")for(const[m,x]of Object.entries(He(f.raw.data)))_(f,m,x,"ConfigMap.data");if(Aa.has(f.kind))for(const m of ki(f)){for(const x of Oe(m.env)){_(f,G(x.name),x.value,`Container ${G(m.name)} env`);const T=G(U(x,"valueFrom","configMapKeyRef","name")),X=G(U(x,"valueFrom","configMapKeyRef","key")),R=V("ConfigMap",T,f.namespace);R&&!R.missing&&_(f,G(x.name),U(R.raw,"data",X),`Container ${G(m.name)} env via ConfigMap ${T}/${X}`)}for(const x of Oe(m.envFrom)){const T=V("ConfigMap",G(U(x,"configMapRef","name")),f.namespace);if(T&&!T.missing)for(const[X,R]of Object.entries(He(T.raw.data)))_(f,`${G(x.prefix)}${X}`,R,`envFrom ConfigMap ${T.name}`)}}}return w}function J2(r,w,N=r){const u={id:N,name:r,text:w,resources:[],clusters:[],issues:[]},O=(C,L,E="warning",j)=>u.issues.push({id:`${N}:${u.issues.length}`,fileId:N,document:C,message:L,severity:E,resourceId:j}),S=(C,L,E=0)=>{if(E>30){O(L,"Nested resource lists exceed 30 levels. Flatten the list.","error");return}if(C==null)return;if(Array.isArray(C)){C.forEach(R=>S(R,L,E+1));return}const j=He(C);if(!Object.keys(j).length){O(L,"Expected a Kubernetes resource mapping, not a scalar or empty mapping.");return}const _=G(j.kind);if(_==="List"||_.endsWith("List")&&Array.isArray(j.items)){Array.isArray(j.items)||O(L,"List.items must be an array.","error"),In(j.items).forEach(R=>S(R,L,E+1));return}if(_==="Cluster"&&G(j.apiVersion).startsWith("kind.x-k8s.io/")){u.clusters.push({filename:r,fileId:N,document:L,name:G(j.name)||"kind",roles:In(j.nodes).map(R=>G(He(R).role)||"unknown role"),raw:j});return}const f=[],m=He(j.metadata);(j.metadata==null||typeof j.metadata!="object"||Array.isArray(j.metadata))&&f.push("metadata is missing or is not a mapping. Add metadata.name.");const x=G(m.name)||`(unnamed ${u.resources.length+1})`;if(G(m.name)||f.push("metadata.name is missing or invalid. This resource cannot resolve named references."),_?K3.has(_)||f.push(`Unsupported kind ${_}; shown as a generic resource. Its relationships may be incomplete.`):f.push("kind is missing or invalid; displayed as Unknown."),G(j.apiVersion)||f.push("apiVersion is missing or invalid."),m.namespace!==void 0&&!G(m.namespace)&&f.push("metadata.namespace must be a non-empty string; using default namespace."),m.labels!==void 0&&(typeof m.labels!="object"||m.labels===null||Array.isArray(m.labels)||Object.values(He(m.labels)).some(R=>typeof R!="string"))&&f.push("metadata.labels must be a mapping of strings. Invalid labels are ignored."),(Aa.has(_)||["Service","Ingress","PersistentVolume","PersistentVolumeClaim","NetworkPolicy"].includes(_))&&(!j.spec||typeof j.spec!="object"||Array.isArray(j.spec))&&f.push("spec is missing or invalid. Add a resource specification to detect relationships."),Aa.has(_)){const R=_==="Pod"?j:_==="CronJob"?U(j,"spec","jobTemplate","spec","template"):U(j,"spec","template");(!Array.isArray(U(R,"spec","containers"))||!In(U(R,"spec","containers")).length)&&f.push("Pod spec.containers is missing or invalid.");for(const K of In(U(R,"spec","containers")))G(He(K).image)||f.push("A container is missing its image.");const M=U(j,"spec","replicas");M!==void 0&&(typeof M!="number"||!Number.isInteger(M)||M<0)&&f.push("spec.replicas must be a non-negative integer.")}const T=Pc.has(_)?"":G(m.namespace)||"default",X=$c(_||"Unknown",x,T,G(j.apiVersion));u.resources.push({id:X,kind:_||"Unknown",apiVersion:G(j.apiVersion),name:x,namespace:T,labels:I1(m.labels),raw:j,fileId:N,filename:r,document:L,warnings:f}),f.forEach(R=>O(L,R,"warning",X))},V=w.split(/^---[ \t]*(?:#.*)?\r?$/m);let Y=0;for(const C of V)if(!(!C.trim()||C.split(`
`).every(L=>!L.trim()||L.trim().startsWith("#")||L.startsWith("%")))){Y++;try{const L=l3(C,{prettyErrors:!1,strict:!0,uniqueKeys:!0});if(L.errors.length){L.errors.forEach(j=>O(Y,`Invalid YAML (${j.code}). Check document ${Y} syntax near character ${j.pos[0]}.`,"error"));continue}L.warnings.forEach(j=>O(Y,`YAML warning: ${j.code}. Check document ${Y}.`));const E=L.toJS({maxAliasCount:50});JSON.stringify(E),S(E,Y)}catch{O(Y,"Unable to read document: cyclic aliases, excessive alias expansion, or invalid structure. Simplify this document.","error")}}return!u.resources.length&&!u.clusters.length&&!u.issues.length&&O(1,"No Kubernetes resources found in this file."),u}function P1(r){const w=(N,u=!1)=>{if(Array.isArray(N))return N.map(V=>w(V,u));if(N===null||typeof N!="object")return N;const O=He(N),S=u||O.kind==="Secret";return Object.fromEntries(Object.entries(O).map(([V,Y])=>[V,S&&["data","stringData"].includes(V)||V==="kubectl.kubernetes.io/last-applied-configuration"?"[REDACTED]":w(Y,S)]))};return He(w(r))}const $3=r=>/\.ya?ml$/i.test(r);async function F3(r){return Promise.all(r.filter(w=>$3(w.name)).map(async w=>{const N=w.webkitRelativePath||w.name;try{if(w.size>5*1024*1024)throw new Error("File exceeds the 5 MB limit. Split it into smaller manifests.");return J2(N,await w.text())}catch(u){return{id:N,name:N,text:"",resources:[],clusters:[],issues:[{id:`${N}:read`,fileId:N,severity:"error",message:u instanceof Error?u.message:"Could not read file."}]}}}))}async function W3(r){const w=async(u,O="")=>{if(u.isFile)return new Promise((S,V)=>u.file(Y=>{Object.defineProperty(Y,"webkitRelativePath",{value:O+Y.name}),S([Y])},V));if(u.isDirectory){const S=u.createReader(),V=[];for(;;){const Y=await new Promise((C,L)=>S.readEntries(C,L));if(!Y.length)break;for(const C of Y)V.push(...await w(C,O+u.name+"/"))}return V}return[]},N=Array.from(r.items).map(u=>u.webkitGetAsEntry?.()).filter(u=>!!u);return N.length?(await Promise.all(N.map(u=>w(u)))).flat():Array.from(r.files)}function F1(r){throw new Error('Could not dynamically require "'+r+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var Bc={exports:{}},B2;function I3(){return B2||(B2=1,(function(r,w){(function(N){r.exports=N()})(function(){return(function(){function N(u,O,S){function V(L,E){if(!O[L]){if(!u[L]){var j=typeof F1=="function"&&F1;if(!E&&j)return j(L,!0);if(Y)return Y(L,!0);var _=new Error("Cannot find module '"+L+"'");throw _.code="MODULE_NOT_FOUND",_}var f=O[L]={exports:{}};u[L][0].call(f.exports,function(m){var x=u[L][1][m];return V(x||m)},f,f.exports,N,u,O,S)}return O[L].exports}for(var Y=typeof F1=="function"&&F1,C=0;C<S.length;C++)V(S[C]);return V}return N})()({1:[function(N,u,O){Object.defineProperty(O,"__esModule",{value:!0}),O.default=void 0;function S(_){"@babel/helpers - typeof";return S=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(f){return typeof f}:function(f){return f&&typeof Symbol=="function"&&f.constructor===Symbol&&f!==Symbol.prototype?"symbol":typeof f},S(_)}function V(_,f){if(!(_ instanceof f))throw new TypeError("Cannot call a class as a function")}function Y(_,f){for(var m=0;m<f.length;m++){var x=f[m];x.enumerable=x.enumerable||!1,x.configurable=!0,"value"in x&&(x.writable=!0),Object.defineProperty(_,L(x.key),x)}}function C(_,f,m){return f&&Y(_.prototype,f),Object.defineProperty(_,"prototype",{writable:!1}),_}function L(_){var f=E(_,"string");return S(f)=="symbol"?f:f+""}function E(_,f){if(S(_)!="object"||!_)return _;var m=_[Symbol.toPrimitive];if(m!==void 0){var x=m.call(_,f);if(S(x)!="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return(f==="string"?String:Number)(_)}O.default=(function(){function _(){var f=this,m=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},x=m.defaultLayoutOptions,T=x===void 0?{}:x,X=m.algorithms,R=X===void 0?["layered","stress","mrtree","radial","force","disco","sporeOverlap","sporeCompaction","rectpacking"]:X,M=m.workerFactory,K=m.workerUrl;if(V(this,_),this.defaultLayoutOptions=T,this.initialized=!1,typeof K>"u"&&typeof M>"u")throw new Error("Cannot construct an ELK without both 'workerUrl' and 'workerFactory'.");var re=M;typeof K<"u"&&typeof M>"u"&&(re=function(tn){return new Worker(tn)});var ke=re(K);if(typeof ke.postMessage!="function")throw new TypeError("Created worker does not provide the required 'postMessage' function.");this.worker=new j(ke),this.worker.postMessage({cmd:"register",algorithms:R}).then(function(ne){return f.initialized=!0}).catch(console.err)}return C(_,[{key:"layout",value:function(m){var x=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},T=x.layoutOptions,X=T===void 0?this.defaultLayoutOptions:T,R=x.logging,M=R===void 0?!1:R,K=x.measureExecutionTime,re=K===void 0?!1:K;return m?this.worker.postMessage({cmd:"layout",graph:m,layoutOptions:X,options:{logging:M,measureExecutionTime:re}}):Promise.reject(new Error("Missing mandatory parameter 'graph'."))}},{key:"knownLayoutAlgorithms",value:function(){return this.worker.postMessage({cmd:"algorithms"})}},{key:"knownLayoutOptions",value:function(){return this.worker.postMessage({cmd:"options"})}},{key:"knownLayoutCategories",value:function(){return this.worker.postMessage({cmd:"categories"})}},{key:"terminateWorker",value:function(){this.worker&&this.worker.terminate()}}])})();var j=(function(){function _(f){var m=this;if(V(this,_),f===void 0)throw new Error("Missing mandatory parameter 'worker'.");this.resolvers={},this.worker=f,this.worker.onmessage=function(x){setTimeout(function(){m.receive(m,x)},0)}}return C(_,[{key:"postMessage",value:function(m){var x=this.id||0;this.id=x+1,m.id=x;var T=this;return new Promise(function(X,R){T.resolvers[x]=function(M,K){M?(T.convertGwtStyleError(M),R(M)):X(K)},T.worker.postMessage(m)})}},{key:"receive",value:function(m,x){var T=x.data,X=m.resolvers[T.id];X&&(delete m.resolvers[T.id],T.error?X(T.error):X(null,T.data))}},{key:"terminate",value:function(){this.worker&&this.worker.terminate()}},{key:"convertGwtStyleError",value:function(m){if(m){var x=m.__java$exception;x&&(x.cause&&x.cause.backingJsObject&&(m.cause=x.cause.backingJsObject,this.convertGwtStyleError(m.cause)),delete m.__java$exception)}}}])})()},{}],2:[function(N,u,O){var S=N("./elk-api.js").default;Object.defineProperty(u.exports,"__esModule",{value:!0}),u.exports=S,S.default=S},{"./elk-api.js":1}]},{},[2])(2)})})(Bc)),Bc.exports}var P3=I3();const e6=K9(P3),t6="/k8s-visualizer/assets/elk-worker.min-C9JGDOE-.js",n6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="cm.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="33.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="771"
     inkscape:window-x="1"
     inkscape:window-y="0"
     inkscape:window-maximized="0"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="10.047501"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="10.047501"
         id="tspan2064"
         sodipodi:role="line">cm</tspan></text>
    <g
       id="g3349"
       transform="translate(0.11778981,0)">
      <path
         inkscape:export-ydpi="376.57999"
         inkscape:export-xdpi="376.57999"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 8.236948,6.2914262 5.825001,0"
         id="path876" />
      <path
         inkscape:export-ydpi="376.57999"
         inkscape:export-xdpi="376.57999"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 5.723058,6.2914262 1.45834,0"
         id="path880" />
      <a
         id="a3346">
        <path
           id="path884"
           d="m 10.353619,8.4080928 3.70833,0"
           inkscape:connector-curvature="0"
           style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
           inkscape:export-xdpi="376.57999"
           inkscape:export-ydpi="376.57999" />
      </a>
      <path
         inkscape:export-ydpi="376.57999"
         inkscape:export-xdpi="376.57999"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 7.839728,8.4080928 1.4583305,0"
         id="path888" />
      <path
         inkscape:export-ydpi="376.57999"
         inkscape:export-xdpi="376.57999"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 10.353619,10.52476 3.70833,0"
         id="path892" />
      <path
         inkscape:export-ydpi="376.57999"
         inkscape:export-xdpi="376.57999"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 7.839728,10.52476 1.4583305,0"
         id="path896" />
      <path
         inkscape:export-ydpi="376.57999"
         inkscape:export-xdpi="376.57999"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 8.236948,12.641428 5.825001,0"
         id="path900" />
      <path
         inkscape:export-ydpi="376.57999"
         inkscape:export-xdpi="376.57999"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 5.723058,12.641428 1.45834,0"
         id="path904" />
    </g>
  </g>
</svg>
`,a6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="cronjob.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="23.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="771"
     inkscape:window-x="106"
     inkscape:window-y="92"
     inkscape:window-maximized="0"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="10.010983"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="10.010983"
         id="tspan2064"
         sodipodi:role="line">cronjob</tspan></text>
    <g
       id="g3340"
       transform="translate(-0.57788824,0)">
      <path
         sodipodi:nodetypes="cccccccsccccccccccccccccccccccscc"
         inkscape:connector-curvature="0"
         id="rect9061"
         d="m 11.672502,3.9600347 0,2.142506 2.20296,0 0,-2.142506 z m 0,3.08405 0,0.5462191 c 0.2587,-0.06122 0.52685,-0.09715 0.80357,-0.09715 0.49701,0 0.96978,0.106323 1.39939,0.2945548 l 0,-0.7436239 z m -6.2838598,0.03307 0,2.1425051 2.20297,0 0,-2.1425051 z m 3.1419301,0 0,2.1425051 0.9281098,0 C 9.7689722,8.6993308 10.208272,8.2650438 10.733542,7.9623709 l 0,-0.8852163 z m -3.1620802,3.1171223 0,2.142506 2.2029701,0 0,-2.142506 z m 3.1517501,0 0,2.142506 0.7064101,0 c -0.16935,-0.410763 -0.26458,-0.859621 -0.26458,-1.329635 0,-0.28008 0.0371,-0.551296 0.0997,-0.812871 z"
         style="opacity:1;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0.70899999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.418, 1.418;stroke-dashoffset:23.0452919;stroke-opacity:1" />
      <path
         id="path9087"
         d="m 12.608072,7.9394728 c -1.7599,0 -3.1997998,1.439912 -3.1997998,3.1998052 0,1.759893 1.4398998,3.199805 3.1997998,3.199805 1.75989,0 3.199799,-1.439912 3.199799,-3.199805 0,-1.7598932 -1.439909,-3.1998052 -3.199799,-3.1998052 z m 1.34392,4.5437232 -1.6639,-1.023938 0,-1.9198832 0.47997,0 0,1.6639002 1.43992,0.863947 z"
         inkscape:connector-curvature="0"
         style="fill:#ffffff;fill-opacity:1;stroke-width:0.31998053" />
    </g>
  </g>
</svg>
`,l6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="deploy.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="6.847496"
     inkscape:cy="33.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="9.9744644"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="9.9744644"
         id="tspan2064"
         sodipodi:role="line">deploy</tspan></text>
    <g
       id="g3340"
       transform="translate(-0.65385546,0)">
      <path
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 10.225062,13.731632 0,0 C 7.7824218,13.847177 5.7050116,11.968386 5.5753417,9.5264634 5.4456516,7.0845405 7.3124018,4.9962905 9.7535318,4.8524795 c 2.4411202,-0.143811 4.5401412,1.71081 4.6980812,4.1510682 l -1.757081,0.1137208 c -0.0954,-1.473818 -1.36311,-2.593935 -2.8374602,-2.50708 -1.47434,0.08686 -2.60178,1.3480761 -2.52346,2.8228991 0.0783,1.4748224 1.333,2.6095384 2.8082502,2.5397534 z"
         id="path1222" />
      <path
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 11.135574,9.0088015 1.39745,3.4205085 3.2263,-3.4205085 z"
         id="path1224" />
    </g>
  </g>
</svg>
`,i6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="ds.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="9.1810446"
     inkscape:cx="28.733452"
     inkscape:cy="30.427122"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="10.016495"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="10.016495"
         id="tspan2064"
         sodipodi:role="line">ds</tspan></text>
    <g
       id="g3343"
       transform="translate(0.58627835,0)">
      <path
         id="path9163"
         d="m 7.708299,5.2827748 6.524989,0 0,4.5833348 -6.524989,0 z"
         inkscape:connector-curvature="0"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52914584;stroke-linecap:square;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.58743756, 1.58743756;stroke-dashoffset:3.66698074;stroke-opacity:1" />
      <path
         inkscape:connector-curvature="0"
         id="path9179"
         d="m 4.350169,13.606752 7.074559,0"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.61833036;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path9167"
         d="m 6.169549,6.6940855 6.524989,0 0,4.5833355 -6.524989,0 z"
         inkscape:connector-curvature="0"
         style="fill:#326ce5;fill-opacity:1;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52914584;stroke-linecap:square;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.58743756, 1.58743756;stroke-dashoffset:3.87863898;stroke-opacity:1" />
      <path
         id="path9171"
         d="m 4.630799,8.1053983 6.524999,0 0,4.5833347 -6.524999,0 z"
         inkscape:connector-curvature="0"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52916664;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1" />
      <path
         id="path9169"
         d="m 4.5865192,8.1226661 6.5250018,0 0,4.5833339 -6.5250018,0 z"
         inkscape:connector-curvature="0"
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10" />
    </g>
  </g>
</svg>
`,s6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="ing.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="28.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="10.008915"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="10.008915"
         id="tspan2064"
         sodipodi:role="line">ing</tspan></text>
    <path
       id="path7709"
       pointer-events="none"
       d="m 12.75799,13.716256 -2.270701,0 -4.9209009,-6.1558614 -1.42366,0 0,-2.0149069 2.31473,0 4.9230119,6.1558533 1.37752,0 0,-1.593474 3.119869,2.599882 -3.119869,2.601983 z m -2.47616,-4.7552748 1.09864,-1.3754256 1.37752,0 0,1.593475 3.119869,-2.5998829 -3.119869,-2.601983 0,1.593483 -2.270701,0 -1.4571904,1.8241102 z m -3.5979219,1.3649428 -1.11752,1.400578 -1.42366,0 0,2.014915 2.31473,0 1.4781699,-1.849278 z"
       inkscape:connector-curvature="0"
       style="fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.20966817" />
  </g>
</svg>
`,c6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="job.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="33.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="10.130872"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="10.130872"
         id="tspan2064"
         sodipodi:role="line">job</tspan></text>
    <g
       id="g3345"
       transform="translate(0.30405635,0)">
      <rect
         y="10.877846"
         x="5.4527321"
         height="2.1426713"
         width="2.2029927"
         id="rect8971"
         style="opacity:1;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0.70899999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.41800002, 1.41800002;stroke-dashoffset:23.0452919;stroke-opacity:1" />
      <rect
         style="opacity:1;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0.70899999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.41800002, 1.41800002;stroke-dashoffset:23.0452919;stroke-opacity:1"
         id="rect8973"
         width="2.2029927"
         height="2.1426713"
         x="8.6047411"
         y="10.877846" />
      <rect
         y="10.877846"
         x="11.756749"
         height="2.1426713"
         width="2.2029927"
         id="rect8975"
         style="opacity:1;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0.70899999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.41800002, 1.41800002;stroke-dashoffset:23.0452919;stroke-opacity:1" />
      <rect
         style="opacity:1;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0.70899999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.41800002, 1.41800002;stroke-dashoffset:23.0452919;stroke-opacity:1"
         id="rect8977"
         width="2.2029927"
         height="2.1426713"
         x="11.756749"
         y="7.7276535" />
      <rect
         y="7.7607269"
         x="8.6148129"
         height="2.1426713"
         width="2.2029927"
         id="rect8979"
         style="opacity:1;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0.70899999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.41800002, 1.41800002;stroke-dashoffset:23.0452919;stroke-opacity:1" />
      <rect
         style="opacity:1;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0.70899999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.41800002, 1.41800002;stroke-dashoffset:23.0452919;stroke-opacity:1"
         id="rect8981"
         width="2.2029927"
         height="2.1426713"
         x="5.4728899"
         y="7.7607269" />
      <rect
         y="4.6436005"
         x="11.756749"
         height="2.1426713"
         width="2.2029927"
         id="rect8983"
         style="opacity:1;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0.70899999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.41800002, 1.41800002;stroke-dashoffset:23.0452919;stroke-opacity:1" />
    </g>
  </g>
</svg>
`,o6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="netpol.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="23.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="10.017183"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="10.017183"
         id="tspan2064"
         sodipodi:role="line">netpol</tspan></text>
    <path
       style="fill:#ffffff;fill-opacity:1;stroke-width:0.4190996"
       d="m 9.489284,4.611987 c -2.3134298,0 -4.1909959,1.877567 -4.1909959,4.1909968 0,2.3134302 1.8775661,4.1909962 4.1909959,4.1909962 0.518788,0 1.013889,-0.09837 1.472578,-0.270944 l 0,-0.987172 c 0,-0.335904 0.274739,-0.900641 0.610641,-0.900646 l 0,-0.9159582 c 0,-0.459262 0.684616,-1.236604 1.527425,-1.236604 0.205882,0 0.401081,0.04145 0.580353,0.11541 C 13.677581,6.486915 11.801062,4.611981 9.489284,4.611981 Z m 0.8382,1.466849 1.466847,1.4668488 -1.047748,0 0,1.676398 -0.8381984,0 0,-1.676398 -1.0477506,0 z m -2.095496,2.3050478 0.8382,0 0,1.6763992 1.04775,0 -1.466851,1.466848 -1.4668458,-1.466848 1.0477488,0 z m 4.973532,1.039564 c -0.598162,0 -1.083765,0.485603 -1.083765,1.0837672 l 0,0.64993 c -0.238401,0 -0.433013,0.194618 -0.433013,0.433015 l 0,1.734515 c 0,0.238401 0.194616,0.433017 0.433013,0.433017 l 2.167531,0 c 0.238398,0 0.433013,-0.194616 0.433013,-0.433017 l 0,-1.734515 c 0,-0.238397 -0.194615,-0.433015 -0.433013,-0.433015 l 0,-0.64993 c 0,-0.5981642 -0.485602,-1.0837672 -1.083766,-1.0837672 z m 0,0.433014 c 0.359768,0 0.649933,0.2909862 0.649933,0.6507532 l 0,0.64993 -1.299865,0 0,-0.64993 c 0,-0.359767 0.290167,-0.6507532 0.649932,-0.6507532 z"
       id="path7594"
       inkscape:connector-curvature="0"
       sodipodi:nodetypes="ssscscsscsccccccccccccccccsscsssssscssssccss" />
  </g>
</svg>
`,u6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="ns.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="23.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="9.9717083"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="9.9717083"
         id="tspan2064"
         sodipodi:role="line">ns</tspan></text>
    <rect
       y="6.3689628"
       x="6.1734986"
       height="6.6900792"
       width="7.6735892"
       id="rect8790"
       style="opacity:1;fill:none;fill-opacity:1;fill-rule:nonzero;stroke:#ffffff;stroke-width:0.40000001;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:0.80000001, 0.4;stroke-dashoffset:3.44000006;stroke-opacity:1" />
  </g>
</svg>
`,r6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="pod.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="33.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="10.017183"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="10.017183"
         id="tspan2064"
         sodipodi:role="line">pod</tspan></text>
    <g
       id="g3341"
       transform="translate(0.12766661,0)">
      <path
         inkscape:export-ydpi="376.57999"
         inkscape:export-xdpi="376.57999"
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="M 6.2617914,7.036086 9.8826317,5.986087 13.503462,7.036086 9.8826317,8.086087 Z"
         id="path910" />
      <path
         inkscape:export-ydpi="376.57999"
         inkscape:export-xdpi="376.57999"
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 6.2617914,7.43817 0,3.852778 3.3736103,1.868749 0.0167,-4.713193 z"
         id="path912" />
      <path
         inkscape:export-ydpi="376.57999"
         inkscape:export-xdpi="376.57999"
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 13.503462,7.43817 0,3.852778 -3.37361,1.868749 -0.0167,-4.713193 z"
         id="path914" />
    </g>
  </g>
</svg>
`,f6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="pv.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="6.847496"
     inkscape:cy="28.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="9.9338121"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="9.9338121"
         id="tspan2064"
         sodipodi:role="line">pv</tspan></text>
    <g
       id="g3341"
       transform="translate(-0.18983289,0)">
      <path
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 5.5709614,7.9105849 0,0 c 0,0.621121 2.0725401,1.124639 4.6291706,1.124639 2.556609,0 4.629159,-0.503518 4.629159,-1.124639 l 0,3.0423911 c 0,0.62112 -2.07255,1.124638 -4.629159,1.124638 -2.5566305,0 -4.6291706,-0.503518 -4.6291706,-1.124638 z"
         id="path1114" />
      <path
         style="fill:#ffffff;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 5.5709614,7.9105849 0,0 c 0,-0.621119 2.0725401,-1.124637 4.6291706,-1.124637 2.556609,0 4.629159,0.503518 4.629159,1.124637 l 0,0 c 0,0.621121 -2.07255,1.124639 -4.629159,1.124639 -2.5566305,0 -4.6291706,-0.503518 -4.6291706,-1.124639 z"
         id="path1116" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#326ce5;stroke-width:0.26458332;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 14.829291,7.9105849 0,0 c 0,0.621121 -2.07255,1.124639 -4.629159,1.124639 -2.5566205,0 -4.6291706,-0.503518 -4.6291706,-1.124639 l 0,0 c 0,-0.621119 2.0725501,-1.124637 4.6291706,-1.124637 2.556609,0 4.629159,0.503518 4.629159,1.124637 l 0,3.0423911 c 0,0.62112 -2.07255,1.124638 -4.629159,1.124638 -2.5566205,0 -4.6291706,-0.503518 -4.6291706,-1.124638 l 0,-3.0423911"
         id="path1120" />
    </g>
  </g>
</svg>
`,d6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="pvc.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="11.313708"
     inkscape:cx="21.212338"
     inkscape:cy="25.692001"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="9.9303675"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="9.9303675"
         id="tspan2064"
         sodipodi:role="line">pvc</tspan></text>
    <path
       id="path1134"
       d="m 14.63946,8.0766413 0,0 c 0,0.6211207 -2.07255,1.1246391 -4.62916,1.1246391 -2.5566224,0 -4.629173,-0.5035184 -4.629173,-1.1246391 l 0,0 c 0,-0.621119 2.0725506,-1.124637 4.629173,-1.124637 2.55661,0 4.62916,0.503518 4.62916,1.124637 l 0,3.0423917 c 0,0.62112 -2.07255,1.124638 -4.62916,1.124638 -2.5566224,0 -4.629173,-0.503518 -4.629173,-1.124638 l 0,-3.0423917"
       inkscape:connector-curvature="0"
       style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52916664;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:2.11666669, 0.52916668;stroke-dashoffset:0;stroke-opacity:1" />
  </g>
</svg>
`,m6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="rs.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="23.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="9.9730864"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="9.9730864"
         id="tspan2064"
         sodipodi:role="line">rs</tspan></text>
    <g
       id="g3342"
       transform="translate(0.16298107,0)">
      <path
         style="fill:#326ce5;fill-opacity:1;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52899998;stroke-linecap:square;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.58700001, 1.58700001;stroke-dashoffset:3.66597009;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 8.123609,5.5524084 6.52499,0 0,4.5833346 -6.52499,0 z"
         id="path1158" />
      <path
         style="fill:#326ce5;fill-opacity:1;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52914584;stroke-linecap:square;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.58743756, 1.58743756;stroke-dashoffset:3.87863898;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 6.5848588,6.9637194 6.5249902,0 0,4.5833346 -6.5249902,0 z"
         id="path1162" />
      <path
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 5.0461088,8.3750314 6.5250002,0 0,4.5833346 -6.5250002,0 z"
         id="path1164" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52916664;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 5.0461088,8.3750314 6.5250002,0 0,4.5833346 -6.5250002,0 z"
         id="path1166" />
    </g>
  </g>
</svg>
`,p6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="sa.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="33.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="10.024763"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="10.024763"
         id="tspan2064"
         sodipodi:role="line">sa</tspan></text>
    <path
       id="path7707"
       pointer-events="none"
       d="m 10.011101,4.386304 -4.0416,1.7960879 0,2.694944 c 0,2.4912431 1.7249582,4.8224371 4.0416,5.3882601 2.316646,-0.565823 4.039985,-2.897017 4.039985,-5.3882601 l 0,-2.694944 z m 0,1.9027893 c 0.522179,0 0.994236,0.315246 1.193084,0.7986194 0.200461,0.4833734 0.09053,1.0394998 -0.279679,1.4097132 -0.370214,0.368594 -0.9263352,0.48014 -1.4097136,0.279679 C 9.033038,8.5766379 8.7177916,8.1061935 8.7177916,7.5824021 c 0,-0.7145504 0.5787584,-1.2933088 1.2933094,-1.2933088 z m 2.423347,5.3478427 c 0,0.03232 -0.0097,0.06305 -0.0275,0.09053 -0.02908,0.04363 -0.05817,0.08892 -0.09053,0.130946 -0.570675,0.78569 -1.378991,1.366061 -2.305331,1.653824 -0.927947,-0.287763 -1.7362694,-0.868134 -2.3069438,-1.653824 -0.03232,-0.04204 -0.06143,-0.0873 -0.09053,-0.130946 -0.01778,-0.0275 -0.0275,-0.05817 -0.0275,-0.09053 l 0,-0.717789 c 0,-0.9909963 1.6166448,-1.4905377 2.4249618,-1.4905377 0.808323,0 2.423348,0.4995414 2.423348,1.4905377 z"
       inkscape:connector-curvature="0"
       style="fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.16166396" />
  </g>
</svg>
`,h6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="sc.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8.01"
     inkscape:cx="1.9474799"
     inkscape:cy="26.225672"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="9.9799767"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="9.9799767"
         id="tspan2064"
         sodipodi:role="line">sc</tspan></text>
    <path
       style="fill:#326ce5;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:0.20757428;stroke-linecap:square;stroke-miterlimit:10"
       inkscape:connector-curvature="0"
       d="m 5.4198595,10.526751 0,0 c 0,0.376676 2.10346,0.682033 4.6982195,0.682033 2.594751,0 4.69821,-0.305357 4.69821,-0.682033 l 0,1.845045 c 0,0.376674 -2.103459,0.68203 -4.69821,0.68203 -2.5947595,0 -4.6982195,-0.305356 -4.6982195,-0.68203 z"
       id="path6473" />
    <path
       style="fill:#326ce5;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:0.20757428;stroke-linecap:square;stroke-miterlimit:10"
       inkscape:connector-curvature="0"
       d="m 5.4198595,10.526751 0,0 c 0,-0.376674 2.10346,-0.6820334 4.6982195,-0.6820334 2.594751,0 4.69821,0.3053594 4.69821,0.6820334 l 0,0 c 0,0.376676 -2.103459,0.682033 -4.69821,0.682033 -2.5947595,0 -4.6982195,-0.305357 -4.6982195,-0.682033 z"
       id="path6475" />
    <path
       style="fill:#ffffff;fill-opacity:1;fill-rule:evenodd;stroke:#eeeeee;stroke-width:0.20757429;stroke-linecap:square;stroke-miterlimit:10;stroke-opacity:1"
       inkscape:connector-curvature="0"
       d="m 5.4198595,8.2170433 0,0 c 0,0.376676 2.10346,0.6820319 4.6982195,0.6820319 2.594751,0 4.69821,-0.3053559 4.69821,-0.6820319 l 0,1.8450457 c 0,0.376674 -2.103459,0.68203 -4.69821,0.68203 -2.5947595,0 -4.6982195,-0.305356 -4.6982195,-0.68203 z"
       id="path6479" />
    <path
       style="fill:#326ce5;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:0.20757428;stroke-linecap:square;stroke-miterlimit:10"
       inkscape:connector-curvature="0"
       d="m 5.4198595,8.2170433 0,0 c 0,-0.376675 2.10346,-0.6820325 4.6982195,-0.6820325 2.594751,0 4.69821,0.3053575 4.69821,0.6820325 l 0,0 c 0,0.376676 -2.103459,0.6820319 -4.69821,0.6820319 -2.5947595,0 -4.6982195,-0.3053559 -4.6982195,-0.6820319 z"
       id="path6481" />
    <path
       id="path6487"
       d="m 5.4199585,5.6616598 0,0 c 0,-0.376674 2.103456,-0.682032 4.6982235,-0.682032 2.594746,0 4.698212,0.305358 4.698212,0.682032 l 0,0 c 0,0.376676 -2.103466,0.682032 -4.698212,0.682032 -2.5947675,0 -4.6982235,-0.305356 -4.6982235,-0.682032 z"
       inkscape:connector-curvature="0"
       style="fill:#326ce5;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:0.20757428;stroke-linecap:square;stroke-miterlimit:10" />
    <g
       id="g3347"
       transform="translate(-0.10787059,0)">
      <path
         id="path6477"
         d="m 14.816289,10.881103 0,0 c 0,0.376676 -2.103459,0.682033 -4.69821,0.682033 -2.5947495,0 -4.6982195,-0.305357 -4.6982195,-0.682033 l 0,0 c 0,-0.376675 2.10347,-0.682031 4.6982195,-0.682031 2.594751,0 4.69821,0.305356 4.69821,0.682031 l 0,1.845046 c 0,0.376673 -2.103459,0.682029 -4.69821,0.682029 -2.5947495,0 -4.6982195,-0.305356 -4.6982195,-0.682029 l 0,-1.845046"
         inkscape:connector-curvature="0"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.41499999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.66000002, 0.415;stroke-dashoffset:0;stroke-opacity:1" />
      <path
         id="path6483"
         d="m 14.816289,8.2170433 0,0 c 0,0.376676 -2.103459,0.6820319 -4.69821,0.6820319 -2.5947495,0 -4.6982195,-0.3053559 -4.6982195,-0.6820319 l 0,0 c 0,-0.376675 2.10347,-0.6820325 4.6982195,-0.6820325 2.594751,0 4.69821,0.3053575 4.69821,0.6820325 l 0,1.8450457 c 0,0.376674 -2.103459,0.68203 -4.69821,0.68203 -2.5947495,0 -4.6982195,-0.305356 -4.6982195,-0.68203 l 0,-1.8450457"
         inkscape:connector-curvature="0"
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.41499999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:none;stroke-opacity:1" />
      <path
         style="fill:#326ce5;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:0.20757428;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 5.4199585,5.6616598 0,0 c 0,0.376676 2.103456,0.682032 4.6982235,0.682032 2.594746,0 4.698212,-0.305356 4.698212,-0.682032 l 0,1.845045 c 0,0.3766745 -2.103466,0.6820305 -4.698212,0.6820305 -2.5947675,0 -4.6982235,-0.305356 -4.6982235,-0.6820305 z"
         id="path6485" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.41514859;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.66059433, 0.41514858;stroke-dashoffset:0;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 14.816394,5.6616598 0,0 c 0,0.376676 -2.103466,0.682032 -4.698212,0.682032 -2.5947575,0 -4.6982235,-0.305356 -4.6982235,-0.682032 l 0,0 c 0,-0.376674 2.103466,-0.682032 4.6982235,-0.682032 2.594746,0 4.698212,0.305358 4.698212,0.682032 l 0,1.845045 c 0,0.3766745 -2.103466,0.6820305 -4.698212,0.6820305 -2.5947575,0 -4.6982235,-0.305356 -4.6982235,-0.6820305 l 0,-1.845045"
         id="path6489" />
    </g>
  </g>
</svg>
`,g6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="secret.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="28.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.882332"
       x="9.976531"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.882332"
         x="9.976531"
         id="tspan2064"
         sodipodi:role="line">secret</tspan></text>
    <g
       id="g3347"
       transform="translate(0.05710921,0)">
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 10.414299,8.0912253 3.708331,0"
         id="path922" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79400003;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:none;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 8.2976282,5.9745582 5.8250018,0"
         id="path930" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 5.7837382,5.9745582 1.45834,0"
         id="path934" />
      <path
         style="fill:#ffffff;fill-rule:evenodd;stroke:#326ce5;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 7.7183782,8.4321603 0,0 c 0,-1.1667021 1.0110897,-2.1125011 2.2583305,-2.1125011 1.2472403,0 2.2583303,0.945799 2.2583303,2.1125011 l -1.05624,0 0,0 c 0,-0.583351 -0.5382,-1.0562501 -1.2020903,-1.0562501 -0.6638904,0 -1.2020808,0.4728991 -1.2020808,1.0562501 z"
         id="path936" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 10.414299,10.207893 3.708331,0"
         id="path942" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 8.2976282,12.32456 5.8250018,0"
         id="path950" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.79374999;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 5.7837382,12.32456 1.45834,0"
         id="path954" />
      <path
         style="fill:#ffffff;fill-rule:evenodd;stroke:#326ce5;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 7.1622182,8.3691063 5.6166608,0 0,3.6583337 -5.6166608,0 z"
         id="path956" />
      <circle
         r="0.55515254"
         cy="10.198272"
         cx="9.9705448"
         id="path7280"
         style="opacity:1;fill:#326ce5;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0.26478875;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:0.52957746, 0.26478873;stroke-dashoffset:5.01860619;stroke-opacity:1" />
    </g>
  </g>
</svg>
`,y6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="sts.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="28.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.937424,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;direction:ltr;writing-mode:lr-tb;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="10.056596"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="10.056596"
         id="tspan2064"
         sodipodi:role="line">sts</tspan></text>
    <g
       id="g4221"
       transform="translate(0.26877762,0)">
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52914584;stroke-linecap:square;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.58743761, 1.58743761;stroke-dashoffset:3.66698074;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 8.0530333,5.1290756 6.5250067,0 0,4.583335 -6.5250067,0 z"
         id="path1234" />
      <g
         id="g4213">
        <path
           id="path1238"
           d="m 6.5142849,6.5403876 6.5250071,0 0,4.5833354 -6.5250071,0 z"
           inkscape:connector-curvature="0"
           style="fill:#326ce5;fill-opacity:1;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52914584;stroke-linecap:square;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:1.58743761, 1.58743761;stroke-dashoffset:3.87863898;stroke-opacity:1" />
        <path
           id="path1240"
           d="m 4.9755578,7.9516984 6.5249912,0 0,4.5833346 -6.5249912,0 z"
           inkscape:connector-curvature="0"
           style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10" />
        <path
           id="path1242"
           d="m 4.9755578,7.9516984 6.5249912,0 0,4.5833346 -6.5249912,0 z"
           inkscape:connector-curvature="0"
           style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.5291667;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1" />
        <path
           id="path1246"
           d="m 5.5087198,9.2260482 0,0 c 0,-0.4294054 1.2218881,-0.7775054 2.7291615,-0.7775054 1.5072743,0 2.7291787,0.3481 2.7291787,0.7775054 l 0,0 c 0,0.4294054 -1.2219044,0.7775068 -2.7291787,0.7775068 -1.5072734,0 -2.7291615,-0.3481014 -2.7291615,-0.7775068 z"
           inkscape:connector-curvature="0"
           style="fill:#ffffff;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10" />
        <path
           id="path1248"
           d="m 10.967067,9.2260482 0,0 c 0,0.4294054 -1.2219064,0.7775068 -2.7291777,0.7775068 -1.5072734,0 -2.7291614,-0.3481014 -2.7291614,-0.7775068 l 0,0 c 0,-0.4294054 1.221888,-0.7775054 2.7291614,-0.7775054 1.5072733,0 2.7291777,0.3481 2.7291777,0.7775054 l 0,2.1033228 c 0,0.429405 -1.2219064,0.777506 -2.7291777,0.777506 -1.5072734,0 -2.7291614,-0.348101 -2.7291614,-0.777506 l 0,-2.1033228"
           inkscape:connector-curvature="0"
           style="fill:#000000;fill-opacity:0;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10" />
        <path
           id="path1250"
           d="m 10.967067,9.2260482 0,0 c 0,0.4294054 -1.2219064,0.7775068 -2.7291777,0.7775068 -1.5072734,0 -2.7291614,-0.3481014 -2.7291614,-0.7775068 l 0,0 c 0,-0.4294054 1.221888,-0.7775054 2.7291614,-0.7775054 1.5072733,0 2.7291777,0.3481 2.7291777,0.7775054 l 0,2.1033228 c 0,0.429405 -1.2219064,0.777506 -2.7291777,0.777506 -1.5072734,0 -2.7291614,-0.348101 -2.7291614,-0.777506 l 0,-2.1033228"
           inkscape:connector-curvature="0"
           style="fill:none;fill-rule:evenodd;stroke:#326ce5;stroke-width:0.5291667;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1" />
      </g>
    </g>
  </g>
</svg>
`,v6=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="18.035334mm"
   height="17.500378mm"
   viewBox="0 0 18.035334 17.500378"
   version="1.1"
   id="svg13826"
   inkscape:version="0.91 r13725"
   sodipodi:docname="svc.svg">
  <defs
     id="defs13820" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="8"
     inkscape:cx="16.847496"
     inkscape:cy="28.752239"
     inkscape:document-units="mm"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1440"
     inkscape:window-height="775"
     inkscape:window-x="0"
     inkscape:window-y="1"
     inkscape:window-maximized="1"
     fit-margin-top="0"
     fit-margin-left="0"
     fit-margin-right="0"
     fit-margin-bottom="0" />
  <metadata
     id="metadata13823">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Calque 1"
     inkscape:groupmode="layer"
     id="layer1"
     transform="translate(-0.99262638,-1.174181)">
    <g
       id="g70"
       transform="matrix(1.0148887,0,0,1.0148887,16.902146,-2.698726)">
      <path
         inkscape:export-ydpi="250.55"
         inkscape:export-xdpi="250.55"
         inkscape:export-filename="new.png"
         inkscape:connector-curvature="0"
         id="path3055"
         d="m -6.8492015,4.2724668 a 1.1191255,1.1099671 0 0 0 -0.4288818,0.1085303 l -5.8524037,2.7963394 a 1.1191255,1.1099671 0 0 0 -0.605524,0.7529759 l -1.443828,6.2812846 a 1.1191255,1.1099671 0 0 0 0.151943,0.851028 1.1191255,1.1099671 0 0 0 0.06362,0.08832 l 4.0508,5.036555 a 1.1191255,1.1099671 0 0 0 0.874979,0.417654 l 6.4961011,-0.0015 a 1.1191255,1.1099671 0 0 0 0.8749788,-0.416906 L 1.3818872,15.149453 A 1.1191255,1.1099671 0 0 0 1.5981986,14.210104 L 0.15212657,7.9288154 A 1.1191255,1.1099671 0 0 0 -0.45339794,7.1758396 L -6.3065496,4.3809971 A 1.1191255,1.1099671 0 0 0 -6.8492015,4.2724668 Z"
         style="fill:#326ce5;fill-opacity:1;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
      <path
         id="path3054-2-9"
         d="M -6.8523435,3.8176372 A 1.1814304,1.171762 0 0 0 -7.3044284,3.932904 l -6.1787426,2.9512758 a 1.1814304,1.171762 0 0 0 -0.639206,0.794891 l -1.523915,6.6308282 a 1.1814304,1.171762 0 0 0 0.160175,0.89893 1.1814304,1.171762 0 0 0 0.06736,0.09281 l 4.276094,5.317236 a 1.1814304,1.171762 0 0 0 0.92363,0.440858 l 6.8576188,-0.0015 a 1.1814304,1.171762 0 0 0 0.9236308,-0.44011 l 4.2745966,-5.317985 a 1.1814304,1.171762 0 0 0 0.228288,-0.990993 L 0.53894439,7.6775738 A 1.1814304,1.171762 0 0 0 -0.10026101,6.8834313 L -6.2790037,3.9321555 A 1.1814304,1.171762 0 0 0 -6.8523435,3.8176372 Z m 0.00299,0.4550789 a 1.1191255,1.1099671 0 0 1 0.5426517,0.1085303 l 5.85315169,2.7948425 A 1.1191255,1.1099671 0 0 1 0.15197811,7.9290648 L 1.598051,14.21035 a 1.1191255,1.1099671 0 0 1 -0.2163123,0.939348 l -4.0493032,5.037304 a 1.1191255,1.1099671 0 0 1 -0.8749789,0.416906 l -6.4961006,0.0015 a 1.1191255,1.1099671 0 0 1 -0.874979,-0.417652 l -4.0508,-5.036554 a 1.1191255,1.1099671 0 0 1 -0.06362,-0.08832 1.1191255,1.1099671 0 0 1 -0.151942,-0.851028 l 1.443827,-6.2812853 a 1.1191255,1.1099671 0 0 1 0.605524,-0.7529758 l 5.8524036,-2.7963395 a 1.1191255,1.1099671 0 0 1 0.4288819,-0.1085303 z"
         style="color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:Sans;-inkscape-font-specification:Sans;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;baseline-shift:baseline;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:0;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate"
         text-anchor="start"
         inkscape:connector-curvature="0" />
    </g>
    <text
       id="text2066"
       y="16.811775"
       x="9.9799767"
       style="font-style:normal;font-weight:normal;font-size:10.58333302px;line-height:6.61458349px;font-family:Sans;letter-spacing:0px;word-spacing:0px;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:0.26458332px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
       xml:space="preserve"><tspan
         style="font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:2.82222223px;font-family:Arial;-inkscape-font-specification:'Arial, Normal';text-align:center;writing-mode:lr-tb;fill:#ffffff;fill-opacity:1;stroke-width:0.26458332px"
         text-anchor="middle"
         y="16.811775"
         x="9.9799767"
         id="tspan2064"
         sodipodi:role="line">svc</tspan></text>
    <g
       id="g3345"
       transform="translate(0.09238801,0)">
      <path
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 4.4949896,11.260826 2.9083311,0 0,2.041667 -2.9083311,0 z"
         id="path964" />
      <path
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 8.4637407,11.260826 2.9083303,0 0,2.041667 -2.9083303,0 z"
         id="path966" />
      <path
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 12.432491,11.260826 2.90833,0 0,2.041667 -2.90833,0 z"
         id="path968" />
      <path
         style="fill:#ffffff;fill-rule:evenodd;stroke:none;stroke-width:0.26458332;stroke-linecap:square;stroke-miterlimit:10"
         inkscape:connector-curvature="0"
         d="m 7.6137407,5.2082921 4.6083303,0 0,2.041667 -4.6083303,0 z"
         id="path970" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52916664;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 9.9179005,7.2499601 0,2.005449 -3.966671,0 0,2.0028859"
         id="path978" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52899998;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-dasharray:none;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 9.9179005,7.2499601 0,2.005449 3.9666705,0 0,2.0028859"
         id="path986" />
      <path
         style="fill:none;fill-rule:evenodd;stroke:#ffffff;stroke-width:0.52916664;stroke-linecap:butt;stroke-linejoin:round;stroke-miterlimit:10;stroke-opacity:1"
         inkscape:connector-curvature="0"
         d="m 9.9095538,7.2512251 0,2.005449 0.0167,0 0,2.0028859"
         id="path982" />
    </g>
  </g>
</svg>
`,Vc=180,Gc=164,k6=Object.assign({"../assets/kubernetes/cm.svg":n6,"../assets/kubernetes/cronjob.svg":a6,"../assets/kubernetes/deploy.svg":l6,"../assets/kubernetes/ds.svg":i6,"../assets/kubernetes/ing.svg":s6,"../assets/kubernetes/job.svg":c6,"../assets/kubernetes/netpol.svg":o6,"../assets/kubernetes/ns.svg":u6,"../assets/kubernetes/pod.svg":r6,"../assets/kubernetes/pv.svg":f6,"../assets/kubernetes/pvc.svg":d6,"../assets/kubernetes/rs.svg":m6,"../assets/kubernetes/sa.svg":p6,"../assets/kubernetes/sc.svg":h6,"../assets/kubernetes/secret.svg":g6,"../assets/kubernetes/sts.svg":y6,"../assets/kubernetes/svc.svg":v6}),x6={Deployment:"deploy",StatefulSet:"sts",DaemonSet:"ds",ReplicaSet:"rs",Pod:"pod",Job:"job",CronJob:"cronjob",Service:"svc",Ingress:"ing",NetworkPolicy:"netpol",ConfigMap:"cm",Secret:"secret",PersistentVolume:"pv",PersistentVolumeClaim:"pvc",StorageClass:"sc",Namespace:"ns",ServiceAccount:"sa"},b6='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 3 85 20 96 58 72 92 28 92 4 58 15 20Z" fill="#326ce5" stroke="white" stroke-width="3"/><path d="m30 34 20-10 20 10v25L50 70 30 59Z m0 0 20 12 20-12 M50 46v24" fill="none" stroke="white" stroke-width="3"/><text x="50" y="85" text-anchor="middle" fill="white" font-family="sans-serif" font-size="11">resource</text></svg>',Yc=new Map;function e0(r){if(!Yc.has(r)){const w=k6[`../assets/kubernetes/${x6[r]}.svg`]||b6;Yc.set(r,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(w)}`)}return Yc.get(r)}function Fc(r){if(r.missing)return"Not found in imported manifests";if(r.kind==="Service")return Oe(U(r.raw,"spec","ports")).map(u=>`${String(u.port)}/${String(u.protocol||"TCP")}`).join(" · ")||String(U(r.raw,"spec","type")||"ClusterIP");if(r.kind==="PersistentVolumeClaim")return`${String(U(r.raw,"spec","resources","requests","storage")||"Storage")} · ${String(U(r.raw,"spec","storageClassName")??"default class")}`;const w=U(r.raw,"spec","replicas");if(typeof w=="number")return`${w} replica${w===1?"":"s"}`;if(r.virtual)return"Pod template";const N=ki(r)[0]?.image;return typeof N=="string"?N:r.kind}const yi=238,xl=108;let V2;const Zc=r=>r.filter(w=>w.type!=="inferred"&&w.label!=="Governing Service"&&w.label!=="Namespace"),Xc=r=>({"elk.algorithm":"layered","elk.direction":r,"elk.spacing.nodeNode":"46","elk.layered.spacing.nodeNodeBetweenLayers":"70","elk.layered.crossingMinimization.strategy":"LAYER_SWEEP","elk.layered.nodePlacement.strategy":"NETWORK_SIMPLEX","elk.edgeRouting":"ORTHOGONAL"}),Qc=r=>r.map(w=>({id:w.id,sources:[w.source],targets:[w.target]}));async function w6(r,w,N="kubernetes"){V2??=new e6({workerUrl:t6});const u=V2;if(N==="cards")return((await u.layout({id:"root",layoutOptions:Xc("RIGHT"),children:r.map(x=>({id:x.id,width:yi,height:xl})),edges:Qc(Zc(w))})).children||[]).map(x=>({id:x.id,type:"resource",position:{x:x.x||0,y:x.y||0},width:yi,height:xl,data:{resource:r.find(T=>T.id===x.id),diagramStyle:N}}));const O=r.filter(m=>m.kind==="Namespace"&&!m.missing),S=new Map(O.map(m=>[m.name,m])),V=m=>S.get(m.namespace)?.id,Y=[],C=[];for(const m of O){const x=r.filter(R=>V(R)===m.id),T=new Set(x.map(R=>R.id)),X=await u.layout({id:m.id,layoutOptions:{...Xc("DOWN"),"elk.separateConnectedComponents":"false","elk.padding":"[top=92,left=32,bottom=36,right=32]"},children:x.map(R=>({id:R.id,width:Vc,height:Gc})),edges:Qc(Zc(w).filter(R=>T.has(R.source)&&T.has(R.target)))});C.push({id:m.id,type:"resource",position:{x:0,y:0},style:{width:Math.max(300,X.width||0),height:Math.max(210,X.height||0),pointerEvents:"none"},width:Math.max(300,X.width||0),height:Math.max(210,X.height||0),dragHandle:".namespace-heading",zIndex:-1,data:{resource:m,diagramStyle:N,namespaceGroup:!0}});for(const R of X.children||[])Y.push({id:R.id,type:"resource",parentId:m.id,extent:"parent",position:{x:R.x||32,y:R.y||92},width:Vc,height:Gc,data:{resource:x.find(M=>M.id===R.id),diagramStyle:N}})}const L=r.filter(m=>m.kind!=="Namespace"&&!V(m)||m.kind==="Namespace"&&m.missing),E=[...C,...L.map(m=>({id:m.id,type:"resource",position:{x:0,y:0},width:Vc,height:Gc,data:{resource:m,diagramStyle:N}}))],j=new Map(r.map(m=>[m.id,V(m)||m.id])),_=Zc(w).map(m=>({...m,source:j.get(m.source),target:j.get(m.target)})).filter(m=>m.source!==m.target),f=await u.layout({id:"root",layoutOptions:Xc("RIGHT"),children:E.map(m=>({id:m.id,width:m.width,height:m.height})),edges:Qc(_)});for(const m of E){const x=f.children?.find(T=>T.id===m.id);m.position={x:x?.x||0,y:x?.y||0}}return[...E,...Y]}function S6(r){const w=new Map(r.map(N=>[N.id,N]));return r.map(N=>{let{x:u,y:O}=N.position,S=N.parentId;const V=new Set([N.id]);for(;S&&!V.has(S);){V.add(S);const Y=w.get(S);if(!Y)break;u+=Y.position.x,O+=Y.position.y,S=Y.parentId}return{...N,position:{x:u,y:O}}})}function Wc(r,w){const N=URL.createObjectURL(r),u=document.createElement("a");u.href=N,u.download=w,u.click(),setTimeout(()=>URL.revokeObjectURL(N),1e3)}function z6(r){Wc(new Blob([JSON.stringify({...r,resources:r.resources.map(w=>({...w,raw:P1(w.raw)})),clusters:r.clusters.map(w=>({...w,raw:P1(w.raw)}))},null,2)],{type:"application/json"}),"kube-atlas-graph.json")}const rt=r=>r.replace(/[<>&"']/g,w=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&apos;"})[w]),W1=(r,w=28)=>r.length>w?r.slice(0,w-1)+"…":r,Wn={reference:"#64748b",ownership:"#8c9bab",selector:"#13a28c",inferred:"#9471dc",missing:"#df8b28"};function A6(r,w,N=!1){r=S6(r);const u=Math.min(0,...r.map(f=>f.position.x))-40,O=Math.min(0,...r.map(f=>f.position.y))-70,S=Math.max(400,...r.map(f=>f.position.x+(f.width||yi)))-u+40,V=Math.max(180,...r.map(f=>f.position.y+(f.height||xl)))-O+40,Y=N?"#101923":"#f5f7fa",C=N?"#e7edf5":"#172b41",L=N?"#1b2938":"#ffffff",E=w.map(f=>{const m=r.find(re=>re.id===f.source),x=r.find(re=>re.id===f.target);if(!m||!x||m.data.diagramStyle==="kubernetes"&&f.label==="Namespace")return"";if(m.data.diagramStyle==="kubernetes"){const[re,ke,ne]=J9({sourceX:m.position.x+(m.width||180)/2,sourceY:m.position.y+(m.height||164),targetX:x.position.x+(x.width||180)/2,targetY:x.position.y,sourcePosition:Fn.Bottom,targetPosition:Fn.Top,borderRadius:8});return`<g><title>${rt(f.evidence.join(`
`))}</title><path d="${re}" fill="none" stroke="${Wn[f.type]}" stroke-width="1.5" ${["inferred","missing"].includes(f.type)?'stroke-dasharray="6 5"':""} marker-end="url(#arrow-${f.type})"/><text x="${ke}" y="${ne-6}" text-anchor="middle" fill="${Wn[f.type]}" font-size="10">${rt(f.label)}</text></g>`}const T=m.position.x+yi,X=m.position.y+xl/2,R=x.position.x,M=x.position.y+xl/2,K=(T+R)/2;return`<g><title>${rt(f.evidence.join(`
`))}</title><path d="M${T} ${X} C${K} ${X} ${K} ${M} ${R} ${M}" fill="none" stroke="${Wn[f.type]}" stroke-width="1.5" ${["inferred","missing"].includes(f.type)?'stroke-dasharray="6 5"':""} marker-end="url(#arrow-${f.type})"/><text x="${K}" y="${(X+M)/2-6}" text-anchor="middle" fill="${Wn[f.type]}" font-size="11">${rt(f.label)}</text></g>`}).join(""),j=r.filter(f=>f.data.namespaceGroup).map(f=>`<g transform="translate(${f.position.x},${f.position.y})"><rect width="${f.width}" height="${f.height}" rx="16" fill="${N?"#1b2338":"#f4f1fa"}" stroke="${N?"#67758a":"#8392a8"}" stroke-width="1.5" stroke-dasharray="7 5"/><image href="${rt(e0("Namespace"))}" x="22" y="15" width="45" height="45"/><text x="79" y="33" fill="${C}" font-size="12">Namespace</text><text x="79" y="55" fill="${C}" font-size="18" font-weight="600">${rt(f.data.resource.name)}</text></g>`).join(""),_=r.filter(f=>!f.data.namespaceGroup).map(f=>{const m=f.data.resource;return f.data.diagramStyle==="kubernetes"?`<g transform="translate(${f.position.x},${f.position.y})"><title>${rt(m.name)}</title>${m.missing?'<rect width="180" height="164" rx="9" fill="none" stroke="#d49a45" stroke-dasharray="5 4"/>':""}<image href="${rt(e0(m.kind))}" x="47" y="3" width="86" height="86" opacity="${m.virtual?".67":"1"}"/><text x="90" y="103" fill="${C}" opacity=".65" font-size="10" text-anchor="middle">${rt(m.kind)}</text><text x="90" y="122" fill="${C}" font-size="14" font-weight="600" text-anchor="middle">${rt(W1(m.name,24))}</text><text x="90" y="140" fill="${C}" opacity=".7" font-size="10" text-anchor="middle">${rt(W1(Fc(m),30))}</text>${m.missing||m.virtual?`<text x="174" y="15" text-anchor="end" fill="${m.missing?"#b47a23":"#6e7c9b"}" font-size="8">${m.missing?"MISSING":"VIRTUAL"}</text>`:""}</g>`:`<g transform="translate(${f.position.x},${f.position.y})"><rect width="${yi}" height="${xl}" rx="10" fill="${L}" stroke="${m.missing?"#df8b28":"#7b8b9b"}" ${m.virtual||m.missing?'stroke-dasharray="5 4"':""}/><text x="16" y="25" fill="${m.missing?"#df8b28":"#13a28c"}" font-size="11">${rt(m.kind.toUpperCase())}${m.missing?" · MISSING":m.virtual?" · VIRTUAL":""}</text><text x="16" y="53" fill="${C}" font-size="15" font-weight="600">${rt(W1(m.name))}</text><text x="16" y="82" fill="${C}" opacity="0.65" font-size="12">${rt(W1(m.namespace||"Cluster-scoped"))}</text></g>`}).join("");return{width:S,height:V,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${V}" viewBox="${u} ${O} ${S} ${V}" font-family="system-ui,sans-serif"><defs>${Object.entries(Wn).map(([f,m])=>`<marker id="arrow-${f}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="${m}"/></marker>`).join("")}</defs><rect x="${u}" y="${O}" width="${S}" height="${V}" fill="${Y}"/><text x="${u+30}" y="${O+30}" fill="${C}" font-size="17" font-weight="600">Kube Atlas · Architecture</text>${j}${E}${_}</svg>`}}async function N6(r,w,N,u){const{svg:O,width:S,height:V}=A6(w,N,u),Y=new Blob([O],{type:"image/svg+xml;charset=utf-8"});if(r==="svg"){Wc(Y,"kube-atlas.svg");return}const C=URL.createObjectURL(Y);try{const L=new Image;L.src=C,await L.decode();const E=Math.min(2,8192/Math.max(S,V),Math.sqrt(24e6/(S*V))),j=document.createElement("canvas");j.width=Math.ceil(S*E),j.height=Math.ceil(V*E);const _=j.getContext("2d");if(!_)throw new Error("Canvas export unavailable. Try SVG.");_.drawImage(L,0,0,j.width,j.height);const f=await new Promise((m,x)=>j.toBlob(T=>T?m(T):x(new Error("PNG export failed. Try SVG.")),"image/png"));Wc(f,"kube-atlas.png")}finally{URL.revokeObjectURL(C)}}const T6={Deployment:Kc,StatefulSet:D2,DaemonSet:Q2,ReplicaSet:Kc,Service:R3,Ingress:M3,ConfigMap:T3,Secret:N3,Pod:S3,Job:Q3,CronJob:Y3,PersistentVolumeClaim:U2,PersistentVolume:U2,StorageClass:D2,NetworkPolicy:B3,Namespace:j3,ServiceAccount:X3};function to(r){return["Service","Ingress"].includes(r)?"teal":["ConfigMap","Secret"].includes(r)?"amber":["PersistentVolume","PersistentVolumeClaim","StorageClass","StatefulSet"].includes(r)?"violet":r==="Namespace"?"slate":["Job","CronJob"].includes(r)?"pink":"blue"}function no({kind:r,size:w=18}){const N=T6[r]||w3;return o.jsx(N,{size:w})}function G2(r){if(r.missing)return"Not found in imported manifests";if(r.kind==="Service")return`${String(U(r.raw,"spec","type")||"ClusterIP")}  ·  ${Oe(U(r.raw,"spec","ports")).map(N=>":"+String(N.port)).join(", ")}`;if(r.kind==="PersistentVolumeClaim")return`${String(U(r.raw,"spec","resources","requests","storage")||"Storage")}  ·  ${String(U(r.raw,"spec","storageClassName")??"default class")}`;if(r.kind==="Namespace")return"Resource boundary";const w=ki(r)[0]?.image;return w?String(w):r.namespace||"Cluster-scoped"}const j6=ee.memo(function({data:w,selected:N}){const u=w.resource;return w.namespaceGroup?o.jsxs("div",{className:`namespace-frame ${N?"selected":""} ${w.highlighted?"highlighted":""}`,children:[o.jsxs("div",{className:"namespace-heading",children:[o.jsx("img",{src:e0("Namespace"),alt:"Namespace"}),o.jsxs("div",{children:[o.jsx("span",{children:"Namespace"}),o.jsx("strong",{children:u.name})]})]}),o.jsx(vl,{type:"target",position:Fn.Top}),o.jsx(vl,{type:"source",position:Fn.Bottom})]}):w.diagramStyle==="kubernetes"?o.jsxs("div",{className:`resource-node kube-node ${u.missing?"missing":""} ${u.virtual?"virtual":""} ${N?"selected":""} ${w.highlighted?"highlighted":""} ${w.dimmed?"dimmed":""}`,children:[o.jsx(vl,{type:"target",position:Fn.Top}),o.jsxs("div",{className:"kube-symbol",children:[o.jsx("img",{src:e0(u.kind),alt:"",draggable:!1}),u.warnings.length>0&&!u.missing&&o.jsx(vi,{size:15,className:"kube-warning"})]}),o.jsx("span",{className:"kind-label",children:u.kind}),o.jsx("div",{className:"node-name",title:u.name,children:u.name}),o.jsx("div",{className:"node-subtitle",title:Fc(u),children:Fc(u)}),u.missing?o.jsx("span",{className:"state-tag",children:"MISSING"}):u.virtual?o.jsx("span",{className:"state-tag",children:"VIRTUAL"}):null,o.jsx(vl,{type:"source",position:Fn.Bottom})]}):o.jsxs("div",{className:`resource-node ${to(u.kind)} ${u.missing?"missing":""} ${u.virtual?"virtual":""} ${N?"selected":""} ${w.highlighted?"highlighted":""} ${w.dimmed?"dimmed":""}`,children:[o.jsx(vl,{type:"target",position:Fn.Left}),o.jsxs("div",{className:"node-top",children:[o.jsxs("span",{className:"kind-label",children:[o.jsx(no,{kind:u.kind,size:15}),u.kind==="PersistentVolumeClaim"?"PVC":u.kind]}),u.missing?o.jsx("span",{className:"state-tag",children:"MISSING"}):u.virtual?o.jsx("span",{className:"state-tag",children:"VIRTUAL"}):u.warnings.length?o.jsx(vi,{size:14,className:"warning-color"}):null]}),o.jsxs("div",{className:"node-name",title:u.name,children:[u.name,typeof U(u.raw,"spec","replicas")=="number"&&o.jsxs("span",{className:"replica-count",children:["×",String(U(u.raw,"spec","replicas"))]})]}),o.jsx("div",{className:"node-subtitle",title:G2(u),children:G2(u)}),o.jsx(vl,{type:"source",position:Fn.Right})]})});function E6(r){const w=[...new Set(r.graph.resources.map(u=>u.kind))].sort(),N=[...new Set(r.graph.resources.map(u=>u.namespace).filter(Boolean))].sort();return o.jsxs("aside",{className:"sidebar",children:[o.jsxs("div",{className:"sidebar-scroll",children:[o.jsxs("div",{className:"panel-heading",children:[o.jsx("span",{children:"EXPLORER"}),o.jsx("span",{className:"local-label",children:"LOCAL"})]}),o.jsxs("div",{className:"sidebar-section",children:[o.jsxs("div",{className:"section-title",children:[o.jsxs("h3",{children:["Manifest files ",o.jsx("span",{className:"count",children:r.files.length})]}),o.jsx("button",{className:"icon-button",title:"Add YAML files","aria-label":"Add YAML files",onClick:r.onImport,children:o.jsx(U3,{size:17})})]}),o.jsx("div",{className:"file-list",children:r.files.map(u=>o.jsxs("div",{className:"file-row",children:[o.jsx("span",{className:u.clusters.length?"teal-text":"muted",children:u.clusters.length?o.jsx(L3,{size:16}):o.jsx(X2,{size:16})}),o.jsxs("div",{title:u.name,children:[o.jsx("span",{children:u.name.split("/").pop()}),o.jsxs("small",{children:[u.clusters.length?"kind cluster configuration":`${u.resources.length} resource${u.resources.length!==1?"s":""}`,u.issues.length>0&&` · ${u.issues.length} issue${u.issues.length>1?"s":""}`]})]}),o.jsx("button",{className:"icon-button remove-file",title:`Remove ${u.name}`,"aria-label":`Remove ${u.name}`,onClick:()=>r.onRemove(u.id),children:o.jsx(bl,{size:13})})]},u.id))}),o.jsxs("button",{className:"directory-button",onClick:r.onDirectory,children:[o.jsx(Ic,{size:16})," Import directory"]}),o.jsx("p",{className:"sidebar-hint",children:"Drop YAML files or a folder anywhere"})]}),o.jsxs("div",{className:"sidebar-section",children:[o.jsxs("div",{className:"section-title",children:[o.jsx("h3",{children:"Resources"}),o.jsx(V3,{size:15})]}),o.jsxs("label",{className:"search-box",children:[o.jsx(H3,{size:16}),o.jsx("input",{"aria-label":"Search resources",placeholder:"Find a resource…",value:r.search,onChange:u=>r.setSearch(u.target.value)}),r.search&&o.jsx("button",{"aria-label":"Clear search",className:"icon-button",onClick:()=>r.setSearch(""),children:o.jsx(bl,{size:12})})]}),o.jsxs("label",{className:"select-wrap",children:[o.jsxs("select",{"aria-label":"Filter namespace",value:r.namespace,onChange:u=>r.setNamespace(u.target.value),children:[o.jsx("option",{value:"all",children:"All namespaces"}),o.jsx("option",{value:"cluster",children:"Cluster-scoped"}),N.map(u=>o.jsx("option",{children:u},u))]}),o.jsx(Z2,{size:14})]}),o.jsx("div",{className:"resource-groups",children:w.map(u=>{const O=r.graph.resources.filter(S=>S.kind===u&&(r.namespace==="all"||(r.namespace==="cluster"?!S.namespace:S.namespace===r.namespace))&&`${S.name} ${S.kind} ${S.namespace}`.toLowerCase().includes(r.search.toLowerCase()));return o.jsxs("div",{className:"resource-group",children:[o.jsxs("label",{className:"kind-toggle",children:[o.jsx("input",{type:"checkbox",checked:!r.hiddenKinds.has(u),onChange:()=>r.toggleKind(u)}),o.jsx("span",{className:to(u),children:o.jsx(no,{kind:u,size:15})}),o.jsx("span",{children:u==="PersistentVolumeClaim"?"PVC":u}),o.jsx("span",{className:"count",children:O.length})]}),!r.hiddenKinds.has(u)&&O.map(S=>o.jsxs("button",{className:`resource-row ${r.selected===S.id?"active":""} ${S.missing?"unresolved":""}`,onClick:()=>r.onSelect(S.id),children:[o.jsx("span",{children:S.name}),S.missing?o.jsx("span",{className:"tiny-tag",children:"missing"}):S.virtual?o.jsx("span",{className:"tiny-tag",children:"virtual"}):null]},S.id))]},u)})})]})]}),o.jsxs("button",{className:"reset-button",disabled:!r.files.length,onClick:r.onReset,children:[o.jsx(Z3,{size:15})," Reset workspace"]})]})}const M6={resource:j6};function O6(r){const[w,N,u]=$9([]),[O,S]=ee.useState("kubernetes"),[V,Y]=ee.useState(0),[C,L]=ee.useState(!1),[E,j]=ee.useState(""),_=ee.useRef(null),f=F9(),m=ee.useRef(f);m.current=f,ee.useEffect(()=>{let M=!1;return L(!0),j(""),w6(r.resources,r.edges,O).then(K=>{M||(N(K),requestAnimationFrame(()=>{M||m.current.fitView({padding:.16,maxZoom:1,duration:300}).finally(()=>{M||L(!1)})}))}).catch(()=>{M||(j("Automatic layout failed. Showing a grid; retry with Re-layout."),N(r.resources.map((K,re)=>({id:K.id,type:"resource",data:{resource:K},position:{x:re%4*300,y:Math.floor(re/4)*160}}))),L(!1))}),()=>{M=!0}},[r.resources,r.edges,V,N,O]);const x=r.onNodes;ee.useEffect(()=>{x(w)},[w,x]);const T=ee.useMemo(()=>w.map(M=>({...M,selected:r.selected===M.id,data:{...M.data,highlighted:!!r.search&&`${M.data.resource.name} ${M.data.resource.kind} ${M.data.resource.namespace}`.toLowerCase().includes(r.search.toLowerCase()),dimmed:!!r.search&&!`${M.data.resource.name} ${M.data.resource.kind} ${M.data.resource.namespace}`.toLowerCase().includes(r.search.toLowerCase())}})),[w,r.selected,r.search]),X=ee.useMemo(()=>r.edges.filter(M=>O==="cards"||M.label!=="Namespace").map(M=>({id:M.id,source:M.source,target:M.target,label:M.label,type:O==="kubernetes"?"smoothstep":"default",pathOptions:{borderRadius:8},style:{stroke:Wn[M.type],strokeWidth:M.type==="ownership"?1:1.6,strokeDasharray:M.type==="inferred"?"6 5":M.type==="missing"?"3 4":void 0,opacity:M.type==="ownership"&&M.label==="Namespace"?.4:.85},labelStyle:{fill:Wn[M.type],fontSize:10},labelBgStyle:{fill:r.dark?"#111c28":"#f7f9fc",fillOpacity:.95},markerEnd:{type:W9.ArrowClosed,color:Wn[M.type],width:14,height:14},interactionWidth:22})),[r.edges,r.dark,O]),R=ee.useCallback(async()=>{try{document.fullscreenElement?await document.exitFullscreen():await _.current?.requestFullscreen()}catch{j("Fullscreen is unavailable in this browser.")}},[]);return o.jsxs("main",{className:`canvas-area ${O==="kubernetes"?"kube-canvas":""}`,ref:_,children:[o.jsxs("div",{className:"canvas-toolbar",children:[o.jsxs("div",{className:"canvas-title",children:[o.jsx(E3,{size:17}),o.jsx("strong",{children:"Architecture"}),o.jsx("span",{className:"canvas-divider"}),o.jsxs("span",{children:[r.resources.length," nodes"]})]}),o.jsxs("div",{className:"canvas-actions",children:[o.jsxs("select",{className:"diagram-style","aria-label":"Diagram style",value:O,onChange:M=>S(M.target.value),children:[o.jsx("option",{value:"kubernetes",children:"Kubernetes"}),o.jsx("option",{value:"cards",children:"Cards"})]}),o.jsxs("label",{className:"toggle-label",children:[o.jsx("input",{type:"checkbox",checked:r.inferred,onChange:M=>r.setInferred(M.target.checked)}),o.jsx("span",{className:"switch"})," Inferred"]}),o.jsxs("button",{title:"Re-layout","aria-label":"Re-layout",onClick:()=>Y(M=>M+1),disabled:C,children:[o.jsx(H2,{size:15,className:C?"spinning":""}),o.jsx("span",{children:"Re-layout"})]}),o.jsx("button",{className:"icon-button",title:"Fit to screen","aria-label":"Fit to screen",onClick:()=>{f.fitView({padding:.16,duration:300})},children:o.jsx(q3,{size:17})}),o.jsx("button",{className:"icon-button",title:"Fullscreen","aria-label":"Fullscreen",onClick:()=>{R()},children:o.jsx(_3,{size:16})})]})]}),r.hasFiles?o.jsxs(o.Fragment,{children:[o.jsxs(I9,{nodes:T,edges:X,nodeTypes:M6,onNodesChange:u,onNodeClick:(M,K)=>r.onSelect(K.id),onEdgeClick:(M,K)=>r.onEdge(K.id),onPaneClick:r.onClear,colorMode:r.dark?"dark":"light",minZoom:.08,maxZoom:2,nodesConnectable:!1,deleteKeyCode:null,fitView:!0,fitViewOptions:{padding:.16},proOptions:{hideAttribution:!1},children:[O==="cards"&&o.jsx(P9,{variant:e3.Dots,gap:20,size:1,color:r.dark?"#293849":"#d7dee7"}),o.jsx(t3,{showInteractive:!1}),o.jsx(n3,{pannable:!0,zoomable:!0,nodeColor:M=>M.data.resource?.missing?"#dc9b4f":"#72969f",maskColor:r.dark?"#101923bb":"#eef2f6aa"})]}),C&&o.jsxs("div",{className:"layout-status",role:"status",children:[o.jsx(H2,{size:14,className:"spinning"})," Arranging architecture…"]}),!C&&!r.resources.length&&o.jsx("div",{className:"no-results",children:"No resources match these filters. Adjust the namespace or resource types."})]}):o.jsxs("div",{className:"empty-canvas",children:[o.jsx("div",{className:"empty-grid-icon",children:o.jsx(Q2,{size:40})}),o.jsx("span",{className:"eyebrow",children:"YOUR ARCHITECTURE, BEFORE DEPLOYMENT"}),o.jsx("h1",{children:"Make sense of your manifests."}),o.jsxs("p",{children:["Drop Kubernetes YAML files or a directory to explore",o.jsx("br",{}),"how your services, workloads, and dependencies connect."]}),o.jsxs("div",{children:[o.jsxs("button",{className:"primary-button",onClick:r.onImport,children:[o.jsx(K2,{size:17})," Import manifests"]}),o.jsxs("button",{className:"secondary-button",onClick:r.onSample,children:[o.jsx(Ic,{size:17})," Explore URL shortener"]})]}),o.jsxs("span",{className:"empty-note",children:[o.jsx(x3,{size:14})," .yaml & .yml · Multiple files · Entire directories"]})]}),E&&o.jsx("div",{className:"canvas-error",role:"alert",children:E}),o.jsxs("div",{className:"legend",children:[o.jsxs("span",{children:[o.jsx("i",{className:"legend-line reference"}),"Reference"]}),o.jsxs("span",{children:[o.jsx("i",{className:"legend-line selector"}),"Selector"]}),o.jsxs("span",{children:[o.jsx("i",{className:"legend-line inferred"}),"Inferred"]}),o.jsxs("span",{children:[o.jsx("i",{className:"legend-line missing"}),"Missing"]}),o.jsxs("span",{children:[o.jsx("i",{className:"legend-square"}),"Virtual resource"]})]})]})}function C6({value:r}){return o.jsx("pre",{className:"detail-value",children:typeof r=="string"?r:JSON.stringify(r,null,2)})}function _6({resource:r,edge:w,graph:N,onClose:u,onSelect:O}){if(w)return o.jsxs("aside",{className:"details",children:[o.jsxs("div",{className:"panel-heading",children:[o.jsx("span",{children:"RELATIONSHIP"}),o.jsx("button",{className:"icon-button",onClick:u,"aria-label":"Close details",children:o.jsx(bl,{size:17})})]}),o.jsxs("div",{className:"detail-content",children:[o.jsx("div",{className:`detail-icon ${w.type==="missing"?"amber":"teal"}`,children:o.jsx(C3,{})}),o.jsx("h2",{children:w.label}),o.jsx("span",{className:`badge ${w.type}`,children:w.type}),o.jsx("h3",{children:"Connection"}),[w.source,w.target].map((E,j)=>o.jsxs("button",{className:"connection",onClick:()=>O(E),children:[o.jsxs("span",{children:[j?"To":"From"," · ",N.resources.find(_=>_.id===E)?.kind]}),o.jsx("strong",{children:N.resources.find(_=>_.id===E)?.name}),o.jsx(R2,{size:14})]},E)),o.jsx("h3",{children:"Why this connection exists"}),w.evidence.map(E=>o.jsx("p",{className:"evidence",children:E},E))]})]});if(!r)return o.jsxs("aside",{className:"details",children:[o.jsxs("div",{className:"panel-heading",children:[o.jsx("span",{children:"INSPECTOR"}),o.jsx(q2,{size:16})]}),o.jsxs("div",{className:"inspector-empty",children:[o.jsx("div",{className:"detail-icon teal",children:o.jsx(q2,{size:24})}),o.jsx("h2",{children:"A closer look"}),o.jsx("p",{children:"Select a resource to inspect its configuration, or an edge to see the evidence behind a connection."}),o.jsxs("div",{className:"inspector-tip",children:[o.jsx(Jc,{size:18}),o.jsx("span",{children:"All processing happens in your browser. Your manifests stay local."})]})]}),o.jsxs("div",{className:"workspace-summary",children:[o.jsx("h3",{children:"Workspace overview"}),o.jsxs("div",{children:[o.jsx("span",{children:"Explicit resources"}),o.jsx("b",{children:N.resources.filter(E=>!E.virtual&&!E.missing).length})]}),o.jsxs("div",{children:[o.jsx("span",{children:"Virtual resources"}),o.jsx("b",{children:N.resources.filter(E=>E.virtual).length})]}),o.jsxs("div",{children:[o.jsx("span",{children:"Relationships"}),o.jsx("b",{children:N.edges.length})]}),o.jsxs("div",{children:[o.jsx("span",{children:"Unresolved references"}),o.jsx("b",{className:"warning-color",children:N.resources.filter(E=>E.missing).length})]}),N.clusters.map((E,j)=>o.jsxs("div",{className:"cluster-card",children:[o.jsxs("strong",{children:["kind · ",E.name]}),o.jsxs("p",{children:[E.roles.length," node",E.roles.length!==1?"s":""," · ",E.roles.join(", ")]}),o.jsx("small",{children:E.filename}),o.jsxs("details",{children:[o.jsx("summary",{children:"Cluster configuration"}),o.jsx("pre",{children:E2(P1(E.raw))})]})]},j))]})]});const S=r,V=ki(S),Y=eo(S),C=[["Labels",S.labels],["Selectors",U(S.raw,"spec","selector")??U(S.raw,"spec","podSelector")],["Pod template labels",U(kl(S),"metadata","labels")],["Container images",V.map(E=>({name:E.name,image:E.image}))],["Replicas",U(S.raw,"spec","replicas")],["Ports",U(S.raw,"spec","ports")??V.flatMap(E=>Array.isArray(E.ports)?E.ports:[])],["Environment",V.flatMap(E=>[...Array.isArray(E.env)?E.env:[],...Array.isArray(E.envFrom)?E.envFrom:[]])],["Volumes",Y.volumes??U(S.raw,"spec","volumeClaimTemplates")],["Storage",U(S.raw,"spec","resources")]],L=N.edges.filter(E=>E.source===S.id||E.target===S.id);return o.jsxs("aside",{className:"details",children:[o.jsxs("div",{className:"panel-heading",children:[o.jsx("span",{children:"RESOURCE DETAILS"}),o.jsx("button",{className:"icon-button",onClick:u,"aria-label":"Close details",children:o.jsx(bl,{size:17})})]}),o.jsxs("div",{className:"detail-content",children:[o.jsx("div",{className:`detail-icon ${to(S.kind)}`,children:o.jsx(no,{kind:S.kind,size:25})}),o.jsx("div",{className:"detail-kind",children:S.kind}),o.jsx("h2",{children:S.name}),S.missing&&o.jsx("span",{className:"badge missing",children:"Unresolved dependency"}),S.virtual&&o.jsx("span",{className:"badge inferred",children:"Inferred template · not deployed"}),o.jsxs("dl",{className:"metadata",children:[o.jsx("dt",{children:"Namespace"}),o.jsx("dd",{children:S.namespace||"Cluster-scoped"}),o.jsx("dt",{children:"API version"}),o.jsx("dd",{children:S.apiVersion||"Unknown"}),o.jsx("dt",{children:"Source"}),o.jsxs("dd",{children:[S.filename,S.document>0&&o.jsxs("small",{children:["Document ",S.document]})]})]}),S.warnings.map(E=>o.jsxs("div",{className:"warning-box",children:[o.jsx(vi,{size:16}),o.jsx("p",{children:E})]},E)),S.kind==="Secret"&&o.jsxs("div",{className:"safe-note",children:[o.jsx(Jc,{size:16})," Secret data is redacted in details and exports."]}),C.filter(([,E])=>E!==void 0&&(typeof E!="object"||(Array.isArray(E)?E.length>0:Object.keys(He(E)).length>0))).map(([E,j])=>o.jsxs("section",{children:[o.jsx("h3",{children:E}),o.jsx(C6,{value:j})]},E)),o.jsxs("h3",{children:["Connections ",o.jsx("span",{className:"count",children:L.length})]}),L.map(E=>{const j=N.resources.find(_=>_.id===(E.source===S.id?E.target:E.source));return o.jsxs("button",{className:"connection",onClick:()=>O(j.id),children:[o.jsxs("span",{children:[E.source===S.id?"Outgoing":"Incoming"," · ",E.label]}),o.jsxs("strong",{children:[j.kind," / ",j.name]}),o.jsx(R2,{size:13})]},E.id)}),!S.missing&&o.jsxs("details",{className:"yaml-view",children:[o.jsxs("summary",{children:["Read-only YAML ",o.jsx("span",{children:"redacted"})]}),o.jsx("pre",{children:E2(P1(S.raw),{lineWidth:0})})]})]})]})}const D6=Object.assign({"../fixtures/url-shortener/00-namespace.yaml":r3,"../fixtures/url-shortener/10-configmap.yaml":f3,"../fixtures/url-shortener/20-postgres.yaml":d3,"../fixtures/url-shortener/30-redis.yaml":m3,"../fixtures/url-shortener/40-migration-job.yaml":p3,"../fixtures/url-shortener/50-api.yaml":h3,"../fixtures/url-shortener/kind-config.yaml":g3});function R6(){const[r,w]=ee.useState([]),[N,u]=ee.useState(""),[O,S]=ee.useState("all"),[V,Y]=ee.useState(new Set),[C,L]=ee.useState(!0),[E,j]=ee.useState(),[_,f]=ee.useState(),[m,x]=ee.useState(()=>{try{return localStorage.getItem("kube-atlas-theme")==="dark"}catch{return!1}}),[T,X]=ee.useState(!1),[R,M]=ee.useState(!1),[K,re]=ee.useState(!1),[ke,ne]=ee.useState(!1),[tn,Le]=ee.useState(""),ft=ee.useRef(null),dt=ee.useRef(null),at=ee.useRef(0),nn=ee.useRef([]),an=ee.useRef(0),fe=ee.useMemo(()=>J3(r),[r]),H=ee.useMemo(()=>fe.resources.filter(q=>!V.has(q.kind)&&(O==="all"||(O==="cluster"?!q.namespace:q.namespace===O||!q.namespace&&q.kind!=="Namespace"||q.kind==="Namespace"&&q.name===O))),[fe,V,O]),F=ee.useMemo(()=>{const q=new Set(H.map(Ce=>Ce.id));return fe.edges.filter(Ce=>q.has(Ce.source)&&q.has(Ce.target)&&(C||Ce.type!=="inferred"))},[fe,H,C]),W=fe.resources.filter(q=>q.missing).length,be=fe.resources.filter(q=>!q.virtual&&!q.missing).length,me=async q=>{const Ce=an.current;ne(!0),Le("");try{const Ie=await F3(q);if(Ce!==an.current)return;if(!Ie.length){Le("No YAML files found. Choose .yaml or .yml files.");return}w(ea=>{const J=new Map(ea.map(le=>[le.id,le]));return Ie.forEach(le=>J.set(le.id,le)),[...J.values()]}),Le(`Imported ${Ie.length} file${Ie.length>1?"s":""}. Files with the same path replace earlier imports.`)}catch{Le("Could not import these files. Try the file picker or split the directory into smaller groups.")}finally{ne(!1)}},Vt=async q=>{q.preventDefault(),at.current=0,re(!1);try{const Ce=W3(q.dataTransfer);await me(await Ce)}catch{Le("Unable to read the dropped directory. Use Import directory instead.")}},Dt=q=>{j(q),f(void 0)},Pn=ee.useCallback(q=>{nn.current=q},[]),mt=()=>{an.current++,w([]),j(void 0),f(void 0),u(""),S("all"),Y(new Set),M(!1),Le("Workspace cleared.")},xn=()=>{an.current++,w(Object.entries(D6).map(([q,Ce])=>J2(q.split("/").pop(),Ce))),S("all"),Y(new Set),u(""),j(void 0),f(void 0),Le("Loaded the seven supplied URL shortener manifests, including kind configuration.")},Na=async q=>{X(!1);try{q==="json"?z6(fe):await N6(q,nn.current,F,m),Le(`${q.toUpperCase()} exported. Secret payloads are redacted.`)}catch(Ce){Le(Ce instanceof Error?Ce.message:"Export failed. Try SVG.")}};return o.jsxs("div",{className:`app ${m?"dark":""}`,onDragEnter:q=>{q.dataTransfer.types.includes("Files")&&(q.preventDefault(),at.current++,re(!0))},onDragLeave:q=>{q.preventDefault(),at.current--,at.current<=0&&re(!1)},onDragOver:q=>{q.preventDefault(),q.dataTransfer.dropEffect="copy"},onDrop:q=>{Vt(q)},children:[o.jsx("input",{ref:ft,type:"file",accept:".yaml,.yml",multiple:!0,hidden:!0,"aria-label":"Import YAML files",onChange:q=>{me(Array.from(q.target.files||[])),q.target.value=""}}),o.jsx("input",{ref:dt,type:"file",multiple:!0,hidden:!0,"aria-label":"Import YAML directory",webkitdirectory:"",directory:"",onChange:q=>{me(Array.from(q.target.files||[])),q.target.value=""}}),o.jsxs("header",{className:"app-header",children:[o.jsxs("div",{className:"brand",children:[o.jsx("div",{className:"brand-mark",children:o.jsx(Kc,{size:24})}),o.jsxs("div",{children:[o.jsx("strong",{children:"Kube Atlas"}),o.jsx("span",{children:"KUBERNETES VISUALIZER"})]}),o.jsx("span",{className:"header-divider"}),o.jsx("span",{className:"workspace-name",children:"Local workspace"})]}),o.jsxs("div",{className:"header-actions",children:[o.jsxs("span",{className:"privacy-badge",children:[o.jsx(Jc,{size:14})," Browser only"]}),o.jsx("button",{className:"icon-button theme-button","aria-label":m?"Switch to light theme":"Switch to dark theme",onClick:()=>{x(!m);try{localStorage.setItem("kube-atlas-theme",m?"light":"dark")}catch{}},children:m?o.jsx(G3,{size:18}):o.jsx(D3,{size:18})}),o.jsxs("div",{className:"export-wrap",children:[o.jsxs("button",{className:"secondary-button",disabled:!r.length,onClick:()=>X(!T),"aria-expanded":T,children:[o.jsx(z3,{size:16}),o.jsx("span",{children:"Export"}),o.jsx(Z2,{size:13})]}),T&&o.jsxs(o.Fragment,{children:[o.jsx("button",{className:"menu-dismiss","aria-label":"Close export menu",onClick:()=>X(!1)}),o.jsxs("div",{className:"export-menu",children:[o.jsx("div",{children:"DIAGRAM · CURRENT FILTERS"}),o.jsxs("button",{onClick:()=>{Na("png")},children:[o.jsx(O3,{size:16})," PNG image"]}),o.jsxs("button",{onClick:()=>{Na("svg")},children:[o.jsx(X2,{size:16})," SVG vector"]}),o.jsx("div",{children:"COMPLETE WORKSPACE"}),o.jsxs("button",{onClick:()=>{Na("json")},children:[o.jsx(A3,{size:16})," Graph JSON"]})]})]})]}),o.jsxs("button",{className:"primary-button",disabled:ke,onClick:()=>ft.current?.click(),children:[o.jsx(K2,{size:16}),ke?"Importing…":"Import YAML"]})]})]}),o.jsxs("div",{className:"workspace",children:[o.jsx(E6,{files:r,graph:fe,search:N,setSearch:u,namespace:O,setNamespace:S,hiddenKinds:V,toggleKind:q=>Y(Ce=>{const Ie=new Set(Ce);return Ie.has(q)?Ie.delete(q):Ie.add(q),Ie}),onImport:()=>ft.current?.click(),onDirectory:()=>dt.current?.click(),onRemove:q=>w(Ce=>Ce.filter(Ie=>Ie.id!==q)),onReset:mt,onSelect:Dt,selected:E}),o.jsx(a3,{children:o.jsx(O6,{resources:H,edges:F,dark:m,selected:E,search:N,inferred:C,setInferred:L,onSelect:Dt,onEdge:q=>{f(q),j(void 0)},onClear:()=>{j(void 0),f(void 0)},onNodes:Pn,onImport:()=>ft.current?.click(),onSample:xn,hasFiles:r.length>0})}),o.jsx(_6,{resource:fe.resources.find(q=>q.id===E),edge:fe.edges.find(q=>q.id===_),graph:fe,onClose:()=>{j(void 0),f(void 0)},onSelect:Dt})]}),o.jsxs("footer",{className:"status-bar",children:[o.jsxs("div",{children:[o.jsx("span",{className:"ready-dot"}),ke?"Importing":"Ready",o.jsx("span",{className:"status-separator"}),o.jsx("strong",{children:be})," resources",o.jsx("span",{className:"status-separator"}),o.jsx("strong",{children:new Set(fe.resources.map(q=>q.namespace).filter(Boolean)).size})," ","namespaces",o.jsx("span",{className:"status-separator"}),o.jsxs("button",{className:fe.issues.length?"warning-color":"",onClick:()=>M(!R),children:[o.jsx(vi,{size:13}),fe.issues.length," issues · ",W," missing"]})]}),o.jsxs("span",{className:"status-right",children:[r.length?`${r.length} files · `:"","No cluster connection required"]})]}),tn&&o.jsxs("div",{className:"toast",role:"status",children:[o.jsx(b3,{size:16}),o.jsx("span",{children:tn}),o.jsx("button",{className:"icon-button","aria-label":"Dismiss notification",onClick:()=>Le(""),children:o.jsx(bl,{size:15})})]}),R&&o.jsxs("section",{className:"issues-panel","aria-label":"Validation issues",children:[o.jsxs("div",{className:"panel-heading",children:[o.jsxs("span",{children:["VALIDATION · ",fe.issues.length," ISSUES"]}),o.jsx("button",{className:"icon-button","aria-label":"Close validation",onClick:()=>M(!1),children:o.jsx(bl,{size:17})})]}),o.jsxs("div",{className:"issues-list",children:[!fe.issues.length&&o.jsx("p",{children:"No validation issues found."}),fe.issues.map(q=>o.jsxs("button",{className:`issue-row ${q.severity}`,onClick:()=>{q.resourceId&&Dt(q.resourceId)},children:[o.jsx(vi,{size:17}),o.jsxs("span",{children:[o.jsxs("strong",{children:[q.severity.toUpperCase()," · ",q.fileId||"Workspace",q.document?` · document ${q.document}`:""]}),q.message]})]},q.id))]})]}),K&&o.jsx("div",{className:"drop-overlay",children:o.jsxs("div",{children:[o.jsx(Ic,{size:48}),o.jsx("h2",{children:"Drop your manifests here"}),o.jsx("p",{children:"YAML files and directories · processed locally"})]})})]})}class U6 extends ee.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?o.jsxs("div",{style:{padding:48,fontFamily:"system-ui"},children:[o.jsx("h1",{children:"Unable to display this workspace"}),o.jsx("p",{children:"Reload to start a clean local workspace. No files have been uploaded."}),o.jsx("button",{onClick:()=>location.reload(),children:"Reload workspace"})]}):this.props.children}}u3.createRoot(document.getElementById("root")).render(o.jsx(ee.StrictMode,{children:o.jsx(U6,{children:o.jsx(R6,{})})}));
