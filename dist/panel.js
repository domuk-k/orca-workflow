var wC=Object.defineProperty;var Ph=(e,t,a)=>{for(var o in t)wC(e,o,{get:t[o],set:a[o],enumerable:!0,configurable:!0})};var Jo={};Ph(Jo,{unstable_now:()=>Jt,unstable_IdlePriority:()=>os,unstable_ImmediatePriority:()=>rs,unstable_LowPriority:()=>ns,unstable_NormalPriority:()=>er,unstable_Profiling:()=>$h,unstable_UserBlockingPriority:()=>is,unstable_cancelCallback:()=>ls,unstable_forceFrameRate:()=>Gh,unstable_getCurrentPriorityLevel:()=>ss,unstable_next:()=>jh,unstable_requestPaint:()=>us,unstable_runWithPriority:()=>Vh,unstable_scheduleCallback:()=>tr,unstable_shouldYield:()=>cs,unstable_wrapCallback:()=>Xh},{unstable_now:(CT)=>Jt=CT,unstable_IdlePriority:(CT)=>os=CT,unstable_ImmediatePriority:(CT)=>rs=CT,unstable_LowPriority:(CT)=>ns=CT,unstable_NormalPriority:(CT)=>er=CT,unstable_Profiling:(CT)=>$h=CT,unstable_UserBlockingPriority:(CT)=>is=CT,unstable_cancelCallback:(CT)=>ls=CT,unstable_forceFrameRate:(CT)=>Gh=CT,unstable_getCurrentPriorityLevel:(CT)=>ss=CT,unstable_next:(CT)=>jh=CT,unstable_requestPaint:(CT)=>us=CT,unstable_runWithPriority:(CT)=>Vh=CT,unstable_scheduleCallback:(CT)=>tr=CT,unstable_shouldYield:(CT)=>cs=CT,unstable_wrapCallback:(CT)=>Xh=CT});var ut={};Ph(ut,{Activity:()=>ng,Children:()=>fs,Component:()=>ig,Fragment:()=>lg,Profiler:()=>sg,PureComponent:()=>ug,StrictMode:()=>cg,Suspense:()=>dg,__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE:()=>ui,__COMPILER_RUNTIME:()=>fg,cache:()=>pg,cacheSignal:()=>mg,cloneElement:()=>ps,createContext:()=>jr,createElement:()=>ue,createRef:()=>hg,forwardRef:()=>io,isValidElement:()=>Vr,lazy:()=>gg,memo:()=>xg,startTransition:()=>bg,unstable_useCacheRefresh:()=>vg,use:()=>Lg,useActionState:()=>yg,useCallback:()=>lo,useContext:()=>Xr,useDebugValue:()=>wg,useDeferredValue:()=>Sg,useEffect:()=>$e,useEffectEvent:()=>Cg,useId:()=>kg,useImperativeHandle:()=>_g,useInsertionEffect:()=>Ig,useLayoutEffect:()=>ms,useMemo:()=>ci,useOptimistic:()=>Ag,useReducer:()=>zg,useRef:()=>_e,useState:()=>pe,useSyncExternalStore:()=>Wr,useTransition:()=>Tg,version:()=>Kr},{Activity:(kT)=>ng=kT,Children:(kT)=>fs=kT,Component:(kT)=>ig=kT,Fragment:(kT)=>lg=kT,Profiler:(kT)=>sg=kT,PureComponent:(kT)=>ug=kT,StrictMode:(kT)=>cg=kT,Suspense:(kT)=>dg=kT,__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE:(kT)=>ui=kT,__COMPILER_RUNTIME:(kT)=>fg=kT,cache:(kT)=>pg=kT,cacheSignal:(kT)=>mg=kT,cloneElement:(kT)=>ps=kT,createContext:(kT)=>jr=kT,createElement:(kT)=>ue=kT,createRef:(kT)=>hg=kT,forwardRef:(kT)=>io=kT,isValidElement:(kT)=>Vr=kT,lazy:(kT)=>gg=kT,memo:(kT)=>xg=kT,startTransition:(kT)=>bg=kT,unstable_useCacheRefresh:(kT)=>vg=kT,use:(kT)=>Lg=kT,useActionState:(kT)=>yg=kT,useCallback:(kT)=>lo=kT,useContext:(kT)=>Xr=kT,useDebugValue:(kT)=>wg=kT,useDeferredValue:(kT)=>Sg=kT,useEffect:(kT)=>$e=kT,useEffectEvent:(kT)=>Cg=kT,useId:(kT)=>kg=kT,useImperativeHandle:(kT)=>_g=kT,useInsertionEffect:(kT)=>Ig=kT,useLayoutEffect:(kT)=>ms=kT,useMemo:(kT)=>ci=kT,useOptimistic:(kT)=>Ag=kT,useReducer:(kT)=>zg=kT,useRef:(kT)=>_e=kT,useState:(kT)=>pe=kT,useSyncExternalStore:(kT)=>Wr=kT,useTransition:(kT)=>Tg=kT,version:(kT)=>Kr=kT});function Ov(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ov)}catch(e){console.error(e)}}function Kc(e,t){var a=e.length;e.push(t);e:for(;0<a;){var o=a-1>>>1,r=e[o];if(0<Ql(r,t))e[o]=t,e[a]=r,a=o;else break e}}function da(e){return e.length===0?null:e[0]}function as(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var o=0,r=e.length,n=r>>>1;o<n;){var i=2*(o+1)-1,l=e[i],s=i+1,u=e[s];if(0>Ql(l,a))s<r&&0>Ql(u,l)?(e[o]=u,e[s]=a,o=s):(e[o]=l,e[i]=a,o=i);else if(s<r&&0>Ql(u,a))e[o]=u,e[s]=a,o=s;else break e}}return t}function Ql(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}var Jt=void 0;if(typeof performance==="object"&&typeof performance.now==="function")Yc=performance,Jt=function(){return Yc.now()};else Jl=Date,Qc=Jl.now(),Jt=function(){return Jl.now()-Qc};var Yc,Jl,Qc,Aa=[],no=[],SC=1,Bt=null,rt=3,Jc=!1,ii=!1,li=!1,td=!1,Nh=typeof setTimeout==="function"?setTimeout:null,Uh=typeof clearTimeout==="function"?clearTimeout:null,qh=typeof setImmediate<"u"?setImmediate:null;function es(e){for(var t=da(no);t!==null;){if(t.callback===null)as(no);else if(t.startTime<=e)as(no),t.sortIndex=t.expirationTime,Kc(Aa,t);else break;t=da(no)}}function ad(e){if(li=!1,es(e),!ii)if(da(Aa)!==null)ii=!0,Zr||(Zr=!0,Fr());else{var t=da(no);t!==null&&od(ad,t.startTime-e)}}var Zr=!1,si=-1,Hh=5,Fh=-1;function Zh(){return td?!0:Jo.unstable_now()-Fh<Hh?!1:!0}function Wc(){if(td=!1,Zr){var e=Jo.unstable_now();Fh=e;var t=!0;try{e:{ii=!1,li&&(li=!1,Uh(si),si=-1),Jc=!0;var a=rt;try{t:{es(e);for(Bt=da(Aa);Bt!==null&&!(Bt.expirationTime>e&&Zh());){var o=Bt.callback;if(typeof o==="function"){Bt.callback=null,rt=Bt.priorityLevel;var r=o(Bt.expirationTime<=e);if(e=Jo.unstable_now(),typeof r==="function"){Bt.callback=r,es(e),t=!0;break t}Bt===da(Aa)&&as(Aa),es(e)}else as(Aa);Bt=da(Aa)}if(Bt!==null)t=!0;else{var n=da(no);n!==null&&od(ad,n.startTime-e),t=!1}}break e}finally{Bt=null,rt=a,Jc=!1}t=void 0}}finally{t?Fr():Zr=!1}}}var Fr;if(typeof qh==="function")Fr=function(){qh(Wc)};else if(typeof MessageChannel<"u")ts=new MessageChannel,ed=ts.port2,ts.port1.onmessage=Wc,Fr=function(){ed.postMessage(null)};else Fr=function(){Nh(Wc,0)};var ts,ed;function od(e,t){si=Nh(function(){e(Jo.unstable_now())},t)}var os=5,rs=1,ns=4,er=3,$h=null,is=2,ls=function(e){e.callback=null},Gh=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Hh=0<e?Math.floor(1000/e):5},ss=function(){return rt},jh=function(e){switch(rt){case 1:case 2:case 3:var t=3;break;default:t=rt}var a=rt;rt=t;try{return e()}finally{rt=a}},us=function(){td=!0},Vh=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=rt;rt=e;try{return t()}finally{rt=a}},tr=function(e,t,a){var o=Jo.unstable_now();switch(typeof a==="object"&&a!==null?(a=a.delay,a=typeof a==="number"&&0<a?o+a:o):a=o,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5000}return r=a+r,e={id:SC++,callback:t,priorityLevel:e,startTime:a,expirationTime:r,sortIndex:-1},a>o?(e.sortIndex=a,Kc(no,e),da(Aa)===null&&e===da(no)&&(li?(Uh(si),si=-1):li=!0,od(ad,a-o))):(e.sortIndex=r,Kc(Aa,e),ii||Jc||(ii=!0,Zr||(Zr=!0,Fr()))),e},cs=Zh,Xh=function(e){var t=rt;return function(){var a=rt;rt=t;try{return e.apply(this,arguments)}finally{rt=a}}};var id=Symbol.for("react.transitional.element"),CC=Symbol.for("react.portal"),kC=Symbol.for("react.fragment"),_C=Symbol.for("react.strict_mode"),IC=Symbol.for("react.profiler"),AC=Symbol.for("react.consumer"),zC=Symbol.for("react.context"),TC=Symbol.for("react.forward_ref"),RC=Symbol.for("react.suspense"),DC=Symbol.for("react.memo"),Jh=Symbol.for("react.lazy"),EC=Symbol.for("react.activity"),Wh=Symbol.iterator;function MC(e){if(e===null||typeof e!=="object")return null;return e=Wh&&e[Wh]||e["@@iterator"],typeof e==="function"?e:null}var eg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},tg=Object.assign,ag={};function Gr(e,t,a){this.props=e,this.context=t,this.refs=ag,this.updater=a||eg}Gr.prototype.isReactComponent={};Gr.prototype.setState=function(e,t){if(typeof e!=="object"&&typeof e!=="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Gr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function og(){}og.prototype=Gr.prototype;function ld(e,t,a){this.props=e,this.context=t,this.refs=ag,this.updater=a||eg}var sd=ld.prototype=new og;sd.constructor=ld;tg(sd,Gr.prototype);sd.isPureReactComponent=!0;var Kh=Array.isArray;function nd(){}var fe={H:null,A:null,T:null,S:null},rg=Object.prototype.hasOwnProperty;function ud(e,t,a){var o=a.ref;return{$$typeof:id,type:e,key:t,ref:o!==void 0?o:null,props:a}}function OC(e,t){return ud(e.type,t,e.props)}function cd(e){return typeof e==="object"&&e!==null&&e.$$typeof===id}function BC(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Yh=/\/+/g;function rd(e,t){return typeof e==="object"&&e!==null&&e.key!=null?BC(""+e.key):t.toString(36)}function PC(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status==="string"?e.then(nd,nd):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function $r(e,t,a,o,r){var n=typeof e;if(n==="undefined"||n==="boolean")e=null;var i=!1;if(e===null)i=!0;else switch(n){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case id:case CC:i=!0;break;case Jh:return i=e._init,$r(i(e._payload),t,a,o,r)}}if(i)return r=r(e),i=o===""?"."+rd(e,0):o,Kh(r)?(a="",i!=null&&(a=i.replace(Yh,"$&/")+"/"),$r(r,t,a,"",function(u){return u})):r!=null&&(cd(r)&&(r=OC(r,a+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Yh,"$&/")+"/")+i)),t.push(r)),1;i=0;var l=o===""?".":o+":";if(Kh(e))for(var s=0;s<e.length;s++)o=e[s],n=l+rd(o,s),i+=$r(o,t,a,n,r);else if(s=MC(e),typeof s==="function")for(e=s.call(e),s=0;!(o=e.next()).done;)o=o.value,n=l+rd(o,s++),i+=$r(o,t,a,n,r);else if(n==="object"){if(typeof e.then==="function")return $r(PC(e),t,a,o,r);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function ds(e,t,a){if(e==null)return e;var o=[],r=0;return $r(e,o,"","",function(n){return t.call(a,n,r++)}),o}function qC(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){if(e._status===0||e._status===-1)e._status=1,e._result=a},function(a){if(e._status===0||e._status===-1)e._status=2,e._result=a}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Qh=typeof reportError==="function"?reportError:function(e){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e==="object"&&e!==null&&typeof e.message==="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",e);return}console.error(e)},NC={map:ds,forEach:function(e,t,a){ds(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return ds(e,function(){t++}),t},toArray:function(e){return ds(e,function(t){return t})||[]},only:function(e){if(!cd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};var ng=EC,fs=NC,ig=Gr,lg=kC,sg=IC,ug=ld,cg=_C,dg=RC,ui=fe,fg={__proto__:null,c:function(e){return fe.H.useMemoCache(e)}},pg=function(e){return function(){return e.apply(null,arguments)}},mg=function(){return null},ps=function(e,t,a){if(e===null||e===void 0)throw Error("The argument must be a React element, but you passed "+e+".");var o=tg({},e.props),r=e.key;if(t!=null)for(n in t.key!==void 0&&(r=""+t.key),t)!rg.call(t,n)||n==="key"||n==="__self"||n==="__source"||n==="ref"&&t.ref===void 0||(o[n]=t[n]);var n=arguments.length-2;if(n===1)o.children=a;else if(1<n){for(var i=Array(n),l=0;l<n;l++)i[l]=arguments[l+2];o.children=i}return ud(e.type,r,o)},jr=function(e){return e={$$typeof:zC,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:AC,_context:e},e},ue=function(e,t,a){var o,r={},n=null;if(t!=null)for(o in t.key!==void 0&&(n=""+t.key),t)rg.call(t,o)&&o!=="key"&&o!=="__self"&&o!=="__source"&&(r[o]=t[o]);var i=arguments.length-2;if(i===1)r.children=a;else if(1<i){for(var l=Array(i),s=0;s<i;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(o in i=e.defaultProps,i)r[o]===void 0&&(r[o]=i[o]);return ud(e,n,r)},hg=function(){return{current:null}},io=function(e){return{$$typeof:TC,render:e}},Vr=cd,gg=function(e){return{$$typeof:Jh,_payload:{_status:-1,_result:e},_init:qC}},xg=function(e,t){return{$$typeof:DC,type:e,compare:t===void 0?null:t}},bg=function(e){var t=fe.T,a={};fe.T=a;try{var o=e(),r=fe.S;r!==null&&r(a,o),typeof o==="object"&&o!==null&&typeof o.then==="function"&&o.then(nd,Qh)}catch(n){Qh(n)}finally{t!==null&&a.types!==null&&(t.types=a.types),fe.T=t}},vg=function(){return fe.H.useCacheRefresh()},Lg=function(e){return fe.H.use(e)},yg=function(e,t,a){return fe.H.useActionState(e,t,a)},lo=function(e,t){return fe.H.useCallback(e,t)},Xr=function(e){return fe.H.useContext(e)},wg=function(){},Sg=function(e,t){return fe.H.useDeferredValue(e,t)},$e=function(e,t){return fe.H.useEffect(e,t)},Cg=function(e){return fe.H.useEffectEvent(e)},kg=function(){return fe.H.useId()},_g=function(e,t,a){return fe.H.useImperativeHandle(e,t,a)},Ig=function(e,t){return fe.H.useInsertionEffect(e,t)},ms=function(e,t){return fe.H.useLayoutEffect(e,t)},ci=function(e,t){return fe.H.useMemo(e,t)},Ag=function(e,t){return fe.H.useOptimistic(e,t)},zg=function(e,t,a){return fe.H.useReducer(e,t,a)},_e=function(e){return fe.H.useRef(e)},pe=function(e){return fe.H.useState(e)},Wr=function(e,t,a){return fe.H.useSyncExternalStore(e,t,a)},Tg=function(){return fe.H.useTransition()},Kr="19.2.4";function Rg(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Rg)}catch(e){console.error(e)}}function UC(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function so(){}var HC={d:{f:so,r:function(){throw Error(UC(522))},D:so,C:so,L:so,m:so,X:so,S:so,M:so},p:0,findDOMNode:null};var dd=HC;Rg();function C(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ZC(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ji(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function t0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function a0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Dg(e){if(Ji(e)!==e)throw Error(C(188))}function $C(e){var t=e.alternate;if(!t){if(t=Ji(e),t===null)throw Error(C(188));return t!==e?null:e}for(var a=e,o=t;;){var r=a.return;if(r===null)break;var n=r.alternate;if(n===null){if(o=r.return,o!==null){a=o;continue}break}if(r.child===n.child){for(n=r.child;n;){if(n===a)return Dg(r),e;if(n===o)return Dg(r),t;n=n.sibling}throw Error(C(188))}if(a.return!==o.return)a=r,o=n;else{for(var i=!1,l=r.child;l;){if(l===a){i=!0,a=r,o=n;break}if(l===o){i=!0,o=r,a=n;break}l=l.sibling}if(!i){for(l=n.child;l;){if(l===a){i=!0,a=n,o=r;break}if(l===o){i=!0,o=n,a=r;break}l=l.sibling}if(!i)throw Error(C(189))}}if(a.alternate!==o)throw Error(C(190))}if(a.tag!==3)throw Error(C(188));return a.stateNode.current===a?e:t}function o0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=o0(e),t!==null)return t;e=e.sibling}return null}var ge=Object.assign,GC=Symbol.for("react.element"),hs=Symbol.for("react.transitional.element"),xi=Symbol.for("react.portal"),an=Symbol.for("react.fragment"),r0=Symbol.for("react.strict_mode"),$d=Symbol.for("react.profiler"),n0=Symbol.for("react.consumer"),Ba=Symbol.for("react.context"),Ff=Symbol.for("react.forward_ref"),Gd=Symbol.for("react.suspense"),jd=Symbol.for("react.suspense_list"),Zf=Symbol.for("react.memo"),uo=Symbol.for("react.lazy"),Vd=Symbol.for("react.activity"),jC=Symbol.for("react.memo_cache_sentinel"),Eg=Symbol.iterator;function di(e){if(e===null||typeof e!=="object")return null;return e=Eg&&e[Eg]||e["@@iterator"],typeof e==="function"?e:null}var VC=Symbol.for("react.client.reference");function Xd(e){if(e==null)return null;if(typeof e==="function")return e.$$typeof===VC?null:e.displayName||e.name||null;if(typeof e==="string")return e;switch(e){case an:return"Fragment";case $d:return"Profiler";case r0:return"StrictMode";case Gd:return"Suspense";case jd:return"SuspenseList";case Vd:return"Activity"}if(typeof e==="object")switch(e.$$typeof){case xi:return"Portal";case Ba:return e.displayName||"Context";case n0:return(e._context.displayName||"Context")+".Consumer";case Ff:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Zf:return t=e.displayName||null,t!==null?t:Xd(e.type)||"Memo";case uo:t=e._payload,e=e._init;try{return Xd(e(t))}catch(a){}}return null}var bi=Array.isArray,N=ui,te=dd,sr={pending:!1,data:null,method:null,action:null},Wd=[],on=-1;function ga(e){return{current:e}}function Ve(e){0>on||(e.current=Wd[on],Wd[on]=null,on--)}function de(e,t){on++,Wd[on]=e.current,e.current=t}var ha=ga(null),Ni=ga(null),yo=ga(null),Gs=ga(null);function js(e,t){switch(de(yo,t),de(Ni,e),de(ha,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)?(e=e.namespaceURI)?qx(e):0:0;break;default:if(e=t.tagName,t=t.namespaceURI)t=qx(t),e=Cv(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ve(ha),de(ha,e)}function wn(){Ve(ha),Ve(Ni),Ve(yo)}function Kd(e){e.memoizedState!==null&&de(Gs,e);var t=ha.current,a=Cv(t,e.type);t!==a&&(de(Ni,e),de(ha,a))}function Vs(e){Ni.current===e&&(Ve(ha),Ve(Ni)),Gs.current===e&&(Ve(Gs),Ki._currentValue=sr)}var fd,Mg;function or(e){if(fd===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);fd=t&&t[1]||"",Mg=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fd+e+Mg}var pd=!1;function md(e,t){if(!e||pd)return"";pd=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(t){var f=function(){throw Error()};if(Object.defineProperty(f.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(f,[])}catch(p){var d=p}Reflect.construct(e,[],f)}else{try{f.call()}catch(p){d=p}e.call(f.prototype)}}else{try{throw Error()}catch(p){d=p}(f=e())&&typeof f.catch==="function"&&f.catch(function(){})}}catch(p){if(p&&d&&typeof p.stack==="string")return[p.stack,d.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=o.DetermineComponentFrameRoot(),i=n[0],l=n[1];if(i&&l){var s=i.split(`
`),u=l.split(`
`);for(r=o=0;o<s.length&&!s[o].includes("DetermineComponentFrameRoot");)o++;for(;r<u.length&&!u[r].includes("DetermineComponentFrameRoot");)r++;if(o===s.length||r===u.length)for(o=s.length-1,r=u.length-1;1<=o&&0<=r&&s[o]!==u[r];)r--;for(;1<=o&&0<=r;o--,r--)if(s[o]!==u[r]){if(o!==1||r!==1)do if(o--,r--,0>r||s[o]!==u[r]){var c=`
`+s[o].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=o&&0<=r);break}}}finally{pd=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?or(a):""}function XC(e,t){switch(e.tag){case 26:case 27:case 5:return or(e.type);case 16:return or("Lazy");case 13:return e.child!==t&&t!==null?or("Suspense Fallback"):or("Suspense");case 19:return or("SuspenseList");case 0:case 15:return md(e.type,!1);case 11:return md(e.type.render,!1);case 1:return md(e.type,!0);case 31:return or("Activity");default:return""}}function Og(e){try{var t="",a=null;do t+=XC(e,a),a=e,e=e.return;while(e);return t}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Yd=Object.prototype.hasOwnProperty,$f=tr,hd=ls,WC=cs,KC=us,Ct=Jt,YC=ss,i0=rs,l0=is,Xs=er,QC=ns,s0=os,JC=void 0,ek=void 0,el=null,kt=null;function go(e){if(typeof JC==="function"&&ek(e),kt&&typeof kt.setStrictMode==="function")try{kt.setStrictMode(el,e)}catch(t){}}var _t=Math.clz32?Math.clz32:ok,{log:tk,LN2:ak}=Math;function ok(e){return e>>>=0,e===0?32:31-(tk(e)/ak|0)|0}var gs=256,xs=262144,bs=4194304;function rr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Lu(e,t,a){var o=e.pendingLanes;if(o===0)return 0;var r=0,n=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var l=o&134217727;return l!==0?(o=l&~n,o!==0?r=rr(o):(i&=l,i!==0?r=rr(i):a||(a=l&~e,a!==0&&(r=rr(a))))):(l=o&~n,l!==0?r=rr(l):i!==0?r=rr(i):a||(a=o&~e,a!==0&&(r=rr(a)))),r===0?0:t!==0&&t!==r&&(t&n)===0&&(n=r&-r,a=t&-t,n>=a||n===32&&(a&4194048)!==0)?t:r}function tl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rk(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function u0(){var e=bs;return bs<<=1,(bs&62914560)===0&&(bs=4194304),e}function gd(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function yu(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function nk(e,t,a,o,r,n){var i=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var{entanglements:l,expirationTimes:s,hiddenUpdates:u}=e;for(a=i&~a;0<a;){var c=31-_t(a),f=1<<c;l[c]=0,s[c]=-1;var d=u[c];if(d!==null)for(u[c]=null,c=0;c<d.length;c++){var p=d[c];p!==null&&(p.lane&=-536870913)}a&=~f}o!==0&&c0(e,o,0),n!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=n&~(i&~t))}function c0(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var o=31-_t(t);e.entangledLanes|=t,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function d0(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var o=31-_t(a),r=1<<o;r&t|e[o]&t&&(e[o]|=t),a&=~r}}function f0(e,t){var a=t&-t;return a=(a&42)!==0?1:p0(a),(a&(e.suspendedLanes|t))!==0?0:a}function p0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Gf(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function m0(){var e=te.p;if(e!==0)return e;return e=window.event,e===void 0?32:Ev(e.type)}function Bg(e,t){var a=te.p;try{return te.p=e,t()}finally{te.p=a}}var Do=Math.random().toString(36).slice(2),Ke="__reactFiber$"+Do,ht="__reactProps$"+Do,al="__reactContainer$"+Do,Qd="__reactEvents$"+Do,ik="__reactListeners$"+Do,lk="__reactHandles$"+Do,Pg="__reactResources$"+Do,ol="__reactMarker$"+Do;function jf(e){delete e[Ke],delete e[ht],delete e[Qd],delete e[ik],delete e[lk]}function rn(e){var t=e[Ke];if(t)return t;for(var a=e.parentNode;a;){if(t=a[al]||a[Ke]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Zx(e);e!==null;){if(a=e[Ke])return a;e=Zx(e)}return t}e=a,a=e.parentNode}return null}function En(e){if(e=e[Ke]||e[al]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function vi(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(C(33))}function hn(e){var t=e[Pg];return t||(t=e[Pg]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function je(e){e[ol]=!0}var h0=new Set,g0={};function Lr(e,t){Sn(e,t),Sn(e+"Capture",t)}function Sn(e,t){g0[e]=t;for(e=0;e<t.length;e++)h0.add(t[e])}var sk=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),qg={},Ng={};function uk(e){if(Yd.call(Ng,e))return!0;if(Yd.call(qg,e))return!1;if(sk.test(e))return Ng[e]=!0;return qg[e]=!0,!1}function zs(e,t,a){if(uk(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var o=t.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function vs(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function za(e,t,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+o)}}function qt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function x0(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ck(e,t,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get==="function"&&typeof o.set==="function"){var{get:r,set:n}=o;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(i){a=""+i,n.call(this,i)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(i){a=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Jd(e){if(!e._valueTracker){var t=x0(e)?"checked":"value";e._valueTracker=ck(e,t,""+e[t])}}function b0(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),o="";return e&&(o=x0(e)?e.checked?"true":"false":e.value),e=o,e!==a?(t.setValue(e),!0):!1}function Ws(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch(t){return e.body}}var dk=/[\n"\\]/g;function Ht(e){return e.replace(dk,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function ef(e,t,a,o,r,n,i,l){if(e.name="",i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&typeof i!=="boolean"?e.type=i:e.removeAttribute("type"),t!=null)if(i==="number"){if(t===0&&e.value===""||e.value!=t)e.value=""+qt(t)}else e.value!==""+qt(t)&&(e.value=""+qt(t));else i!=="submit"&&i!=="reset"||e.removeAttribute("value");t!=null?tf(e,i,qt(t)):a!=null?tf(e,i,qt(a)):o!=null&&e.removeAttribute("value"),r==null&&n!=null&&(e.defaultChecked=!!n),r!=null&&(e.checked=r&&typeof r!=="function"&&typeof r!=="symbol"),l!=null&&typeof l!=="function"&&typeof l!=="symbol"&&typeof l!=="boolean"?e.name=""+qt(l):e.removeAttribute("name")}function v0(e,t,a,o,r,n,i,l){if(n!=null&&typeof n!=="function"&&typeof n!=="symbol"&&typeof n!=="boolean"&&(e.type=n),t!=null||a!=null){if(!(n!=="submit"&&n!=="reset"||t!==void 0&&t!==null)){Jd(e);return}a=a!=null?""+qt(a):"",t=t!=null?""+qt(t):a,l||t===e.value||(e.value=t),e.defaultValue=t}o=o!=null?o:r,o=typeof o!=="function"&&typeof o!=="symbol"&&!!o,e.checked=l?e.checked:!!o,e.defaultChecked=!!o,i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&typeof i!=="boolean"&&(e.name=i),Jd(e)}function tf(e,t,a){t==="number"&&Ws(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function gn(e,t,a,o){if(e=e.options,t){t={};for(var r=0;r<a.length;r++)t["$"+a[r]]=!0;for(a=0;a<e.length;a++)r=t.hasOwnProperty("$"+e[a].value),e[a].selected!==r&&(e[a].selected=r),r&&o&&(e[a].defaultSelected=!0)}else{a=""+qt(a),t=null;for(r=0;r<e.length;r++){if(e[r].value===a){e[r].selected=!0,o&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function L0(e,t,a){if(t!=null&&(t=""+qt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+qt(a):""}function y0(e,t,a,o){if(t==null){if(o!=null){if(a!=null)throw Error(C(92));if(bi(o)){if(1<o.length)throw Error(C(93));o=o[0]}a=o}a==null&&(a=""),t=a}a=qt(t),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),Jd(e)}function Cn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var fk=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ug(e,t,a){var o=t.indexOf("--")===0;a==null||typeof a==="boolean"||a===""?o?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":o?e.setProperty(t,a):typeof a!=="number"||a===0||fk.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function w0(e,t,a){if(t!=null&&typeof t!=="object")throw Error(C(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||t!=null&&t.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var r in t)o=t[r],t.hasOwnProperty(r)&&a[r]!==o&&Ug(e,r,o)}else for(var n in t)t.hasOwnProperty(n)&&Ug(e,n,t[n])}function Vf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var pk=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),mk=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ts(e){return mk.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Pa(){}var af=null;function Xf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var nn=null,xn=null;function Hg(e){var t=En(e);if(t&&(e=t.stateNode)){var a=e[ht]||null;e:switch(e=t.stateNode,t.type){case"input":if(ef(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;a=a.querySelectorAll('input[name="'+Ht(""+t)+'"][type="radio"]');for(t=0;t<a.length;t++){var o=a[t];if(o!==e&&o.form===e.form){var r=o[ht]||null;if(!r)throw Error(C(90));ef(o,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<a.length;t++)o=a[t],o.form===e.form&&b0(o)}break e;case"textarea":L0(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&gn(e,!!a.multiple,t,!1)}}}var xd=!1;function S0(e,t,a){if(xd)return e(t,a);xd=!0;try{var o=e(t);return o}finally{if(xd=!1,nn!==null||xn!==null){if(Eu(),nn&&(t=nn,e=xn,xn=nn=null,Hg(t),e))for(t=0;t<e.length;t++)Hg(e[t])}}}function Ui(e,t){var a=e.stateNode;if(a===null)return null;var o=a[ht]||null;if(o===null)return null;a=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(a&&typeof a!=="function")throw Error(C(231,t,typeof a));return a}var Fa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),of=!1;if(Fa)try{nr={},Object.defineProperty(nr,"passive",{get:function(){of=!0}}),window.addEventListener("test",nr,nr),window.removeEventListener("test",nr,nr)}catch(e){of=!1}var nr,xo=null,Wf=null,Rs=null;function C0(){if(Rs)return Rs;var e,t=Wf,a=t.length,o,r="value"in xo?xo.value:xo.textContent,n=r.length;for(e=0;e<a&&t[e]===r[e];e++);var i=a-e;for(o=1;o<=i&&t[a-o]===r[n-o];o++);return Rs=r.slice(e,1<o?1-o:void 0)}function Ds(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ls(){return!0}function Fg(){return!1}function gt(e){function t(a,o,r,n,i){this._reactName=a,this._targetInst=r,this.type=o,this.nativeEvent=n,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(a=e[l],this[l]=a?a(n):n[l]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?Ls:Fg,this.isPropagationStopped=Fg,this}return ge(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!=="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ls)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!=="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ls)},persist:function(){},isPersistent:Ls}),t}var yr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wu=gt(yr),rl=ge({},yr,{view:0,detail:0}),hk=gt(rl),bd,vd,fi,Su=ge({},rl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){if("movementX"in e)return e.movementX;return e!==fi&&(fi&&e.type==="mousemove"?(bd=e.screenX-fi.screenX,vd=e.screenY-fi.screenY):vd=bd=0,fi=e),bd},movementY:function(e){return"movementY"in e?e.movementY:vd}}),Zg=gt(Su),gk=ge({},Su,{dataTransfer:0}),xk=gt(gk),bk=ge({},rl,{relatedTarget:0}),Ld=gt(bk),vk=ge({},yr,{animationName:0,elapsedTime:0,pseudoElement:0}),Lk=gt(vk),yk=ge({},yr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),wk=gt(yk),Sk=ge({},yr,{data:0}),$g=gt(Sk),Ck={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kk={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_k={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ik(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=_k[e])?!!t[e]:!1}function Kf(){return Ik}var Ak=ge({},rl,{key:function(e){if(e.key){var t=Ck[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ds(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?kk[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kf,charCode:function(e){return e.type==="keypress"?Ds(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ds(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),zk=gt(Ak),Tk=ge({},Su,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gg=gt(Tk),Rk=ge({},rl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kf}),Dk=gt(Rk),Ek=ge({},yr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Mk=gt(Ek),Ok=ge({},Su,{deltaX:function(e){return"deltaX"in e?e.deltaX:("wheelDeltaX"in e)?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:("wheelDeltaY"in e)?-e.wheelDeltaY:("wheelDelta"in e)?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Bk=gt(Ok),Pk=ge({},yr,{newState:0,oldState:0}),qk=gt(Pk),Nk=[9,13,27,32],Yf=Fa&&"CompositionEvent"in window,_i=null;Fa&&"documentMode"in document&&(_i=document.documentMode);var Uk=Fa&&"TextEvent"in window&&!_i,k0=Fa&&(!Yf||_i&&8<_i&&11>=_i),jg=String.fromCharCode(32),Vg=!1;function _0(e,t){switch(e){case"keyup":return Nk.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function I0(e){return e=e.detail,typeof e==="object"&&"data"in e?e.data:null}var ln=!1;function Hk(e,t){switch(e){case"compositionend":return I0(t);case"keypress":if(t.which!==32)return null;return Vg=!0,jg;case"textInput":return e=t.data,e===jg&&Vg?null:e;default:return null}}function Fk(e,t){if(ln)return e==="compositionend"||!Yf&&_0(e,t)?(e=C0(),Rs=Wf=xo=null,ln=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return k0&&t.locale!=="ko"?null:t.data;default:return null}}var Zk={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Zk[e.type]:t==="textarea"?!0:!1}function A0(e,t,a,o){nn?xn?xn.push(o):xn=[o]:nn=o,t=pu(t,"onChange"),0<t.length&&(a=new wu("onChange","change",null,a,o),e.push({event:a,listeners:t}))}var Ii=null,Hi=null;function $k(e){Lv(e,0)}function Cu(e){var t=vi(e);if(b0(t))return e}function Wg(e,t){if(e==="change")return t}var z0=!1;if(Fa){if(Fa){if(yi="oninput"in document,!yi)Es=document.createElement("div"),Es.setAttribute("oninput","return;"),yi=typeof Es.oninput==="function";Li=yi}else Li=!1;z0=Li&&(!document.documentMode||9<document.documentMode)}var Li,yi,Es;function Kg(){Ii&&(Ii.detachEvent("onpropertychange",T0),Hi=Ii=null)}function T0(e){if(e.propertyName==="value"&&Cu(Hi)){var t=[];A0(t,Hi,e,Xf(e)),S0($k,t)}}function Gk(e,t,a){e==="focusin"?(Kg(),Ii=t,Hi=a,Ii.attachEvent("onpropertychange",T0)):e==="focusout"&&Kg()}function jk(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Cu(Hi)}function Vk(e,t){if(e==="click")return Cu(t)}function Xk(e,t){if(e==="input"||e==="change")return Cu(t)}function Wk(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var It=typeof Object.is==="function"?Object.is:Wk;function Fi(e,t){if(It(e,t))return!0;if(typeof e!=="object"||e===null||typeof t!=="object"||t===null)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var r=a[o];if(!Yd.call(t,r)||!It(e[r],t[r]))return!1}return!0}function Yg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qg(e,t){var a=Yg(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=t&&o>=t)return{node:a,offset:t-e};e=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Yg(a)}}function R0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?R0(e,t.parentNode):("contains"in e)?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function D0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ws(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href==="string"}catch(o){a=!1}if(a)e=t.contentWindow;else break;t=Ws(e.document)}return t}function Qf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Kk=Fa&&"documentMode"in document&&11>=document.documentMode,sn=null,rf=null,Ai=null,nf=!1;function Jg(e,t,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;nf||sn==null||sn!==Ws(o)||(o=sn,("selectionStart"in o)&&Qf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Ai&&Fi(Ai,o)||(Ai=o,o=pu(rf,"onSelect"),0<o.length&&(t=new wu("onSelect","select",null,t,a),e.push({event:t,listeners:o}),t.target=sn)))}function ar(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var un={animationend:ar("Animation","AnimationEnd"),animationiteration:ar("Animation","AnimationIteration"),animationstart:ar("Animation","AnimationStart"),transitionrun:ar("Transition","TransitionRun"),transitionstart:ar("Transition","TransitionStart"),transitioncancel:ar("Transition","TransitionCancel"),transitionend:ar("Transition","TransitionEnd")},yd={},E0={};Fa&&(E0=document.createElement("div").style,("AnimationEvent"in window)||(delete un.animationend.animation,delete un.animationiteration.animation,delete un.animationstart.animation),("TransitionEvent"in window)||delete un.transitionend.transition);function wr(e){if(yd[e])return yd[e];if(!un[e])return e;var t=un[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in E0)return yd[e]=t[a];return e}var M0=wr("animationend"),O0=wr("animationiteration"),B0=wr("animationstart"),Yk=wr("transitionrun"),Qk=wr("transitionstart"),Jk=wr("transitioncancel"),P0=wr("transitionend"),q0=new Map,lf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lf.push("scrollEnd");function aa(e,t){q0.set(e,t),Lr(t,[e])}var Ks=typeof reportError==="function"?reportError:function(e){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e==="object"&&e!==null&&typeof e.message==="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",e);return}console.error(e)},Pt=[],cn=0,Jf=0;function ku(){for(var e=cn,t=Jf=cn=0;t<e;){var a=Pt[t];Pt[t++]=null;var o=Pt[t];Pt[t++]=null;var r=Pt[t];Pt[t++]=null;var n=Pt[t];if(Pt[t++]=null,o!==null&&r!==null){var i=o.pending;i===null?r.next=r:(r.next=i.next,i.next=r),o.pending=r}n!==0&&N0(a,r,n)}}function _u(e,t,a,o){Pt[cn++]=e,Pt[cn++]=t,Pt[cn++]=a,Pt[cn++]=o,Jf|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function ep(e,t,a,o){return _u(e,t,a,o),Ys(e)}function Sr(e,t){return _u(e,null,null,t),Ys(e)}function N0(e,t,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var r=!1,n=e.return;n!==null;)n.childLanes|=a,o=n.alternate,o!==null&&(o.childLanes|=a),n.tag===22&&(e=n.stateNode,e===null||e._visibility&1||(r=!0)),e=n,n=n.return;return e.tag===3?(n=e.stateNode,r&&t!==null&&(r=31-_t(a),e=n.hiddenUpdates,o=e[r],o===null?e[r]=[t]:o.push(t),t.lane=a|536870912),n):null}function Ys(e){if(50<Pi)throw Pi=0,Af=null,Error(C(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var dn={};function e_(e,t,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wt(e,t,a,o){return new e_(e,t,a,o)}function tp(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Na(e,t){var a=e.alternate;return a===null?(a=wt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function U0(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ms(e,t,a,o,r,n){var i=0;if(o=e,typeof e==="function")tp(e)&&(i=1);else if(typeof e==="string")i=iI(e,a,ha.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Vd:return e=wt(31,a,t,r),e.elementType=Vd,e.lanes=n,e;case an:return ur(a.children,r,n,t);case r0:i=8,r|=24;break;case $d:return e=wt(12,a,t,r|2),e.elementType=$d,e.lanes=n,e;case Gd:return e=wt(13,a,t,r),e.elementType=Gd,e.lanes=n,e;case jd:return e=wt(19,a,t,r),e.elementType=jd,e.lanes=n,e;default:if(typeof e==="object"&&e!==null)switch(e.$$typeof){case Ba:i=10;break e;case n0:i=9;break e;case Ff:i=11;break e;case Zf:i=14;break e;case uo:i=16,o=null;break e}i=29,a=Error(C(130,e===null?"null":typeof e,"")),o=null}return t=wt(i,a,t,r),t.elementType=e,t.type=o,t.lanes=n,t}function ur(e,t,a,o){return e=wt(7,e,o,t),e.lanes=a,e}function wd(e,t,a){return e=wt(6,e,null,t),e.lanes=a,e}function H0(e){var t=wt(18,null,null,0);return t.stateNode=e,t}function Sd(e,t,a){return t=wt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ex=new WeakMap;function Ft(e,t){if(typeof e==="object"&&e!==null){var a=ex.get(e);if(a!==void 0)return a;return t={value:e,source:t,stack:Og(t)},ex.set(e,t),t}return{value:e,source:t,stack:Og(t)}}var fn=[],pn=0,Qs=null,Zi=0,Nt=[],Ut=0,Ao=null,fa=1,pa="";function Ma(e,t){fn[pn++]=Zi,fn[pn++]=Qs,Qs=e,Zi=t}function F0(e,t,a){Nt[Ut++]=fa,Nt[Ut++]=pa,Nt[Ut++]=Ao,Ao=e;var o=fa;e=pa;var r=32-_t(o)-1;o&=~(1<<r),a+=1;var n=32-_t(t)+r;if(30<n){var i=r-r%5;n=(o&(1<<i)-1).toString(32),o>>=i,r-=i,fa=1<<32-_t(t)+r|a<<r|o,pa=n+e}else fa=1<<n|a<<r|o,pa=e}function ap(e){e.return!==null&&(Ma(e,1),F0(e,1,0))}function op(e){for(;e===Qs;)Qs=fn[--pn],fn[pn]=null,Zi=fn[--pn],fn[pn]=null;for(;e===Ao;)Ao=Nt[--Ut],Nt[Ut]=null,pa=Nt[--Ut],Nt[Ut]=null,fa=Nt[--Ut],Nt[Ut]=null}function Z0(e,t){Nt[Ut++]=fa,Nt[Ut++]=pa,Nt[Ut++]=Ao,fa=t.id,pa=t.overflow,Ao=e}var Ye=null,he=null,K=!1,wo=null,Zt=!1,sf=Error(C(519));function zo(e){var t=Error(C(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw $i(Ft(t,e)),sf}function tx(e){var{stateNode:t,type:a,memoizedProps:o}=e;switch(t[Ke]=e,t[ht]=o,a){case"dialog":V("cancel",t),V("close",t);break;case"iframe":case"object":case"embed":V("load",t);break;case"video":case"audio":for(a=0;a<Xi.length;a++)V(Xi[a],t);break;case"source":V("error",t);break;case"img":case"image":case"link":V("error",t),V("load",t);break;case"details":V("toggle",t);break;case"input":V("invalid",t),v0(t,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":V("invalid",t);break;case"textarea":V("invalid",t),y0(t,o.value,o.defaultValue,o.children)}a=o.children,typeof a!=="string"&&typeof a!=="number"&&typeof a!=="bigint"||t.textContent===""+a||o.suppressHydrationWarning===!0||Sv(t.textContent,a)?(o.popover!=null&&(V("beforetoggle",t),V("toggle",t)),o.onScroll!=null&&V("scroll",t),o.onScrollEnd!=null&&V("scrollend",t),o.onClick!=null&&(t.onclick=Pa),t=!0):t=!1,t||zo(e,!0)}function ax(e){for(Ye=e.return;Ye;)switch(Ye.tag){case 5:case 31:case 13:Zt=!1;return;case 27:case 3:Zt=!0;return;default:Ye=Ye.return}}function Yr(e){if(e!==Ye)return!1;if(!K)return ax(e),K=!0,!1;var t=e.tag,a;if(a=t!==3&&t!==27){if(a=t===5)a=e.type,a=!(a!=="form"&&a!=="button")||Of(e.type,e.memoizedProps);a=!a}if(a&&he&&zo(e),ax(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));he=Fx(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));he=Fx(e)}else t===27?(t=he,Eo(e.type)?(e=Nf,Nf=null,he=e):he=t):he=Ye?jt(e.stateNode.nextSibling):null;return!0}function hr(){he=Ye=null,K=!1}function Cd(){var e=wo;return e!==null&&(pt===null?pt=e:pt.push.apply(pt,e),wo=null),e}function $i(e){wo===null?wo=[e]:wo.push(e)}var uf=ga(null),Cr=null,qa=null;function fo(e,t,a){de(uf,t._currentValue),t._currentValue=a}function Ua(e){e._currentValue=uf.current,Ve(uf)}function cf(e,t,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===a)break;e=e.return}}function df(e,t,a,o){var r=e.child;r!==null&&(r.return=e);for(;r!==null;){var n=r.dependencies;if(n!==null){var i=r.child;n=n.firstContext;e:for(;n!==null;){var l=n;n=r;for(var s=0;s<t.length;s++)if(l.context===t[s]){n.lanes|=a,l=n.alternate,l!==null&&(l.lanes|=a),cf(n.return,a,e),o||(i=null);break e}n=l.next}}else if(r.tag===18){if(i=r.return,i===null)throw Error(C(341));i.lanes|=a,n=i.alternate,n!==null&&(n.lanes|=a),cf(i,a,e),i=null}else i=r.child;if(i!==null)i.return=r;else for(i=r;i!==null;){if(i===e){i=null;break}if(r=i.sibling,r!==null){r.return=i.return,i=r;break}i=i.return}r=i}}function Mn(e,t,a,o){e=null;for(var r=t,n=!1;r!==null;){if(!n){if((r.flags&524288)!==0)n=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var i=r.alternate;if(i===null)throw Error(C(387));if(i=i.memoizedProps,i!==null){var l=r.type;It(r.pendingProps.value,i.value)||(e!==null?e.push(l):e=[l])}}else if(r===Gs.current){if(i=r.alternate,i===null)throw Error(C(387));i.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Ki):e=[Ki])}r=r.return}e!==null&&df(t,e,a,o),t.flags|=262144}function Js(e){for(e=e.firstContext;e!==null;){if(!It(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function gr(e){Cr=e,qa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Qe(e){return $0(Cr,e)}function ys(e,t){return Cr===null&&gr(e),$0(e,t)}function $0(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},qa===null){if(e===null)throw Error(C(308));qa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else qa=qa.next=t;return a}var t_=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},a_=tr,o_=er,Be={$$typeof:Ba,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rp(){return{controller:new t_,data:new Map,refCount:0}}function nl(e){e.refCount--,e.refCount===0&&a_(o_,function(){e.controller.abort()})}var zi=null,ff=0,kn=0,bn=null;function r_(e,t){if(zi===null){var a=zi=[];ff=0,kn=zp(),bn={status:"pending",value:void 0,then:function(o){a.push(o)}}}return ff++,t.then(ox,ox),t}function ox(){if(--ff===0&&zi!==null){bn!==null&&(bn.status="fulfilled");var e=zi;zi=null,kn=0,bn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function n_(e,t){var a=[],o={status:"pending",value:null,reason:null,then:function(r){a.push(r)}};return e.then(function(){o.status="fulfilled",o.value=t;for(var r=0;r<a.length;r++)(0,a[r])(t)},function(r){o.status="rejected",o.reason=r;for(r=0;r<a.length;r++)(0,a[r])(void 0)}),o}var rx=N.S;N.S=function(e,t){tv=Ct(),typeof t==="object"&&t!==null&&typeof t.then==="function"&&r_(e,t),rx!==null&&rx(e,t)};var cr=ga(null);function np(){var e=cr.current;return e!==null?e:ce.pooledCache}function Os(e,t){t===null?de(cr,cr.current):de(cr,t.pool)}function G0(){var e=np();return e===null?null:{parent:Be._currentValue,pool:e}}var On=Error(C(460)),ip=Error(C(474)),Iu=Error(C(542)),eu={then:function(){}};function nx(e){return e=e.status,e==="fulfilled"||e==="rejected"}function j0(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Pa,Pa),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,lx(e),e;default:if(typeof t.status==="string")t.then(Pa,Pa);else{if(e=ce,e!==null&&100<e.shellSuspendCounter)throw Error(C(482));e=t,e.status="pending",e.then(function(o){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=o}},function(o){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=o}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,lx(e),e}throw dr=t,On}}function ir(e){try{var t=e._init;return t(e._payload)}catch(a){if(a!==null&&typeof a==="object"&&typeof a.then==="function")throw dr=a,On;throw a}}var dr=null;function ix(){if(dr===null)throw Error(C(459));var e=dr;return dr=null,e}function lx(e){if(e===On||e===Iu)throw Error(C(483))}var vn=null,Gi=0;function ws(e){var t=Gi;return Gi+=1,vn===null&&(vn=[]),j0(vn,e,t)}function pi(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ss(e,t){if(t.$$typeof===GC)throw Error(C(525));throw e=Object.prototype.toString.call(t),Error(C(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function V0(e){function t(g,m){if(e){var b=g.deletions;b===null?(g.deletions=[m],g.flags|=16):b.push(m)}}function a(g,m){if(!e)return null;for(;m!==null;)t(g,m),m=m.sibling;return null}function o(g){for(var m=new Map;g!==null;)g.key!==null?m.set(g.key,g):m.set(g.index,g),g=g.sibling;return m}function r(g,m){return g=Na(g,m),g.index=0,g.sibling=null,g}function n(g,m,b){if(g.index=b,!e)return g.flags|=1048576,m;if(b=g.alternate,b!==null)return b=b.index,b<m?(g.flags|=67108866,m):b;return g.flags|=67108866,m}function i(g){return e&&g.alternate===null&&(g.flags|=67108866),g}function l(g,m,b,v){if(m===null||m.tag!==6)return m=wd(b,g.mode,v),m.return=g,m;return m=r(m,b),m.return=g,m}function s(g,m,b,v){var k=b.type;if(k===an)return c(g,m,b.props.children,v,b.key);if(m!==null&&(m.elementType===k||typeof k==="object"&&k!==null&&k.$$typeof===uo&&ir(k)===m.type))return m=r(m,b.props),pi(m,b),m.return=g,m;return m=Ms(b.type,b.key,b.props,null,g.mode,v),pi(m,b),m.return=g,m}function u(g,m,b,v){if(m===null||m.tag!==4||m.stateNode.containerInfo!==b.containerInfo||m.stateNode.implementation!==b.implementation)return m=Sd(b,g.mode,v),m.return=g,m;return m=r(m,b.children||[]),m.return=g,m}function c(g,m,b,v,k){if(m===null||m.tag!==7)return m=ur(b,g.mode,v,k),m.return=g,m;return m=r(m,b),m.return=g,m}function f(g,m,b){if(typeof m==="string"&&m!==""||typeof m==="number"||typeof m==="bigint")return m=wd(""+m,g.mode,b),m.return=g,m;if(typeof m==="object"&&m!==null){switch(m.$$typeof){case hs:return b=Ms(m.type,m.key,m.props,null,g.mode,b),pi(b,m),b.return=g,b;case xi:return m=Sd(m,g.mode,b),m.return=g,m;case uo:return m=ir(m),f(g,m,b)}if(bi(m)||di(m))return m=ur(m,g.mode,b,null),m.return=g,m;if(typeof m.then==="function")return f(g,ws(m),b);if(m.$$typeof===Ba)return f(g,ys(g,m),b);Ss(g,m)}return null}function d(g,m,b,v){var k=m!==null?m.key:null;if(typeof b==="string"&&b!==""||typeof b==="number"||typeof b==="bigint")return k!==null?null:l(g,m,""+b,v);if(typeof b==="object"&&b!==null){switch(b.$$typeof){case hs:return b.key===k?s(g,m,b,v):null;case xi:return b.key===k?u(g,m,b,v):null;case uo:return b=ir(b),d(g,m,b,v)}if(bi(b)||di(b))return k!==null?null:c(g,m,b,v,null);if(typeof b.then==="function")return d(g,m,ws(b),v);if(b.$$typeof===Ba)return d(g,m,ys(g,b),v);Ss(g,b)}return null}function p(g,m,b,v,k){if(typeof v==="string"&&v!==""||typeof v==="number"||typeof v==="bigint")return g=g.get(b)||null,l(m,g,""+v,k);if(typeof v==="object"&&v!==null){switch(v.$$typeof){case hs:return g=g.get(v.key===null?b:v.key)||null,s(m,g,v,k);case xi:return g=g.get(v.key===null?b:v.key)||null,u(m,g,v,k);case uo:return v=ir(v),p(g,m,b,v,k)}if(bi(v)||di(v))return g=g.get(b)||null,c(m,g,v,k,null);if(typeof v.then==="function")return p(g,m,b,ws(v),k);if(v.$$typeof===Ba)return p(g,m,b,ys(m,v),k);Ss(m,v)}return null}function h(g,m,b,v){for(var k=null,I=null,_=m,z=m=0,O=null;_!==null&&z<b.length;z++){_.index>z?(O=_,_=null):O=_.sibling;var B=d(g,_,b[z],v);if(B===null){_===null&&(_=O);break}e&&_&&B.alternate===null&&t(g,_),m=n(B,m,z),I===null?k=B:I.sibling=B,I=B,_=O}if(z===b.length)return a(g,_),K&&Ma(g,z),k;if(_===null){for(;z<b.length;z++)_=f(g,b[z],v),_!==null&&(m=n(_,m,z),I===null?k=_:I.sibling=_,I=_);return K&&Ma(g,z),k}for(_=o(_);z<b.length;z++)O=p(_,g,z,b[z],v),O!==null&&(e&&O.alternate!==null&&_.delete(O.key===null?z:O.key),m=n(O,m,z),I===null?k=O:I.sibling=O,I=O);return e&&_.forEach(function(ae){return t(g,ae)}),K&&Ma(g,z),k}function x(g,m,b,v){if(b==null)throw Error(C(151));for(var k=null,I=null,_=m,z=m=0,O=null,B=b.next();_!==null&&!B.done;z++,B=b.next()){_.index>z?(O=_,_=null):O=_.sibling;var ae=d(g,_,B.value,v);if(ae===null){_===null&&(_=O);break}e&&_&&ae.alternate===null&&t(g,_),m=n(ae,m,z),I===null?k=ae:I.sibling=ae,I=ae,_=O}if(B.done)return a(g,_),K&&Ma(g,z),k;if(_===null){for(;!B.done;z++,B=b.next())B=f(g,B.value,v),B!==null&&(m=n(B,m,z),I===null?k=B:I.sibling=B,I=B);return K&&Ma(g,z),k}for(_=o(_);!B.done;z++,B=b.next())B=p(_,g,z,B.value,v),B!==null&&(e&&B.alternate!==null&&_.delete(B.key===null?z:B.key),m=n(B,m,z),I===null?k=B:I.sibling=B,I=B);return e&&_.forEach(function(we){return t(g,we)}),K&&Ma(g,z),k}function y(g,m,b,v){if(typeof b==="object"&&b!==null&&b.type===an&&b.key===null&&(b=b.props.children),typeof b==="object"&&b!==null){switch(b.$$typeof){case hs:e:{for(var k=b.key;m!==null;){if(m.key===k){if(k=b.type,k===an){if(m.tag===7){a(g,m.sibling),v=r(m,b.props.children),v.return=g,g=v;break e}}else if(m.elementType===k||typeof k==="object"&&k!==null&&k.$$typeof===uo&&ir(k)===m.type){a(g,m.sibling),v=r(m,b.props),pi(v,b),v.return=g,g=v;break e}a(g,m);break}else t(g,m);m=m.sibling}b.type===an?(v=ur(b.props.children,g.mode,v,b.key),v.return=g,g=v):(v=Ms(b.type,b.key,b.props,null,g.mode,v),pi(v,b),v.return=g,g=v)}return i(g);case xi:e:{for(k=b.key;m!==null;){if(m.key===k)if(m.tag===4&&m.stateNode.containerInfo===b.containerInfo&&m.stateNode.implementation===b.implementation){a(g,m.sibling),v=r(m,b.children||[]),v.return=g,g=v;break e}else{a(g,m);break}else t(g,m);m=m.sibling}v=Sd(b,g.mode,v),v.return=g,g=v}return i(g);case uo:return b=ir(b),y(g,m,b,v)}if(bi(b))return h(g,m,b,v);if(di(b)){if(k=di(b),typeof k!=="function")throw Error(C(150));return b=k.call(b),x(g,m,b,v)}if(typeof b.then==="function")return y(g,m,ws(b),v);if(b.$$typeof===Ba)return y(g,m,ys(g,b),v);Ss(g,b)}return typeof b==="string"&&b!==""||typeof b==="number"||typeof b==="bigint"?(b=""+b,m!==null&&m.tag===6?(a(g,m.sibling),v=r(m,b),v.return=g,g=v):(a(g,m),v=wd(b,g.mode,v),v.return=g,g=v),i(g)):a(g,m)}return function(g,m,b,v){try{Gi=0;var k=y(g,m,b,v);return vn=null,k}catch(_){if(_===On||_===Iu)throw _;var I=wt(29,_,null,g.mode);return I.lanes=v,I.return=g,I}finally{}}}var xr=V0(!0),X0=V0(!1),co=!1;function lp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function fr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function pr(e,t,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(ee&2)!==0){var r=o.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),o.pending=t,t=Ys(e),N0(e,null,a),t}return _u(e,o,t,a),Ys(e)}function Ti(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,d0(e,a)}}function kd(e,t){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var r=null,n=null;if(a=a.firstBaseUpdate,a!==null){do{var i={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};n===null?r=n=i:n=n.next=i,a=a.next}while(a!==null);n===null?r=n=t:n=n.next=t}else r=n=t;a={baseState:o.baseState,firstBaseUpdate:r,lastBaseUpdate:n,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var mf=!1;function Ri(){if(mf){var e=bn;if(e!==null)throw e}}function Di(e,t,a,o){mf=!1;var r=e.updateQueue;co=!1;var{firstBaseUpdate:n,lastBaseUpdate:i}=r,l=r.shared.pending;if(l!==null){r.shared.pending=null;var s=l,u=s.next;s.next=null,i===null?n=u:i.next=u,i=s;var c=e.alternate;c!==null&&(c=c.updateQueue,l=c.lastBaseUpdate,l!==i&&(l===null?c.firstBaseUpdate=u:l.next=u,c.lastBaseUpdate=s))}if(n!==null){var f=r.baseState;i=0,c=u=s=null,l=n;do{var d=l.lane&-536870913,p=d!==l.lane;if(p?(W&d)===d:(o&d)===d){d!==0&&d===kn&&(mf=!0),c!==null&&(c=c.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var h=e,x=l;d=t;var y=a;switch(x.tag){case 1:if(h=x.payload,typeof h==="function"){f=h.call(y,f,d);break e}f=h;break e;case 3:h.flags=h.flags&-65537|128;case 0:if(h=x.payload,d=typeof h==="function"?h.call(y,f,d):h,d===null||d===void 0)break e;f=ge({},f,d);break e;case 2:co=!0}}d=l.callback,d!==null&&(e.flags|=64,p&&(e.flags|=8192),p=r.callbacks,p===null?r.callbacks=[d]:p.push(d))}else p={lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},c===null?(u=c=p,s=f):c=c.next=p,i|=d;if(l=l.next,l===null)if(l=r.shared.pending,l===null)break;else p=l,l=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}while(1);c===null&&(s=f),r.baseState=s,r.firstBaseUpdate=u,r.lastBaseUpdate=c,n===null&&(r.shared.lanes=0),Ro|=i,e.lanes=i,e.memoizedState=f}}function W0(e,t){if(typeof e!=="function")throw Error(C(191,e));e.call(t)}function K0(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)W0(a[e],t)}var _n=ga(null),tu=ga(0);function sx(e,t){e=ja,de(tu,e),de(_n,t),ja=e|t.baseLanes}function hf(){de(tu,ja),de(_n,_n.current)}function sp(){ja=tu.current,Ve(_n),Ve(tu)}var At=ga(null),$t=null;function po(e){var t=e.alternate;de(Re,Re.current&1),de(At,e),$t===null&&(t===null||_n.current!==null?$t=e:t.memoizedState!==null&&($t=e))}function gf(e){de(Re,Re.current),de(At,e),$t===null&&($t=e)}function Y0(e){e.tag===22?(de(Re,Re.current),de(At,e),$t===null&&($t=e)):mo(e)}function mo(){de(Re,Re.current),de(At,At.current)}function yt(e){Ve(At),$t===e&&($t=null),Ve(Re)}var Re=ga(0);function au(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Pf(a)||qf(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Za=0,F=null,le=null,Me=null,ou=!1,Ln=!1,br=!1,ru=0,ji=0,yn=null,i_=0;function Ie(){throw Error(C(321))}function up(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!It(e[a],t[a]))return!1;return!0}function cp(e,t,a,o,r,n){return Za=n,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,N.H=e===null||e.memoizedState===null?Ab:yp,br=!1,n=a(o,r),br=!1,Ln&&(n=J0(t,a,o,r)),Q0(e),n}function Q0(e){N.H=Vi;var t=le!==null&&le.next!==null;if(Za=0,Me=le=F=null,ou=!1,ji=0,yn=null,t)throw Error(C(300));e===null||Pe||(e=e.dependencies,e!==null&&Js(e)&&(Pe=!0))}function J0(e,t,a,o){F=e;var r=0;do{if(Ln&&(yn=null),ji=0,Ln=!1,25<=r)throw Error(C(301));if(r+=1,Me=le=null,e.updateQueue!=null){var n=e.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}N.H=zb,n=t(a,o)}while(Ln);return n}function l_(){var e=N.H,t=e.useState()[0];return t=typeof t.then==="function"?il(t):t,e=e.useState()[0],(le!==null?le.memoizedState:null)!==e&&(F.flags|=1024),t}function dp(){var e=ru!==0;return ru=0,e}function fp(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function pp(e){if(ou){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ou=!1}Za=0,Me=le=F=null,Ln=!1,ji=ru=0,yn=null}function it(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Me===null?F.memoizedState=Me=e:Me=Me.next=e,Me}function De(){if(le===null){var e=F.alternate;e=e!==null?e.memoizedState:null}else e=le.next;var t=Me===null?F.memoizedState:Me.next;if(t!==null)Me=t,le=e;else{if(e===null){if(F.alternate===null)throw Error(C(467));throw Error(C(310))}le=e,e={memoizedState:le.memoizedState,baseState:le.baseState,baseQueue:le.baseQueue,queue:le.queue,next:null},Me===null?F.memoizedState=Me=e:Me=Me.next=e}return Me}function Au(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function il(e){var t=ji;return ji+=1,yn===null&&(yn=[]),e=j0(yn,e,t),t=F,(Me===null?t.memoizedState:Me.next)===null&&(t=t.alternate,N.H=t===null||t.memoizedState===null?Ab:yp),e}function zu(e){if(e!==null&&typeof e==="object"){if(typeof e.then==="function")return il(e);if(e.$$typeof===Ba)return Qe(e)}throw Error(C(438,String(e)))}function mp(e){var t=null,a=F.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var o=F.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(t={data:o.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Au(),F.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),o=0;o<e;o++)a[o]=jC;return t.index++,a}function $a(e,t){return typeof t==="function"?t(e):t}function Bs(e){var t=De();return hp(t,le,e)}function hp(e,t,a){var o=e.queue;if(o===null)throw Error(C(311));o.lastRenderedReducer=a;var r=e.baseQueue,n=o.pending;if(n!==null){if(r!==null){var i=r.next;r.next=n.next,n.next=i}t.baseQueue=r=n,o.pending=null}if(n=e.baseState,r===null)e.memoizedState=n;else{t=r.next;var l=i=null,s=null,u=t,c=!1;do{var f=u.lane&-536870913;if(f!==u.lane?(W&f)===f:(Za&f)===f){var d=u.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===kn&&(c=!0);else if((Za&d)===d){u=u.next,d===kn&&(c=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=f,i=n):s=s.next=f,F.lanes|=d,Ro|=d;f=u.action,br&&a(n,f),n=u.hasEagerState?u.eagerState:a(n,f)}else d={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=d,i=n):s=s.next=d,F.lanes|=f,Ro|=f;u=u.next}while(u!==null&&u!==t);if(s===null?i=n:s.next=l,!It(n,e.memoizedState)&&(Pe=!0,c&&(a=bn,a!==null)))throw a;e.memoizedState=n,e.baseState=i,e.baseQueue=s,o.lastRenderedState=n}return r===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function _d(e){var t=De(),a=t.queue;if(a===null)throw Error(C(311));a.lastRenderedReducer=e;var{dispatch:o,pending:r}=a,n=t.memoizedState;if(r!==null){a.pending=null;var i=r=r.next;do n=e(n,i.action),i=i.next;while(i!==r);It(n,t.memoizedState)||(Pe=!0),t.memoizedState=n,t.baseQueue===null&&(t.baseState=n),a.lastRenderedState=n}return[n,o]}function eb(e,t,a){var o=F,r=De(),n=K;if(n){if(a===void 0)throw Error(C(407));a=a()}else a=t();var i=!It((le||r).memoizedState,a);if(i&&(r.memoizedState=a,Pe=!0),r=r.queue,gp(ob.bind(null,o,r,e),[e]),r.getSnapshot!==t||i||Me!==null&&Me.memoizedState.tag&1){if(o.flags|=2048,In(9,{destroy:void 0},ab.bind(null,o,r,a,t),null),ce===null)throw Error(C(349));n||(Za&127)!==0||tb(o,t,a)}return a}function tb(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=F.updateQueue,t===null?(t=Au(),F.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function ab(e,t,a,o){t.value=a,t.getSnapshot=o,rb(t)&&nb(e)}function ob(e,t,a){return a(function(){rb(t)&&nb(e)})}function rb(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!It(e,a)}catch(o){return!0}}function nb(e){var t=Sr(e,2);t!==null&&mt(t,e,2)}function xf(e){var t=it();if(typeof e==="function"){var a=e;if(e=a(),br){go(!0);try{a()}finally{go(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:e},t}function ib(e,t,a,o){return e.baseState=a,hp(e,le,typeof o==="function"?o:$a)}function s_(e,t,a,o,r){if(Ru(e))throw Error(C(485));if(e=t.action,e!==null){var n={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){n.listeners.push(i)}};N.T!==null?a(!0):n.isTransition=!1,o(n),a=t.pending,a===null?(n.next=t.pending=n,lb(t,n)):(n.next=a.next,t.pending=a.next=n)}}function lb(e,t){var{action:a,payload:o}=t,r=e.state;if(t.isTransition){var n=N.T,i={};N.T=i;try{var l=a(r,o),s=N.S;s!==null&&s(i,l),ux(e,t,l)}catch(u){bf(e,t,u)}finally{n!==null&&i.types!==null&&(n.types=i.types),N.T=n}}else try{n=a(r,o),ux(e,t,n)}catch(u){bf(e,t,u)}}function ux(e,t,a){a!==null&&typeof a==="object"&&typeof a.then==="function"?a.then(function(o){cx(e,t,o)},function(o){return bf(e,t,o)}):cx(e,t,a)}function cx(e,t,a){t.status="fulfilled",t.value=a,sb(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,lb(e,a)))}function bf(e,t,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do t.status="rejected",t.reason=a,sb(t),t=t.next;while(t!==o)}e.action=null}function sb(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ub(e,t){return t}function dx(e,t){if(K){var a=ce.formState;if(a!==null){e:{var o=F;if(K){if(he){t:{var r=he;for(var n=Zt;r.nodeType!==8;){if(!n){r=null;break t}if(r=jt(r.nextSibling),r===null){r=null;break t}}n=r.data,r=n==="F!"||n==="F"?r:null}if(r){he=jt(r.nextSibling),o=r.data==="F!";break e}}zo(o)}o=!1}o&&(t=a[0])}}return a=it(),a.memoizedState=a.baseState=t,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ub,lastRenderedState:t},a.queue=o,a=kb.bind(null,F,o),o.dispatch=a,o=xf(!1),n=Lp.bind(null,F,!1,o.queue),o=it(),r={state:t,dispatch:null,action:e,pending:null},o.queue=r,a=s_.bind(null,F,r,n,a),r.dispatch=a,o.memoizedState=e,[t,a,!1]}function fx(e){var t=De();return cb(t,le,e)}function cb(e,t,a){if(t=hp(e,t,ub)[0],e=Bs($a)[0],typeof t==="object"&&t!==null&&typeof t.then==="function")try{var o=il(t)}catch(i){if(i===On)throw Iu;throw i}else o=t;t=De();var r=t.queue,n=r.dispatch;return a!==t.memoizedState&&(F.flags|=2048,In(9,{destroy:void 0},u_.bind(null,r,a),null)),[o,n,e]}function u_(e,t){e.action=t}function px(e){var t=De(),a=le;if(a!==null)return cb(t,a,e);De(),t=t.memoizedState,a=De();var o=a.queue.dispatch;return a.memoizedState=e,[t,o,!1]}function In(e,t,a,o){return e={tag:e,create:a,deps:o,inst:t,next:null},t=F.updateQueue,t===null&&(t=Au(),F.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,t.lastEffect=e),e}function db(){return De().memoizedState}function Ps(e,t,a,o){var r=it();F.flags|=e,r.memoizedState=In(1|t,{destroy:void 0},a,o===void 0?null:o)}function Tu(e,t,a,o){var r=De();o=o===void 0?null:o;var n=r.memoizedState.inst;le!==null&&o!==null&&up(o,le.memoizedState.deps)?r.memoizedState=In(t,n,a,o):(F.flags|=e,r.memoizedState=In(1|t,n,a,o))}function mx(e,t){Ps(8390656,8,e,t)}function gp(e,t){Tu(2048,8,e,t)}function c_(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=Au(),F.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function fb(e){var t=De().memoizedState;return c_({ref:t,nextImpl:e}),function(){if((ee&2)!==0)throw Error(C(440));return t.impl.apply(void 0,arguments)}}function pb(e,t){return Tu(4,2,e,t)}function mb(e,t){return Tu(4,4,e,t)}function hb(e,t){if(typeof t==="function"){e=e();var a=t(e);return function(){typeof a==="function"?a():t(null)}}if(t!==null&&t!==void 0)return e=e(),t.current=e,function(){t.current=null}}function gb(e,t,a){a=a!==null&&a!==void 0?a.concat([e]):null,Tu(4,4,hb.bind(null,t,e),a)}function xp(){}function xb(e,t){var a=De();t=t===void 0?null:t;var o=a.memoizedState;if(t!==null&&up(t,o[1]))return o[0];return a.memoizedState=[e,t],e}function bb(e,t){var a=De();t=t===void 0?null:t;var o=a.memoizedState;if(t!==null&&up(t,o[1]))return o[0];if(o=e(),br){go(!0);try{e()}finally{go(!1)}}return a.memoizedState=[o,t],o}function bp(e,t,a){if(a===void 0||(Za&1073741824)!==0&&(W&261930)===0)return e.memoizedState=t;return e.memoizedState=a,e=ov(),F.lanes|=e,Ro|=e,a}function vb(e,t,a,o){if(It(a,t))return a;if(_n.current!==null)return e=bp(e,a,o),It(e,t)||(Pe=!0),e;if((Za&42)===0||(Za&1073741824)!==0&&(W&261930)===0)return Pe=!0,e.memoizedState=a;return e=ov(),F.lanes|=e,Ro|=e,t}function Lb(e,t,a,o,r){var n=te.p;te.p=n!==0&&8>n?n:8;var i=N.T,l={};N.T=l,Lp(e,!1,t,a);try{var s=r(),u=N.S;if(u!==null&&u(l,s),s!==null&&typeof s==="object"&&typeof s.then==="function"){var c=n_(s,o);Ei(e,t,c,Gt(e))}else Ei(e,t,o,Gt(e))}catch(f){Ei(e,t,{then:function(){},status:"rejected",reason:f},Gt())}finally{te.p=n,i!==null&&l.types!==null&&(i.types=l.types),N.T=i}}function d_(){}function vf(e,t,a,o){if(e.tag!==5)throw Error(C(476));var r=yb(e).queue;Lb(e,r,t,sr,a===null?d_:function(){return wb(e),a(o)})}function yb(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:sr,baseState:sr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:sr},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function wb(e){var t=yb(e);t.next===null&&(t=e.alternate.memoizedState),Ei(e,t.next.queue,{},Gt())}function vp(){return Qe(Ki)}function Sb(){return De().memoizedState}function Cb(){return De().memoizedState}function f_(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Gt();e=fr(a);var o=pr(t,e,a);o!==null&&(mt(o,t,a),Ti(o,t,a)),t={cache:rp()},e.payload=t;return}t=t.return}}function p_(e,t,a){var o=Gt();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ru(e)?_b(t,a):(a=ep(e,t,a,o),a!==null&&(mt(a,e,o),Ib(a,t,o)))}function kb(e,t,a){var o=Gt();Ei(e,t,a,o)}function Ei(e,t,a,o){var r={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ru(e))_b(t,r);else{var n=e.alternate;if(e.lanes===0&&(n===null||n.lanes===0)&&(n=t.lastRenderedReducer,n!==null))try{var i=t.lastRenderedState,l=n(i,a);if(r.hasEagerState=!0,r.eagerState=l,It(l,i))return _u(e,t,r,0),ce===null&&ku(),!1}catch(s){}finally{}if(a=ep(e,t,r,o),a!==null)return mt(a,e,o),Ib(a,t,o),!0}return!1}function Lp(e,t,a,o){if(o={lane:2,revertLane:zp(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Ru(e)){if(t)throw Error(C(479))}else t=ep(e,a,o,2),t!==null&&mt(t,e,2)}function Ru(e){var t=e.alternate;return e===F||t!==null&&t===F}function _b(e,t){Ln=ou=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Ib(e,t,a){if((a&4194048)!==0){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,d0(e,a)}}var Vi={readContext:Qe,use:zu,useCallback:Ie,useContext:Ie,useEffect:Ie,useImperativeHandle:Ie,useLayoutEffect:Ie,useInsertionEffect:Ie,useMemo:Ie,useReducer:Ie,useRef:Ie,useState:Ie,useDebugValue:Ie,useDeferredValue:Ie,useTransition:Ie,useSyncExternalStore:Ie,useId:Ie,useHostTransitionStatus:Ie,useFormState:Ie,useActionState:Ie,useOptimistic:Ie,useMemoCache:Ie,useCacheRefresh:Ie};Vi.useEffectEvent=Ie;var Ab={readContext:Qe,use:zu,useCallback:function(e,t){return it().memoizedState=[e,t===void 0?null:t],e},useContext:Qe,useEffect:mx,useImperativeHandle:function(e,t,a){a=a!==null&&a!==void 0?a.concat([e]):null,Ps(4194308,4,hb.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Ps(4194308,4,e,t)},useInsertionEffect:function(e,t){Ps(4,2,e,t)},useMemo:function(e,t){var a=it();t=t===void 0?null:t;var o=e();if(br){go(!0);try{e()}finally{go(!1)}}return a.memoizedState=[o,t],o},useReducer:function(e,t,a){var o=it();if(a!==void 0){var r=a(t);if(br){go(!0);try{a(t)}finally{go(!1)}}}else r=t;return o.memoizedState=o.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},o.queue=e,e=e.dispatch=p_.bind(null,F,e),[o.memoizedState,e]},useRef:function(e){var t=it();return e={current:e},t.memoizedState=e},useState:function(e){e=xf(e);var t=e.queue,a=kb.bind(null,F,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:xp,useDeferredValue:function(e,t){var a=it();return bp(a,e,t)},useTransition:function(){var e=xf(!1);return e=Lb.bind(null,F,e.queue,!0,!1),it().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var o=F,r=it();if(K){if(a===void 0)throw Error(C(407));a=a()}else{if(a=t(),ce===null)throw Error(C(349));(W&127)!==0||tb(o,t,a)}r.memoizedState=a;var n={value:a,getSnapshot:t};return r.queue=n,mx(ob.bind(null,o,n,e),[e]),o.flags|=2048,In(9,{destroy:void 0},ab.bind(null,o,n,a,t),null),a},useId:function(){var e=it(),t=ce.identifierPrefix;if(K){var a=pa,o=fa;a=(o&~(1<<32-_t(o)-1)).toString(32)+a,t="_"+t+"R_"+a,a=ru++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=i_++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:vp,useFormState:dx,useActionState:dx,useOptimistic:function(e){var t=it();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Lp.bind(null,F,!0,a),a.dispatch=t,[e,t]},useMemoCache:mp,useCacheRefresh:function(){return it().memoizedState=f_.bind(null,F)},useEffectEvent:function(e){var t=it(),a={impl:e};return t.memoizedState=a,function(){if((ee&2)!==0)throw Error(C(440));return a.impl.apply(void 0,arguments)}}},yp={readContext:Qe,use:zu,useCallback:xb,useContext:Qe,useEffect:gp,useImperativeHandle:gb,useInsertionEffect:pb,useLayoutEffect:mb,useMemo:bb,useReducer:Bs,useRef:db,useState:function(){return Bs($a)},useDebugValue:xp,useDeferredValue:function(e,t){var a=De();return vb(a,le.memoizedState,e,t)},useTransition:function(){var e=Bs($a)[0],t=De().memoizedState;return[typeof e==="boolean"?e:il(e),t]},useSyncExternalStore:eb,useId:Sb,useHostTransitionStatus:vp,useFormState:fx,useActionState:fx,useOptimistic:function(e,t){var a=De();return ib(a,le,e,t)},useMemoCache:mp,useCacheRefresh:Cb};yp.useEffectEvent=fb;var zb={readContext:Qe,use:zu,useCallback:xb,useContext:Qe,useEffect:gp,useImperativeHandle:gb,useInsertionEffect:pb,useLayoutEffect:mb,useMemo:bb,useReducer:_d,useRef:db,useState:function(){return _d($a)},useDebugValue:xp,useDeferredValue:function(e,t){var a=De();return le===null?bp(a,e,t):vb(a,le.memoizedState,e,t)},useTransition:function(){var e=_d($a)[0],t=De().memoizedState;return[typeof e==="boolean"?e:il(e),t]},useSyncExternalStore:eb,useId:Sb,useHostTransitionStatus:vp,useFormState:px,useActionState:px,useOptimistic:function(e,t){var a=De();if(le!==null)return ib(a,le,e,t);return a.baseState=e,[e,a.queue.dispatch]},useMemoCache:mp,useCacheRefresh:Cb};zb.useEffectEvent=fb;function Id(e,t,a,o){t=e.memoizedState,a=a(o,t),a=a===null||a===void 0?t:ge({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Lf={enqueueSetState:function(e,t,a){e=e._reactInternals;var o=Gt(),r=fr(o);r.payload=t,a!==void 0&&a!==null&&(r.callback=a),t=pr(e,r,o),t!==null&&(mt(t,e,o),Ti(t,e,o))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var o=Gt(),r=fr(o);r.tag=1,r.payload=t,a!==void 0&&a!==null&&(r.callback=a),t=pr(e,r,o),t!==null&&(mt(t,e,o),Ti(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Gt(),o=fr(a);o.tag=2,t!==void 0&&t!==null&&(o.callback=t),t=pr(e,o,a),t!==null&&(mt(t,e,a),Ti(t,e,a))}};function hx(e,t,a,o,r,n,i){return e=e.stateNode,typeof e.shouldComponentUpdate==="function"?e.shouldComponentUpdate(o,n,i):t.prototype&&t.prototype.isPureReactComponent?!Fi(a,o)||!Fi(r,n):!0}function gx(e,t,a,o){e=t.state,typeof t.componentWillReceiveProps==="function"&&t.componentWillReceiveProps(a,o),typeof t.UNSAFE_componentWillReceiveProps==="function"&&t.UNSAFE_componentWillReceiveProps(a,o),t.state!==e&&Lf.enqueueReplaceState(t,t.state,null)}function vr(e,t){var a=t;if("ref"in t){a={};for(var o in t)o!=="ref"&&(a[o]=t[o])}if(e=e.defaultProps){a===t&&(a=ge({},a));for(var r in e)a[r]===void 0&&(a[r]=e[r])}return a}function m_(e){Ks(e)}function h_(e){console.error(e)}function g_(e){Ks(e)}function nu(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(o){setTimeout(function(){throw o})}}function xx(e,t,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function yf(e,t,a){return a=fr(a),a.tag=3,a.payload={element:null},a.callback=function(){nu(e,t)},a}function Tb(e){return e=fr(e),e.tag=3,e}function Rb(e,t,a,o){var r=a.type.getDerivedStateFromError;if(typeof r==="function"){var n=o.value;e.payload=function(){return r(n)},e.callback=function(){xx(t,a,o)}}var i=a.stateNode;i!==null&&typeof i.componentDidCatch==="function"&&(e.callback=function(){xx(t,a,o),typeof r!=="function"&&(So===null?So=new Set([this]):So.add(this));var l=o.stack;this.componentDidCatch(o.value,{componentStack:l!==null?l:""})})}function x_(e,t,a,o,r){if(a.flags|=32768,o!==null&&typeof o==="object"&&typeof o.then==="function"){if(t=a.alternate,t!==null&&Mn(t,a,r,!0),a=At.current,a!==null){switch(a.tag){case 31:case 13:return $t===null?cu():a.alternate===null&&Ae===0&&(Ae=3),a.flags&=-257,a.flags|=65536,a.lanes=r,o===eu?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([o]):t.add(o),qd(e,o,r)),!1;case 22:return a.flags|=65536,o===eu?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([o]):a.add(o)),qd(e,o,r)),!1}throw Error(C(435,a.tag))}return qd(e,o,r),cu(),!1}if(K)return t=At.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,o!==sf&&(e=Error(C(422),{cause:o}),$i(Ft(e,a)))):(o!==sf&&(t=Error(C(423),{cause:o}),$i(Ft(t,a))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,o=Ft(o,a),r=yf(e.stateNode,o,r),kd(e,r),Ae!==4&&(Ae=2)),!1;var n=Error(C(520),{cause:o});if(n=Ft(n,a),Bi===null?Bi=[n]:Bi.push(n),Ae!==4&&(Ae=2),t===null)return!0;o=Ft(o,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=r&-r,a.lanes|=e,e=yf(a.stateNode,o,e),kd(a,e),!1;case 1:if(t=a.type,n=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError==="function"||n!==null&&typeof n.componentDidCatch==="function"&&(So===null||!So.has(n))))return a.flags|=65536,r&=-r,a.lanes|=r,r=Tb(r),Rb(r,e,a,o),kd(a,r),!1}a=a.return}while(a!==null);return!1}var wp=Error(C(461)),Pe=!1;function We(e,t,a,o){t.child=e===null?X0(t,null,a,o):xr(t,e.child,a,o)}function bx(e,t,a,o,r){a=a.render;var n=t.ref;if("ref"in o){var i={};for(var l in o)l!=="ref"&&(i[l]=o[l])}else i=o;if(gr(t),o=cp(e,t,a,i,n,r),l=dp(),e!==null&&!Pe)return fp(e,t,r),Ga(e,t,r);return K&&l&&ap(t),t.flags|=1,We(e,t,o,r),t.child}function vx(e,t,a,o,r){if(e===null){var n=a.type;if(typeof n==="function"&&!tp(n)&&n.defaultProps===void 0&&a.compare===null)return t.tag=15,t.type=n,Db(e,t,n,o,r);return e=Ms(a.type,null,o,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e}if(n=e.child,!Sp(e,r)){var i=n.memoizedProps;if(a=a.compare,a=a!==null?a:Fi,a(i,o)&&e.ref===t.ref)return Ga(e,t,r)}return t.flags|=1,e=Na(n,o),e.ref=t.ref,e.return=t,t.child=e}function Db(e,t,a,o,r){if(e!==null){var n=e.memoizedProps;if(Fi(n,o)&&e.ref===t.ref)if(Pe=!1,t.pendingProps=o=n,Sp(e,r))(e.flags&131072)!==0&&(Pe=!0);else return t.lanes=e.lanes,Ga(e,t,r)}return wf(e,t,a,o,r)}function Eb(e,t,a,o){var r=o.children,n=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((t.flags&128)!==0){if(n=n!==null?n.baseLanes|a:a,e!==null){o=t.child=e.child;for(r=0;o!==null;)r=r|o.lanes|o.childLanes,o=o.sibling;o=r&~n}else o=0,t.child=null;return Lx(e,t,n,a,o)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Os(t,n!==null?n.cachePool:null),n!==null?sx(t,n):hf(),Y0(t);else return o=t.lanes=536870912,Lx(e,t,n!==null?n.baseLanes|a:a,a,o)}else n!==null?(Os(t,n.cachePool),sx(t,n),mo(t),t.memoizedState=null):(e!==null&&Os(t,null),hf(),mo(t));return We(e,t,r,a),t.child}function wi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Lx(e,t,a,o,r){var n=np();return n=n===null?null:{parent:Be._currentValue,pool:n},t.memoizedState={baseLanes:a,cachePool:n},e!==null&&Os(t,null),hf(),Y0(t),e!==null&&Mn(e,t,o,!0),t.childLanes=r,null}function qs(e,t){return t=iu({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function yx(e,t,a){return xr(t,e.child,null,a),e=qs(t,t.pendingProps),e.flags|=2,yt(t),t.memoizedState=null,e}function b_(e,t,a){var o=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(K){if(o.mode==="hidden")return e=qs(t,o),t.lanes=536870912,wi(null,e);if(gf(t),(e=he)?(e=_v(e,Zt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ao!==null?{id:fa,overflow:pa}:null,retryLane:536870912,hydrationErrors:null},a=H0(e),a.return=t,t.child=a,Ye=t,he=null)):e=null,e===null)throw zo(t);return t.lanes=536870912,null}return qs(t,o)}var n=e.memoizedState;if(n!==null){var i=n.dehydrated;if(gf(t),r)if(t.flags&256)t.flags&=-257,t=yx(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(C(558));else if(Pe||Mn(e,t,a,!1),r=(a&e.childLanes)!==0,Pe||r){if(o=ce,o!==null&&(i=f0(o,a),i!==0&&i!==n.retryLane))throw n.retryLane=i,Sr(e,i),mt(o,e,i),wp;cu(),t=yx(e,t,a)}else e=n.treeContext,he=jt(i.nextSibling),Ye=t,K=!0,wo=null,Zt=!1,e!==null&&Z0(t,e),t=qs(t,o),t.flags|=4096;return t}return e=Na(e.child,{mode:o.mode,children:o.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ns(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!=="function"&&typeof a!=="object")throw Error(C(284));if(e===null||e.ref!==a)t.flags|=4194816}}function wf(e,t,a,o,r){if(gr(t),a=cp(e,t,a,o,void 0,r),o=dp(),e!==null&&!Pe)return fp(e,t,r),Ga(e,t,r);return K&&o&&ap(t),t.flags|=1,We(e,t,a,r),t.child}function wx(e,t,a,o,r,n){if(gr(t),t.updateQueue=null,a=J0(t,o,a,r),Q0(e),o=dp(),e!==null&&!Pe)return fp(e,t,n),Ga(e,t,n);return K&&o&&ap(t),t.flags|=1,We(e,t,a,n),t.child}function Sx(e,t,a,o,r){if(gr(t),t.stateNode===null){var n=dn,i=a.contextType;typeof i==="object"&&i!==null&&(n=Qe(i)),n=new a(o,n),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Lf,t.stateNode=n,n._reactInternals=t,n=t.stateNode,n.props=o,n.state=t.memoizedState,n.refs={},lp(t),i=a.contextType,n.context=typeof i==="object"&&i!==null?Qe(i):dn,n.state=t.memoizedState,i=a.getDerivedStateFromProps,typeof i==="function"&&(Id(t,a,i,o),n.state=t.memoizedState),typeof a.getDerivedStateFromProps==="function"||typeof n.getSnapshotBeforeUpdate==="function"||typeof n.UNSAFE_componentWillMount!=="function"&&typeof n.componentWillMount!=="function"||(i=n.state,typeof n.componentWillMount==="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount==="function"&&n.UNSAFE_componentWillMount(),i!==n.state&&Lf.enqueueReplaceState(n,n.state,null),Di(t,o,n,r),Ri(),n.state=t.memoizedState),typeof n.componentDidMount==="function"&&(t.flags|=4194308),o=!0}else if(e===null){n=t.stateNode;var l=t.memoizedProps,s=vr(a,l);n.props=s;var u=n.context,c=a.contextType;i=dn,typeof c==="object"&&c!==null&&(i=Qe(c));var f=a.getDerivedStateFromProps;c=typeof f==="function"||typeof n.getSnapshotBeforeUpdate==="function",l=t.pendingProps!==l,c||typeof n.UNSAFE_componentWillReceiveProps!=="function"&&typeof n.componentWillReceiveProps!=="function"||(l||u!==i)&&gx(t,n,o,i),co=!1;var d=t.memoizedState;n.state=d,Di(t,o,n,r),Ri(),u=t.memoizedState,l||d!==u||co?(typeof f==="function"&&(Id(t,a,f,o),u=t.memoizedState),(s=co||hx(t,a,s,o,d,u,i))?(c||typeof n.UNSAFE_componentWillMount!=="function"&&typeof n.componentWillMount!=="function"||(typeof n.componentWillMount==="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount==="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount==="function"&&(t.flags|=4194308)):(typeof n.componentDidMount==="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=u),n.props=o,n.state=u,n.context=i,o=s):(typeof n.componentDidMount==="function"&&(t.flags|=4194308),o=!1)}else{n=t.stateNode,pf(e,t),i=t.memoizedProps,c=vr(a,i),n.props=c,f=t.pendingProps,d=n.context,u=a.contextType,s=dn,typeof u==="object"&&u!==null&&(s=Qe(u)),l=a.getDerivedStateFromProps,(u=typeof l==="function"||typeof n.getSnapshotBeforeUpdate==="function")||typeof n.UNSAFE_componentWillReceiveProps!=="function"&&typeof n.componentWillReceiveProps!=="function"||(i!==f||d!==s)&&gx(t,n,o,s),co=!1,d=t.memoizedState,n.state=d,Di(t,o,n,r),Ri();var p=t.memoizedState;i!==f||d!==p||co||e!==null&&e.dependencies!==null&&Js(e.dependencies)?(typeof l==="function"&&(Id(t,a,l,o),p=t.memoizedState),(c=co||hx(t,a,c,o,d,p,s)||e!==null&&e.dependencies!==null&&Js(e.dependencies))?(u||typeof n.UNSAFE_componentWillUpdate!=="function"&&typeof n.componentWillUpdate!=="function"||(typeof n.componentWillUpdate==="function"&&n.componentWillUpdate(o,p,s),typeof n.UNSAFE_componentWillUpdate==="function"&&n.UNSAFE_componentWillUpdate(o,p,s)),typeof n.componentDidUpdate==="function"&&(t.flags|=4),typeof n.getSnapshotBeforeUpdate==="function"&&(t.flags|=1024)):(typeof n.componentDidUpdate!=="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!=="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=p),n.props=o,n.state=p,n.context=s,o=c):(typeof n.componentDidUpdate!=="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!=="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),o=!1)}return n=o,Ns(e,t),o=(t.flags&128)!==0,n||o?(n=t.stateNode,a=o&&typeof a.getDerivedStateFromError!=="function"?null:n.render(),t.flags|=1,e!==null&&o?(t.child=xr(t,e.child,null,r),t.child=xr(t,null,a,r)):We(e,t,a,r),t.memoizedState=n.state,e=t.child):e=Ga(e,t,r),e}function Cx(e,t,a,o){return hr(),t.flags|=256,We(e,t,a,o),t.child}var Ad={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function zd(e){return{baseLanes:e,cachePool:G0()}}function Td(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=St),e}function Mb(e,t,a){var o=t.pendingProps,r=!1,n=(t.flags&128)!==0,i;if((i=n)||(i=e!==null&&e.memoizedState===null?!1:(Re.current&2)!==0),i&&(r=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(K){if(r?po(t):mo(t),(e=he)?(e=_v(e,Zt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ao!==null?{id:fa,overflow:pa}:null,retryLane:536870912,hydrationErrors:null},a=H0(e),a.return=t,t.child=a,Ye=t,he=null)):e=null,e===null)throw zo(t);return qf(e)?t.lanes=32:t.lanes=536870912,null}var l=o.children;if(o=o.fallback,r)return mo(t),r=t.mode,l=iu({mode:"hidden",children:l},r),o=ur(o,r,a,null),l.return=t,o.return=t,l.sibling=o,t.child=l,o=t.child,o.memoizedState=zd(a),o.childLanes=Td(e,i,a),t.memoizedState=Ad,wi(null,o);return po(t),Sf(t,l)}var s=e.memoizedState;if(s!==null&&(l=s.dehydrated,l!==null)){if(n)t.flags&256?(po(t),t.flags&=-257,t=Rd(e,t,a)):t.memoizedState!==null?(mo(t),t.child=e.child,t.flags|=128,t=null):(mo(t),l=o.fallback,r=t.mode,o=iu({mode:"visible",children:o.children},r),l=ur(l,r,a,null),l.flags|=2,o.return=t,l.return=t,o.sibling=l,t.child=o,xr(t,e.child,null,a),o=t.child,o.memoizedState=zd(a),o.childLanes=Td(e,i,a),t.memoizedState=Ad,t=wi(null,o));else if(po(t),qf(l)){if(i=l.nextSibling&&l.nextSibling.dataset,i)var u=i.dgst;i=u,o=Error(C(419)),o.stack="",o.digest=i,$i({value:o,source:null,stack:null}),t=Rd(e,t,a)}else if(Pe||Mn(e,t,a,!1),i=(a&e.childLanes)!==0,Pe||i){if(i=ce,i!==null&&(o=f0(i,a),o!==0&&o!==s.retryLane))throw s.retryLane=o,Sr(e,o),mt(i,e,o),wp;Pf(l)||cu(),t=Rd(e,t,a)}else Pf(l)?(t.flags|=192,t.child=e.child,t=null):(e=s.treeContext,he=jt(l.nextSibling),Ye=t,K=!0,wo=null,Zt=!1,e!==null&&Z0(t,e),t=Sf(t,o.children),t.flags|=4096);return t}if(r)return mo(t),l=o.fallback,r=t.mode,s=e.child,u=s.sibling,o=Na(s,{mode:"hidden",children:o.children}),o.subtreeFlags=s.subtreeFlags&65011712,u!==null?l=Na(u,l):(l=ur(l,r,a,null),l.flags|=2),l.return=t,o.return=t,o.sibling=l,t.child=o,wi(null,o),o=t.child,l=e.child.memoizedState,l===null?l=zd(a):(r=l.cachePool,r!==null?(s=Be._currentValue,r=r.parent!==s?{parent:s,pool:s}:r):r=G0(),l={baseLanes:l.baseLanes|a,cachePool:r}),o.memoizedState=l,o.childLanes=Td(e,i,a),t.memoizedState=Ad,wi(e.child,o);return po(t),a=e.child,e=a.sibling,a=Na(a,{mode:"visible",children:o.children}),a.return=t,a.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=a,t.memoizedState=null,a}function Sf(e,t){return t=iu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function iu(e,t){return e=wt(22,e,null,t),e.lanes=0,e}function Rd(e,t,a){return xr(t,e.child,null,a),e=Sf(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function kx(e,t,a){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),cf(e.return,t,a)}function Dd(e,t,a,o,r,n){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:r,treeForkCount:n}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=o,i.tail=a,i.tailMode=r,i.treeForkCount=n)}function Ob(e,t,a){var o=t.pendingProps,r=o.revealOrder,n=o.tail;o=o.children;var i=Re.current,l=(i&2)!==0;if(l?(i=i&1|2,t.flags|=128):i&=1,de(Re,i),We(e,t,o,a),o=K?Zi:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&kx(e,a,t);else if(e.tag===19)kx(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"forwards":a=t.child;for(r=null;a!==null;)e=a.alternate,e!==null&&au(e)===null&&(r=a),a=a.sibling;a=r,a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null),Dd(t,!1,r,a,n,o);break;case"backwards":case"unstable_legacy-backwards":a=null,r=t.child;for(t.child=null;r!==null;){if(e=r.alternate,e!==null&&au(e)===null){t.child=r;break}e=r.sibling,r.sibling=a,a=r,r=e}Dd(t,!0,a,null,n,o);break;case"together":Dd(t,!1,null,null,void 0,o);break;default:t.memoizedState=null}return t.child}function Ga(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Ro|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Mn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(C(153));if(t.child!==null){e=t.child,a=Na(e,e.pendingProps),t.child=a;for(a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Na(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Sp(e,t){if((e.lanes&t)!==0)return!0;return e=e.dependencies,e!==null&&Js(e)?!0:!1}function v_(e,t,a){switch(t.tag){case 3:js(t,t.stateNode.containerInfo),fo(t,Be,e.memoizedState.cache),hr();break;case 27:case 5:Kd(t);break;case 4:js(t,t.stateNode.containerInfo);break;case 10:fo(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,gf(t),null;break;case 13:var o=t.memoizedState;if(o!==null){if(o.dehydrated!==null)return po(t),t.flags|=128,null;if((a&t.child.childLanes)!==0)return Mb(e,t,a);return po(t),e=Ga(e,t,a),e!==null?e.sibling:null}po(t);break;case 19:var r=(e.flags&128)!==0;if(o=(a&t.childLanes)!==0,o||(Mn(e,t,a,!1),o=(a&t.childLanes)!==0),r){if(o)return Ob(e,t,a);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),de(Re,Re.current),o)break;else return null;case 22:return t.lanes=0,Eb(e,t,a,t.pendingProps);case 24:fo(t,Be,e.memoizedState.cache)}return Ga(e,t,a)}function Bb(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Pe=!0;else{if(!Sp(e,a)&&(t.flags&128)===0)return Pe=!1,v_(e,t,a);Pe=(e.flags&131072)!==0?!0:!1}else Pe=!1,K&&(t.flags&1048576)!==0&&F0(t,Zi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var o=t.pendingProps;if(e=ir(t.elementType),t.type=e,typeof e==="function")tp(e)?(o=vr(e,o),t.tag=1,t=Sx(null,t,e,o,a)):(t.tag=0,t=wf(null,t,e,o,a));else{if(e!==void 0&&e!==null){var r=e.$$typeof;if(r===Ff){t.tag=11,t=bx(null,t,e,o,a);break e}else if(r===Zf){t.tag=14,t=vx(null,t,e,o,a);break e}}throw t=Xd(e)||e,Error(C(306,t,""))}}return t;case 0:return wf(e,t,t.type,t.pendingProps,a);case 1:return o=t.type,r=vr(o,t.pendingProps),Sx(e,t,o,r,a);case 3:e:{if(js(t,t.stateNode.containerInfo),e===null)throw Error(C(387));o=t.pendingProps;var n=t.memoizedState;r=n.element,pf(e,t),Di(t,o,null,a);var i=t.memoizedState;if(o=i.cache,fo(t,Be,o),o!==n.cache&&df(t,[Be],a,!0),Ri(),o=i.element,n.isDehydrated)if(n={element:o,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=n,t.memoizedState=n,t.flags&256){t=Cx(e,t,o,a);break e}else if(o!==r){r=Ft(Error(C(424)),t),$i(r),t=Cx(e,t,o,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}he=jt(e.firstChild),Ye=t,K=!0,wo=null,Zt=!0,a=X0(t,null,o,a);for(t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(hr(),o===r){t=Ga(e,t,a);break e}We(e,t,o,a)}t=t.child}return t;case 26:return Ns(e,t),e===null?(a=Gx(t.type,null,t.pendingProps,null))?t.memoizedState=a:K||(a=t.type,e=t.pendingProps,o=mu(yo.current).createElement(a),o[Ke]=t,o[ht]=e,Je(o,a,e),je(o),t.stateNode=o):t.memoizedState=Gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Kd(t),e===null&&K&&(o=t.stateNode=Iv(t.type,t.pendingProps,yo.current),Ye=t,Zt=!0,r=he,Eo(t.type)?(Nf=r,he=jt(o.firstChild)):he=r),We(e,t,t.pendingProps.children,a),Ns(e,t),e===null&&(t.flags|=4194304),t.child;case 5:if(e===null&&K){if(r=o=he)o=V_(o,t.type,t.pendingProps,Zt),o!==null?(t.stateNode=o,Ye=t,he=jt(o.firstChild),Zt=!1,r=!0):r=!1;r||zo(t)}return Kd(t),r=t.type,n=t.pendingProps,i=e!==null?e.memoizedProps:null,o=n.children,Of(r,n)?o=null:i!==null&&Of(r,i)&&(t.flags|=32),t.memoizedState!==null&&(r=cp(e,t,l_,null,null,a),Ki._currentValue=r),Ns(e,t),We(e,t,o,a),t.child;case 6:if(e===null&&K){if(e=a=he)a=X_(a,t.pendingProps,Zt),a!==null?(t.stateNode=a,Ye=t,he=null,e=!0):e=!1;e||zo(t)}return null;case 13:return Mb(e,t,a);case 4:return js(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=xr(t,null,o,a):We(e,t,o,a),t.child;case 11:return bx(e,t,t.type,t.pendingProps,a);case 7:return We(e,t,t.pendingProps,a),t.child;case 8:return We(e,t,t.pendingProps.children,a),t.child;case 12:return We(e,t,t.pendingProps.children,a),t.child;case 10:return o=t.pendingProps,fo(t,t.type,o.value),We(e,t,o.children,a),t.child;case 9:return r=t.type._context,o=t.pendingProps.children,gr(t),r=Qe(r),o=o(r),t.flags|=1,We(e,t,o,a),t.child;case 14:return vx(e,t,t.type,t.pendingProps,a);case 15:return Db(e,t,t.type,t.pendingProps,a);case 19:return Ob(e,t,a);case 31:return b_(e,t,a);case 22:return Eb(e,t,a,t.pendingProps);case 24:return gr(t),o=Qe(Be),e===null?(r=np(),r===null&&(r=ce,n=rp(),r.pooledCache=n,n.refCount++,n!==null&&(r.pooledCacheLanes|=a),r=n),t.memoizedState={parent:o,cache:r},lp(t),fo(t,Be,r)):((e.lanes&a)!==0&&(pf(e,t),Di(t,null,null,a),Ri()),r=e.memoizedState,n=t.memoizedState,r.parent!==o?(r={parent:o,cache:o},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),fo(t,Be,o)):(o=n.cache,fo(t,Be,o),o!==r.cache&&df(t,[Be],a,!0))),We(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(C(156,t.tag))}function Ta(e){e.flags|=4}function Ed(e,t,a,o,r){if(t=(e.mode&32)!==0)t=!1;if(t){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(iv())e.flags|=8192;else throw dr=eu,ip}else e.flags&=-16777217}function _x(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Tv(t))if(iv())e.flags|=8192;else throw dr=eu,ip}function Cs(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?u0():536870912,e.lanes|=t,An|=t)}function mi(e,t){if(!K)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function me(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(t)for(var r=e.child;r!==null;)a|=r.lanes|r.childLanes,o|=r.subtreeFlags&65011712,o|=r.flags&65011712,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)a|=r.lanes|r.childLanes,o|=r.subtreeFlags,o|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=o,e.childLanes=a,t}function L_(e,t,a){var o=t.pendingProps;switch(op(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return me(t),null;case 1:return me(t),null;case 3:if(a=t.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),t.memoizedState.cache!==o&&(t.flags|=2048),Ua(Be),wn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),e===null||e.child===null)Yr(t)?Ta(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Cd());return me(t),null;case 26:var{type:r,memoizedState:n}=t;return e===null?(Ta(t),n!==null?(me(t),_x(t,n)):(me(t),Ed(t,r,null,o,a))):n?n!==e.memoizedState?(Ta(t),me(t),_x(t,n)):(me(t),t.flags&=-16777217):(e=e.memoizedProps,e!==o&&Ta(t),me(t),Ed(t,r,e,o,a)),null;case 27:if(Vs(t),a=yo.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&Ta(t);else{if(!o){if(t.stateNode===null)throw Error(C(166));return me(t),null}e=ha.current,Yr(t)?tx(t,e):(e=Iv(r,o,a),t.stateNode=e,Ta(t))}return me(t),null;case 5:if(Vs(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&Ta(t);else{if(!o){if(t.stateNode===null)throw Error(C(166));return me(t),null}if(n=ha.current,Yr(t))tx(t,n);else{var i=mu(yo.current);switch(n){case 1:n=i.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:n=i.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":n=i.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":n=i.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":n=i.createElement("div"),n.innerHTML="<script></script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof o.is==="string"?i.createElement("select",{is:o.is}):i.createElement("select"),o.multiple?n.multiple=!0:o.size&&(n.size=o.size);break;default:n=typeof o.is==="string"?i.createElement(r,{is:o.is}):i.createElement(r)}}n[Ke]=t,n[ht]=o;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)n.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=n;e:switch(Je(n,r,o),r){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Ta(t)}}return me(t),Ed(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==o&&Ta(t);else{if(typeof o!=="string"&&t.stateNode===null)throw Error(C(166));if(e=yo.current,Yr(t)){if(e=t.stateNode,a=t.memoizedProps,o=null,r=Ye,r!==null)switch(r.tag){case 27:case 5:o=r.memoizedProps}e[Ke]=t,e=e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Sv(e.nodeValue,a)?!0:!1,e||zo(t,!0)}else e=mu(e).createTextNode(o),e[Ke]=t,t.stateNode=e}return me(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(o=Yr(t),a!==null){if(e===null){if(!o)throw Error(C(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(557));e[Ke]=t}else hr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;me(t),e=!1}else a=Cd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e){if(t.flags&256)return yt(t),t;return yt(t),null}if((t.flags&128)!==0)throw Error(C(558))}return me(t),null;case 13:if(o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Yr(t),o!==null&&o.dehydrated!==null){if(e===null){if(!r)throw Error(C(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(C(317));r[Ke]=t}else hr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;me(t),r=!1}else r=Cd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r){if(t.flags&256)return yt(t),t;return yt(t),null}}if(yt(t),(t.flags&128)!==0)return t.lanes=a,t;return a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=t.child,r=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(r=o.alternate.memoizedState.cachePool.pool),n=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(n=o.memoizedState.cachePool.pool),n!==r&&(o.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Cs(t,t.updateQueue),me(t),null;case 4:return wn(),e===null&&yv(t.stateNode.containerInfo),me(t),null;case 10:return Ua(t.type),me(t),null;case 19:if(Ve(Re),o=t.memoizedState,o===null)return me(t),null;if(r=(t.flags&128)!==0,n=o.rendering,n===null)if(r)mi(o,!1);else{if(Ae!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(n=au(e),n!==null){t.flags|=128,mi(o,!1),e=n.updateQueue,t.updateQueue=e,Cs(t,e),t.subtreeFlags=0,e=a;for(a=t.child;a!==null;)U0(a,e),a=a.sibling;return de(Re,Re.current&1|2),K&&Ma(t,o.treeForkCount),t.child}e=e.sibling}o.tail!==null&&Ct()>su&&(t.flags|=128,r=!0,mi(o,!1),t.lanes=4194304)}else{if(!r)if(e=au(n),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,Cs(t,e),mi(o,!0),o.tail===null&&o.tailMode==="hidden"&&!n.alternate&&!K)return me(t),null}else 2*Ct()-o.renderingStartTime>su&&a!==536870912&&(t.flags|=128,r=!0,mi(o,!1),t.lanes=4194304);o.isBackwards?(n.sibling=t.child,t.child=n):(e=o.last,e!==null?e.sibling=n:t.child=n,o.last=n)}if(o.tail!==null)return e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Ct(),e.sibling=null,a=Re.current,de(Re,r?a&1|2:a&1),K&&Ma(t,o.treeForkCount),e;return me(t),null;case 22:case 23:return yt(t),sp(),o=t.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(t.flags|=8192):o&&(t.flags|=8192),o?(a&536870912)!==0&&(t.flags&128)===0&&(me(t),t.subtreeFlags&6&&(t.flags|=8192)):me(t),a=t.updateQueue,a!==null&&Cs(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(o=t.memoizedState.cachePool.pool),o!==a&&(t.flags|=2048),e!==null&&Ve(cr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ua(Be),me(t),null;case 25:return null;case 30:return null}throw Error(C(156,t.tag))}function y_(e,t){switch(op(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ua(Be),wn(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Vs(t),null;case 31:if(t.memoizedState!==null){if(yt(t),t.alternate===null)throw Error(C(340));hr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(yt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(C(340));hr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ve(Re),null;case 4:return wn(),null;case 10:return Ua(t.type),null;case 22:case 23:return yt(t),sp(),e!==null&&Ve(cr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ua(Be),null;case 25:return null;default:return null}}function Pb(e,t){switch(op(t),t.tag){case 3:Ua(Be),wn();break;case 26:case 27:case 5:Vs(t);break;case 4:wn();break;case 31:t.memoizedState!==null&&yt(t);break;case 13:yt(t);break;case 19:Ve(Re);break;case 10:Ua(t.type);break;case 22:case 23:yt(t),sp(),e!==null&&Ve(cr);break;case 24:Ua(Be)}}function ll(e,t){try{var a=t.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var r=o.next;a=r;do{if((a.tag&e)===e){o=void 0;var n=a.create,i=a.inst;o=n(),i.destroy=o}a=a.next}while(a!==r)}}catch(l){re(t,t.return,l)}}function To(e,t,a){try{var o=t.updateQueue,r=o!==null?o.lastEffect:null;if(r!==null){var n=r.next;o=n;do{if((o.tag&e)===e){var i=o.inst,l=i.destroy;if(l!==void 0){i.destroy=void 0,r=t;var s=a,u=l;try{u()}catch(c){re(r,s,c)}}}o=o.next}while(o!==n)}}catch(c){re(t,t.return,c)}}function qb(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{K0(t,a)}catch(o){re(e,e.return,o)}}}function Nb(e,t,a){a.props=vr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){re(e,t,o)}}function Mi(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a==="function"?e.refCleanup=a(o):a.current=o}}catch(r){re(e,t,r)}}function ma(e,t){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o==="function")try{o()}catch(r){re(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a==="function")try{a(null)}catch(r){re(e,t,r)}else a.current=null}function Ub(e){var{type:t,memoizedProps:a,stateNode:o}=e;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(r){re(e,e.return,r)}}function Md(e,t,a){try{var o=e.stateNode;H_(o,e.type,a,t),o[ht]=t}catch(r){re(e,e.return,r)}}function Hb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Eo(e.type)||e.tag===4}function Od(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Hb(e.return))return null;e=e.return}e.sibling.return=e.return;for(e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Eo(e.type))continue e;if(e.flags&2)continue e;if(e.child===null||e.tag===4)continue e;else e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Cf(e,t,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!==null&&a!==void 0||t.onclick!==null||(t.onclick=Pa));else if(o!==4&&(o===27&&Eo(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(Cf(e,t,a),e=e.sibling;e!==null;)Cf(e,t,a),e=e.sibling}function lu(e,t,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(o!==4&&(o===27&&Eo(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(lu(e,t,a),e=e.sibling;e!==null;)lu(e,t,a),e=e.sibling}function Fb(e){var{stateNode:t,memoizedProps:a}=e;try{for(var o=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);Je(t,o,a),t[Ke]=e,t[ht]=a}catch(n){re(e,e.return,n)}}var Oa=!1,Oe=!1,Bd=!1,Ix=typeof WeakSet==="function"?WeakSet:Set,Ge=null;function w_(e,t){if(e=e.containerInfo,Ef=bu,e=D0(e),Qf(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var r=o.anchorOffset,n=o.focusNode;o=o.focusOffset;try{a.nodeType,n.nodeType}catch(x){a=null;break e}var i=0,l=-1,s=-1,u=0,c=0,f=e,d=null;t:for(;;){for(var p;;){if(f!==a||r!==0&&f.nodeType!==3||(l=i+r),f!==n||o!==0&&f.nodeType!==3||(s=i+o),f.nodeType===3&&(i+=f.nodeValue.length),(p=f.firstChild)===null)break;d=f,f=p}for(;;){if(f===e)break t;if(d===a&&++u===r&&(l=i),d===n&&++c===o&&(s=i),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}a=l===-1||s===-1?null:{start:l,end:s}}else a=null}a=a||{start:0,end:0}}else a=null;Mf={focusedElem:e,selectionRange:a},bu=!1;for(Ge=t;Ge!==null;)if(t=Ge,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Ge=e;else for(;Ge!==null;){switch(t=Ge,n=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)r=e[a],r.ref.impl=r.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&n!==null){e=void 0,a=t,r=n.memoizedProps,n=n.memoizedState,o=a.stateNode;try{var h=vr(a.type,r);e=o.getSnapshotBeforeUpdate(h,n),o.__reactInternalSnapshotBeforeUpdate=e}catch(x){re(a,a.return,x)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Bf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Bf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(C(163))}if(e=t.sibling,e!==null){e.return=t.return,Ge=e;break}Ge=t.return}}function Zb(e,t,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Da(e,a),o&4&&ll(5,a);break;case 1:if(Da(e,a),o&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(i){re(a,a.return,i)}else{var r=vr(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){re(a,a.return,i)}}o&64&&qb(a),o&512&&Mi(a,a.return);break;case 3:if(Da(e,a),o&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{K0(e,t)}catch(i){re(a,a.return,i)}}break;case 27:t===null&&o&4&&Fb(a);case 26:case 5:Da(e,a),t===null&&o&4&&Ub(a),o&512&&Mi(a,a.return);break;case 12:Da(e,a);break;case 31:Da(e,a),o&4&&jb(e,a);break;case 13:Da(e,a),o&4&&Vb(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=R_.bind(null,a),W_(e,a))));break;case 22:if(o=a.memoizedState!==null||Oa,!o){t=t!==null&&t.memoizedState!==null||Oe,r=Oa;var n=Oe;Oa=o,(Oe=t)&&!n?Ea(e,a,(a.subtreeFlags&8772)!==0):Da(e,a),Oa=r,Oe=n}break;case 30:break;default:Da(e,a)}}function $b(e){var t=e.alternate;t!==null&&(e.alternate=null,$b(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&jf(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Le=null,ft=!1;function Ra(e,t,a){for(a=a.child;a!==null;)Gb(e,t,a),a=a.sibling}function Gb(e,t,a){if(kt&&typeof kt.onCommitFiberUnmount==="function")try{kt.onCommitFiberUnmount(el,a)}catch(n){}switch(a.tag){case 26:Oe||ma(a,t),Ra(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||ma(a,t);var o=Le,r=ft;Eo(a.type)&&(Le=a.stateNode,ft=!1),Ra(e,t,a),qi(a.stateNode),Le=o,ft=r;break;case 5:Oe||ma(a,t);case 6:if(o=Le,r=ft,Le=null,Ra(e,t,a),Le=o,ft=r,Le!==null)if(ft)try{(Le.nodeType===9?Le.body:Le.nodeName==="HTML"?Le.ownerDocument.body:Le).removeChild(a.stateNode)}catch(n){re(a,t,n)}else try{Le.removeChild(a.stateNode)}catch(n){re(a,t,n)}break;case 18:Le!==null&&(ft?(e=Le,Ux(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Dn(e)):Ux(Le,a.stateNode));break;case 4:o=Le,r=ft,Le=a.stateNode.containerInfo,ft=!0,Ra(e,t,a),Le=o,ft=r;break;case 0:case 11:case 14:case 15:To(2,a,t),Oe||To(4,a,t),Ra(e,t,a);break;case 1:Oe||(ma(a,t),o=a.stateNode,typeof o.componentWillUnmount==="function"&&Nb(a,t,o)),Ra(e,t,a);break;case 21:Ra(e,t,a);break;case 22:Oe=(o=Oe)||a.memoizedState!==null,Ra(e,t,a),Oe=o;break;default:Ra(e,t,a)}}function jb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Dn(e)}catch(a){re(t,t.return,a)}}}function Vb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Dn(e)}catch(a){re(t,t.return,a)}}function S_(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ix),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ix),t;default:throw Error(C(435,e.tag))}}function ks(e,t){var a=S_(e);t.forEach(function(o){if(!a.has(o)){a.add(o);var r=D_.bind(null,e,o);o.then(r,r)}})}function ct(e,t){var a=t.deletions;if(a!==null)for(var o=0;o<a.length;o++){var r=a[o],n=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 27:if(Eo(l.type)){Le=l.stateNode,ft=!1;break e}break;case 5:Le=l.stateNode,ft=!1;break e;case 3:case 4:Le=l.stateNode.containerInfo,ft=!0;break e}l=l.return}if(Le===null)throw Error(C(160));Gb(n,i,r),Le=null,ft=!1,n=r.alternate,n!==null&&(n.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Xb(t,e),t=t.sibling}var ta=null;function Xb(e,t){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ct(t,e),dt(e),o&4&&(To(3,e,e.return),ll(3,e),To(5,e,e.return));break;case 1:ct(t,e),dt(e),o&512&&(Oe||a===null||ma(a,a.return)),o&64&&Oa&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var r=ta;if(ct(t,e),dt(e),o&512&&(Oe||a===null||ma(a,a.return)),o&4){var n=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){e:{o=e.type,a=e.memoizedProps,r=r.ownerDocument||r;t:switch(o){case"title":if(n=r.getElementsByTagName("title")[0],!n||n[ol]||n[Ke]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))n=r.createElement(o),r.head.insertBefore(n,r.querySelector("head > title"));Je(n,o,a),n[Ke]=e,je(n),o=n;break e;case"link":var i=Vx("link","href",r).get(o+(a.href||""));if(i){for(var l=0;l<i.length;l++)if(n=i[l],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(l,1);break t}}n=r.createElement(o),Je(n,o,a),r.head.appendChild(n);break;case"meta":if(i=Vx("meta","content",r).get(o+(a.content||""))){for(l=0;l<i.length;l++)if(n=i[l],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(l,1);break t}}n=r.createElement(o),Je(n,o,a),r.head.appendChild(n);break;default:throw Error(C(468,o))}n[Ke]=e,je(n),o=n}e.stateNode=o}else Xx(r,e.type,e.stateNode);else e.stateNode=jx(r,o,e.memoizedProps);else n!==o?(n===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):n.count--,o===null?Xx(r,e.type,e.stateNode):jx(r,o,e.memoizedProps)):o===null&&e.stateNode!==null&&Md(e,e.memoizedProps,a.memoizedProps)}break;case 27:ct(t,e),dt(e),o&512&&(Oe||a===null||ma(a,a.return)),a!==null&&o&4&&Md(e,e.memoizedProps,a.memoizedProps);break;case 5:if(ct(t,e),dt(e),o&512&&(Oe||a===null||ma(a,a.return)),e.flags&32){r=e.stateNode;try{Cn(r,"")}catch(h){re(e,e.return,h)}}o&4&&e.stateNode!=null&&(r=e.memoizedProps,Md(e,r,a!==null?a.memoizedProps:r)),o&1024&&(Bd=!0);break;case 6:if(ct(t,e),dt(e),o&4){if(e.stateNode===null)throw Error(C(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(h){re(e,e.return,h)}}break;case 3:if(Fs=null,r=ta,ta=hu(t.containerInfo),ct(t,e),ta=r,dt(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{Dn(t.containerInfo)}catch(h){re(e,e.return,h)}Bd&&(Bd=!1,Wb(e));break;case 4:o=ta,ta=hu(e.stateNode.containerInfo),ct(t,e),dt(e),ta=o;break;case 12:ct(t,e),dt(e);break;case 31:ct(t,e),dt(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,ks(e,o)));break;case 13:ct(t,e),dt(e),e.child.flags&8192&&e.memoizedState!==null!==(a!==null&&a.memoizedState!==null)&&(Du=Ct()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,ks(e,o)));break;case 22:r=e.memoizedState!==null;var s=a!==null&&a.memoizedState!==null,u=Oa,c=Oe;if(Oa=u||r,Oe=c||s,ct(t,e),Oe=c,Oa=u,dt(e),o&8192)e:for(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,r&&(a===null||s||Oa||Oe||lr(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){s=a=t;try{if(n=s.stateNode,r)i=n.style,typeof i.setProperty==="function"?i.setProperty("display","none","important"):i.display="none";else{l=s.stateNode;var f=s.memoizedProps.style,d=f!==void 0&&f!==null&&f.hasOwnProperty("display")?f.display:null;l.style.display=d==null||typeof d==="boolean"?"":(""+d).trim()}}catch(h){re(s,s.return,h)}}}else if(t.tag===6){if(a===null){s=t;try{s.stateNode.nodeValue=r?"":s.memoizedProps}catch(h){re(s,s.return,h)}}}else if(t.tag===18){if(a===null){s=t;try{var p=s.stateNode;r?Hx(p,!0):Hx(s.stateNode,!1)}catch(h){re(s,s.return,h)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,ks(e,a))));break;case 19:ct(t,e),dt(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,ks(e,o)));break;case 30:break;case 21:break;default:ct(t,e),dt(e)}}function dt(e){var t=e.flags;if(t&2){try{for(var a,o=e.return;o!==null;){if(Hb(o)){a=o;break}o=o.return}if(a==null)throw Error(C(160));switch(a.tag){case 27:var r=a.stateNode,n=Od(e);lu(e,n,r);break;case 5:var i=a.stateNode;a.flags&32&&(Cn(i,""),a.flags&=-33);var l=Od(e);lu(e,l,i);break;case 3:case 4:var s=a.stateNode.containerInfo,u=Od(e);Cf(e,u,s);break;default:throw Error(C(161))}}catch(c){re(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Wb(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Wb(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Da(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Zb(e,t.alternate,t),t=t.sibling}function lr(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:To(4,t,t.return),lr(t);break;case 1:ma(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount==="function"&&Nb(t,t.return,a),lr(t);break;case 27:qi(t.stateNode);case 26:case 5:ma(t,t.return),lr(t);break;case 22:t.memoizedState===null&&lr(t);break;case 30:lr(t);break;default:lr(t)}e=e.sibling}}function Ea(e,t,a){a=a&&(t.subtreeFlags&8772)!==0;for(t=t.child;t!==null;){var o=t.alternate,r=e,n=t,i=n.flags;switch(n.tag){case 0:case 11:case 15:Ea(r,n,a),ll(4,n);break;case 1:if(Ea(r,n,a),o=n,r=o.stateNode,typeof r.componentDidMount==="function")try{r.componentDidMount()}catch(u){re(o,o.return,u)}if(o=n,r=o.updateQueue,r!==null){var l=o.stateNode;try{var s=r.shared.hiddenCallbacks;if(s!==null)for(r.shared.hiddenCallbacks=null,r=0;r<s.length;r++)W0(s[r],l)}catch(u){re(o,o.return,u)}}a&&i&64&&qb(n),Mi(n,n.return);break;case 27:Fb(n);case 26:case 5:Ea(r,n,a),a&&o===null&&i&4&&Ub(n),Mi(n,n.return);break;case 12:Ea(r,n,a);break;case 31:Ea(r,n,a),a&&i&4&&jb(r,n);break;case 13:Ea(r,n,a),a&&i&4&&Vb(r,n);break;case 22:n.memoizedState===null&&Ea(r,n,a),Mi(n,n.return);break;case 30:break;default:Ea(r,n,a)}t=t.sibling}}function Cp(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&nl(a))}function kp(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&nl(e))}function ea(e,t,a,o){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Kb(e,t,a,o),t=t.sibling}function Kb(e,t,a,o){var r=t.flags;switch(t.tag){case 0:case 11:case 15:ea(e,t,a,o),r&2048&&ll(9,t);break;case 1:ea(e,t,a,o);break;case 3:ea(e,t,a,o),r&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&nl(e)));break;case 12:if(r&2048){ea(e,t,a,o),e=t.stateNode;try{var n=t.memoizedProps,i=n.id,l=n.onPostCommit;typeof l==="function"&&l(i,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(s){re(t,t.return,s)}}else ea(e,t,a,o);break;case 31:ea(e,t,a,o);break;case 13:ea(e,t,a,o);break;case 23:break;case 22:n=t.stateNode,i=t.alternate,t.memoizedState!==null?n._visibility&2?ea(e,t,a,o):Oi(e,t):n._visibility&2?ea(e,t,a,o):(n._visibility|=2,Jr(e,t,a,o,(t.subtreeFlags&10256)!==0||!1)),r&2048&&Cp(i,t);break;case 24:ea(e,t,a,o),r&2048&&kp(t.alternate,t);break;default:ea(e,t,a,o)}}function Jr(e,t,a,o,r){r=r&&((t.subtreeFlags&10256)!==0||!1);for(t=t.child;t!==null;){var n=e,i=t,l=a,s=o,u=i.flags;switch(i.tag){case 0:case 11:case 15:Jr(n,i,l,s,r),ll(8,i);break;case 23:break;case 22:var c=i.stateNode;i.memoizedState!==null?c._visibility&2?Jr(n,i,l,s,r):Oi(n,i):(c._visibility|=2,Jr(n,i,l,s,r)),r&&u&2048&&Cp(i.alternate,i);break;case 24:Jr(n,i,l,s,r),r&&u&2048&&kp(i.alternate,i);break;default:Jr(n,i,l,s,r)}t=t.sibling}}function Oi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,o=t,r=o.flags;switch(o.tag){case 22:Oi(a,o),r&2048&&Cp(o.alternate,o);break;case 24:Oi(a,o),r&2048&&kp(o.alternate,o);break;default:Oi(a,o)}t=t.sibling}}var Si=8192;function Qr(e,t,a){if(e.subtreeFlags&Si)for(e=e.child;e!==null;)Yb(e,t,a),e=e.sibling}function Yb(e,t,a){switch(e.tag){case 26:Qr(e,t,a),e.flags&Si&&e.memoizedState!==null&&lI(a,ta,e.memoizedState,e.memoizedProps);break;case 5:Qr(e,t,a);break;case 3:case 4:var o=ta;ta=hu(e.stateNode.containerInfo),Qr(e,t,a),ta=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Si,Si=16777216,Qr(e,t,a),Si=o):Qr(e,t,a));break;default:Qr(e,t,a)}}function Qb(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function hi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];Ge=o,ev(o,e)}Qb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Jb(e),e=e.sibling}function Jb(e){switch(e.tag){case 0:case 11:case 15:hi(e),e.flags&2048&&To(9,e,e.return);break;case 3:hi(e);break;case 12:hi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Us(e)):hi(e);break;default:hi(e)}}function Us(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];Ge=o,ev(o,e)}Qb(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:To(8,t,t.return),Us(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Us(t));break;default:Us(t)}e=e.sibling}}function ev(e,t){for(;Ge!==null;){var a=Ge;switch(a.tag){case 0:case 11:case 15:To(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:nl(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Ge=o;else e:for(a=e;Ge!==null;){o=Ge;var r=o.sibling,n=o.return;if($b(o),o===a){Ge=null;break e}if(r!==null){r.return=n,Ge=r;break e}Ge=n}}}var C_={getCacheForType:function(e){var t=Qe(Be),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Qe(Be).controller.signal}},k_=typeof WeakMap==="function"?WeakMap:Map,ee=0,ce=null,X=null,W=0,oe=0,Lt=null,bo=!1,Bn=!1,_p=!1,ja=0,Ae=0,Ro=0,mr=0,Ip=0,St=0,An=0,Bi=null,pt=null,kf=!1,Du=0,tv=0,su=1/0,uu=null,So=null,Ue=0,Co=null,zn=null,Ha=0,_f=0,If=null,av=null,Pi=0,Af=null;function Gt(){return(ee&2)!==0&&W!==0?W&-W:N.T!==null?zp():m0()}function ov(){if(St===0)if((W&536870912)===0||K){var e=xs;xs<<=1,(xs&3932160)===0&&(xs=262144),St=e}else St=536870912;return e=At.current,e!==null&&(e.flags|=32),St}function mt(e,t,a){if(e===ce&&(oe===2||oe===9)||e.cancelPendingCommit!==null)Tn(e,0),vo(e,W,St,!1);if(yu(e,a),(ee&2)===0||e!==ce)e===ce&&((ee&2)===0&&(mr|=a),Ae===4&&vo(e,W,St,!1)),Va(e)}function rv(e,t,a){if((ee&6)!==0)throw Error(C(327));var o=!a&&(t&127)===0&&(t&e.expiredLanes)===0||tl(e,t),r=o?A_(e,t):Pd(e,t,!0),n=o;do{if(r===0){Bn&&!o&&vo(e,t,0,!1);break}else{if(a=e.current.alternate,n&&!__(a)){r=Pd(e,t,!1),n=!1;continue}if(r===2){if(n=t,e.errorRecoveryDisabledLanes&n)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var l=e;r=Bi;var s=l.current.memoizedState.isDehydrated;if(s&&(Tn(l,i).flags|=256),i=Pd(l,i,!1),i!==2){if(_p&&!s){l.errorRecoveryDisabledLanes|=n,mr|=n,r=4;break e}n=pt,pt=r,n!==null&&(pt===null?pt=n:pt.push.apply(pt,n))}r=i}if(n=!1,r!==2)continue}}if(r===1){Tn(e,0),vo(e,t,0,!0);break}e:{switch(o=e,n=r,n){case 0:case 1:throw Error(C(345));case 4:if((t&4194048)!==t)break;case 6:vo(o,t,St,!bo);break e;case 2:pt=null;break;case 3:case 5:break;default:throw Error(C(329))}if((t&62914560)===t&&(r=Du+300-Ct(),10<r)){if(vo(o,t,St,!bo),Lu(o,0,!0)!==0)break e;Ha=t,o.timeoutHandle=kv(Ax.bind(null,o,a,pt,uu,kf,t,St,mr,An,bo,n,"Throttled",-0,0),r);break e}Ax(o,a,pt,uu,kf,t,St,mr,An,bo,n,null,-0,0)}}break}while(1);Va(e)}function Ax(e,t,a,o,r,n,i,l,s,u,c,f,d,p){if(e.timeoutHandle=-1,f=t.subtreeFlags,f&8192||(f&16785408)===16785408){f={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pa},Yb(t,n,f);var h=(n&62914560)===n?Du-Ct():(n&4194048)===n?tv-Ct():0;if(h=sI(f,h),h!==null){Ha=n,e.cancelPendingCommit=h(Tx.bind(null,e,t,n,a,o,r,i,l,s,c,f,null,d,p)),vo(e,n,i,!u);return}}Tx(e,t,n,a,o,r,i,l,s)}function __(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var r=a[o],n=r.getSnapshot;r=r.value;try{if(!It(n(),r))return!1}catch(i){return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function vo(e,t,a,o){t&=~Ip,t&=~mr,e.suspendedLanes|=t,e.pingedLanes&=~t,o&&(e.warmLanes|=t),o=e.expirationTimes;for(var r=t;0<r;){var n=31-_t(r),i=1<<n;o[n]=-1,r&=~i}a!==0&&c0(e,a,t)}function Eu(){return(ee&6)===0?(sl(0,!1),!1):!0}function Ap(){if(X!==null){if(oe===0)var e=X.return;else e=X,qa=Cr=null,pp(e),vn=null,Gi=0,e=X;for(;e!==null;)Pb(e.alternate,e),e=e.return;X=null}}function Tn(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,$_(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ha=0,Ap(),ce=e,X=a=Na(e.current,null),W=t,oe=0,Lt=null,bo=!1,Bn=tl(e,t),_p=!1,An=St=Ip=mr=Ro=Ae=0,pt=Bi=null,kf=!1,(t&8)!==0&&(t|=t&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=t;0<o;){var r=31-_t(o),n=1<<r;t|=e[r],o&=~n}return ja=t,ku(),a}function nv(e,t){F=null,N.H=Vi,t===On||t===Iu?(t=ix(),oe=3):t===ip?(t=ix(),oe=4):oe=t===wp?8:t!==null&&typeof t==="object"&&typeof t.then==="function"?6:1,Lt=t,X===null&&(Ae=1,nu(e,Ft(t,e.current)))}function iv(){var e=At.current;return e===null?!0:(W&4194048)===W?$t===null?!0:!1:(W&62914560)===W||(W&536870912)!==0?e===$t:!1}function lv(){var e=N.H;return N.H=Vi,e===null?Vi:e}function sv(){var e=N.A;return N.A=C_,e}function cu(){Ae=4,bo||(W&4194048)!==W&&At.current!==null||(Bn=!0),(Ro&134217727)===0&&(mr&134217727)===0||ce===null||vo(ce,W,St,!1)}function Pd(e,t,a){var o=ee;ee|=2;var r=lv(),n=sv();if(ce!==e||W!==t)uu=null,Tn(e,t);t=!1;var i=Ae;e:do try{if(oe!==0&&X!==null){var l=X,s=Lt;switch(oe){case 8:Ap(),i=6;break e;case 3:case 2:case 9:case 6:At.current===null&&(t=!0);var u=oe;if(oe=0,Lt=null,mn(e,l,s,u),a&&Bn){i=0;break e}break;default:u=oe,oe=0,Lt=null,mn(e,l,s,u)}}I_(),i=Ae;break}catch(c){nv(e,c)}while(1);return t&&e.shellSuspendCounter++,qa=Cr=null,ee=o,N.H=r,N.A=n,X===null&&(ce=null,W=0,ku()),i}function I_(){for(;X!==null;)uv(X)}function A_(e,t){var a=ee;ee|=2;var o=lv(),r=sv();ce!==e||W!==t?(uu=null,su=Ct()+500,Tn(e,t)):Bn=tl(e,t);e:do try{if(oe!==0&&X!==null){t=X;var n=Lt;t:switch(oe){case 1:oe=0,Lt=null,mn(e,t,n,1);break;case 2:case 9:if(nx(n)){oe=0,Lt=null,zx(t);break}t=function(){oe!==2&&oe!==9||ce!==e||(oe=7),Va(e)},n.then(t,t);break e;case 3:oe=7;break e;case 4:oe=5;break e;case 7:nx(n)?(oe=0,Lt=null,zx(t)):(oe=0,Lt=null,mn(e,t,n,7));break;case 5:var i=null;switch(X.tag){case 26:i=X.memoizedState;case 5:case 27:var l=X;if(i?Tv(i):l.stateNode.complete){oe=0,Lt=null;var s=l.sibling;if(s!==null)X=s;else{var u=l.return;u!==null?(X=u,Mu(u)):X=null}break t}}oe=0,Lt=null,mn(e,t,n,5);break;case 6:oe=0,Lt=null,mn(e,t,n,6);break;case 8:Ap(),Ae=6;break e;default:throw Error(C(462))}}z_();break}catch(c){nv(e,c)}while(1);if(qa=Cr=null,N.H=o,N.A=r,ee=a,X!==null)return 0;return ce=null,W=0,ku(),Ae}function z_(){for(;X!==null&&!WC();)uv(X)}function uv(e){var t=Bb(e.alternate,e,ja);e.memoizedProps=e.pendingProps,t===null?Mu(e):X=t}function zx(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=wx(a,t,t.pendingProps,t.type,void 0,W);break;case 11:t=wx(a,t,t.pendingProps,t.type.render,t.ref,W);break;case 5:pp(t);default:Pb(a,t),t=X=U0(t,ja),t=Bb(a,t,ja)}e.memoizedProps=e.pendingProps,t===null?Mu(e):X=t}function mn(e,t,a,o){qa=Cr=null,pp(t),vn=null,Gi=0;var r=t.return;try{if(x_(e,r,t,a,W)){Ae=1,nu(e,Ft(a,e.current)),X=null;return}}catch(n){if(r!==null)throw X=r,n;Ae=1,nu(e,Ft(a,e.current)),X=null;return}if(t.flags&32768){if(K||o===1)e=!0;else if(Bn||(W&536870912)!==0)e=!1;else if(bo=e=!0,o===2||o===9||o===3||o===6)o=At.current,o!==null&&o.tag===13&&(o.flags|=16384);cv(t,e)}else Mu(t)}function Mu(e){var t=e;do{if((t.flags&32768)!==0){cv(t,bo);return}e=t.return;var a=L_(t.alternate,t,ja);if(a!==null){X=a;return}if(t=t.sibling,t!==null){X=t;return}X=t=e}while(t!==null);Ae===0&&(Ae=5)}function cv(e,t){do{var a=y_(e.alternate,e);if(a!==null){a.flags&=32767,X=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){X=e;return}X=e=a}while(e!==null);Ae=6,X=null}function Tx(e,t,a,o,r,n,i,l,s){e.cancelPendingCommit=null;do Ou();while(Ue!==0);if((ee&6)!==0)throw Error(C(327));if(t!==null){if(t===e.current)throw Error(C(177));if(n=t.lanes|t.childLanes,n|=Jf,nk(e,a,n,i,l,s),e===ce&&(X=ce=null,W=0),zn=t,Co=e,Ha=a,_f=n,If=r,av=o,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,E_(Xs,function(){return hv(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||o){o=N.T,N.T=null,r=te.p,te.p=2,i=ee,ee|=4;try{w_(e,t,a)}finally{ee=i,te.p=r,N.T=o}}Ue=1,dv(),fv(),pv()}}function dv(){if(Ue===1){Ue=0;var e=Co,t=zn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=N.T,N.T=null;var o=te.p;te.p=2;var r=ee;ee|=4;try{Xb(t,e);var n=Mf,i=D0(e.containerInfo),{focusedElem:l,selectionRange:s}=n;if(i!==l&&l&&l.ownerDocument&&R0(l.ownerDocument.documentElement,l)){if(s!==null&&Qf(l)){var{start:u,end:c}=s;if(c===void 0&&(c=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(c,l.value.length);else{var f=l.ownerDocument||document,d=f&&f.defaultView||window;if(d.getSelection){var p=d.getSelection(),h=l.textContent.length,x=Math.min(s.start,h),y=s.end===void 0?x:Math.min(s.end,h);!p.extend&&x>y&&(i=y,y=x,x=i);var g=Qg(l,x),m=Qg(l,y);if(g&&m&&(p.rangeCount!==1||p.anchorNode!==g.node||p.anchorOffset!==g.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var b=f.createRange();b.setStart(g.node,g.offset),p.removeAllRanges(),x>y?(p.addRange(b),p.extend(m.node,m.offset)):(b.setEnd(m.node,m.offset),p.addRange(b))}}}}f=[];for(p=l;p=p.parentNode;)p.nodeType===1&&f.push({element:p,left:p.scrollLeft,top:p.scrollTop});typeof l.focus==="function"&&l.focus();for(l=0;l<f.length;l++){var v=f[l];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}bu=!!Ef,Mf=Ef=null}finally{ee=r,te.p=o,N.T=a}}e.current=t,Ue=2}}function fv(){if(Ue===2){Ue=0;var e=Co,t=zn,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=N.T,N.T=null;var o=te.p;te.p=2;var r=ee;ee|=4;try{Zb(e,t.alternate,t)}finally{ee=r,te.p=o,N.T=a}}Ue=3}}function pv(){if(Ue===4||Ue===3){Ue=0,KC();var e=Co,t=zn,a=Ha,o=av;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ue=5:(Ue=0,zn=Co=null,mv(e,e.pendingLanes));var r=e.pendingLanes;if(r===0&&(So=null),Gf(a),t=t.stateNode,kt&&typeof kt.onCommitFiberRoot==="function")try{kt.onCommitFiberRoot(el,t,void 0,(t.current.flags&128)===128)}catch(s){}if(o!==null){t=N.T,r=te.p,te.p=2,N.T=null;try{for(var n=e.onRecoverableError,i=0;i<o.length;i++){var l=o[i];n(l.value,{componentStack:l.stack})}}finally{N.T=t,te.p=r}}(Ha&3)!==0&&Ou(),Va(e),r=e.pendingLanes,(a&261930)!==0&&(r&42)!==0?e===Af?Pi++:(Pi=0,Af=e):Pi=0,sl(0,!1)}}function mv(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,nl(t)))}function Ou(){return dv(),fv(),pv(),hv()}function hv(){if(Ue!==5)return!1;var e=Co,t=_f;_f=0;var a=Gf(Ha),o=N.T,r=te.p;try{te.p=32>a?32:a,N.T=null,a=If,If=null;var n=Co,i=Ha;if(Ue=0,zn=Co=null,Ha=0,(ee&6)!==0)throw Error(C(331));var l=ee;if(ee|=4,Jb(n.current),Kb(n,n.current,i,a),ee=l,sl(0,!1),kt&&typeof kt.onPostCommitFiberRoot==="function")try{kt.onPostCommitFiberRoot(el,n)}catch(s){}return!0}finally{te.p=r,N.T=o,mv(e,t)}}function Rx(e,t,a){t=Ft(a,t),t=yf(e.stateNode,t,2),e=pr(e,t,2),e!==null&&(yu(e,2),Va(e))}function re(e,t,a){if(e.tag===3)Rx(e,e,a);else for(;t!==null;){if(t.tag===3){Rx(t,e,a);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError==="function"||typeof o.componentDidCatch==="function"&&(So===null||!So.has(o))){e=Ft(a,e),a=Tb(2),o=pr(t,a,2),o!==null&&(Rb(a,o,t,e),yu(o,2),Va(o));break}}t=t.return}}function qd(e,t,a){var o=e.pingCache;if(o===null){o=e.pingCache=new k_;var r=new Set;o.set(t,r)}else r=o.get(t),r===void 0&&(r=new Set,o.set(t,r));r.has(a)||(_p=!0,r.add(a),e=T_.bind(null,e,t,a),t.then(e,e))}function T_(e,t,a){var o=e.pingCache;o!==null&&o.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ce===e&&(W&a)===a&&(Ae===4||Ae===3&&(W&62914560)===W&&300>Ct()-Du?(ee&2)===0&&Tn(e,0):Ip|=a,An===W&&(An=0)),Va(e)}function gv(e,t){t===0&&(t=u0()),e=Sr(e,t),e!==null&&(yu(e,t),Va(e))}function R_(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),gv(e,a)}function D_(e,t){var a=0;switch(e.tag){case 31:case 13:var{stateNode:o,memoizedState:r}=e;r!==null&&(a=r.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(C(314))}o!==null&&o.delete(t),gv(e,a)}function E_(e,t){return $f(e,t)}var du=null,en=null,zf=!1,fu=!1,Nd=!1,Lo=0;function Va(e){e!==en&&e.next===null&&(en===null?du=en=e:en=en.next=e),fu=!0,zf||(zf=!0,O_())}function sl(e,t){if(!Nd&&fu){Nd=!0;do{var a=!1;for(var o=du;o!==null;){if(!t)if(e!==0){var r=o.pendingLanes;if(r===0)var n=0;else{var i=o.suspendedLanes,l=o.pingedLanes;n=(1<<31-_t(42|e)+1)-1,n&=r&~(i&~l),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(a=!0,Dx(o,n))}else n=W,n=Lu(o,o===ce?n:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(n&3)===0||tl(o,n)||(a=!0,Dx(o,n));o=o.next}}while(a);Nd=!1}}function M_(){xv()}function xv(){fu=zf=!1;var e=0;Lo!==0&&Z_()&&(e=Lo);for(var t=Ct(),a=null,o=du;o!==null;){var r=o.next,n=bv(o,t);if(n===0)o.next=null,a===null?du=r:a.next=r,r===null&&(en=a);else if(a=o,e!==0||(n&3)!==0)fu=!0;o=r}Ue!==0&&Ue!==5||sl(e,!1),Lo!==0&&(Lo=0)}function bv(e,t){for(var{suspendedLanes:a,pingedLanes:o,expirationTimes:r}=e,n=e.pendingLanes&-62914561;0<n;){var i=31-_t(n),l=1<<i,s=r[i];if(s===-1){if((l&a)===0||(l&o)!==0)r[i]=rk(l,t)}else s<=t&&(e.expiredLanes|=l);n&=~l}if(t=ce,a=W,a=Lu(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===t&&(oe===2||oe===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&hd(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||tl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(o!==null&&hd(o),Gf(a)){case 2:case 8:a=l0;break;case 32:a=Xs;break;case 268435456:a=s0;break;default:a=Xs}return o=vv.bind(null,e),a=$f(a,o),e.callbackPriority=t,e.callbackNode=a,t}return o!==null&&o!==null&&hd(o),e.callbackPriority=2,e.callbackNode=null,2}function vv(e,t){if(Ue!==0&&Ue!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Ou()&&e.callbackNode!==a)return null;var o=W;if(o=Lu(e,e===ce?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0)return null;return rv(e,o,t),bv(e,Ct()),e.callbackNode!=null&&e.callbackNode===a?vv.bind(null,e):null}function Dx(e,t){if(Ou())return null;rv(e,t,!0)}function O_(){G_(function(){(ee&6)!==0?$f(i0,M_):xv()})}function zp(){if(Lo===0){var e=kn;e===0&&(e=gs,gs<<=1,(gs&261888)===0&&(gs=256)),Lo=e}return Lo}function Ex(e){return e==null||typeof e==="symbol"||typeof e==="boolean"?null:typeof e==="function"?e:Ts(""+e)}function Mx(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function B_(e,t,a,o,r){if(t==="submit"&&a&&a.stateNode===r){var n=Ex((r[ht]||null).action),i=o.submitter;i&&(t=(t=i[ht]||null)?Ex(t.formAction):i.getAttribute("formAction"),t!==null&&(n=t,i=null));var l=new wu("action","action",null,o,r);e.push({event:l,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Lo!==0){var s=i?Mx(r,i):new FormData(r);vf(a,{pending:!0,data:s,method:r.method,action:n},null,s)}}else typeof n==="function"&&(l.preventDefault(),s=i?Mx(r,i):new FormData(r),vf(a,{pending:!0,data:s,method:r.method,action:n},n,s))},currentTarget:r}]})}}for(Ci=0;Ci<lf.length;Ci++)ki=lf[Ci],Tf=ki.toLowerCase(),Rf=ki[0].toUpperCase()+ki.slice(1),aa(Tf,"on"+Rf);var ki,Tf,Rf,Ci;aa(M0,"onAnimationEnd");aa(O0,"onAnimationIteration");aa(B0,"onAnimationStart");aa("dblclick","onDoubleClick");aa("focusin","onFocus");aa("focusout","onBlur");aa(Yk,"onTransitionRun");aa(Qk,"onTransitionStart");aa(Jk,"onTransitionCancel");aa(P0,"onTransitionEnd");Sn("onMouseEnter",["mouseout","mouseover"]);Sn("onMouseLeave",["mouseout","mouseover"]);Sn("onPointerEnter",["pointerout","pointerover"]);Sn("onPointerLeave",["pointerout","pointerover"]);Lr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Lr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Lr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Lr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Lr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Lr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),P_=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xi));function Lv(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],r=o.event;o=o.listeners;e:{var n=void 0;if(t)for(var i=o.length-1;0<=i;i--){var l=o[i],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==n&&r.isPropagationStopped())break e;n=l,r.currentTarget=u;try{n(r)}catch(c){Ks(c)}r.currentTarget=null,n=s}else for(i=0;i<o.length;i++){if(l=o[i],s=l.instance,u=l.currentTarget,l=l.listener,s!==n&&r.isPropagationStopped())break e;n=l,r.currentTarget=u;try{n(r)}catch(c){Ks(c)}r.currentTarget=null,n=s}}}}function V(e,t){var a=t[Qd];a===void 0&&(a=t[Qd]=new Set);var o=e+"__bubble";a.has(o)||(wv(t,e,2,!1),a.add(o))}function Ud(e,t,a){var o=0;t&&(o|=4),wv(a,e,o,t)}var _s="_reactListening"+Math.random().toString(36).slice(2);function yv(e){if(!e[_s]){e[_s]=!0,h0.forEach(function(a){a!=="selectionchange"&&(P_.has(a)||Ud(a,!1,e),Ud(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[_s]||(t[_s]=!0,Ud("selectionchange",!1,t))}}function wv(e,t,a,o){switch(Ev(t)){case 2:var r=pI;break;case 8:r=mI;break;default:r=Ep}a=r.bind(null,t,a,e),r=void 0,!of||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),o?r!==void 0?e.addEventListener(t,a,{capture:!0,passive:r}):e.addEventListener(t,a,!0):r!==void 0?e.addEventListener(t,a,{passive:r}):e.addEventListener(t,a,!1)}function Hd(e,t,a,o,r){var n=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var i=o.tag;if(i===3||i===4){var l=o.stateNode.containerInfo;if(l===r)break;if(i===4)for(i=o.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===r)return;i=i.return}for(;l!==null;){if(i=rn(l),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){o=n=i;continue e}l=l.parentNode}}o=o.return}S0(function(){var u=n,c=Xf(a),f=[];e:{var d=q0.get(e);if(d!==void 0){var p=wu,h=e;switch(e){case"keypress":if(Ds(a)===0)break e;case"keydown":case"keyup":p=zk;break;case"focusin":h="focus",p=Ld;break;case"focusout":h="blur",p=Ld;break;case"beforeblur":case"afterblur":p=Ld;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Zg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=xk;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=Dk;break;case M0:case O0:case B0:p=Lk;break;case P0:p=Mk;break;case"scroll":case"scrollend":p=hk;break;case"wheel":p=Bk;break;case"copy":case"cut":case"paste":p=wk;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Gg;break;case"toggle":case"beforetoggle":p=qk}var x=(t&4)!==0,y=!x&&(e==="scroll"||e==="scrollend"),g=x?d!==null?d+"Capture":null:d;x=[];for(var m=u,b;m!==null;){var v=m;if(b=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||b===null||g===null||(v=Ui(m,g),v!=null&&x.push(Wi(m,v,b))),y)break;m=m.return}0<x.length&&(d=new p(d,h,null,a,c),f.push({event:d,listeners:x}))}}if((t&7)===0){e:{if(d=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",d&&a!==af&&(h=a.relatedTarget||a.fromElement)&&(rn(h)||h[al]))break e;if(p||d){if(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p){if(h=a.relatedTarget||a.toElement,p=u,h=h?rn(h):null,h!==null&&(y=Ji(h),x=h.tag,h!==y||x!==5&&x!==27&&x!==6))h=null}else p=null,h=u;if(p!==h){if(x=Zg,v="onMouseLeave",g="onMouseEnter",m="mouse",e==="pointerout"||e==="pointerover")x=Gg,v="onPointerLeave",g="onPointerEnter",m="pointer";if(y=p==null?d:vi(p),b=h==null?d:vi(h),d=new x(v,m+"leave",p,a,c),d.target=y,d.relatedTarget=b,v=null,rn(c)===u&&(x=new x(g,m+"enter",h,a,c),x.target=b,x.relatedTarget=y,v=x),y=v,p&&h)t:{x=q_,g=p,m=h,b=0;for(v=g;v;v=x(v))b++;v=0;for(var k=m;k;k=x(k))v++;for(;0<b-v;)g=x(g),b--;for(;0<v-b;)m=x(m),v--;for(;b--;){if(g===m||m!==null&&g===m.alternate){x=g;break t}g=x(g),m=x(m)}x=null}else x=null;p!==null&&Ox(f,d,p,x,!1),h!==null&&y!==null&&Ox(f,y,h,x,!0)}}}e:{if(d=u?vi(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var I=Wg;else if(Xg(d))if(z0)I=Xk;else{I=jk;var _=Gk}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&Vf(u.elementType)&&(I=Wg):I=Vk;if(I&&(I=I(e,u))){A0(f,I,a,c);break e}_&&_(e,d,u),e==="focusout"&&u&&d.type==="number"&&u.memoizedProps.value!=null&&tf(d,"number",d.value)}switch(_=u?vi(u):window,e){case"focusin":if(Xg(_)||_.contentEditable==="true")sn=_,rf=u,Ai=null;break;case"focusout":Ai=rf=sn=null;break;case"mousedown":nf=!0;break;case"contextmenu":case"mouseup":case"dragend":nf=!1,Jg(f,a,c);break;case"selectionchange":if(Kk)break;case"keydown":case"keyup":Jg(f,a,c)}var z;if(Yf)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else ln?_0(e,a)&&(O="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(O="onCompositionStart");if(O&&(k0&&a.locale!=="ko"&&(ln||O!=="onCompositionStart"?O==="onCompositionEnd"&&ln&&(z=C0()):(xo=c,Wf=("value"in xo)?xo.value:xo.textContent,ln=!0)),_=pu(u,O),0<_.length&&(O=new $g(O,e,null,a,c),f.push({event:O,listeners:_}),z?O.data=z:(z=I0(a),z!==null&&(O.data=z)))),z=Uk?Hk(e,a):Fk(e,a))O=pu(u,"onBeforeInput"),0<O.length&&(_=new $g("onBeforeInput","beforeinput",null,a,c),f.push({event:_,listeners:O}),_.data=z);B_(f,e,u,a,c)}Lv(f,t)})}function Wi(e,t,a){return{instance:e,listener:t,currentTarget:a}}function pu(e,t){for(var a=t+"Capture",o=[];e!==null;){var r=e,n=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||n===null||(r=Ui(e,a),r!=null&&o.unshift(Wi(e,r,n)),r=Ui(e,t),r!=null&&o.push(Wi(e,r,n))),e.tag===3)return o;e=e.return}return[]}function q_(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e?e:null}function Ox(e,t,a,o,r){for(var n=t._reactName,i=[];a!==null&&a!==o;){var l=a,s=l.alternate,u=l.stateNode;if(l=l.tag,s!==null&&s===o)break;l!==5&&l!==26&&l!==27||u===null||(s=u,r?(u=Ui(a,n),u!=null&&i.unshift(Wi(a,u,s))):r||(u=Ui(a,n),u!=null&&i.push(Wi(a,u,s)))),a=a.return}i.length!==0&&e.push({event:t,listeners:i})}var N_=/\r\n?/g,U_=/\u0000|\uFFFD/g;function Bx(e){return(typeof e==="string"?e:""+e).replace(N_,`
`).replace(U_,"")}function Sv(e,t){return t=Bx(t),Bx(e)===t?!0:!1}function ie(e,t,a,o,r,n){switch(a){case"children":typeof o==="string"?t==="body"||t==="textarea"&&o===""||Cn(e,o):(typeof o==="number"||typeof o==="bigint")&&t!=="body"&&Cn(e,""+o);break;case"className":vs(e,"class",o);break;case"tabIndex":vs(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":vs(e,a,o);break;case"style":w0(e,o,n);break;case"data":if(t!=="object"){vs(e,"data",o);break}case"src":case"href":if(o===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o==="function"||typeof o==="symbol"||typeof o==="boolean"){e.removeAttribute(a);break}o=Ts(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o==="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n==="function"&&(a==="formAction"?(t!=="input"&&ie(e,t,"name",r.name,r,null),ie(e,t,"formEncType",r.formEncType,r,null),ie(e,t,"formMethod",r.formMethod,r,null),ie(e,t,"formTarget",r.formTarget,r,null)):(ie(e,t,"encType",r.encType,r,null),ie(e,t,"method",r.method,r,null),ie(e,t,"target",r.target,r,null)));if(o==null||typeof o==="symbol"||typeof o==="boolean"){e.removeAttribute(a);break}o=Ts(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=Pa);break;case"onScroll":o!=null&&V("scroll",e);break;case"onScrollEnd":o!=null&&V("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!=="object"||!("__html"in o))throw Error(C(61));if(a=o.__html,a!=null){if(r.children!=null)throw Error(C(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!=="function"&&typeof o!=="symbol";break;case"muted":e.muted=o&&typeof o!=="function"&&typeof o!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o==="function"||typeof o==="boolean"||typeof o==="symbol"){e.removeAttribute("xlink:href");break}a=Ts(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!=="function"&&typeof o!=="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!=="function"&&typeof o!=="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!=="function"&&typeof o!=="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o==="function"||typeof o==="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":V("beforetoggle",e),V("toggle",e),zs(e,"popover",o);break;case"xlinkActuate":za(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":za(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":za(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":za(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":za(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":za(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":za(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":za(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":za(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":zs(e,"is",o);break;case"innerText":case"textContent":break;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=pk.get(a)||a,zs(e,a,o)}}function Df(e,t,a,o,r,n){switch(a){case"style":w0(e,o,n);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!=="object"||!("__html"in o))throw Error(C(61));if(a=o.__html,a!=null){if(r.children!=null)throw Error(C(60));e.innerHTML=a}}break;case"children":typeof o==="string"?Cn(e,o):(typeof o==="number"||typeof o==="bigint")&&Cn(e,""+o);break;case"onScroll":o!=null&&V("scroll",e);break;case"onScrollEnd":o!=null&&V("scrollend",e);break;case"onClick":o!=null&&(e.onclick=Pa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!g0.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(r=a.endsWith("Capture"),t=a.slice(2,r?a.length-7:void 0),n=e[ht]||null,n=n!=null?n[a]:null,typeof n==="function"&&e.removeEventListener(t,n,r),typeof o==="function")){typeof n!=="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,o,r);break e}a in e?e[a]=o:o===!0?e.setAttribute(a,""):zs(e,a,o)}}}function Je(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":V("error",e),V("load",e);var o=!1,r=!1,n;for(n in a)if(a.hasOwnProperty(n)){var i=a[n];if(i!=null)switch(n){case"src":o=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(C(137,t));default:ie(e,t,n,i,a,null)}}r&&ie(e,t,"srcSet",a.srcSet,a,null),o&&ie(e,t,"src",a.src,a,null);return;case"input":V("invalid",e);var l=n=i=r=null,s=null,u=null;for(o in a)if(a.hasOwnProperty(o)){var c=a[o];if(c!=null)switch(o){case"name":r=c;break;case"type":i=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":n=c;break;case"defaultValue":l=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(C(137,t));break;default:ie(e,t,o,c,a,null)}}v0(e,n,l,s,u,i,r,!1);return;case"select":V("invalid",e),o=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(l=a[r],l!=null))switch(r){case"value":n=l;break;case"defaultValue":i=l;break;case"multiple":o=l;default:ie(e,t,r,l,a,null)}t=n,a=i,e.multiple=!!o,t!=null?gn(e,!!o,t,!1):a!=null&&gn(e,!!o,a,!0);return;case"textarea":V("invalid",e),n=r=o=null;for(i in a)if(a.hasOwnProperty(i)&&(l=a[i],l!=null))switch(i){case"value":o=l;break;case"defaultValue":r=l;break;case"children":n=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(C(91));break;default:ie(e,t,i,l,a,null)}y0(e,o,r,n);return;case"option":for(s in a)if(a.hasOwnProperty(s)&&(o=a[s],o!=null))switch(s){case"selected":e.selected=o&&typeof o!=="function"&&typeof o!=="symbol";break;default:ie(e,t,s,o,a,null)}return;case"dialog":V("beforetoggle",e),V("toggle",e),V("cancel",e),V("close",e);break;case"iframe":case"object":V("load",e);break;case"video":case"audio":for(o=0;o<Xi.length;o++)V(Xi[o],e);break;case"image":V("error",e),V("load",e);break;case"details":V("toggle",e);break;case"embed":case"source":case"link":V("error",e),V("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(o=a[u],o!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(C(137,t));default:ie(e,t,u,o,a,null)}return;default:if(Vf(t)){for(c in a)a.hasOwnProperty(c)&&(o=a[c],o!==void 0&&Df(e,t,c,o,a,void 0));return}}for(l in a)a.hasOwnProperty(l)&&(o=a[l],o!=null&&ie(e,t,l,o,a,null))}function H_(e,t,a,o){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,n=null,i=null,l=null,s=null,u=null,c=null;for(p in a){var f=a[p];if(a.hasOwnProperty(p)&&f!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=f;default:o.hasOwnProperty(p)||ie(e,t,p,null,o,f)}}for(var d in o){var p=o[d];if(f=a[d],o.hasOwnProperty(d)&&(p!=null||f!=null))switch(d){case"type":n=p;break;case"name":r=p;break;case"checked":u=p;break;case"defaultChecked":c=p;break;case"value":i=p;break;case"defaultValue":l=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(C(137,t));break;default:p!==f&&ie(e,t,d,p,o,f)}}ef(e,i,l,s,u,c,n,r);return;case"select":p=i=l=d=null;for(n in a)if(s=a[n],a.hasOwnProperty(n)&&s!=null)switch(n){case"value":break;case"multiple":p=s;default:o.hasOwnProperty(n)||ie(e,t,n,null,o,s)}for(r in o)if(n=o[r],s=a[r],o.hasOwnProperty(r)&&(n!=null||s!=null))switch(r){case"value":d=n;break;case"defaultValue":l=n;break;case"multiple":i=n;default:n!==s&&ie(e,t,r,n,o,s)}t=l,a=i,o=p,d!=null?gn(e,!!a,d,!1):!!o!==!!a&&(t!=null?gn(e,!!a,t,!0):gn(e,!!a,a?[]:"",!1));return;case"textarea":p=d=null;for(l in a)if(r=a[l],a.hasOwnProperty(l)&&r!=null&&!o.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:ie(e,t,l,null,o,r)}for(i in o)if(r=o[i],n=a[i],o.hasOwnProperty(i)&&(r!=null||n!=null))switch(i){case"value":d=r;break;case"defaultValue":p=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(C(91));break;default:r!==n&&ie(e,t,i,r,o,n)}L0(e,d,p);return;case"option":for(var h in a)if(d=a[h],a.hasOwnProperty(h)&&d!=null&&!o.hasOwnProperty(h))switch(h){case"selected":e.selected=!1;break;default:ie(e,t,h,null,o,d)}for(s in o)if(d=o[s],p=a[s],o.hasOwnProperty(s)&&d!==p&&(d!=null||p!=null))switch(s){case"selected":e.selected=d&&typeof d!=="function"&&typeof d!=="symbol";break;default:ie(e,t,s,d,o,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in a)d=a[x],a.hasOwnProperty(x)&&d!=null&&!o.hasOwnProperty(x)&&ie(e,t,x,null,o,d);for(u in o)if(d=o[u],p=a[u],o.hasOwnProperty(u)&&d!==p&&(d!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(C(137,t));break;default:ie(e,t,u,d,o,p)}return;default:if(Vf(t)){for(var y in a)d=a[y],a.hasOwnProperty(y)&&d!==void 0&&!o.hasOwnProperty(y)&&Df(e,t,y,void 0,o,d);for(c in o)d=o[c],p=a[c],!o.hasOwnProperty(c)||d===p||d===void 0&&p===void 0||Df(e,t,c,d,o,p);return}}for(var g in a)d=a[g],a.hasOwnProperty(g)&&d!=null&&!o.hasOwnProperty(g)&&ie(e,t,g,null,o,d);for(f in o)d=o[f],p=a[f],!o.hasOwnProperty(f)||d===p||d==null&&p==null||ie(e,t,f,d,o,p)}function Px(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function F_(){if(typeof performance.getEntriesByType==="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var r=a[o],{transferSize:n,initiatorType:i,duration:l}=r;if(n&&l&&Px(i)){i=0,l=r.responseEnd;for(o+=1;o<a.length;o++){var s=a[o],u=s.startTime;if(u>l)break;var c=s.transferSize,f=s.initiatorType;c&&Px(f)&&(s=s.responseEnd,i+=c*(s<l?1:(l-u)/(s-u)))}if(--o,t+=8*(n+i)/(r.duration/1000),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==="number")?e:5}var Ef=null,Mf=null;function mu(e){return e.nodeType===9?e:e.ownerDocument}function qx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Cv(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Of(e,t){return e==="textarea"||e==="noscript"||typeof t.children==="string"||typeof t.children==="number"||typeof t.children==="bigint"||typeof t.dangerouslySetInnerHTML==="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Fd=null;function Z_(){var e=window.event;if(e&&e.type==="popstate"){if(e===Fd)return!1;return Fd=e,!0}return Fd=null,!1}var kv=typeof setTimeout==="function"?setTimeout:void 0,$_=typeof clearTimeout==="function"?clearTimeout:void 0,Nx=typeof Promise==="function"?Promise:void 0,G_=typeof queueMicrotask==="function"?queueMicrotask:typeof Nx<"u"?function(e){return Nx.resolve(null).then(e).catch(j_)}:kv;function j_(e){setTimeout(function(){throw e})}function Eo(e){return e==="head"}function Ux(e,t){var a=t,o=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(r),Dn(t);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")qi(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,qi(a);for(var n=a.firstChild;n;){var i=n.nextSibling,l=n.nodeName;n[ol]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&n.rel.toLowerCase()==="stylesheet"||a.removeChild(n),n=i}}else a==="body"&&qi(e.ownerDocument.body);a=r}while(a);Dn(t)}function Hx(e,t){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$")if(e===0)break;else e--;else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function Bf(e){var t=e.firstChild;t&&t.nodeType===10&&(t=t.nextSibling);for(;t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Bf(a),jf(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function V_(e,t,a,o){for(;e.nodeType===1;){var r=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(!o)if(t==="input"&&e.type==="hidden"){var n=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===n)return e}else return e;else if(!e[ol])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(n=e.getAttribute("rel"),n==="stylesheet"&&e.hasAttribute("data-precedence"))break;else if(n!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(n=e.getAttribute("src"),(n!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&n&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}if(e=jt(e.nextSibling),e===null)break}return null}function X_(e,t,a){if(t==="")return null;for(;e.nodeType!==3;){if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a)return null;if(e=jt(e.nextSibling),e===null)return null}return e}function _v(e,t){for(;e.nodeType!==8;){if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t)return null;if(e=jt(e.nextSibling),e===null)return null}return e}function Pf(e){return e.data==="$?"||e.data==="$~"}function qf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function W_(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var o=function(){t(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function jt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Nf=null;function Fx(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return jt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Zx(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Iv(e,t,a){switch(t=mu(a),e){case"html":if(e=t.documentElement,!e)throw Error(C(452));return e;case"head":if(e=t.head,!e)throw Error(C(453));return e;case"body":if(e=t.body,!e)throw Error(C(454));return e;default:throw Error(C(451))}}function qi(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);jf(e)}var Vt=new Map,$x=new Set;function hu(e){return typeof e.getRootNode==="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Xa=te.d;te.d={f:K_,r:Y_,D:Q_,C:J_,L:eI,m:tI,X:oI,S:aI,M:rI};function K_(){var e=Xa.f(),t=Eu();return e||t}function Y_(e){var t=En(e);t!==null&&t.tag===5&&t.type==="form"?wb(t):Xa.r(e)}var Pn=typeof document>"u"?null:document;function Av(e,t,a){var o=Pn;if(o&&typeof t==="string"&&t){var r=Ht(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof a==="string"&&(r+='[crossorigin="'+a+'"]'),$x.has(r)||($x.add(r),e={rel:e,crossOrigin:a,href:t},o.querySelector(r)===null&&(t=o.createElement("link"),Je(t,"link",e),je(t),o.head.appendChild(t)))}}function Q_(e){Xa.D(e),Av("dns-prefetch",e,null)}function J_(e,t){Xa.C(e,t),Av("preconnect",e,t)}function eI(e,t,a){Xa.L(e,t,a);var o=Pn;if(o&&e&&t){var r='link[rel="preload"][as="'+Ht(t)+'"]';t==="image"?a&&a.imageSrcSet?(r+='[imagesrcset="'+Ht(a.imageSrcSet)+'"]',typeof a.imageSizes==="string"&&(r+='[imagesizes="'+Ht(a.imageSizes)+'"]')):r+='[href="'+Ht(e)+'"]':r+='[href="'+Ht(e)+'"]';var n=r;switch(t){case"style":n=Rn(e);break;case"script":n=qn(e)}Vt.has(n)||(e=ge({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Vt.set(n,e),o.querySelector(r)!==null||t==="style"&&o.querySelector(ul(n))||t==="script"&&o.querySelector(cl(n))||(t=o.createElement("link"),Je(t,"link",e),je(t),o.head.appendChild(t)))}}function tI(e,t){Xa.m(e,t);var a=Pn;if(a&&e){var o=t&&typeof t.as==="string"?t.as:"script",r='link[rel="modulepreload"][as="'+Ht(o)+'"][href="'+Ht(e)+'"]',n=r;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=qn(e)}if(!Vt.has(n)&&(e=ge({rel:"modulepreload",href:e},t),Vt.set(n,e),a.querySelector(r)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(cl(n)))return}o=a.createElement("link"),Je(o,"link",e),je(o),a.head.appendChild(o)}}}function aI(e,t,a){Xa.S(e,t,a);var o=Pn;if(o&&e){var r=hn(o).hoistableStyles,n=Rn(e);t=t||"default";var i=r.get(n);if(!i){var l={loading:0,preload:null};if(i=o.querySelector(ul(n)))l.loading=5;else{e=ge({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Vt.get(n))&&Tp(e,a);var s=i=o.createElement("link");je(s),Je(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Hs(i,t,o)}i={type:"stylesheet",instance:i,count:1,state:l},r.set(n,i)}}}function oI(e,t){Xa.X(e,t);var a=Pn;if(a&&e){var o=hn(a).hoistableScripts,r=qn(e),n=o.get(r);n||(n=a.querySelector(cl(r)),n||(e=ge({src:e,async:!0},t),(t=Vt.get(r))&&Rp(e,t),n=a.createElement("script"),je(n),Je(n,"link",e),a.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},o.set(r,n))}}function rI(e,t){Xa.M(e,t);var a=Pn;if(a&&e){var o=hn(a).hoistableScripts,r=qn(e),n=o.get(r);n||(n=a.querySelector(cl(r)),n||(e=ge({src:e,async:!0,type:"module"},t),(t=Vt.get(r))&&Rp(e,t),n=a.createElement("script"),je(n),Je(n,"link",e),a.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},o.set(r,n))}}function Gx(e,t,a,o){var r=(r=yo.current)?hu(r):null;if(!r)throw Error(C(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence==="string"&&typeof a.href==="string"?(t=Rn(a.href),a=hn(r).hoistableStyles,o=a.get(t),o||(o={type:"style",instance:null,count:0,state:null},a.set(t,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href==="string"&&typeof a.precedence==="string"){e=Rn(a.href);var n=hn(r).hoistableStyles,i=n.get(e);if(i||(r=r.ownerDocument||r,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(e,i),(n=r.querySelector(ul(e)))&&!n._p&&(i.instance=n,i.state.loading=5),Vt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Vt.set(e,a),n||nI(r,e,a,i.state))),t&&o===null)throw Error(C(528,""));return i}if(t&&o!==null)throw Error(C(529,""));return null;case"script":return t=a.async,a=a.src,typeof a==="string"&&t&&typeof t!=="function"&&typeof t!=="symbol"?(t=qn(a),a=hn(r).hoistableScripts,o=a.get(t),o||(o={type:"script",instance:null,count:0,state:null},a.set(t,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(C(444,e))}}function Rn(e){return'href="'+Ht(e)+'"'}function ul(e){return'link[rel="stylesheet"]['+e+"]"}function zv(e){return ge({},e,{"data-precedence":e.precedence,precedence:null})}function nI(e,t,a,o){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?o.loading=1:(t=e.createElement("link"),o.preload=t,t.addEventListener("load",function(){return o.loading|=1}),t.addEventListener("error",function(){return o.loading|=2}),Je(t,"link",a),je(t),e.head.appendChild(t))}function qn(e){return'[src="'+Ht(e)+'"]'}function cl(e){return"script[async]"+e}function jx(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var o=e.querySelector('style[data-href~="'+Ht(a.href)+'"]');if(o)return t.instance=o,je(o),o;var r=ge({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),je(o),Je(o,"style",r),Hs(o,a.precedence,e),t.instance=o;case"stylesheet":r=Rn(a.href);var n=e.querySelector(ul(r));if(n)return t.state.loading|=4,t.instance=n,je(n),n;o=zv(a),(r=Vt.get(r))&&Tp(o,r),n=(e.ownerDocument||e).createElement("link"),je(n);var i=n;return i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),Je(n,"link",o),t.state.loading|=4,Hs(n,a.precedence,e),t.instance=n;case"script":if(n=qn(a.src),r=e.querySelector(cl(n)))return t.instance=r,je(r),r;if(o=a,r=Vt.get(n))o=ge({},a),Rp(o,r);return e=e.ownerDocument||e,r=e.createElement("script"),je(r),Je(r,"link",o),e.head.appendChild(r),t.instance=r;case"void":return null;default:throw Error(C(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(o=t.instance,t.state.loading|=4,Hs(o,a.precedence,e));return t.instance}function Hs(e,t,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=o.length?o[o.length-1]:null,n=r,i=0;i<o.length;i++){var l=o[i];if(l.dataset.precedence===t)n=l;else if(n!==r)break}n?n.parentNode.insertBefore(e,n.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Tp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Rp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Fs=null;function Vx(e,t,a){if(Fs===null){var o=new Map,r=Fs=new Map;r.set(a,o)}else r=Fs,o=r.get(a),o||(o=new Map,r.set(a,o));if(o.has(e))return o;o.set(e,null),a=a.getElementsByTagName(e);for(r=0;r<a.length;r++){var n=a[r];if(!(n[ol]||n[Ke]||e==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var i=n.getAttribute(t)||"";i=e+i;var l=o.get(i);l?l.push(n):o.set(i,[n])}}return o}function Xx(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function iI(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!=="string"||typeof t.href!=="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!=="string"||typeof t.href!=="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence==="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!=="function"&&typeof t.async!=="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==="string")return!0}return!1}function Tv(e){return e.type==="stylesheet"&&(e.state.loading&3)===0?!1:!0}function lI(e,t,a,o){if(a.type==="stylesheet"&&(typeof o.media!=="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var r=Rn(o.href),n=t.querySelector(ul(r));if(n){t=n._p,t!==null&&typeof t==="object"&&typeof t.then==="function"&&(e.count++,e=gu.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=n,je(n);return}n=t.ownerDocument||t,o=zv(o),(r=Vt.get(r))&&Tp(o,r),n=n.createElement("link"),je(n);var i=n;i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),Je(n,"link",o),a.instance=n}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=gu.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Zd=0;function sI(e,t){return e.stylesheets&&e.count===0&&Zs(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&Zs(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},60000+t);0<e.imgBytes&&Zd===0&&(Zd=62500*F_());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Zs(e,e.stylesheets),e.unsuspend)){var n=e.unsuspend;e.unsuspend=null,n()}},(e.imgBytes>Zd?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(r)}}:null}function gu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Zs(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var xu=null;function Zs(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,xu=new Map,t.forEach(uI,e),xu=null,gu.call(e))}function uI(e,t){if(!(t.state.loading&4)){var a=xu.get(e);if(a)var o=a.get(null);else{a=new Map,xu.set(e,a);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<r.length;n++){var i=r[n];if(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")a.set(i.dataset.precedence,i),o=i}o&&a.set(null,o)}r=t.instance,i=r.getAttribute("data-precedence"),n=a.get(i)||o,n===o&&a.set(null,r),a.set(i,r),this.count++,o=gu.bind(this),r.addEventListener("load",o),r.addEventListener("error",o),n?n.parentNode.insertBefore(r,n.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var Ki={$$typeof:Ba,Provider:null,Consumer:null,_currentValue:sr,_currentValue2:sr,_threadCount:0};function cI(e,t,a,o,r,n,i,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=gd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gd(0),this.hiddenUpdates=gd(null),this.identifierPrefix=o,this.onUncaughtError=r,this.onCaughtError=n,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function dI(e,t,a,o,r,n,i,l,s,u,c,f){return e=new cI(e,t,a,i,s,u,c,f,l),t=1,n===!0&&(t|=24),n=wt(3,null,null,t),e.current=n,n.stateNode=e,t=rp(),t.refCount++,e.pooledCache=t,t.refCount++,n.memoizedState={element:o,isDehydrated:a,cache:t},lp(n),e}function fI(e){if(!e)return dn;return e=dn,e}function Rv(e,t,a,o,r,n){r=fI(r),o.context===null?o.context=r:o.pendingContext=r,o=fr(t),o.payload={element:a},n=n===void 0?null:n,n!==null&&(o.callback=n),a=pr(e,o,t),a!==null&&(mt(a,e,t),Ti(a,e,t))}function Wx(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Dp(e,t){Wx(e,t),(e=e.alternate)&&Wx(e,t)}function Dv(e){if(e.tag===13||e.tag===31){var t=Sr(e,67108864);t!==null&&mt(t,e,67108864),Dp(e,67108864)}}function Kx(e){if(e.tag===13||e.tag===31){var t=Gt();t=p0(t);var a=Sr(e,t);a!==null&&mt(a,e,t),Dp(e,t)}}var bu=!0;function pI(e,t,a,o){var r=N.T;N.T=null;var n=te.p;try{te.p=2,Ep(e,t,a,o)}finally{te.p=n,N.T=r}}function mI(e,t,a,o){var r=N.T;N.T=null;var n=te.p;try{te.p=8,Ep(e,t,a,o)}finally{te.p=n,N.T=r}}function Ep(e,t,a,o){if(bu){var r=Uf(o);if(r===null)Hd(e,t,o,vu,a),Yx(e,o);else if(gI(r,e,t,a,o))o.stopPropagation();else if(Yx(e,o),t&4&&-1<hI.indexOf(e)){for(;r!==null;){var n=En(r);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var i=rr(n.pendingLanes);if(i!==0){var l=n;l.pendingLanes|=2;for(l.entangledLanes|=2;i;){var s=1<<31-_t(i);l.entanglements[1]|=s,i&=~s}Va(n),(ee&6)===0&&(su=Ct()+500,sl(0,!1))}}break;case 31:case 13:l=Sr(n,2),l!==null&&mt(l,n,2),Eu(),Dp(n,2)}if(n=Uf(o),n===null&&Hd(e,t,o,vu,a),n===r)break;r=n}r!==null&&o.stopPropagation()}else Hd(e,t,o,null,a)}}function Uf(e){return e=Xf(e),Mp(e)}var vu=null;function Mp(e){if(vu=null,e=rn(e),e!==null){var t=Ji(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=t0(t),e!==null)return e;e=null}else if(a===31){if(e=a0(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return vu=e,null}function Ev(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(YC()){case i0:return 2;case l0:return 8;case Xs:case QC:return 32;case s0:return 268435456;default:return 32}default:return 32}}var Hf=!1,ko=null,_o=null,Io=null,Yi=new Map,Qi=new Map,ho=[],hI="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Yx(e,t){switch(e){case"focusin":case"focusout":ko=null;break;case"dragenter":case"dragleave":_o=null;break;case"mouseover":case"mouseout":Io=null;break;case"pointerover":case"pointerout":Yi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Qi.delete(t.pointerId)}}function gi(e,t,a,o,r,n){if(e===null||e.nativeEvent!==n)return e={blockedOn:t,domEventName:a,eventSystemFlags:o,nativeEvent:n,targetContainers:[r]},t!==null&&(t=En(t),t!==null&&Dv(t)),e;return e.eventSystemFlags|=o,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e}function gI(e,t,a,o,r){switch(t){case"focusin":return ko=gi(ko,e,t,a,o,r),!0;case"dragenter":return _o=gi(_o,e,t,a,o,r),!0;case"mouseover":return Io=gi(Io,e,t,a,o,r),!0;case"pointerover":var n=r.pointerId;return Yi.set(n,gi(Yi.get(n)||null,e,t,a,o,r)),!0;case"gotpointercapture":return n=r.pointerId,Qi.set(n,gi(Qi.get(n)||null,e,t,a,o,r)),!0}return!1}function Mv(e){var t=rn(e.target);if(t!==null){var a=Ji(t);if(a!==null){if(t=a.tag,t===13){if(t=t0(a),t!==null){e.blockedOn=t,Bg(e.priority,function(){Kx(a)});return}}else if(t===31){if(t=a0(a),t!==null){e.blockedOn=t,Bg(e.priority,function(){Kx(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $s(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Uf(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);af=o,a.target.dispatchEvent(o),af=null}else return t=En(a),t!==null&&Dv(t),e.blockedOn=a,!1;t.shift()}return!0}function Qx(e,t,a){$s(e)&&a.delete(t)}function xI(){Hf=!1,ko!==null&&$s(ko)&&(ko=null),_o!==null&&$s(_o)&&(_o=null),Io!==null&&$s(Io)&&(Io=null),Yi.forEach(Qx),Qi.forEach(Qx)}function Is(e,t){e.blockedOn===t&&(e.blockedOn=null,Hf||(Hf=!0,tr(er,xI)))}var As=null;function Jx(e){As!==e&&(As=e,tr(er,function(){As===e&&(As=null);for(var t=0;t<e.length;t+=3){var a=e[t],o=e[t+1],r=e[t+2];if(typeof o!=="function")if(Mp(o||a)===null)continue;else break;var n=En(a);n!==null&&(e.splice(t,3),t-=3,vf(n,{pending:!0,data:r,method:a.method,action:o},o,r))}}))}function Dn(e){function t(s){return Is(s,e)}ko!==null&&Is(ko,e),_o!==null&&Is(_o,e),Io!==null&&Is(Io,e),Yi.forEach(t),Qi.forEach(t);for(var a=0;a<ho.length;a++){var o=ho[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<ho.length&&(a=ho[0],a.blockedOn===null);)Mv(a),a.blockedOn===null&&ho.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var r=a[o],n=a[o+1],i=r[ht]||null;if(typeof n==="function")i||Jx(a);else if(i){var l=null;if(n&&n.hasAttribute("formAction")){if(r=n,i=n[ht]||null)l=i.formAction;else if(Mp(r)!==null)continue}else l=i.action;typeof l==="function"?a[o+1]=l:(a.splice(o,3),o-=3),Jx(a)}}}function bI(){function e(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(i){return r=i})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var o=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function Op(e){this._internalRoot=e}Bp.prototype.render=Op.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(C(409));var a=t.current,o=Gt();Rv(a,o,e,t,null,null)};Bp.prototype.unmount=Op.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Rv(e.current,2,null,e,null,null),Eu(),t[al]=null}};function Bp(e){this._internalRoot=e}Bp.prototype.unstable_scheduleHydration=function(e){if(e){var t=m0();e={blockedOn:null,target:e,priority:t};for(var a=0;a<ho.length&&t!==0&&t<ho[a].priority;a++);ho.splice(a,0,e),a===0&&Mv(e)}};var e0=Kr;if(e0!=="19.2.4")throw Error(C(527,e0,"19.2.4"));te.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0){if(typeof e.render==="function")throw Error(C(188));throw e=Object.keys(e).join(","),Error(C(268,e))}return e=$C(t),e=e!==null?o0(e):null,e=e===null?null:e.stateNode,e};var vI={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(tn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!tn.isDisabled&&tn.supportsFiber)try{el=tn.inject(vI),kt=tn}catch(e){}}var tn;var Pp=function(e,t){if(!ZC(e))throw Error(C(299));var a=!1,o="",r=m_,n=h_,i=g_;return t!==null&&t!==void 0&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=dI(e,1,!1,null,null,a,o,null,r,n,i,bI),e[al]=t.current,yv(e),new Op(t)};Ov();function fl(e){let t=Object.values(e).filter((o)=>typeof o==="number");return Object.entries(e).filter(([o,r])=>t.indexOf(+o)===-1).map(([o,r])=>r)}function Np(e,t="|"){return e.map((a)=>Fp(a)).join(t)}function pl(e,t){if(typeof t==="bigint")return t.toString();return t}class Bv{constructor(e){this._getter=e,this._value=void 0}get value(){let e=this._getter;if(e!==void 0)this._value=e(),this._getter=void 0;return this._value}}function ml(e){return new Bv(e)}function Pv(e){return e===null||e===void 0}function Bu(e){let t=e.startsWith("^")?1:0,a=e.endsWith("$")?e.length-1:e.length;return e.slice(t,a)}function qv(e,t){let a=e/t,o=Math.round(a),r=4*Number.EPSILON*Math.max(Math.abs(a),1);if(Math.abs(a-o)<r)return 0;return a-o}function Xt(e,t,a){Object.defineProperty(e,t,{value:a,writable:!0,enumerable:!0,configurable:!0})}function hl(e){let t=Object.getOwnPropertyDescriptor(e,"shape");return t?.get?t.get.raw:t?.value}function Wa(e){return hl(e._zod.def)??e._zod.def.shape}function Nv(e,t,a){Object.defineProperty(e,t,{get(){let o=a();return Xt(this,t,o),o},enumerable:!0,configurable:!0})}function Uv(e,t,a){if(t in e)Xt(e,t,a);else e[t]=a}function kr(e,t,a,o){let r=Wa(t);for(let n of a){let i=Object.getOwnPropertyDescriptor(r,n);if(!i.enumerable)continue;if(i.get)Nv(e,n,()=>{let l=t._zod.def.shape[n];return o?o(l,n):l});else Uv(e,n,o?o(i.value,n):i.value)}}function wI(e,t){for(let a of Reflect.ownKeys(t)){let o=Object.getOwnPropertyDescriptor(t,a);if(!o.enumerable)continue;if(o.get)Nv(e,a,()=>t[a]);else Uv(e,a,o.value)}}function zt(...e){let t={};for(let a of e){let o=Object.getOwnPropertyDescriptors(a);Object.assign(t,o)}return Object.defineProperties({},t)}function Hv(e){return JSON.stringify(e)}function Fv(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}var Up="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function Nn(e){return typeof e==="object"&&e!==null&&!Array.isArray(e)}var Zv=ml(()=>{if(xt.jitless)return!1;if(typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{return new Function(""),!0}catch(e){return!1}});function _r(e){if(Nn(e)===!1)return!1;let t=e.constructor;if(t===void 0)return!0;if(typeof t!=="function")return!0;let a=t.prototype;if(Nn(a)===!1)return!1;if(Object.prototype.hasOwnProperty.call(a,"isPrototypeOf")===!1)return!1;return!0}function Hp(e){if(_r(e))return{...e};if(Array.isArray(e))return[...e];if(e instanceof Map)return new Map(e);if(e instanceof Set)return new Set(e);return e}var $v=new Set(["string","number","symbol"]);function Oo(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function xa(e,t,a){let o=new e._zod.constr(t??e._zod.def);if(!t||a?.parent)o._zod.parent=e;return o}function E(e){let t=e;if(!t)return{};if(typeof t==="string")return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}if(delete t.message,typeof t.error==="string")return{...t,error:()=>t.error};return t}function Fp(e){if(typeof e==="bigint")return e.toString()+"n";if(typeof e==="string")return`"${e}"`;return`${e}`}function Gv(e){return Object.keys(e).filter((t)=>e[t]._zod.optin!==void 0&&e[t]._zod.optout==="optional")}var Pu=(()=>({safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-340282346638528860000000000000000000000,340282346638528860000000000000000000000],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]}))(),Zp={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function SI(e,t){let a=e._zod.def,o=a.checks;if(o&&o.length>0)throw Error(".pick() cannot be used on object schemas containing refinements");let n={};return kr(n,e,qu(e,t)),xa(e,zt(a,{shape:n,checks:[]}))}function qu(e,t){let a=Wa(e),o=[];for(let r of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(a,r)?.enumerable)throw Error(`Unrecognized key: "${String(r)}"`);if(t[r])o.push(r)}return o}function CI(e,t){let a=e._zod.def,o=a.checks;if(o&&o.length>0)throw Error(".omit() cannot be used on object schemas containing refinements");let n=new Set(qu(e,t)),i={};return kr(i,e,Reflect.ownKeys(Wa(e)).filter((l)=>!n.has(l))),xa(e,zt(a,{shape:i,checks:[]}))}function kI(e,t){if(!_r(t))throw Error("Invalid input to extend: expected a plain object");let a=e._zod.def.checks;if(a&&a.length>0){let r=Wa(e);for(let n of Reflect.ownKeys(t))if(Object.getOwnPropertyDescriptor(r,n)!==void 0)throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return xa(e,zt(e._zod.def,{shape:jv(e,t)}))}function jv(e,t){let a={};return kr(a,e,Reflect.ownKeys(Wa(e))),wI(a,t),a}function _I(e,t){if(!_r(t))throw Error("Invalid input to safeExtend: expected a plain object");return xa(e,zt(e._zod.def,{shape:jv(e,t)}))}function II(e,t){if(!t?._zod?.def)throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");let a={};kr(a,e,Reflect.ownKeys(Wa(e))),kr(a,t,Reflect.ownKeys(Wa(t)));let o=zt(e._zod.def,{shape:a,get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]});return xa(e,o)}function Vv(e,t,a,o="partial"){let n=t._zod.def.checks;if(n&&n.length>0)throw Error(`.${o}() cannot be used on object schemas containing refinements`);let l=a?new Set(qu(t,a)):void 0,s={};return kr(s,t,Reflect.ownKeys(Wa(t)),e&&((u,c)=>l&&!l.has(c)?u:new e({type:"optional",innerType:u}))),xa(t,zt(t._zod.def,{shape:s,checks:[]}))}function AI(e,t,a){let o=a?new Set(qu(t,a)):void 0,r={};return kr(r,t,Reflect.ownKeys(Wa(t)),(n,i)=>o&&!o.has(i)?n:new e({type:"nonoptional",innerType:n})),xa(t,zt(t._zod.def,{shape:r}))}function ba(e,t=0){if(e.aborted===!0)return!0;for(let a=t;a<e.issues.length;a++)if(e.issues[a]?.continue!==!0)return!0;return!1}function Xv(e,t=0){if(e.aborted===!0)return!0;for(let a=t;a<e.issues.length;a++)if(e.issues[a]?.continue===!1)return!0;return!1}function Bo(e,t){return t.map((a)=>{var o;return(o=a).path??(o.path=[]),a.path.unshift(e),a})}function dl(e){return typeof e==="string"?e:e?.message}function $p(e){let t=[];for(let a of e??[]){let o=a._zod.def;if(!/_(length|size)$|_equals$/.test(o.check))break;let r=o.maximum??o.length??o.size;if(r>=0)t.push([r,a])}return t}function Nu(e,t,a){var o;for(let r=t;r<e.length;r++)(o=e[r]).schema??(o.schema=a)}function va(e,t,a){var o;let r=e.inst?._zod?.traits;if(r?.has("$ZodType"))if(r.has("$ZodCheck"))(o=e).schema??(o.schema=e.inst);else e.schema=e.inst;let n=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:dl(e.inst?._zod.def?.error?.(e))??dl(n?.(e))??dl(t?.error?.(e))??dl(a.customError?.(e))??dl(a.localeError?.(e))??"Invalid input",l={};for(let s of Object.keys(e)){if(s==="inst"||s==="schema"||s==="continue"||s==="input"||s==="__proto__")continue;l[s]=e[s]}if(l.path??(l.path=[]),l.message=i,t?.reportInput)l.input=e.input;return l}var zI=/[\uD800-\uDBFF]/;function Uu(e){let t=e.length;if(!zI.test(e))return t;let a=t;for(let o=0;o<t-1;o++)if((e.charCodeAt(o)&64512)===55296&&(e.charCodeAt(o+1)&64512)===56320)a--,o++;return a}function Hu(e){if(Array.isArray(e))return"array";if(typeof e==="string")return"string";return"unknown"}function Wv(e){let t=typeof e;switch(t){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";let a=e;if(a&&Object.getPrototypeOf(a)!==Object.prototype&&"constructor"in a&&a.constructor)return a.constructor.name}}return t}function Ir(...e){let[t,a,o]=e;if(typeof t==="string")return{message:t,code:"custom",input:a,inst:o};return{...t}}function Kv(e,t){for(let a in t){let o=Object.getOwnPropertyDescriptor(t,a);if(o.get)Object.defineProperty(e,a,{...o,enumerable:!1});else TI(e,a,o.value)}}function Ka(e,t,a,o=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:o,value:a}),a}function Fu(e,t,a){return Ka(e,t,a,!1)}function Yv(e,t){for(let a in e){let o=e[a];Object.defineProperty(t,a,{configurable:!0,enumerable:!0,get(){return Ka(this,a,o(this))},set(r){Ka(this,a,r)}})}return t}function TI(e,t,a){Object.defineProperty(e,t,{configurable:!0,get(){return this==null?a:Ka(this,t,a.bind(this))},set(o){Ka(this,t,o)}})}function RI(e,t){let a=Object.getPrototypeOf(e);return t in a?void 0:a}var qp,Mo=!1,DI={configurable:!0,get(){Mo=!0;return}};function Q(e,t,a){let o=Object.getPrototypeOf(e._zod);if(t in o&&qp!==e._zod){qp=void 0;return}qp=e._zod,Object.defineProperty(o,t,{configurable:!0,get(){Object.defineProperty(this,t,DI);let r=Mo;Mo=!1;try{let n=a(this);if(Mo)delete this[t];else Object.defineProperty(this,t,{configurable:!0,writable:!0,value:n});return Mo=Mo||r,n}catch(n){throw delete this[t],Mo=Mo||r,n}},set(r){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:r})}})}function EI(e,t,a,o){let r=RI(e,t);if(!r)return;Object.defineProperty(r,t,{configurable:!0,get(){let n={configurable:!0,writable:!0,enumerable:o,value:void 0};return Object.defineProperty(this,t,n),n.value=a(this),Object.defineProperty(this,t,n),n.value},set(n){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:o,value:n})}})}var MI="~constantCatch";function Qv(e){let t=()=>e;return t[MI]=!0,t}var Jv;var Gp={value:void 0,enumerable:!1},eL="captureStackTrace"in Error?Error:null;function OI(e){let t=eL;if(t){let a=t.stackTraceLimit;if(typeof a==="number"){try{t.stackTraceLimit=0}catch{return eL=null,new e}try{return new e}finally{t.stackTraceLimit=a}}}return new e}function S(e,t,a,o){let r={};function n(d){this.def=d,this.constr=f,this.traits=new Set}n.prototype=r;let i=a,l=i&&new WeakSet;function s(d,p){if(!d._zod){Gp.value=new n(p);try{Object.defineProperty(d,"_zod",Gp)}finally{Gp.value=void 0}}else if(d._zod.traits.has(e))return;if(d._zod.traits.add(e),t(d,p),l){let x=Object.getPrototypeOf(d),y=d._zod.constr.prototype,g=x;while(g&&g!==y)g=Object.getPrototypeOf(g);let m=g??x;if(!l.has(m))l.add(m),Kv(m,i)}let h=f.prototype;for(let x in h){if(!Object.prototype.hasOwnProperty.call(h,x))continue;if(!(x in d))d[x]=h[x].bind(d)}}let u=o?.Parent??Object;class c extends u{}Object.defineProperty(c,"name",{value:e});function f(d){let p=o?.Parent?OI(c):this;s(p,d);let h=p._zod.deferred;if(h){for(let y of h)y();p._zod.deferred=void 0}let x=globalThis.__zod_globalConfig?.postProcessor;if(x)x(p);return p}return Object.defineProperty(f,"init",{value:s}),Object.defineProperty(f,Symbol.hasInstance,{value:(d)=>{if(o?.Parent&&d instanceof o.Parent)return!0;return d?._zod?.traits?.has(e)}}),Object.defineProperty(f,"name",{value:e}),f}class La extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class gl extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`);this.name="ZodEncodeError"}}(Jv=globalThis).__zod_globalConfig??(Jv.__zod_globalConfig={});var xt=globalThis.__zod_globalConfig;function Tt(e){if(e)Object.assign(xt,e);return xt}function BI(){let e=this._zod;return e.message??(e.message=JSON.stringify(e.def,pl,2)),e.message}function PI(e){this._zod.message=e}var qI={get:BI,set:PI,enumerable:!0,configurable:!0},Vp={value:void 0,enumerable:!1},tL=new WeakSet([Object.prototype,Error.prototype]),aL=(e,t)=>{e.name="$ZodError",Vp.value=t,Object.defineProperty(e,"issues",Vp),Vp.value=void 0,Object.defineProperty(e,"message",qI);let a=Object.getPrototypeOf(e);if(!tL.has(a))tL.add(a),Object.defineProperty(a,"toString",{configurable:!0,enumerable:!1,get(){let o=()=>this.message;return Object.defineProperty(this,"toString",{value:o,configurable:!0,writable:!0}),o},set(o){Object.defineProperty(this,"toString",{value:o,configurable:!0,writable:!0})}})},oL=S("$ZodError",aL),MT=S("$ZodError",aL,void 0,{Parent:Error});function NI(e,t,a){if(!Object.prototype.hasOwnProperty.call(e,t))if(t==="__proto__")Object.defineProperty(e,t,{value:a(),writable:!0,enumerable:!0,configurable:!0});else e[t]=a();return e[t]}function rL(e,t=(a)=>a.message){let a={},o=[];for(let r of e.issues)if(r.path.length>0)NI(a,r.path[0],()=>[]).push(t(r));else o.push(t(r));return{formErrors:o,fieldErrors:a}}function nL(e,t=(a)=>a.message){let a={_errors:[]},o=(r,n=[])=>{for(let i of r.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map((l)=>o({issues:l},[...n,...i.path]));else if(i.code==="invalid_key")o({issues:i.issues},[...n,...i.path]);else if(i.code==="invalid_element")o({issues:i.issues},[...n,...i.path]);else{let l=[...n,...i.path];if(l.length===0)a._errors.push(t(i));else{let s=a,u=0;while(u<l.length){let c=l[u],f=u===l.length-1;if(c==="_errors"){if(f)s._errors.push(t(i));u++;continue}if(!Object.prototype.hasOwnProperty.call(s,c))Object.defineProperty(s,c,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});let d=s[c];if(f)d._errors.push(t(i));s=d,u++}}}};return o(e),a}function Zu(e,t){return{callee:t?.callee??e,Err:t?.Err}}var $u=(e)=>{let t=(a,o,r,n)=>{let i=r?{...r,async:!1}:{async:!1},l=a._zod.run({value:o,issues:[]},i);if(l instanceof Promise)throw new La;if(l.issues.length){let s=new(n?.Err??e)(l.issues.map((u)=>va(u,i,Tt())));throw Up(s,n?.callee??t),s}return l.value};return t};var Gu=(e)=>{let t=async(a,o,r,n)=>{let i=r?{...r,async:!0}:{async:!0},l=a._zod.run({value:o,issues:[]},i);if(l instanceof Promise)l=await l;if(l.issues.length){let s=new(n?.Err??e)(l.issues.map((u)=>va(u,i,Tt())));throw Up(s,n?.callee??t),s}return l.value};return t};var ju=(e)=>(t,a,o)=>{let r=o?{...o,async:!1}:{async:!1},n=t._zod.run({value:a,issues:[]},r);if(n instanceof Promise)throw new La;return n.issues.length?iL(e,n.issues,r):{success:!0,data:n.value}};function iL(e,t,a){let o;return{success:!1,get error(){if(!o)o=new e(t.map((r)=>va(r,a,Tt()))),t=void 0,a=void 0;return o},set error(r){o=r,t=void 0,a=void 0}}}var Vu=(e)=>async(t,a,o)=>{let r=o?{...o,async:!0}:{async:!0},n=t._zod.run({value:a,issues:[]},r);if(n instanceof Promise)n=await n;return n.issues.length?iL(e,n.issues,r):{success:!0,data:n.value}};var UI=Symbol.for("zod.compile.invalid"),HI=Symbol.for("zod.compile.fallback"),Xp=(e,t,a)=>{let o=e._zod.bag.validator;if(o!==void 0){if(o(t)!==UI)return!0;if(o.definite===!0&&a===void 0)return!1}return FI(e,t,a)};function FI(e,t,a){let o=a?{...a,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},r=e._zod.bag.fallbackRun,n;if(r)o[HI]=!0,n=r({value:t,issues:[]},o);else n=e._zod.run({value:t,issues:[]},o);if(n instanceof Promise)throw new La;return n.issues.length===0}var Wp=async(e,t,a)=>{let o=a?{...a,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0},r=e._zod.run({value:t,issues:[]},o);if(r instanceof Promise)r=await r;return r.issues.length===0},lL=(e)=>{let t=$u(e),a=(o,r,n,i)=>{let l=n?{...n,direction:"backward"}:{direction:"backward"};return t(o,r,l,Zu(a,i))};return a};var sL=(e)=>{let t=$u(e),a=(o,r,n,i)=>t(o,r,n,Zu(a,i));return a};var uL=(e)=>{let t=Gu(e),a=async(o,r,n,i)=>{let l=n?{...n,direction:"backward"}:{direction:"backward"};return await t(o,r,l,Zu(a,i))};return a};var cL=(e)=>{let t=Gu(e),a=async(o,r,n,i)=>await t(o,r,n,Zu(a,i));return a};var dL=(e)=>(t,a,o)=>{let r=o?{...o,direction:"backward"}:{direction:"backward"};return ju(e)(t,a,r)};var fL=(e)=>(t,a,o)=>ju(e)(t,a,o);var pL=(e)=>async(t,a,o)=>{let r=o?{...o,direction:"backward"}:{direction:"backward"};return Vu(e)(t,a,r)};var mL=(e)=>async(t,a,o)=>Vu(e)(t,a,o);var hL=/^[cC][0-9a-z]{6,}$/,gL=/^[0-9a-z]+$/,xL=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,bL=/^[0-9a-vA-V]{20}$/,vL=/^[A-Za-z0-9]{27}$/,LL=/^[a-zA-Z0-9_-]{21}$/;function yL(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}var wL=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;var SL=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Yp=(e)=>{if(!e)return/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`)};var CL=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;var ZI="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function kL(){return new RegExp(ZI,"u")}var _L=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,IL=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;var AL=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,zL=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,TL=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,RL=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;var DL=/^https?$/,EL=/^\+[1-9]\d{6,14}$/;var ML="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function $I(e){return new RegExp(`^${e}$`)}var OL=$I(ML);function Kp(e){return typeof e.precision==="number"?e.precision===-1?"(?:[01]\\d|2[0-3]):[0-5]\\d":e.precision===0?"(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d":`(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?"(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?":"(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d(?:\\.\\d+)?)?"}function BL(e){return new RegExp(`^${Kp(e)}$`)}function PL(e){let t=["Z"];if(e.offset)t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");let a=`${Kp({precision:e.precision,seconds:!0})}(?:${t.join("|")})`,o=e.local?`${a}|${Kp({precision:e.precision})}`:a;return new RegExp(`^${ML}T(?:${o})$`)}var qL=/^[\s\S]{0,}$/;var Qp=/^-?\d+$/,xl=/^-?\d+(?:\.\d+)?$/,NL=/^(?:true|false)$/i;var UL=/^undefined$/i;var HL=/^[^A-Z]*$/,FL=/^[^a-z]*$/;var et=S("$ZodCheck",(e,t)=>{var a;e._zod??(e._zod={}),e._zod.def=t,(a=e._zod).onattach??(a.onattach=[])});var Jp=(e)=>{let t=e.value;return!Pv(t)&&t.length!==void 0},Xu={number:"number",bigint:"bigint",object:"date"},em=S("$ZodCheckLessThan",(e,t)=>{et.init(e,t);let a=Xu[typeof t.value];e._zod.check=(o)=>{if(t.inclusive?o.value<=t.value:o.value<t.value)return;o.issues.push({origin:Xu[typeof o.value]??a,code:"too_big",maximum:typeof t.value==="object"?t.value.getTime():t.value,input:o.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),tm=S("$ZodCheckGreaterThan",(e,t)=>{et.init(e,t);let a=Xu[typeof t.value];e._zod.check=(o)=>{if(t.inclusive?o.value>=t.value:o.value>t.value)return;o.issues.push({origin:Xu[typeof o.value]??a,code:"too_small",minimum:typeof t.value==="object"?t.value.getTime():t.value,input:o.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),ZL=S("$ZodCheckMultipleOf",(e,t)=>{et.init(e,t),e._zod.check=(a)=>{if(typeof a.value!==typeof t.value)throw Error("Cannot mix number and bigint in multiple_of check.");if(typeof a.value==="bigint"?t.value!==BigInt(0)&&a.value%t.value===BigInt(0):qv(a.value,t.value)===0)return;a.issues.push({origin:typeof a.value,code:"not_multiple_of",divisor:t.value,input:a.value,inst:e,continue:!t.abort})}}),$L=S("$ZodCheckNumberFormat",(e,t)=>{et.init(e,t),t.format=t.format||"float64";let a=t.format?.includes("int"),o=a?"int":"number",[r,n]=Pu[t.format];e._zod.check=(i)=>{let l=i.value;if(a){if(!Number.isInteger(l)){i.issues.push({expected:o,format:t.format,code:"invalid_type",continue:!1,input:l,inst:e});return}if(!Number.isSafeInteger(l)){if(l>0)i.issues.push({input:l,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:o,inclusive:!0,continue:!t.abort});else i.issues.push({input:l,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:o,inclusive:!0,continue:!t.abort});return}}if(l<r)i.issues.push({origin:"number",input:l,code:"too_small",minimum:r,inclusive:!0,inst:e,continue:!t.abort});if(l>n)i.issues.push({origin:"number",input:l,code:"too_big",maximum:n,inclusive:!0,inst:e,continue:!t.abort})}});var GL=S("$ZodCheckMaxLength",(e,t)=>{var a;et.init(e,t),(a=e._zod.def).when??(a.when=Jp),e._zod.check=(o)=>{let r=o.value,n=r.length;if((typeof r==="string"&&n>t.maximum?Uu(r):n)<=t.maximum)return;let l=Hu(r);o.issues.push({origin:l,code:"too_big",maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),jL=S("$ZodCheckMinLength",(e,t)=>{var a;et.init(e,t),(a=e._zod.def).when??(a.when=Jp),e._zod.check=(o)=>{let r=o.value,n=r.length;if((typeof r==="string"&&n>=t.minimum&&n<t.minimum*2?Uu(r):n)>=t.minimum)return;let l=Hu(r);o.issues.push({origin:l,code:"too_small",minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),VL=S("$ZodCheckLengthEquals",(e,t)=>{var a;et.init(e,t),(a=e._zod.def).when??(a.when=Jp),e._zod.check=(o)=>{let r=o.value,n=r.length,i=typeof r==="string"&&n>=t.length&&n<=t.length*2?Uu(r):n;if(i===t.length)return;let l=Hu(r),s=i>t.length;o.issues.push({origin:l,...s?{code:"too_big",maximum:t.length}:{code:"too_small",minimum:t.length},inclusive:!0,exact:!0,input:o.value,inst:e,continue:!t.abort})}}),vl=S("$ZodCheckStringFormat",(e,t)=>{var a,o;if(et.init(e,t),t.pattern)(a=e._zod).check??(a.check=(r)=>{if(t.pattern.lastIndex=0,t.pattern.test(r.value))return;r.issues.push({origin:"string",code:"invalid_format",format:t.format,input:r.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})});else(o=e._zod).check??(o.check=()=>{})}),XL=S("$ZodCheckRegex",(e,t)=>{vl.init(e,t),e._zod.check=(a)=>{if(t.pattern.lastIndex=0,t.pattern.test(a.value))return;a.issues.push({origin:"string",code:"invalid_format",format:"regex",input:a.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),WL=S("$ZodCheckLowerCase",(e,t)=>{t.pattern??(t.pattern=HL),vl.init(e,t)}),KL=S("$ZodCheckUpperCase",(e,t)=>{t.pattern??(t.pattern=FL),vl.init(e,t)}),YL=S("$ZodCheckIncludes",(e,t)=>{et.init(e,t);let a=Oo(t.includes),o=new RegExp(typeof t.position==="number"?`^.{${t.position},}${a}`:a);t.pattern=o,e._zod.check=(r)=>{if(r.value.includes(t.includes,t.position))return;r.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:t.includes,input:r.value,inst:e,continue:!t.abort})}}),QL=S("$ZodCheckStartsWith",(e,t)=>{et.init(e,t);let a=new RegExp(`^${Oo(t.prefix)}.*`);t.pattern??(t.pattern=a),e._zod.check=(o)=>{if(o.value.startsWith(t.prefix))return;o.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:t.prefix,input:o.value,inst:e,continue:!t.abort})}}),JL=S("$ZodCheckEndsWith",(e,t)=>{et.init(e,t);let a=new RegExp(`.*${Oo(t.suffix)}$`);t.pattern??(t.pattern=a),e._zod.check=(o)=>{if(o.value.endsWith(t.suffix))return;o.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:t.suffix,input:o.value,inst:e,continue:!t.abort})}});var ey=S("$ZodCheckOverwrite",(e,t)=>{et.init(e,t),e._zod.check=(a)=>{a.value=t.tx(a.value)}});class am{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{this.indent-=1}}write(e){if(typeof e==="function"){e(this,{execution:"sync"}),e(this,{execution:"async"});return}let a=e.split(`
`).filter((n)=>n),o=Math.min(...a.map((n)=>n.length-n.trimStart().length)),r=a.map((n)=>n.slice(o)).map((n)=>" ".repeat(this.indent*2)+n);for(let n of r)this.content.push(n)}compile(){let e=Function,t=this?.content??[""];return new e(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}var ay={major:4,minor:6,patch:7};var xe=S("$ZodType",(e,t)=>{var a;e??(e={}),e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=ay;let o=e._zod.def.checks,r=e._zod.traits.has("$ZodCheck")?[e,...o??[]]:o?.length?[...o]:[];for(let n of r)for(let i of n._zod.onattach)i(e);if(r.length===0)(a=e._zod).deferred??(a.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let n=(l,s,u)=>{if(l.memo)return l;let c=ba(l),f;for(let d of s){if(d._zod.def.when){if(Xv(l))continue;if(!d._zod.def.when(l))continue}else if(c)continue;let p=l.issues.length,h=d._zod.check(l);if(h instanceof Promise&&u?.async===!1)throw new La;if(f||h instanceof Promise)f=(f??Promise.resolve()).then(async()=>{if(await h,l.issues.length===p)return;if(Nu(l.issues,p,e),!c)c=ba(l,p)});else{if(l.issues.length===p)continue;if(Nu(l.issues,p,e),!c)c=ba(l,p)}}if(f)return f.then(()=>l);return l},i=(l,s,u)=>{if(ba(l))return l.aborted=!0,l;let c=n(s,r,u);if(c instanceof Promise){if(u.async===!1)throw new La;return c.then((f)=>e._zod.parse(f,u))}return e._zod.parse(c,u)};e._zod.run=(l,s)=>{if(s.skipChecks)return e._zod.parse(l,s);if(s.direction==="backward"){let c=e._zod.parse({value:l.value,issues:[]},{...s,skipChecks:!0});if(c instanceof Promise)return c.then((f)=>i(f,l,s));return i(c,l,s)}let u=e._zod.parse(l,s);if(u instanceof Promise){if(s.async===!1)throw new La;return u.then((c)=>n(c,r,s))}return n(u,r,s)}}},{get "~standard"(){return Fu(this,"~standard",rm(this))},set "~standard"(e){Ka(this,"~standard",e)}}),py=(e,t)=>e.issues.length?{issues:e.issues.map((a)=>va(a,t,Tt()))}:{value:e.value};async function GI(e,t){let a={async:!0};return py(await e._zod.run({value:t,issues:[]},a),a)}function rm(e){return{validate:(t)=>{let a={async:!1};try{let o=e._zod.run({value:t,issues:[]},a);if(!(o instanceof Promise))return py(o,a)}catch(o){}return GI(e,t)},vendor:"zod",version:1}}var Qu=S("$ZodString",(e,t)=>{xe.init(e,t),e._zod.pattern=t.pattern??qL,e._zod.parse=(a,o)=>{if(t.coerce)try{a.value=String(a.value)}catch(r){}if(typeof a.value==="string")return a;return a.issues.push({expected:"string",code:"invalid_type",input:a.value,inst:e}),a}}),be=S("$ZodStringFormat",(e,t)=>{vl.init(e,t),Qu.init(e,t)}),my=S("$ZodGUID",(e,t)=>{t.pattern??(t.pattern=SL),be.init(e,t)}),hy=S("$ZodUUID",(e,t)=>{if(t.version){let o={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(o===void 0)throw Error(`Invalid UUID version: "${t.version}"`);t.pattern??(t.pattern=Yp(o))}else t.pattern??(t.pattern=Yp());be.init(e,t)}),gy=S("$ZodEmail",(e,t)=>{t.pattern??(t.pattern=CL),be.init(e,t)}),xy=1,Ku=2;function by(e){try{if(typeof URL<"u"&&typeof URL.canParse==="function")return URL.canParse(e);return new URL(e),!0}catch{return!1}}function jI(e,t){if(!("normalize"in t)&&!("hostname"in t)&&!("protocol"in t))return by(e)||Ku;return VI(e,t)}function VI(e,t){if(!t.normalize&&t.protocol?.source===DL.source&&!/^https?:\/\//i.test(e))return xy;try{if(typeof URL<"u"){let a=URL;if(typeof a.parse==="function")return a.parse(e)??Ku}return new URL(e)}catch{return Ku}}var XI=/[\t\n\r]/g;function oy(e){return e.replace(XI,"")}function WI(e,t){return t.lastIndex=0,t.test(e.hostname)}function KI(e,t){return t.lastIndex=0,t.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}var vy=S("$ZodURL",(e,t)=>{be.init(e,t),e._zod.check=(a)=>{try{let o=a.value.trim(),r=jI(o,t);if(r===xy){a.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:a.value,inst:e,continue:!t.abort});return}if(r===Ku){a.issues.push({code:"invalid_format",format:"url",input:a.value,inst:e,continue:!t.abort});return}if(r===!0){a.value=oy(o);return}if(t.hostname&&!WI(r,t.hostname))a.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:t.hostname.source,input:a.value,inst:e,continue:!t.abort});if(t.protocol&&!KI(r,t.protocol))a.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:t.protocol.source,input:a.value,inst:e,continue:!t.abort});a.value=t.normalize?r.href:oy(o);return}catch(o){a.issues.push({code:"invalid_format",format:"url",input:a.value,inst:e,continue:!t.abort})}}}),Ly=S("$ZodEmoji",(e,t)=>{t.pattern??(t.pattern=kL()),be.init(e,t)}),yy=S("$ZodNanoID",(e,t)=>{if(t.length!==void 0&&(!Number.isInteger(t.length)||t.length<1))throw Error(`Invalid nanoid length: ${t.length}`);t.pattern??(t.pattern=t.length===void 0?LL:yL(t.length)),be.init(e,t)}),wy=S("$ZodCUID",(e,t)=>{t.pattern??(t.pattern=hL),be.init(e,t)}),Sy=S("$ZodCUID2",(e,t)=>{t.pattern??(t.pattern=gL),be.init(e,t)}),Cy=S("$ZodULID",(e,t)=>{t.pattern??(t.pattern=xL),be.init(e,t)}),ky=S("$ZodXID",(e,t)=>{t.pattern??(t.pattern=bL),be.init(e,t)}),_y=S("$ZodKSUID",(e,t)=>{t.pattern??(t.pattern=vL),be.init(e,t)}),Iy=S("$ZodISODateTime",(e,t)=>{t.pattern??(t.pattern=PL(t)),be.init(e,t)}),Ay=S("$ZodISODate",(e,t)=>{t.pattern??(t.pattern=OL),be.init(e,t)}),zy=S("$ZodISOTime",(e,t)=>{t.pattern??(t.pattern=BL(t)),be.init(e,t)}),Ty=S("$ZodISODuration",(e,t)=>{t.pattern??(t.pattern=wL),be.init(e,t)}),Ry=S("$ZodIPv4",(e,t)=>{t.pattern??(t.pattern=_L),be.init(e,t)}),YI=/^[0-9a-fA-F:.]+$/;function Dy(e){if(!YI.test(e))return!1;return by(`http://[${e}]`)}var Ey=S("$ZodIPv6",(e,t)=>{t.pattern??(t.pattern=IL),be.init(e,t),e._zod.check=(a)=>{if(!Dy(a.value))a.issues.push({code:"invalid_format",format:"ipv6",input:a.value,inst:e,continue:!t.abort})}});var My=S("$ZodCIDRv4",(e,t)=>{t.pattern??(t.pattern=AL),be.init(e,t)});function QI(e){let t=e.split("/");if(t.length!==2)return!1;let[a,o]=t;if(!o)return!1;let r=Number(o);if(`${r}`!==o)return!1;if(r<0||r>128)return!1;return Dy(a)}var Oy=S("$ZodCIDRv6",(e,t)=>{t.pattern??(t.pattern=zL),be.init(e,t),e._zod.check=(a)=>{if(!QI(a.value))a.issues.push({code:"invalid_format",format:"cidrv6",input:a.value,inst:e,continue:!t.abort})}});function By(e){if(e==="")return!0;if(/\s/.test(e))return!1;if(e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}var nm=/^[0-9a-zA-Z+/]*={0,2}$/,Py=S("$ZodBase64",(e,t)=>{t.pattern??(t.pattern=nm),be.init(e,t),e._zod.check=(a)=>{if(By(a.value))return;a.issues.push({code:"invalid_format",format:"base64",input:a.value,inst:e,continue:!t.abort})}}),Ju=/^[A-Za-z0-9_-]*$/;function JI(e){if(!Ju.test(e))return!1;let t=e.replace(/[-_]/g,(o)=>o==="-"?"+":"/"),a=t.padEnd(Math.ceil(t.length/4)*4,"=");return By(a)}var qy=S("$ZodBase64URL",(e,t)=>{t.pattern??(t.pattern=Ju),be.init(e,t),e._zod.check=(a)=>{if(JI(a.value))return;a.issues.push({code:"invalid_format",format:"base64url",input:a.value,inst:e,continue:!t.abort})}}),Ny=S("$ZodE164",(e,t)=>{t.pattern??(t.pattern=EL),be.init(e,t)});function eA(e,t=null){try{let a=e.split(".");if(a.length!==3)return!1;let[o]=a;if(!o)return!1;let r=JSON.parse(atob(o));if("typ"in r&&r?.typ!=="JWT")return!1;if(!r.alg)return!1;if(t&&(!("alg"in r)||r.alg!==t))return!1;return!0}catch{return!1}}var Uy=S("$ZodJWT",(e,t)=>{be.init(e,t),e._zod.check=(a)=>{if(eA(a.value,t.alg))return;a.issues.push({code:"invalid_format",format:"jwt",input:a.value,inst:e,continue:!t.abort})}});var im=S("$ZodNumber",(e,t)=>{xe.init(e,t),e._zod.pattern=xl,e._zod.parse=(a,o)=>{if(t.coerce)try{a.value=Number(a.value)}catch(i){}let r=a.value;if(typeof r==="number"&&!Number.isNaN(r)&&Number.isFinite(r))return a;let n=typeof r==="number"?Number.isNaN(r)?"NaN":!Number.isFinite(r)?String(r):void 0:void 0;return a.issues.push({expected:"number",code:"invalid_type",input:r,inst:e,...n?{received:n}:{}}),a}}),Hy=S("$ZodNumberFormat",(e,t)=>{$L.init(e,t),im.init(e,t)}),Fy=S("$ZodBoolean",(e,t)=>{xe.init(e,t),e._zod.pattern=NL,e._zod.parse=(a,o)=>{if(t.coerce)try{a.value=Boolean(a.value)}catch(n){}let r=a.value;if(typeof r==="boolean")return a;return a.issues.push({expected:"boolean",code:"invalid_type",input:r,inst:e}),a}});var Zy=S("$ZodUndefined",(e,t)=>{xe.init(e,t),e._zod.pattern=UL,e._zod.values=new Set([void 0]),e._zod.parse=(a,o)=>{let r=a.value;if(typeof r>"u")return a;return a.issues.push({expected:"undefined",code:"invalid_type",input:r,inst:e}),a}});var $y=S("$ZodUnknown",(e,t)=>{xe.init(e,t),e._zod.parse=(a)=>a}),Gy=S("$ZodNever",(e,t)=>{xe.init(e,t),e._zod.parse=(a,o)=>(a.issues.push({expected:"never",code:"invalid_type",input:a.value,inst:e}),a)});function tA(e,t){let a=$p(e._zod.def.checks);if(!a.length)return;let o=Math.min(...a.map((n)=>n[0])),r=e._zod.parse;e._zod.parse=(n,i)=>{let l=t(n.value);if(l>o&&!i?.skipChecks&&i?.direction!=="backward"){for(let[s,u]of $p(e._zod.def.checks))if(l>s&&u._zod.def.when(n)){let c=n.issues.length;return u._zod.check(n),n.issues[c].continue=!1,Nu(n.issues,c,e),n}}return r(n,i)}}var aA=(e)=>Array.isArray(e)?e.length:-1;function ry(e,t,a){if(e.issues.length)t.issues.push(...Bo(a,e.issues));t.value[a]=e.value}var jy=S("$ZodArray",(e,t)=>{xe.init(e,t);let a=xt.memoizer;a?.attach(e),e._zod.parse=(o,r)=>{let n=o.value;if(!Array.isArray(n))return o.issues.push({expected:"array",code:"invalid_type",input:n,inst:e}),o;o.value=a?a.alloc(e,o,Array(n.length),r):Array(n.length);let i=[],l=r?.abortEarly;for(let s=0;s<n.length;s++){let u=n[s],c=t.element._zod.run({value:u,issues:[]},r);if(c instanceof Promise)i.push(c.then((f)=>ry(f,o,s)));else if(ry(c,o,s),l&&c.issues.length!==0&&ba(c))break}if(i.length)return Promise.all(i).then(()=>o);return o},tA(e,aA)});function Yu(e,t,a,o,r,n){let i=a in o,l=n==="optional";if(!i&&l&&r==="optional")return;if(e.issues.length){if(r!==void 0&&l&&!i)return;t.issues.push(...Bo(a,e.issues))}if(!i&&r===void 0){if(!e.issues.length)t.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[a]});return}if(e.value===void 0){if(i||r==="defaulted"&&!l)t.value[a]=void 0}else t.value[a]=e.value}var oA=[];function Vy(e){let t=Object.keys(e.shape),a=Object.getOwnPropertySymbols(e.shape),o=a.length?a:oA,r=o.length?[...t,...o]:t;for(let i of r)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw Error(`Invalid element at key "${String(i)}": expected a Zod schema`);let n=Gv(e.shape);return{...e,allKeys:r,symbolKeys:o,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(n)}}function Xy(e,t,a,o,r,n,i){let l=[],s=r.keySet,u=r.catchall._zod,c=u.def.type,{optin:f,optout:d}=u,p=0;for(let h in t){if(i&&a.issues.length!==p){if(ba(a,p))break;p=a.issues.length}if(s.has(h))continue;if(h==="__proto__"){if(c==="never")l.push(h);continue}if(c==="never"){l.push(h);continue}let x=u.run({value:t[h],issues:[]},o);if(x instanceof Promise)e.push(x.then((y)=>Yu(y,a,h,t,f,d)));else Yu(x,a,h,t,f,d)}if(l.length)a.issues.push({code:"unrecognized_keys",keys:l,input:t,inst:n,continue:!0});if(!e.length)return a;return Promise.all(e).then(()=>a)}var rA=S("$ZodObject",(e,t)=>{xe.init(e,t);let a=Object.getOwnPropertyDescriptor(t,"shape"),o=a?.get?a.get.raw:t.shape??{};if(o){let u=()=>{let c={...o};return Object.defineProperty(t,"shape",{value:c}),u.raw=c,c};u.raw=o,Object.defineProperty(t,"shape",{get:u})}let r=ml(()=>Vy(t));Q(e,"propValues",(u)=>{let c=u.def.shape,f={};for(let d in c){let p=c[d]._zod;if(p.values){if(!Object.prototype.hasOwnProperty.call(f,d))Xt(f,d,new Set);for(let h of p.values)f[d].add(h);if(p.optin!==void 0)f[d].add(void 0)}}return f});let n=Nn,i=t.catchall,l,s=xt.memoizer;s?.attach(e),e._zod.parse=(u,c)=>{l??(l=r.value);let f=u.value;if(!n(f))return u.issues.push({expected:"object",code:"invalid_type",input:f,inst:e}),u;u.value=s?s.alloc(e,u,{},c):{};let d=[],p=l.shape,h=c?.abortEarly,x=u.issues.length;for(let y of l.allKeys){if(h&&u.issues.length!==x){if(ba(u,x))break;x=u.issues.length}if(y==="__proto__")continue;let g=p[y],m=g._zod.optin,b=g._zod.optout,v=g._zod.run({value:f[y],issues:[]},c);if(v instanceof Promise)d.push(v.then((k)=>Yu(k,u,y,f,m,b)));else Yu(v,u,y,f,m,b)}if(!i)return d.length?Promise.all(d).then(()=>u):u;return Xy(d,f,u,c,r.value,e,h===!0)}}),Wy=S("$ZodObjectJIT",(e,t)=>{rA.init(e,t);let a=e._zod.parse,o=ml(()=>Vy(t)),r=xt.memoizer,n=(p)=>{let h=o.value,x=h.symbolKeys,y=new am(["payload","ctx"],{shape:p,inst:e,memo:r,syms:x}),g=(k)=>`shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`,m=(k,I)=>`
          let ${k}_ab = false;
          for (let i = 0; i < ${k}.issues.length; i++) {
            const iss = ${k}.issues[i];
            iss.path = iss.path ? [${I}, ...iss.path] : [${I}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${k}_ab = true;
          }
          if (${k}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;y.write("const input = payload.value;");let b=Object.create(null),v=0;for(let k of h.allKeys)b[k]=`key_${v++}`;y.write(r?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(let k of h.allKeys){if(k==="__proto__")continue;let I=b[k],_=typeof k==="symbol"?`syms[${x.indexOf(k)}]`:Hv(k),z=`${_} in input`,O=p[k],B=O?._zod?.optin,ae=B!==void 0,we=O?._zod?.optout==="optional";if(y.write(`const ${I} = ${g(_)};`),ae&&we){let nt=B==="optional"?`${I}_present`:`${I}.value !== undefined || ${I}_present`;y.write(`
        const ${I}_present = ${z};
        if (!${I}.issues.length || ${I}_present) {
          if (${I}.issues.length) {${m(I,_)}
          }

          if (${nt}) {
            newResult[${_}] = ${I}.value;
          }
        }

      `)}else if(!ae)y.write(`
        const ${I}_present = ${z};
        if (${I}.issues.length) {${m(I,_)}
        }
        if (!${I}_present && !${I}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${_}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${I}_present) {
          newResult[${_}] = ${I}.value;
        }

      `);else if(y.write(`
        if (${I}.issues.length) {${m(I,_)}
        }
      `),B==="defaulted")y.write(`newResult[${_}] = ${I}.value;`);else y.write(`
        if (${I}.value !== undefined || ${z}) {
          newResult[${_}] = ${I}.value;
        }
      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()},i,l=Nn,s=!xt.jitless,c=s&&Zv.value,f=t.catchall,d;e._zod.parse=(p,h)=>{d??(d=o.value);let x=p.value;if(!l(x))return p.issues.push({expected:"object",code:"invalid_type",input:x,inst:e}),p;if(s&&c&&h?.async===!1&&h.jitless!==!0){if(!i)i=n(t.shape);if(p=i(p,h),!f)return p;return Xy([],x,p,h,d,e,h?.abortEarly===!0)}return a(p,h)}});function ny(e,t,a,o){for(let n of e)if(n.issues.length===0)return t.value=n.value,t;let r=e.filter((n)=>!ba(n));if(r.length===1)return t.value=r[0].value,r[0];return t.issues.push({code:"invalid_union",input:t.value,inst:a,errors:e.map((n)=>n.issues.map((i)=>va(i,o,Tt())))}),t}var lm=S("$ZodUnion",(e,t)=>{xe.init(e,t),Q(e,"optin",(o)=>o.def.options.some((r)=>r._zod.optin==="defaulted")?"defaulted":o.def.options.some((r)=>r._zod.optin!==void 0)?"optional":void 0),Q(e,"optout",(o)=>o.def.options.some((r)=>r._zod.optout==="optional")?"optional":void 0),Q(e,"values",(o)=>{if(o.def.options.every((r)=>r._zod.values))return new Set(o.def.options.flatMap((r)=>Array.from(r._zod.values)));return}),Q(e,"pattern",(o)=>{if(o.def.options.every((r)=>r._zod.pattern)){let r=o.def.options.map((n)=>n._zod.pattern);return new RegExp(`^(${r.map((n)=>Bu(n.source)).join("|")})$`)}return});let a=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(o,r)=>{if(a)return a(o,r);let n=!1,i=[];for(let l of t.options){let s=l._zod.run({value:o.value,issues:[]},r);if(s instanceof Promise)i.push(s),n=!0;else{if(s.issues.length===0)return s;i.push(s)}}if(!n)return ny(i,o,e,r);return Promise.all(i).then((l)=>ny(l,o,e,r))}});function nA(e){let t=new Map;for(let a of e.options){let o=a._zod.propValues?.[e.discriminator];if(!o||o.size===0)throw Error(`Invalid discriminated union option at index "${e.options.indexOf(a)}"`);for(let r of o)if(t.has(r)){if(r!==void 0)throw Error(`Duplicate discriminator value "${String(r)}"`);t.set(r,null)}else t.set(r,a)}return t}var Ky=S("$ZodDiscriminatedUnion",(e,t)=>{t.inclusive=!1,lm.init(e,t);let a=e._zod.parse;Q(e,"propValues",(r)=>{let n={},i=0;for(let l of r.def.options){let s=l._zod.propValues;if(!s||Object.keys(s).length===0)throw Error(`Invalid discriminated union option at index "${r.def.options.indexOf(l)}"`);if(s[r.def.discriminator]?.has(void 0))i++;for(let[u,c]of Object.entries(s)){if(!Object.prototype.hasOwnProperty.call(n,u))Xt(n,u,new Set);for(let f of c)n[u].add(f)}}if(!r.def.unionFallback&&i>1)n[r.def.discriminator]?.delete(void 0);return n}),t.options.forEach((r,n)=>{let i=hl(r._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,t.discriminator))throw Error(`Invalid discriminated union option at index "${n}"`)});let o=ml(()=>nA(t));e._zod.parse=(r,n)=>{let i=r.value;if(!Nn(i))return r.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),r;let l=i?.[t.discriminator],s=o.value.get(l);if(s&&(l!==void 0||n.direction!=="backward"))return s._zod.run(r,n);if(t.unionFallback||n.direction==="backward")return a(r,n);return r.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:t.discriminator,options:Array.from(o.value.keys()).filter((u)=>o.value.get(u)!==null),input:i,path:[t.discriminator],inst:e}),r}}),Yy=S("$ZodIntersection",(e,t)=>{xe.init(e,t),e._zod.parse=(a,o)=>{let r=a.value,n=t.left._zod.run({value:r,issues:[]},o),i=t.right._zod.run({value:r,issues:[]},o);if(n instanceof Promise||i instanceof Promise)return Promise.all([n,i]).then(([s,u])=>iy(a,s,u));return iy(a,n,i)}});function om(e,t){if(e===t)return{valid:!0,data:e};if(e instanceof Date&&t instanceof Date&&+e===+t)return{valid:!0,data:e};if(_r(e)&&_r(t)){let a=Object.keys(t),o=Object.keys(e).filter((n)=>a.indexOf(n)!==-1),r={...e,...t};if(Object.prototype.hasOwnProperty.call(r,"__proto__"))delete r.__proto__;for(let n of o){if(n==="__proto__")continue;let i=om(e[n],t[n]);if(!i.valid)return{valid:!1,mergeErrorPath:[n,...i.mergeErrorPath]};r[n]=i.data}return{valid:!0,data:r}}if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};let a=[];for(let o=0;o<e.length;o++){let r=e[o],n=t[o],i=om(r,n);if(!i.valid)return{valid:!1,mergeErrorPath:[o,...i.mergeErrorPath]};a.push(i.data)}return{valid:!0,data:a}}return{valid:!1,mergeErrorPath:[]}}function iy(e,t,a){let o=new Map,r,n=new Map,i=(u,c)=>{let f;if(u.code==="unrecognized_keys"&&!u.path?.length)r??(r=u),f=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){let d=String(u.path[0]);if(!n.has(d))n.set(d,u);f=[d]}else return!1;for(let d of f){if(!o.has(d))o.set(d,{});o.get(d)[c]=!0}return!0};for(let u of t.issues)if(!i(u,"l"))e.issues.push(u);for(let u of a.issues)if(!i(u,"r"))e.issues.push(u);let l=[...o].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(l.length){let u=r?l.filter((c)=>r.keys.includes(c)):[];if(u.length)e.issues.push({...r,keys:u});for(let c of l)if(!u.includes(c)&&n.has(c))e.issues.push(n.get(c))}let s=om(t.value,a.value);if(!s.valid){if(ba(e))return e;throw Error(`Unmergable intersection. Error path: ${JSON.stringify(s.mergeErrorPath)}`)}return e.value=s.data,e}var Qy=S("$ZodRecord",(e,t)=>{xe.init(e,t);let a=xt.memoizer;a?.attach(e),e._zod.parse=(o,r)=>{let n=o.value;if(!_r(n))return o.issues.push({expected:"record",code:"invalid_type",input:n,inst:e}),o;let i=[],l=t.keyType._zod.values;if(l&&!t.partial){o.value=a?a.alloc(e,o,{},r):{};let s=new Set;for(let c of l)if(typeof c==="string"||typeof c==="number"||typeof c==="symbol"){if(s.add(typeof c==="number"?c.toString():c),c==="__proto__")continue;let f=t.keyType._zod.run({value:c,issues:[]},r);if(f instanceof Promise)throw Error("Async schemas not supported in object keys currently");if(f.issues.length){o.issues.push({code:"invalid_key",origin:"record",issues:f.issues.map((h)=>va(h,r,Tt())),input:c,path:[c],inst:e});continue}let d=f.value;if(d==="__proto__")continue;let p=t.valueType._zod.run({value:n[c],issues:[]},r);if(p instanceof Promise)i.push(p.then((h)=>{if(h.issues.length)o.issues.push(...Bo(c,h.issues));o.value[d]=h.value}));else{if(p.issues.length)o.issues.push(...Bo(c,p.issues));o.value[d]=p.value}}let u;for(let c in n)if(!s.has(c))if(t.mode==="loose"){if(c==="__proto__")continue;o.value[c]=n[c]}else u=u??[],u.push(c);if(u&&u.length>0)o.issues.push({code:"unrecognized_keys",input:n,inst:e,keys:u,continue:!0})}else{o.value=a?a.alloc(e,o,{},r):{};let s;for(let u of Reflect.ownKeys(n)){if(u==="__proto__")continue;if(!Object.prototype.propertyIsEnumerable.call(n,u))continue;let c=t.keyType._zod.run({value:u,issues:[]},r);if(c instanceof Promise)throw Error("Async schemas not supported in object keys currently");if(typeof u==="string"&&xl.test(u)&&c.issues.length){let h=t.keyType._zod.run({value:Number(u),issues:[]},r);if(h instanceof Promise)throw Error("Async schemas not supported in object keys currently");if(h.issues.length===0)c=h}if(c.issues.length){if(t.mode==="loose")o.value[u]=n[u];else if(l)s=s??[],s.push(u);else o.issues.push({code:"invalid_key",origin:"record",issues:c.issues.map((h)=>va(h,r,Tt())),input:u,path:[u],inst:e});continue}let d=c.value;if(d==="__proto__")continue;let p=t.valueType._zod.run({value:n[u],issues:[]},r);if(p instanceof Promise)i.push(p.then((h)=>{if(h.issues.length)o.issues.push(...Bo(u,h.issues));o.value[d]=h.value}));else{if(p.issues.length)o.issues.push(...Bo(u,p.issues));o.value[d]=p.value}}if(s&&s.length>0)o.issues.push({code:"unrecognized_keys",input:n,inst:e,keys:s,continue:!0})}if(i.length)return Promise.all(i).then(()=>o);return o}});var Jy=S("$ZodEnum",(e,t)=>{xe.init(e,t);let a=fl(t.entries),o=new Set(a);e._zod.values=o,Q(e,"pattern",(r)=>{let n=fl(r.def.entries).filter((i)=>$v.has(typeof i));return new RegExp(n.length?`^(${n.map((i)=>Oo(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,n)=>{let i=r.value;if(o.has(i))return r;return r.issues.push({code:"invalid_value",values:a,input:i,inst:e}),r}}),ew=S("$ZodLiteral",(e,t)=>{xe.init(e,t);let a=new Set(t.values);e._zod.values=a,Q(e,"pattern",(o)=>{let r=o.def.values;return new RegExp(r.length?`^(${r.map((n)=>typeof n==="string"?Oo(n):n?Oo(n.toString()):String(n)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,r)=>{let n=o.value;if(a.has(n))return o;return o.issues.push({code:"invalid_value",values:t.values,input:n,inst:e}),o}});var tw=S("$ZodTransform",(e,t)=>{xe.init(e,t),e._zod.optin="optional",xt.memoizer?.guard(e),e._zod.parse=(a,o)=>{if(o.direction==="backward")throw new gl(e.constructor.name);let r=t.transform(a.value,a);if(o.async)return(r instanceof Promise?r:Promise.resolve(r)).then((i)=>(a.value=i,a));if(r instanceof Promise)throw new La;return a.value=r,a}});function ly(e,t){return e.value=t.issues.length?void 0:t.value,e}var sm=S("$ZodOptional",(e,t)=>{xe.init(e,t),Q(e,"optin",(a)=>a.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",Q(e,"values",(a)=>{let o=a.def.innerType._zod.values;return o?new Set([...o,void 0]):void 0}),Q(e,"pattern",(a)=>{let o=a.def.innerType._zod.pattern;return o?new RegExp(`^(${Bu(o.source)})?$`):void 0}),e._zod.parse=(a,o)=>{if(a.value===void 0){if(t.innerType._zod.optin!=="defaulted")return a;let r=t.innerType._zod.run({value:a.value,issues:[]},o);if(r instanceof Promise)return r.then((n)=>ly(a,n));return ly(a,r)}return t.innerType._zod.run(a,o)}}),aw=S("$ZodExactOptional",(e,t)=>{sm.init(e,t),Q(e,"values",(a)=>a.def.innerType._zod.values),Q(e,"pattern",(a)=>a.def.innerType._zod.pattern),e._zod.parse=(a,o)=>t.innerType._zod.run(a,o)}),ow=S("$ZodNullable",(e,t)=>{xe.init(e,t),Q(e,"optin",(a)=>a.def.innerType._zod.optin),Q(e,"optout",(a)=>a.def.innerType._zod.optout),Q(e,"pattern",(a)=>{let o=a.def.innerType._zod.pattern;return o?new RegExp(`^(${Bu(o.source)}|null)$`):void 0}),Q(e,"values",(a)=>a.def.innerType._zod.values?new Set([...a.def.innerType._zod.values,null]):void 0),e._zod.parse=(a,o)=>{if(a.value===null)return a;return t.innerType._zod.run(a,o)}}),rw=S("$ZodDefault",(e,t)=>{xe.init(e,t),e._zod.optin="defaulted",Q(e,"values",(a)=>a.def.innerType._zod.values),e._zod.parse=(a,o)=>{if(o.direction==="backward")return t.innerType._zod.run(a,o);if(a.value===void 0)return a.value=t.defaultValue,a;let r=t.innerType._zod.run(a,o);if(r instanceof Promise)return r.then((n)=>sy(n,t));return sy(r,t)}});function sy(e,t){if(e.value===void 0)e.value=t.defaultValue;return e}var nw=S("$ZodPrefault",(e,t)=>{xe.init(e,t),e._zod.optin="defaulted",Q(e,"values",(a)=>a.def.innerType._zod.values),e._zod.parse=(a,o)=>{if(o.direction==="backward")return t.innerType._zod.run(a,o);if(a.value===void 0)a.value=t.defaultValue;return t.innerType._zod.run(a,o)}}),iw=S("$ZodNonOptional",(e,t)=>{xe.init(e,t),Q(e,"values",(a)=>{let o=a.def.innerType._zod.values;return o?new Set([...o].filter((r)=>r!==void 0)):void 0}),e._zod.parse=(a,o)=>{let r=t.innerType._zod.run(a,o);if(r instanceof Promise)return r.then((n)=>uy(n,e));return uy(r,e)}});function uy(e,t){if(!e.issues.length&&e.value===void 0)e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:t});return e}function cy(e,t,a,o){if(!t.issues.length){if(e.value=t.value,t.memo)e.memo=!0;return e}return e.value=a.catchValue({...t,value:e.value,error:{issues:t.issues.map((r)=>va(r,o,Tt()))},input:e.value}),e}var lw=S("$ZodCatch",(e,t)=>{xe.init(e,t),Q(e,"optin",(a)=>a.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),Q(e,"optout",(a)=>a.def.innerType._zod.optout),Q(e,"values",(a)=>a.def.innerType._zod.values),e._zod.parse=(a,o)=>{if(o.direction==="backward")return t.innerType._zod.run(a,o);let r=t.innerType._zod.run({value:a.value,issues:[]},o);if(r instanceof Promise)return r.then((n)=>cy(a,n,t,o));return cy(a,r,t,o)}});var sw=S("$ZodPipe",(e,t)=>{xe.init(e,t),Q(e,"values",(a)=>a.def.in._zod.values),Q(e,"optin",(a)=>a.def.in._zod.optin),Q(e,"optout",(a)=>a.def.out._zod.optout),Q(e,"propValues",(a)=>a.def.in._zod.propValues),e._zod.parse=(a,o)=>{if(o.direction==="backward"){let n=t.out._zod.run(a,o);if(n instanceof Promise)return n.then((i)=>Wu(i,t.in,o));return Wu(n,t.in,o)}let r=t.in._zod.run(a,o);if(r instanceof Promise)return r.then((n)=>Wu(n,t.out,o));return Wu(r,t.out,o)}});function Wu(e,t,a){if(e.issues.some((o)=>o.code!=="unrecognized_keys"))return e.aborted=!0,e;return t._zod.run({value:e.value,issues:e.issues},a)}var uw=S("$ZodReadonly",(e,t)=>{xe.init(e,t),Q(e,"propValues",(a)=>a.def.innerType._zod.propValues),Q(e,"values",(a)=>a.def.innerType._zod.values),Q(e,"optin",(a)=>a.def.innerType?._zod?.optin),Q(e,"optout",(a)=>a.def.innerType?._zod?.optout),e._zod.parse=(a,o)=>{if(o.direction==="backward")return t.innerType._zod.run(a,o);let r=t.innerType._zod.run(a,o);if(r instanceof Promise)return r.then(dy);return dy(r)}});function dy(e){if(!e.memo)e.value=Object.freeze(e.value);return e}var cw=S("$ZodCustom",(e,t)=>{et.init(e,t),xe.init(e,t),e._zod.parse=(a,o)=>a,e._zod.check=(a)=>{let o=a.value,r=t.fn(o);if(r instanceof Promise)return r.then((n)=>fy(n,a,o,e));fy(r,a,o,e);return}});function fy(e,t,a,o){if(!e){let r={code:"custom",input:a,inst:o,path:[...o._zod.def.path??[]],continue:!o._zod.def.abort};if(o._zod.def.params)r.params=o._zod.def.params;t.issues.push(Ir(r))}}class fw extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform");this.name="ZodCyclicError"}}var cm="~memo",dw=[];function pw(e){return e!==null&&typeof e==="object"}function um(e){return e.map((t)=>t.path?{...t,path:t.path.slice()}:{...t})}var mw=new WeakMap,Ll=0,ac=1,yl=2;function oc(e,t,a){let o=mw.get(e);if(o!==void 0)return o?yl:Ll;if(t.has(e))return yl;t.add(e);let r=Ll,n=(c)=>{if(r!==yl&&c?._zod){let f=oc(c,t,a);if(f>r)r=f}},i=(c,f)=>{let d=Ll;for(let p of Reflect.ownKeys(c)){let h=Object.getOwnPropertyDescriptor(c,p);if(f&&!h.enumerable)continue;let x=h.get?ac:h.value?._zod?oc(h.value,t,a):Ll;if(x>d)d=x}return d},l=(c)=>{if(c>r)r=c},s=e._zod.def,u=s.type;switch(u){case"object":{let c=hl(s);l(c?i(c,!0):ac),n(s.catchall);break}case"array":n(s.element);break;case"tuple":for(let c of s.items)n(c);n(s.rest);break;case"record":case"map":n(s.keyType),n(s.valueType);break;case"set":n(s.valueType);break;case"union":for(let c of s.options)n(c);break;case"intersection":n(s.left),n(s.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":n(s.innerType);break;case"pipe":n(s.in),n(s.out);break;case"function":n(s.input),n(s.output);break;case"lazy":{let c=s._cachedInner??(a?e._zod.innerType:void 0);l(c?oc(c,t,!1):ac);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(let c in s){let f=Object.getOwnPropertyDescriptor(s,c);if(!f||f.get)continue;let d=f.value;if(!d||typeof d!=="object")continue;if(d._zod)n(d);else if(Array.isArray(d))for(let p of d)n(p)}}return t.delete(e),iA(e,r)}function iA(e,t){if(t!==ac)mw.set(e,t===yl);return t}function lA(e,t){let a=e.buckets.get(t);if(!a)a=new WeakMap,e.buckets.set(t,a);return a}var ec,tc=[],sA={alloc(e,t,a){let o=ec;if(!o)return a;ec=void 0;let r={value:a,issues:null};return o.set(t.value,r),tc.push(r),a},guard(e){var t;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let a=e._zod.parse,o=(r,n)=>{if(n.direction!=="backward"&&uA(n,r.value))throw new fw;return a(r,n)};if(e._zod.parse=o,e._zod.run===a)e._zod.run=o})},attach(e){var t;let a,o=!1,r,n;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let i=e._zod.parse,l=(s,u)=>{if(a===void 0){let g=oc(e,new Set,!1);if(g===Ll){if(e._zod.parse=i,e._zod.run===l)e._zod.run=i;return i(s,u)}if(g===yl||o)a=!0;else o=!0}let c=s.value;if(!pw(c))return i(s,u);let f=u[cm];if(!f)f={buckets:new WeakMap,backEdges:void 0},u[cm]=f;let d;if(r===u)d=n;else d=lA(f,e),r=u,n=d;let p=d.get(c);if(p){if(s.value=p.value,p.issues){if(p.issues.length)s.issues.push(...um(p.issues))}else s.memo=!0,f.backEdges??(f.backEdges=new WeakSet),f.backEdges.add(p.value);return s}ec=d;let h=tc.length,x=i(s,u);ec=void 0;let y=tc.length>h?tc.pop():void 0;if(x instanceof Promise)return x.then((g)=>{if(y)y.issues=g.issues.length?um(g.issues):dw;return g});if(y)y.issues=x.issues.length?um(x.issues):dw;return x};if(e._zod.parse=l,e._zod.run===i)e._zod.run=l})}};function hw(){return sA}function uA(e,t){let a=e[cm]?.backEdges;return a!==void 0&&pw(t)&&a.has(t)}var cA=()=>{let e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function t(n){return e[n]??null}let a={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},o={nan:"NaN"};function r(n,i){if(n==="number"&&typeof i==="number"&&!Number.isFinite(i))return String(i);return o[n]??n}return(n)=>{switch(n.code){case"invalid_type":{let i=r(n.expected),l=Wv(n.input),s=r(l,n.input);return`Invalid input: expected ${i}, received ${s}`}case"invalid_value":if(n.values.length===1)return`Invalid input: expected ${Fp(n.values[0])}`;return`Invalid option: expected one of ${Np(n.values,"|")}`;case"too_big":{let i=n.exact?"exactly ":n.inclusive?"<=":"<",l=t(n.origin);if(l)return`Too big: expected ${n.origin??"value"} to have ${i}${n.maximum.toString()} ${l.unit??"elements"}`;return`Too big: expected ${n.origin??"value"} to be ${i}${n.maximum.toString()}`}case"too_small":{let i=n.exact?"exactly ":n.inclusive?">=":">",l=t(n.origin);if(l)return`Too small: expected ${n.origin} to have ${i}${n.minimum.toString()} ${l.unit}`;return`Too small: expected ${n.origin} to be ${i}${n.minimum.toString()}`}case"invalid_format":{let i=n;if(i.format==="starts_with")return`Invalid string: must start with "${i.prefix}"`;if(i.format==="ends_with")return`Invalid string: must end with "${i.suffix}"`;if(i.format==="includes")return`Invalid string: must include "${i.includes}"`;if(i.format==="regex")return`Invalid string: must match pattern ${i.pattern}`;return`Invalid ${a[i.format]??n.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${n.divisor}`;case"unrecognized_keys":return`Unrecognized key${n.keys.length>1?"s":""}: ${Np(n.keys,", ")}`;case"invalid_key":return`Invalid key in ${n.origin}`;case"invalid_union":if(n.options&&Array.isArray(n.options)&&n.options.length>0)return`Invalid discriminator value. Expected ${n.options.map((l)=>`'${l}'`).join(" | ")}`;if(n.inclusive===!1)return"Invalid input: more than one option matched";return"Invalid input";case"invalid_element":return`Invalid value in ${n.origin}`;default:return"Invalid input"}}};function dm(){return{localeError:cA()}}var gw;class xw{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){let a=t[0];if(this._map.set(e,a),a&&typeof a==="object"&&"id"in a)this._idmap.set(a.id,e);return this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){let t=this._map.get(e);if(t&&typeof t==="object"&&"id"in t)this._idmap.delete(t.id);return this._map.delete(e),this}get(e){let t=e._zod.parent;if(t){let a={...this.get(t)??{}};delete a.id;let o={...a,...this._map.get(e)};return Object.keys(o).length?o:void 0}return this._map.get(e)}has(e){return this._map.has(e)}}function dA(){return new xw}(gw=globalThis).__zod_globalRegistry??(gw.__zod_globalRegistry=dA());var Ar=globalThis.__zod_globalRegistry;function bw(e){if(e.checks)e.checks=[...e.checks];return e}function vw(e,t){return new e(bw({type:"string",...E(t)}))}function Lw(e,t){return new e({type:"string",format:"email",check:"string_format",abort:!1,...E(t)})}function yw(e,t){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...E(t)})}function fm(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...E(t)})}function ww(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...E(t)})}function Sw(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...E(t)})}function Cw(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...E(t)})}function pm(e,t){return new e({type:"string",format:"url",check:"string_format",abort:!1,...E(t)})}function kw(e,t){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...E(t)})}function _w(e,t){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...E(t)})}function Iw(e,t){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...E(t)})}function Aw(e,t){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...E(t)})}function zw(e,t){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...E(t)})}function Tw(e,t){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...E(t)})}function Rw(e,t){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...E(t)})}function Dw(e,t){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...E(t)})}function Ew(e,t){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...E(t)})}function Mw(e,t){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...E(t)})}function Ow(e,t){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...E(t)})}function Bw(e,t){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...E(t)})}function Pw(e,t){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...E(t)})}function qw(e,t){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...E(t)})}function Nw(e,t){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...E(t)})}function Uw(e,t){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...E(t)})}function Hw(e,t){return new e({type:"string",format:"date",check:"string_format",...E(t)})}function Fw(e,t){return new e({type:"string",format:"time",check:"string_format",precision:null,...E(t)})}function Zw(e,t){return new e({type:"string",format:"duration",check:"string_format",...E(t)})}function $w(e,t){return new e(bw({type:"number",checks:[],...E(t)}))}function Gw(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...E(t)})}function jw(e,t){return new e({type:"boolean",...E(t)})}function Vw(e,t){return new e({type:"undefined",...E(t)})}function Xw(e){return new e({type:"unknown"})}function Ww(e,t){return new e({type:"never",...E(t)})}function rc(e,t){return new em({check:"less_than",...E(t),value:e,inclusive:!1})}function wl(e,t){return new em({check:"less_than",...E(t),value:e,inclusive:!0})}function nc(e,t){return new tm({check:"greater_than",...E(t),value:e,inclusive:!1})}function Sl(e,t){return new tm({check:"greater_than",...E(t),value:e,inclusive:!0})}function ic(e,t){return new ZL({check:"multiple_of",...E(t),value:e})}function lc(e,t){return new GL({check:"max_length",...E(t),maximum:e})}function Un(e,t){return new jL({check:"min_length",...E(t),minimum:e})}function sc(e,t){return new VL({check:"length_equals",...E(t),length:e})}function mm(e,t){return new XL({check:"string_format",format:"regex",...E(t),pattern:e})}function hm(e){return new WL({check:"string_format",format:"lowercase",...E(e)})}function gm(e){return new KL({check:"string_format",format:"uppercase",...E(e)})}function xm(e,t){return new YL({check:"string_format",format:"includes",...E(t),includes:e})}function bm(e,t){return new QL({check:"string_format",format:"starts_with",...E(t),prefix:e})}function vm(e,t){return new JL({check:"string_format",format:"ends_with",...E(t),suffix:e})}function Po(e){return new ey({check:"overwrite",tx:e})}function Lm(e){return Po((t)=>t.normalize(e))}function ym(){return Po((e)=>e.trim())}function wm(){return Po((e)=>e.toLowerCase())}function Sm(){return Po((e)=>e.toUpperCase())}function Cm(){return Po((e)=>Fv(e))}function Kw(e,t,a){return new e({type:"array",element:t,...E(a)})}function Yw(e,t,a){return new e({type:"custom",check:"custom",fn:t,...E(a)})}function Qw(e,t){let a=fA((o)=>(o.addIssue=(r)=>{if(typeof r==="string")o.issues.push(Ir(r,o.value,a._zod.def));else{let n=r;if(n.fatal)n.continue=!1;if(n.code??(n.code="custom"),!("input"in n))n.input=o.value;n.inst??(n.inst=a),n.continue??(n.continue=!a._zod.def.abort),o.issues.push(Ir(n))}},e(o.value,o)),t);return a}function fA(e,t){let a=new et({check:"custom",...E(t)});return a._zod.check=e,a}function Cl(e,...t){for(let a of t)for(let o of Reflect.ownKeys(a))if(Object.prototype.propertyIsEnumerable.call(a,o))Xt(e,o,a[o]);return e}function _m(e){let t=e?.target??"draft-2020-12";if(t==="draft-4")t="draft-04";if(t==="draft-7")t="draft-07";return{processors:e.processors??{},metadataRegistry:e?.metadata??Ar,target:t,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function ya(e,t,a,o,r){let n=typeof t.unrepresentable==="function"?t.unrepresentable({zodSchema:e,path:o.path,message:r}):t.unrepresentable;if(n==="any")return!1;if(n===void 0||n==="throw")throw Error(r);return Object.assign(a,n),!0}function Ee(e,t,a={path:[],schemaPath:[]}){var o;let r=e._zod.def,n=t.seen.get(e);if(n){if(n.count++,a.schemaPath.includes(e))n.cycle=a.path;return n.schema}let i={schema:{},count:1,cycle:void 0,path:a.path};t.seen.set(e,i),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;let l=e._zod.toJSONSchema?.();if(l)i.schema=l;else{let c={...a,schemaPath:[...a.schemaPath,e],path:a.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(t,i.schema,c);else{let d=i.schema,p=t.processors[r.type];if(!p)throw Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);p(e,t,d,c)}let f=e._zod.parent;if(f){if(!i.ref)i.ref=f;Ee(f,t,c),t.seen.get(f).isParent=!0}}let s=t.metadataRegistry.get(e);if(s)Cl(i.schema,s);if(t.io==="input"&&lt(e))delete i.schema.examples,delete i.schema.default;if(t.io==="input"&&"_prefault"in i.schema)(o=i.schema).default??(o.default=i.schema._prefault);return delete i.schema._prefault,t.seen.get(e).schema}function Jw(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function Im(e,t){let a=e.seen.get(t);if(!a)throw Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;let o=new Map;for(let i of e.seen.entries()){let l=e.metadataRegistry.get(i[0])?.id;if(l){let s=o.get(l);if(s&&s!==i[0])throw Error(`Duplicate schema id "${l}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);o.set(l,i[0])}}let r=(i)=>{let l=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){let f=e.external.registry.get(i[0])?.id,d=e.external.uri??((h)=>h);if(f)return{ref:d(f)};let p=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=p,{defId:p,ref:`${d("__shared")}#/${l}/${Jw(p)}`}}let s="#",u=`${s}/${l}/`;if(i[1]===a&&!i[1].schema.id)return{ref:s};let c=i[1].schema.id??`__schema${e.counter++}`;return{defId:c,ref:u+Jw(c)}},n=(i)=>{if(i[1].schema.$ref)return;let l=i[1],{ref:s,defId:u}=r(i);if(l.def={...l.schema},u)l.defId=u;let c=l.schema;for(let f in c)delete c[f];c.$ref=s};if(e.cycles==="throw")for(let i of e.seen.entries()){let l=i[1];if(l.cycle)throw Error(`Cycle detected: #/${l.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let i of e.seen.entries()){let l=i[1];if(t===i[0]){n(i);continue}if(e.external){let u=e.external.registry.get(i[0])?.id;if(t!==i[0]&&u){n(i);continue}}if(e.metadataRegistry.get(i[0])?.id){n(i);continue}if(l.cycle){n(i);continue}if(l.count>1){if(e.reused==="ref")n(i)}}if(e.external)e.sharedDefsExtractedFor=e.external}function a2(e){let t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;let a=[];for(let o of t){if(!o||typeof o!=="object")return;a2(o);let r=Object.keys(o);if(r.length!==1||r[0]!=="type")return;let n=o.type;for(let i of Array.isArray(n)?n:[n]){if(typeof i!=="string")return;if(!a.includes(i))a.push(i)}}delete e.anyOf,e.type=a.length===1?a[0]:a}var o2=new Set(["type","properties","required","additionalProperties"]),e2=["oneOf","anyOf"];function t2(e){let t=e.additionalProperties;if(t===void 0||t===!1||typeof t!=="object"||t===null)return null;return Object.keys(t).length?t:null}function km(e){let t=[];for(let n of e){if(typeof n!=="object"||n.type!=="object")return null;for(let i in n)if(!o2.has(i))return null;t.push(n)}let a={},o=new Set;for(let n of t){for(let i in n.properties){if(Object.prototype.hasOwnProperty.call(a,i))continue;let l=[];for(let u of t){let c=u.properties?.[i]??t2(u);if(c===null||c===void 0)continue;if(!l.some((f)=>JSON.stringify(f)===JSON.stringify(c)))l.push(c)}let s=l.length===1?l[0]:km(l)??{allOf:l};Xt(a,i,s)}for(let i of n.required??[])o.add(i)}let r={type:"object",properties:a};if(o.size)r.required=[...o];if(t.every((n)=>n.additionalProperties===!1))r.additionalProperties=!1;else{let n=[];for(let i of t){let l=t2(i);if(l&&!n.some((s)=>JSON.stringify(s)===JSON.stringify(l)))n.push(l)}if(n.length===1)r.additionalProperties=n[0];else if(n.length>1)r.additionalProperties={allOf:n}}return r}function pA(e){let t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(let r of o2)if(r in e)return;let a=t.filter((r)=>e2.some((n)=>Array.isArray(r[n]))),o=null;if(!a.length)o=km(t);else{let r=a[0],n=e2.find((s)=>Array.isArray(r[s]));if(Object.keys(r).length!==1)return;let i=t.filter((s)=>s!==r),l=r[n].map((s)=>km([...i,s]));if(l.some((s)=>!s))return;o={[n]:l}}if(!o)return;delete e.allOf,Cl(e,o)}function Am(e,t){let a=e.seen.get(t);if(!a)throw Error("Unprocessed schema. This is a bug in Zod.");let o=(l)=>{let s=e.seen.get(l);if(s.ref===null)return;let u=s.def??s.schema,c={...u},f=s.ref;if(s.ref=null,f){o(f);let p=e.seen.get(f),h=p.schema;if(h.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0"))u.allOf=u.allOf??[],u.allOf.push(h);else Cl(u,h);if(Cl(u,c),l._zod.parent===f)for(let y in u){if(y==="$ref"||y==="allOf")continue;if(!(y in c))delete u[y]}if(h.$ref&&p.def)for(let y in u){if(y==="$ref"||y==="allOf")continue;if(y in p.def&&JSON.stringify(u[y])===JSON.stringify(p.def[y]))delete u[y]}}let d=l._zod.parent;if(d&&d!==f){o(d);let p=e.seen.get(d);if(p?.schema.$ref){if(u.$ref=p.schema.$ref,p.def)for(let h in u){if(h==="$ref"||h==="allOf")continue;if(h in p.def&&JSON.stringify(u[h])===JSON.stringify(p.def[h]))delete u[h]}}}e.override({zodSchema:l,jsonSchema:u,path:s.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let l of[...e.seen.entries()].reverse())o(l[0]);if(e.target!=="openapi-3.0")for(let l of e.seen.entries())a2(l[1].def??l[1].schema);for(let l of e.deferred)l();if(e.intersections.length){let l=new Map;for(let s of e.seen.values())for(let u of[s.schema,s.def]){let c=u?.allOf;if(!Array.isArray(c))continue;let f=l.get(c);if(f)f.push(u);else l.set(c,[u])}for(let s of e.intersections)for(let u of l.get(s)??[])pA(u)}}let r={};if(e.target==="draft-2020-12")r.$schema="https://json-schema.org/draft/2020-12/schema";else if(e.target==="draft-07")r.$schema="http://json-schema.org/draft-07/schema#";else if(e.target==="draft-04")r.$schema="http://json-schema.org/draft-04/schema#";else if(e.target==="openapi-3.0");if(e.external?.uri){let l=e.external.registry.get(t)?.id;if(!l)throw Error("Schema is missing an `id` property");r.$id=e.external.uri(l)}Cl(r,a.defId?a.schema:a.def??a.schema);let n=e.metadataRegistry.get(t)?.id;if(n!==void 0&&r.id===n)delete r.id;let i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(let l of e.seen.entries()){let s=l[1];if(s.def&&s.defId){if(s.def.id===s.defId)delete s.def.id;Xt(i,s.defId,s.def)}}if(e.external)e.sharedEmitDoneFor=e.external;if(e.external);else if(Object.keys(i).length>0)if(e.target==="draft-2020-12")r.$defs=i;else r.definitions=i;try{let l=JSON.parse(JSON.stringify(r));return Object.defineProperty(l,"~standard",{value:{...t["~standard"],jsonSchema:{input:kl(t,"input",e.processors),output:kl(t,"output",e.processors)}},enumerable:!1,writable:!1}),l}catch(l){throw Error("Error converting schema to JSON.")}}function lt(e,t){let a=t??{seen:new Set};if(a.seen.has(e))return!1;a.seen.add(e);let o=e._zod.def;if(o.type==="transform")return!0;if(o.type==="array")return lt(o.element,a);if(o.type==="set")return lt(o.valueType,a);if(o.type==="lazy")return lt(o.getter(),a);if(o.type==="promise"||o.type==="optional"||o.type==="nonoptional"||o.type==="nullable"||o.type==="readonly"||o.type==="default"||o.type==="prefault"||o.type==="catch")return lt(o.innerType,a);if(o.type==="intersection")return lt(o.left,a)||lt(o.right,a);if(o.type==="record"||o.type==="map")return lt(o.keyType,a)||lt(o.valueType,a);if(o.type==="pipe"){if(e._zod.traits.has("$ZodCodec"))return!0;return lt(o.in,a)||lt(o.out,a)}if(o.type==="object"){for(let r in o.shape)if(lt(o.shape[r],a))return!0;return!1}if(o.type==="union"){for(let r of o.options)if(lt(r,a))return!0;return!1}if(o.type==="tuple"){for(let r of o.items)if(lt(r,a))return!0;if(o.rest&&lt(o.rest,a))return!0;return!1}return!1}var r2=(e,t={})=>(a)=>{let o=_m({...a,processors:t});return Ee(e,o),Im(o,e),Am(o,e)},kl=(e,t,a={})=>(o)=>{let{libraryOptions:r,target:n}=o??{},i=_m({...r??{},target:n,io:t,processors:a});return Ee(e,i),Im(i,e),Am(i,e)};var Hn=(e,t,a)=>{if(e[t]===void 0||a>e[t])e[t]=a},Fn=(e,t,a)=>{if(e[t]===void 0||a<e[t])e[t]=a},n2=(e,t)=>{Hn(e,"minimum",t),Fn(e,"maximum",t)},u2=(e,t)=>{if(e.multipleOf??(e.multipleOf=[]),!e.multipleOf.includes(t))e.multipleOf.push(t)},c2=(e,t)=>{e.patterns??(e.patterns=new Set),e.patterns.add(t)},d2=(e,t)=>{e.mime=e.mime?e.mime.filter((a)=>t.includes(a)):[...t]},f2=(e,t)=>{if(e.format=t,t.includes("int"))e.isInt=!0},i2=(e,t)=>Hn(e,"minimum",t.minimum),l2=(e,t)=>Fn(e,"maximum",t.maximum),s2=(e)=>(t,a)=>{f2(t,a.format);let[o,r]=e[a.format];Hn(t,"minimum",o),Fn(t,"maximum",r)},mA={greater_than:(e,t)=>Hn(e,t.inclusive?"minimum":"exclusiveMinimum",t.value),less_than:(e,t)=>Fn(e,t.inclusive?"maximum":"exclusiveMaximum",t.value),multiple_of:(e,t)=>u2(e,t.value),number_format:s2(Pu),bigint_format:s2(Zp),min_length:i2,max_length:l2,length_equals:(e,t)=>n2(e,t.length),min_size:i2,max_size:l2,size_equals:(e,t)=>n2(e,t.size),string_format:(e,t)=>{if(f2(e,t.format),t.pattern)c2(e,t.pattern);if(t.format==="base64"||t.format==="base64url")e.contentEncoding=t.format;if(t.local||t.precision===-1)e.laxFormat=!0},mime_type:(e,t)=>d2(e,t.mime)};function Wt(e){let t={},a=e._zod.def,o=e._zod.traits.has("$ZodCheck")?[e,...a.checks??[]]:a.checks??[];for(let n of o)mA[n._zod.def.check]?.(t,n._zod.def);let r=e._zod.bag;if(r.minimum!==void 0)Hn(t,"minimum",r.minimum);if(r.exclusiveMinimum!==void 0)Hn(t,"exclusiveMinimum",r.exclusiveMinimum);if(r.maximum!==void 0)Fn(t,"maximum",r.maximum);if(r.exclusiveMaximum!==void 0)Fn(t,"exclusiveMaximum",r.exclusiveMaximum);if(r.multipleOf!==void 0)u2(t,r.multipleOf);if(r.format!==void 0){if(t.format??(t.format=r.format),r.format.includes("int"))t.isInt=!0}if(r.mime)d2(t,r.mime);for(let n of r.patterns??[])c2(t,n);return t}var hA={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},gA=new Map([[nm,TL],[Ju,RL]]),p2=(e)=>gA.get(e)??e,m2=(e,t,a,o)=>{let r=a;r.type="string";let{minimum:n,maximum:i,format:l,patterns:s,contentEncoding:u,laxFormat:c}=Wt(e);if(typeof n==="number")r.minLength=n;if(typeof i==="number")r.maxLength=i;if(l){if(r.format=hA[l]??l,r.format==="")delete r.format;if(l==="time"||c)delete r.format}if(u)r.contentEncoding=u;if(s&&s.size>0){let f=[...s].map(p2);if(f.length===1)r.pattern=f[0].source;else if(f.length>1)r.allOf=[...f.map((d)=>({...t.target==="draft-07"||t.target==="draft-04"||t.target==="openapi-3.0"?{type:"string"}:{},pattern:d.source}))]}},h2=(e,t,a,o)=>{let r=a,{minimum:n,maximum:i,multipleOf:l,exclusiveMaximum:s,exclusiveMinimum:u,isInt:c}=Wt(e);r.type=c?"integer":"number";let f=typeof u==="number"&&u>=(n??Number.NEGATIVE_INFINITY),d=typeof s==="number"&&s<=(i??Number.POSITIVE_INFINITY),p=t.target==="draft-04"||t.target==="openapi-3.0";if(f)if(p)r.minimum=u,r.exclusiveMinimum=!0;else r.exclusiveMinimum=u;else if(typeof n==="number")r.minimum=n;if(d)if(p)r.maximum=s,r.exclusiveMaximum=!0;else r.exclusiveMaximum=s;else if(typeof i==="number")r.maximum=i;if(l){let h=new Set;for(let g of l)if(Number.isFinite(g)&&g!==0)h.add(Math.abs(g));else ya(e,t,r,o,`A multipleOf divisor of ${g} cannot be represented in JSON Schema`);let[x,...y]=h;if(x!==void 0)r.multipleOf=x;if(y.length)r.allOf=[...r.allOf??[],...y.map((g)=>({multipleOf:g}))]}},g2=(e,t,a,o)=>{a.type="boolean"};var x2=(e,t,a,o)=>{ya(e,t,a,o,"Undefined cannot be represented in JSON Schema")};var b2=(e,t,a,o)=>{a.not={}};var v2=(e,t,a,o)=>{};var L2=(e,t,a,o)=>{let r=e._zod.def,n=fl(r.entries);if(n.length===0){a.not={};return}if(n.every((i)=>typeof i==="number"))a.type="number";if(n.every((i)=>typeof i==="string"))a.type="string";a.enum=n},y2=(e,t,a,o)=>{let r=e._zod.def;if(r.values.length===0){a.not={};return}let n=[];for(let i of r.values)if(i===void 0){if(ya(e,t,a,o,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i==="bigint"){if(ya(e,t,a,o,"BigInt literals cannot be represented in JSON Schema"))return;n.push(Number(i))}else n.push(i);if(n.length===0);else if(n.length===1){let i=n[0];if(a.type=i===null?"null":typeof i,t.target==="draft-04"||t.target==="openapi-3.0")a.enum=[i];else a.const=i}else{if(n.every((i)=>typeof i==="number"))a.type="number";if(n.every((i)=>typeof i==="string"))a.type="string";if(n.every((i)=>typeof i==="boolean"))a.type="boolean";if(n.every((i)=>i===null))a.type="null";a.enum=n}};var w2=(e,t,a,o)=>{ya(e,t,a,o,"Custom types cannot be represented in JSON Schema")};var S2=(e,t,a,o)=>{ya(e,t,a,o,"Transforms cannot be represented in JSON Schema")};var C2=(e,t,a,o)=>{let r=a,n=e._zod.def,{minimum:i,maximum:l}=Wt(e);if(typeof i==="number")r.minItems=i;if(typeof l==="number")r.maxItems=l;r.type="array",r.items=Ee(n.element,t,{...o,path:[...o.path,"items"]})};function uc(e){let t=e._zod.def;if(t.type==="pipe"&&t.in._zod.traits.has("$ZodTransform"))return uc(t.out);if(t.type==="catch")return uc(t.innerType);return e._zod.optin}var k2=(e,t,a,o)=>{let r=a,n=e._zod.def,i=n.shape;if(Object.getOwnPropertySymbols(i).length&&ya(e,t,r,o,"Symbol keys cannot be represented in JSON Schema"))return;r.type="object",r.properties={};for(let u in i)Xt(r.properties,u,Ee(i[u],t,{...o,path:[...o.path,"properties",u]}));let s=[];for(let u of Object.keys(i)){let c=n.shape[u];if(t.io==="input"?uc(c)===void 0:c._zod.optout===void 0)s.push(u)}if(s.length>0)r.required=s;if(n.catchall?._zod.def.type==="never")r.additionalProperties=!1;else if(!n.catchall){if(t.io==="output")r.additionalProperties=!1}else if(n.catchall)r.additionalProperties=Ee(n.catchall,t,{...o,path:[...o.path,"additionalProperties"]})},_2=(e,t,a,o)=>{let r=e._zod.def,n=r.inclusive===!1,i=r.options.map((l,s)=>Ee(l,t,{...o,path:[...o.path,n?"oneOf":"anyOf",s]}));if(n)a.oneOf=i;else a.anyOf=i},I2=(e,t,a,o)=>{let r=e._zod.def,n=Ee(r.left,t,{...o,path:[...o.path,"allOf",0]}),i=Ee(r.right,t,{...o,path:[...o.path,"allOf",1]}),l=(u)=>("allOf"in u)&&Object.keys(u).length===1,s=[...l(n)?n.allOf:[n],...l(i)?i.allOf:[i]];a.allOf=s,t.intersections.push(s)};function zm(e,t,a){if(t.$ref){if(a.has(t))return t;a.add(t);let h=e.get(t)?.def;if(!h)return t;let x=zm(e,h,a);return x===h?t:x}for(let h of["anyOf","oneOf"]){let x=t[h];if(!Array.isArray(x))continue;let y=x.map((g)=>zm(e,g,a));if(y.some((g,m)=>g!==x[m]))t={...t,[h]:y}}let o=Array.isArray(t.type)?t.type:[t.type],r=!o.includes("string")&&o.some((h)=>h==="number"||h==="integer"),n=t.enum??(t.const!==void 0?[t.const]:void 0);if(!r&&!n?.some((h)=>typeof h==="number"))return t;let{minimum:i,maximum:l,exclusiveMinimum:s,exclusiveMaximum:u,multipleOf:c,format:f,id:d,...p}=t;if(p.enum)p.enum=p.enum.map((h)=>typeof h==="number"?String(h):h);else if(typeof p.const==="number")p.const=String(p.const);if(!r)return p;if(p.type="string",!n)p.pattern=(o.includes("number")?xl:Qp).source;return p}var Tm=new WeakMap;function xA(e){let t=new Map;for(let o of e.seen.values())if(o.def&&!t.has(o.schema))t.set(o.schema,o);let a=new Map;for(let o of Tm.get(e)??[]){let r=e.seen.get(o),n=(r?.def??r?.schema)?.propertyNames;if(!n||n===!0||a.has(n))continue;let i=zm(t,n,new Set);if(i!==n)a.set(n,i)}if(!a.size)return;for(let o of e.seen.values())for(let r of[o.schema,o.def]){let n=r&&a.get(r.propertyNames);if(n)r.propertyNames=n}}var A2=(e,t,a,o)=>{let r=a,n=e._zod.def;r.type="object";let i=n.keyType,l=Wt(i).patterns;if(n.mode==="loose"&&l&&l.size>0){let c=Ee(n.valueType,t,{...o,path:[...o.path,"patternProperties","*"]});r.patternProperties={};for(let f of l)Xt(r.patternProperties,p2(f).source,c)}else{if(t.target==="draft-07"||t.target==="draft-2020-12"){r.propertyNames=Ee(n.keyType,t,{...o,path:[...o.path,"propertyNames"]});let c=Tm.get(t);if(!c)c=[],Tm.set(t,c),t.deferred.push(()=>xA(t));c.push(e)}r.additionalProperties=Ee(n.valueType,t,{...o,path:[...o.path,"additionalProperties"]})}let s=i._zod.values,u=t.io==="input"&&uc(n.valueType)!==void 0;if(s&&!n.partial&&!u){let c=[...s].filter((f)=>typeof f==="string"||typeof f==="number");if(c.length>0)r.required=c.map(String)}},z2=(e,t,a,o)=>{let r=e._zod.def,n=Ee(r.innerType,t,o),i=t.seen.get(e);if(t.target==="openapi-3.0")i.ref=r.innerType,a.nullable=!0;else a.anyOf=[n,{type:"null"}]},T2=(e,t,a,o)=>{let r=e._zod.def;Ee(r.innerType,t,o);let n=t.seen.get(e);n.ref=r.innerType},Rm=Symbol();function R2(e,t,a,o,r){let n=!1,i=JSON.stringify(e,(l,s)=>{if(typeof s!=="bigint")return s;return n=!0,null});if(!n)return JSON.parse(i);return ya(t,a,o,r,"BigInt defaults cannot be represented in JSON Schema"),Rm}var D2=(e,t,a,o)=>{let r=e._zod.def;Ee(r.innerType,t,o);let n=t.seen.get(e);n.ref=r.innerType;let i=R2(r.defaultValue,e,t,a,o);if(i!==Rm)a.default=i},E2=(e,t,a,o)=>{let r=e._zod.def;Ee(r.innerType,t,o);let n=t.seen.get(e);if(n.ref=r.innerType,t.io!=="input")return;let i=R2(r.defaultValue,e,t,a,o);if(i!==Rm)a._prefault=i},M2=(e,t,a,o)=>{let r=e._zod.def;Ee(r.innerType,t,o);let n=t.seen.get(e);n.ref=r.innerType;let i;try{i=r.catchValue(void 0)}catch{ya(e,t,a,o,"Dynamic catch values are not supported in JSON Schema");return}a.default=i},O2=(e,t,a,o)=>{let r=e._zod.def,n=r.in._zod.traits.has("$ZodTransform"),i=t.io==="input"?n?r.out:r.in:r.out;Ee(i,t,o);let l=t.seen.get(e);l.ref=i},B2=(e,t,a,o)=>{let r=e._zod.def;Ee(r.innerType,t,o);let n=t.seen.get(e);n.ref=r.innerType,a.readOnly=!0};var Dm=(e,t,a,o)=>{let r=e._zod.def;Ee(r.innerType,t,o);let n=t.seen.get(e);n.ref=r.innerType};var P2=new WeakSet([Object.prototype,Error.prototype]);function cc(e,t,a){Object.defineProperty(e,t,{configurable:!0,enumerable:!1,get(){let o=a(this);return Object.defineProperty(this,t,{value:o,configurable:!0,writable:!0}),o},set(o){Object.defineProperty(this,t,{value:o,configurable:!0,writable:!0})}})}var kA=(e,t)=>{oL.init(e,t),e.name="ZodError";let a=Object.getPrototypeOf(e);if(P2.has(a))return;P2.add(a),cc(a,"format",(o)=>(r)=>nL(o,r)),cc(a,"flatten",(o)=>(r)=>rL(o,r)),cc(a,"addIssue",(o)=>(r)=>{o.issues.push(r),o.message=JSON.stringify(o.issues,pl,2)}),cc(a,"addIssues",(o)=>(r)=>{o.issues.push(...r),o.message=JSON.stringify(o.issues,pl,2)}),Object.defineProperty(a,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}})};var Rt=S("ZodError",kA,void 0,{Parent:Error});var q2=$u(Rt),N2=Gu(Rt),U2=ju(Rt),H2=Vu(Rt),F2=lL(Rt),Z2=sL(Rt),$2=uL(Rt),G2=cL(Rt),j2=dL(Rt),V2=fL(Rt),X2=pL(Rt),W2=mL(Rt);function IA(){if(!xt.localeError)Tt(dm())}function dc(){if(!xt.memoizer)Tt({memoizer:hw()})}var ye=S("ZodType",(e,t)=>(IA(),xe.init(e,t),e.def=t,e.type=t.type,e),{check(...e){let t=this.def;return this.clone(zt(t,{checks:[...t.checks??[],...e.map((a)=>typeof a==="function"?{_zod:{check:a,def:{check:"custom"},onattach:[]}}:a)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,t){return xa(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.check(Sz(e,t))},superRefine(e,t){return this.check(Cz(e,t))},overwrite(e){return this.check(Po(e))},optional(){return Q2(this)},exactOptional(){return cz(this)},nullable(){return J2(this)},nullish(){return Q2(J2(this))},nonoptional(e){return gz(this,e)},array(){return ze(this)},or(e){return lS([this,e])},and(e){return iz(this,e)},transform(e){return eS(this,uz(e))},default(e){return pz(this,e)},prefault(e){return hz(this,e)},catch(e){return bz(this,e)},pipe(e){return eS(this,e)},readonly(){return yz(this)},describe(e){let t=this.clone();return Ar.add(t,{description:e}),t},meta(...e){if(e.length===0)return Ar.get(this);let t=this.clone();return Ar.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...t){return t.length===0?e(this):e(this,...t)},get "~standard"(){return Fu(this,"~standard",{...rm(this),jsonSchema:{input:kl(this,"input"),output:kl(this,"output")}})},set "~standard"(e){Ka(this,"~standard",e)},parse:function e(t,a){return q2(this,t,a,{callee:e})},parseAsync:async function e(t,a){return await N2(this,t,a,{callee:e})},safeParse(e,t){return U2(this,e,t)},async safeParseAsync(e,t){return H2(this,e,t)},get spa(){return this?.safeParseAsync},set spa(e){Ka(this,"spa",e)},validate(e,t){return Xp(this,e,t)},validateAsync(e,t){return Wp(this,e,t)},encode:function e(t,a){return F2(this,t,a,{callee:e})},decode:function e(t,a){return Z2(this,t,a,{callee:e})},encodeAsync:async function e(t,a){return await $2(this,t,a,{callee:e})},decodeAsync:async function e(t,a){return await G2(this,t,a,{callee:e})},safeEncode(e,t){return j2(this,e,t)},safeDecode(e,t){return V2(this,e,t)},async safeEncodeAsync(e,t){return X2(this,e,t)},async safeDecodeAsync(e,t){return W2(this,e,t)},toJSONSchema(e){return r2(this,{})(e)},get description(){return Ar.get(this)?.description},get _def(){return this._zod.def}}),tS=S("_ZodString",(e,t)=>{Qu.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>m2(e,a,o,r)},Yv({format:(e)=>Wt(e).format??null,minLength:(e)=>Wt(e).minimum??null,maxLength:(e)=>Wt(e).maximum??null},{regex(...e){return this.check(mm(...e))},includes(...e){return this.check(xm(...e))},startsWith(...e){return this.check(bm(...e))},endsWith(...e){return this.check(vm(...e))},min(...e){return this.check(Un(...e))},max(...e){return this.check(lc(...e))},length(...e){return this.check(sc(...e))},nonempty(...e){return this.check(Un(1,...e))},lowercase(e){return this.check(hm(e))},uppercase(e){return this.check(gm(e))},trim(){return this.check(ym())},normalize(...e){return this.check(Lm(...e))},toLowerCase(){return this.check(wm())},toUpperCase(){return this.check(Sm())},slugify(){return this.check(Cm())}})),AA=S("ZodString",(e,t)=>{Qu.init(e,t),tS.init(e,t)},{email(e){return this.check(Lw(EA,e))},url(e){return this.check(pm(aS,e))},jwt(e){return this.check(Nw(KA,e))},emoji(e){return this.check(kw(BA,e))},guid(e){return this.check(yw(MA,e))},uuid(e){return this.check(fm(_l,e))},uuidv4(e){return this.check(ww(_l,e))},uuidv6(e){return this.check(Sw(_l,e))},uuidv7(e){return this.check(Cw(_l,e))},nanoid(e){return this.check(_w(PA,e))},cuid(e){return this.check(Iw(qA,e))},cuid2(e){return this.check(Aw(NA,e))},ulid(e){return this.check(zw(UA,e))},base64(e){return this.check(Bw(VA,e))},base64url(e){return this.check(Pw(XA,e))},xid(e){return this.check(Tw(HA,e))},ksuid(e){return this.check(Rw(FA,e))},ipv4(e){return this.check(Dw(ZA,e))},ipv6(e){return this.check(Ew($A,e))},cidrv4(e){return this.check(Mw(GA,e))},cidrv6(e){return this.check(Ow(jA,e))},e164(e){return this.check(qw(WA,e))},datetime(e){return this.check(Uw(zA,e))},date(e){return this.check(Hw(TA,e))},time(e){return this.check(Fw(RA,e))},duration(e){return this.check(Zw(DA,e))}});function M(e){return vw(AA,e)}var Ce=S("ZodStringFormat",(e,t)=>{be.init(e,t),tS.init(e,t)}),zA=S("ZodISODateTime",(e,t)=>{Iy.init(e,t),Ce.init(e,t)}),TA=S("ZodISODate",(e,t)=>{Ay.init(e,t),Ce.init(e,t)}),RA=S("ZodISOTime",(e,t)=>{zy.init(e,t),Ce.init(e,t)}),DA=S("ZodISODuration",(e,t)=>{Ty.init(e,t),Ce.init(e,t)}),EA=S("ZodEmail",(e,t)=>{gy.init(e,t),Ce.init(e,t)});var MA=S("ZodGUID",(e,t)=>{my.init(e,t),Ce.init(e,t)});var _l=S("ZodUUID",(e,t)=>{hy.init(e,t),Ce.init(e,t)});function Om(e){return fm(_l,e)}var aS=S("ZodURL",(e,t)=>{vy.init(e,t),Ce.init(e,t)});function OA(e){return pm(aS,e)}var BA=S("ZodEmoji",(e,t)=>{Ly.init(e,t),Ce.init(e,t)});var PA=S("ZodNanoID",(e,t)=>{yy.init(e,t),Ce.init(e,t)});var qA=S("ZodCUID",(e,t)=>{wy.init(e,t),Ce.init(e,t)});var NA=S("ZodCUID2",(e,t)=>{Sy.init(e,t),Ce.init(e,t)});var UA=S("ZodULID",(e,t)=>{Cy.init(e,t),Ce.init(e,t)});var HA=S("ZodXID",(e,t)=>{ky.init(e,t),Ce.init(e,t)});var FA=S("ZodKSUID",(e,t)=>{_y.init(e,t),Ce.init(e,t)});var ZA=S("ZodIPv4",(e,t)=>{Ry.init(e,t),Ce.init(e,t)});var $A=S("ZodIPv6",(e,t)=>{Ey.init(e,t),Ce.init(e,t)});var GA=S("ZodCIDRv4",(e,t)=>{My.init(e,t),Ce.init(e,t)});var jA=S("ZodCIDRv6",(e,t)=>{Oy.init(e,t),Ce.init(e,t)});var VA=S("ZodBase64",(e,t)=>{Py.init(e,t),Ce.init(e,t)});var XA=S("ZodBase64URL",(e,t)=>{qy.init(e,t),Ce.init(e,t)});var WA=S("ZodE164",(e,t)=>{Ny.init(e,t),Ce.init(e,t)});var KA=S("ZodJWT",(e,t)=>{Uy.init(e,t),Ce.init(e,t)});var oS=S("ZodNumber",(e,t)=>{im.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>h2(e,a,o,r),e.isFinite=!0},Yv({minValue:(e)=>{let{minimum:t,exclusiveMinimum:a}=Wt(e);return Math.max(t??Number.NEGATIVE_INFINITY,a??Number.NEGATIVE_INFINITY)},maxValue:(e)=>{let{maximum:t,exclusiveMaximum:a}=Wt(e);return Math.min(t??Number.POSITIVE_INFINITY,a??Number.POSITIVE_INFINITY)},isInt:(e)=>{let{isInt:t,multipleOf:a}=Wt(e);return!!t||!!a?.some(Number.isSafeInteger)},format:(e)=>Wt(e).format??null},{gt(e,t){return this.check(nc(e,t))},gte(e,t){return this.check(Sl(e,t))},min(e,t){return this.check(Sl(e,t))},lt(e,t){return this.check(rc(e,t))},lte(e,t){return this.check(wl(e,t))},max(e,t){return this.check(wl(e,t))},int(e){return this.check(K2(e))},safe(e){return this.check(K2(e))},positive(e){return this.check(nc(0,e))},nonnegative(e){return this.check(Sl(0,e))},negative(e){return this.check(rc(0,e))},nonpositive(e){return this.check(wl(0,e))},multipleOf(e,t){return this.check(ic(e,t))},step(e,t){return this.check(ic(e,t))},finite(){return this}}));function tt(e){return $w(oS,e)}var YA=S("ZodNumberFormat",(e,t)=>{Hy.init(e,t),oS.init(e,t)});function K2(e){return Gw(YA,e)}var QA=S("ZodBoolean",(e,t)=>{Fy.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>g2(e,a,o,r)});function ra(e){return jw(QA,e)}var JA=S("ZodUndefined",(e,t)=>{Zy.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>x2(e,a,o,r)});function ez(e){return Vw(JA,e)}var tz=S("ZodUnknown",(e,t)=>{$y.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>v2(e,a,o,r)});function Zn(){return Xw(tz)}var az=S("ZodNever",(e,t)=>{Gy.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>b2(e,a,o,r)});function rS(e){return Ww(az,e)}var oz=S("ZodArray",(e,t)=>{dc(),jy.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>C2(e,a,o,r),e.element=t.element},{min(e,t){return this.check(Un(e,t))},nonempty(e){return this.check(Un(1,e))},max(e,t){return this.check(lc(e,t))},length(e,t){return this.check(sc(e,t))},unwrap(){return this.element}});function ze(e,t){return Kw(oz,e,t)}var nS=S("ZodObject",(e,t)=>{dc(),Wy.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>k2(e,a,o,r),EI(e,"shape",(a)=>a._zod.def.shape,!1)},{keyof(){return Xe(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(zt(this._zod.def,{catchall:e}))},passthrough(){return this.clone(zt(this._zod.def,{catchall:Zn()}))},loose(){return this.clone(zt(this._zod.def,{catchall:Zn()}))},strict(){return this.clone(zt(this._zod.def,{catchall:rS()}))},strip(){return this.clone(zt(this._zod.def,{catchall:void 0}))},extend(e){return kI(this,e)},safeExtend(e){return _I(this,e)},merge(e){return II(this,e)},pick(e){return SI(this,e)},omit(e){return CI(this,e)},partial(...e){return Vv(uS,this,e[0])},exactPartial(...e){return Vv(cS,this,e[0],"exactPartial")},required(...e){return AI(dS,this,e[0])}});function G(e,t){let a={type:"object",shape:e??{},...E(t)};return new nS(a)}function Ya(e,t){return new nS({type:"object",shape:e,catchall:rS(),...E(t)})}var iS=S("ZodUnion",(e,t)=>{lm.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>_2(e,a,o,r),e.options=t.options});function lS(e,t){return new iS({type:"union",options:e,...E(t)})}var rz=S("ZodDiscriminatedUnion",(e,t)=>{iS.init(e,t),Ky.init(e,t)});function Il(e,t,a){return new rz({type:"union",options:t,discriminator:e,...E(a)})}var nz=S("ZodIntersection",(e,t)=>{Yy.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>I2(e,a,o,r)});function iz(e,t){return new nz({type:"intersection",left:e,right:t})}var Y2=S("ZodRecord",(e,t)=>{dc(),Qy.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>A2(e,a,o,r),e.keyType=t.keyType,e.valueType=t.valueType});function sS(e,t,a){if(!t||!t._zod)return new Y2({type:"record",keyType:M(),valueType:e,...E(t)});return new Y2({type:"record",keyType:e,valueType:t,...E(a)})}var Mm=S("ZodEnum",(e,t)=>{Jy.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(o,r,n)=>L2(e,o,r,n),e.enum=t.entries,e.options=[...e._zod.values];let a=new Set(Object.keys(t.entries));e.extract=(o,r)=>{let n={};for(let i of o)if(a.has(i))n[i]=t.entries[i];else throw Error(`Key ${i} not found in enum`);return new Mm({...t,checks:[],...E(r),entries:n})},e.exclude=(o,r)=>{let n={...t.entries};for(let i of o)if(a.has(i))delete n[i];else throw Error(`Key ${i} not found in enum`);return new Mm({...t,checks:[],...E(r),entries:n})}});function Xe(e,t){let a=Array.isArray(e)?Object.fromEntries(e.map((o)=>[o,o])):e;return new Mm({type:"enum",entries:a,...E(t)})}var lz=S("ZodLiteral",(e,t)=>{ew.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>y2(e,a,o,r),e.values=new Set(t.values),Object.defineProperty(e,"value",{get(){if(t.values.length>1)throw Error("This schema contains multiple valid literal values. Use `.values` instead.");return t.values[0]}})});function ke(e,t){return new lz({type:"literal",values:Array.isArray(e)?e:[e],...E(t)})}var sz=S("ZodTransform",(e,t)=>{dc(),tw.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>S2(e,a,o,r),e._zod.parse=(a,o)=>{if(o.direction==="backward")throw new gl(e.constructor.name);a.addIssue=(n)=>{if(typeof n==="string")a.issues.push(Ir(n,a.value,t));else{let i=n;if(i.fatal)i.continue=!1;if(i.code??(i.code="custom"),!("input"in i))i.input=a.value;i.inst??(i.inst=e),a.issues.push(Ir(i))}};let r=t.transform(a.value,a);if(r instanceof Promise)return r.then((n)=>(a.value=n,a));return a.value=r,a}});function uz(e){return new sz({type:"transform",transform:e})}var uS=S("ZodOptional",(e,t)=>{sm.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>Dm(e,a,o,r),e.unwrap=()=>e._zod.def.innerType});function Q2(e){return new uS({type:"optional",innerType:e})}var cS=S("ZodExactOptional",(e,t)=>{aw.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>Dm(e,a,o,r),e.unwrap=()=>e._zod.def.innerType});function cz(e){return new cS({type:"optional",innerType:e})}var dz=S("ZodNullable",(e,t)=>{ow.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>z2(e,a,o,r),e.unwrap=()=>e._zod.def.innerType});function J2(e){return new dz({type:"nullable",innerType:e})}var fz=S("ZodDefault",(e,t)=>{rw.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>D2(e,a,o,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function pz(e,t){return new fz({type:"default",innerType:e,get defaultValue(){return typeof t==="function"?t():Hp(t)}})}var mz=S("ZodPrefault",(e,t)=>{nw.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>E2(e,a,o,r),e.unwrap=()=>e._zod.def.innerType});function hz(e,t){return new mz({type:"prefault",innerType:e,get defaultValue(){return typeof t==="function"?t():Hp(t)}})}var dS=S("ZodNonOptional",(e,t)=>{iw.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>T2(e,a,o,r),e.unwrap=()=>e._zod.def.innerType});function gz(e,t){return new dS({type:"nonoptional",innerType:e,...E(t)})}var xz=S("ZodCatch",(e,t)=>{lw.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>M2(e,a,o,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function bz(e,t){return new xz({type:"catch",innerType:e,catchValue:typeof t==="function"?t:Qv(t)})}var vz=S("ZodPipe",(e,t)=>{sw.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>O2(e,a,o,r),e.in=t.in,e.out=t.out});function eS(e,t){return new vz({type:"pipe",in:e,out:t})}var Lz=S("ZodReadonly",(e,t)=>{uw.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>B2(e,a,o,r),e.unwrap=()=>e._zod.def.innerType});function yz(e){return new Lz({type:"readonly",innerType:e})}var wz=S("ZodCustom",(e,t)=>{cw.init(e,t),ye.init(e,t),e._zod.processJSONSchema=(a,o,r)=>w2(e,a,o,r)});function Sz(e,t={}){return Yw(wz,e,t)}function Cz(e,t){return Qw(e,t)}var eD=Ya({}),fS=Xe(["string","integer","number","boolean"]),kz=G({name:M().max(160),type:M().max(80),required:ra(),description:M().max(300).optional(),control:Xe([...fS.options,"string_list","object","json"]),minItems:tt().int().positive().optional(),fields:ze(G({name:M().max(160),control:fS,required:ra()})).max(16).optional()}),_z=G({id:M().min(1).max(2048),name:M().min(1).max(160),description:M().max(500),location:M().max(2000),input:Xe(["preview_only","undeclared","unreadable"]),fields:ze(kz).max(32)}),Iz=40,pS=G({entries:ze(_z).max(Iz),workspace:Xe(["available","unavailable","incomplete"]),workspaceName:M().max(255).optional()});var Az=G({inputTokens:tt().nonnegative(),outputTokens:tt().nonnegative(),cacheReadTokens:tt().nonnegative()}),zz=Xe(["running","done","failed","stopped","unknown"]),Tz=G({id:M(),kind:Xe(["agent","command"]),title:M(),state:zz,group:M().optional(),startedAt:tt(),endedAt:tt().optional(),handle:sS(M(),M()).optional(),failure:M().optional(),agent:M().optional(),model:M().optional(),effort:M().optional(),notApplied:ze(M()).optional(),usage:Az.optional(),web:G({searches:ze(M()),opened:ze(M())}).optional()}),Rz=G({title:M(),steps:ze(Tz)}),Bm=G({id:Om(),workflow:G({name:M(),digest:M()}),inputs:Zn(),directory:M(),createdAt:tt(),endedAt:tt().optional(),state:Xe(["running","passed","failed","stopped","unknown"]),phases:ze(Rz),failure:M().optional(),files:ze(M()),workspaceChanges:Il("state",[G({state:ke("none")}),G({state:ke("failed"),reason:M()}),G({state:ke("compared"),files:ze(G({path:M(),before:M().optional(),after:M().optional()}))})])});var hS={workflowId:M().min(1).max(2048)},qm=M().regex(/^[a-f0-9]{64}$/),$n={...hS,runId:Om()},iD=Il("kind",[Ya({kind:ke("describe"),...hS}),Ya({kind:ke("start"),...$n,revision:qm,mode:Xe(["live","replay"]),caseName:M().min(1).max(200).optional(),args:Zn().optional()}),Ya({kind:ke("inspect"),...$n}),Ya({kind:ke("stop"),...$n}),Ya({kind:ke("resume"),...$n,force:ra().optional()}),Ya({kind:ke("clean"),...$n,force:ra().optional()}),Ya({kind:ke("export"),...$n}),Ya({kind:ke("unlisted")})]),Pm=G({id:Om(),mode:Xe(["live","replay"]),caseName:M().optional(),createdAt:tt(),state:Bm.shape.state,engine:Xe(["running","interrupted","ended"])}),mS={filename:M(),format:Xe(["markdown","json"]),size:tt().int().nonnegative()},Dz=G({kind:Xe(["agent","command"]),label:M().nullable(),line:tt(),parallel:ra(),repeated:ra(),hasSchema:ra()}),Ez=Il("outcome",[G({filename:M(),outcome:ke("written"),size:tt().int().nonnegative()}),G({filename:M(),outcome:ke("present")}),G({filename:M(),outcome:ke("refused"),reason:M()})]),gS=Il("kind",[G({kind:ke("unavailable"),message:M()}),G({kind:ke("definition"),revision:qm,name:M(),description:M().optional(),input:sS(M(),Zn()).optional(),cases:ze(G({name:M().min(1).max(200),args:Zn()})),recent:ze(Pm),live:G({available:ra(),reason:M().optional()}),outline:G({phases:ze(G({title:M(),line:tt(),steps:ze(Dz)}))}),findings:ze(G({severity:Xe(["error","warning"]),rule:M(),line:tt(),column:tt(),message:M(),fix:M()})),resumable:ra(),blockers:ze(G({line:tt(),column:tt(),call:Xe(["exec","fetch"])}))}),G({kind:ke("run"),run:Pm.extend({revision:qm,record:Bm,resume:G({possible:ra(),reason:M().optional(),forcible:ke(!0).optional()}),stopRequested:ra(),workspace:G({path:M(),state:Xe(["kept","removed","gone"]),discarded:ze(M()).optional(),detail:M().optional()}).optional(),files:ze(lS([G({...mS,content:M()}),G({...mS,omitted:ke("too-large")})]))})}),G({kind:ke("exported"),folder:M(),files:ze(Ez)}),G({kind:ke("unlisted"),workflows:ze(G({workflowId:M(),name:M().optional(),runs:ze(Pm)}))})]);var Mz=G({status:Xe(["saved","cancelled"])}),Oz=Il("opened",[G({opened:ke(!0),reason:ez().optional()}),G({opened:ke(!1),reason:Xe(["cancelled","consent-unavailable"]).optional()})]),Bz=OA().refine((e)=>/^https?:\/\//.test(e));function Pz(e){return async(t)=>{if(!Bz.safeParse(t).success||!e.shell)return!1;try{let a=Oz.parse(await e.shell.openExternal(t));return a.opened||a.reason==="cancelled"}catch{return!1}}}var qz=(e)=>{let t=document.activeElement,a=document.createElement("textarea");a.value=e,a.readOnly=!0,a.style.position="fixed",a.style.opacity="0",document.body.append(a),a.select();let o=!1;try{o=document.execCommand("copy")}catch{}if(a.remove(),t instanceof HTMLElement)t.focus();return o},Nz=M().regex(/^[a-f0-9]{64}$/);function Uz(e,t){let a=(o)=>{let r=t();return r===void 0?void 0:`approved-revision:${JSON.stringify([r,o])}`};return{async read(o){let r=a(o);if(r===void 0||typeof e?.get!=="function")return;try{return Nz.safeParse(await e.get(r)).data}catch{return}},async remember(o,r){let n=a(o);if(n===void 0||typeof e?.set!=="function")return;try{await e.set(n,r)}catch{}}}}function xS(){let e=window.orca;if(!e)throw Error("Could not connect to Orca. Reopen the panel.");let t=new Set,a,o=Uz(e.storage,()=>a??void 0);return e.on("workspace.changed",({context:r})=>{let n=r?.workspaceId??null,i=a!==void 0&&n!==a;if(a=n,i)for(let l of t)l()}),{approvals:o,copyText:qz,openLink:Pz(e),async listWorkflows(r){let n=await e.plugin.request("workflow.list",{},{timeoutMs:1e4,signal:r});return pS.parse(n)},async runWorkflow(r,n){let i=JSON.parse(JSON.stringify(r)),l=await e.plugin.request("workflow.run",i,{timeoutMs:20000,signal:n});return gS.parse(l)},async saveWorkflowFile({filename:r,content:n,format:i}){if(!e.files)return!1;let l=await e.files.saveAs({suggestedName:r,data:n,mimeType:i==="markdown"?"text/markdown":"application/json"});return Mz.parse(l).status==="saved"},onWorkspaceChange(r){return t.add(r),()=>{t.delete(r)}},visibility:{visible:()=>document.visibilityState!=="hidden",subscribe(r){return document.addEventListener("visibilitychange",r),()=>document.removeEventListener("visibilitychange",r)}}}}var bS=(e)=>e?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();function vS(e,t,a=[]){if(t==null)throw Error("[lucide]: iconNode is required when icon name is used");return{name:bS(e),size:24,node:t,...a.length>0?{aliases:a}:{}}}var LS=(e)=>{let t="",a=!1;for(let o of e){if(o==="-"||o==="_"||o<=" "){a=t.length>0;continue}if(t.length===0)t+=o.toLowerCase();else t+=a?o.toUpperCase():o;a=!1}return t};var yS=(e)=>{let t=LS(e);return t.charAt(0).toUpperCase()+t.slice(1)};var Al=(...e)=>e.filter((t,a,o)=>Boolean(t)&&t.trim()!==""&&o.indexOf(t)===a).join(" ").trim();var qo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Nm(e){return e!==null&&e!==void 0}function wS(e,t={}){let a=t.attributeNames??{},o=(d)=>a[d]??d,r=e.size??e.width??qo.width,n=e.size??e.height??qo.height,i=e.aliases?.filter((d)=>typeof d==="string"&&d.trim()!=="").map((d)=>`lucide-${d}`)??[],l=[...e.name?[`lucide-${e.name}`]:[],...i],s=t.className?.split(" ").filter(Boolean)??[],u=t.includeDefaultClasses===!1?Al(...s):Al("lucide",...l,...s),c=t.absoluteStrokeWidth?Number(t.strokeWidth??qo["stroke-width"])*Number(e.size??e.width??qo.width)/Number(t.size??t.width??qo.width):t.strokeWidth??qo["stroke-width"];return["svg",{...Object.entries(qo).reduce((d,[p,h])=>(d[o(p)]=h,d),{}),..."color"in t&&t.color&&{[o("stroke")]:t.color},..."size"in t&&Nm(t.size)&&{[o("width")]:t.size,[o("height")]:t.size},..."width"in t&&Nm(t.width)&&{[o("width")]:t.width},..."height"in t&&Nm(t.height)&&{[o("height")]:t.height},[o("stroke-width")]:c,...u&&{[o("class")]:u},[o("viewBox")]:`0 0 ${r} ${n}`,...t.hasA11yProp===!1?{[o("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},e.node.map((d)=>{let[p,h,x]=d,y=t.nonScalingStroke?{[o("vector-effect")]:"non-scaling-stroke",...h}:h;return x?[p,y,x]:[p,y]})]}function SS(e,t={}){return wS(e,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var CS=(e)=>{for(let t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};var Hz=jr({});var kS=()=>Xr(Hz);var _S=io(({color:e,size:t,width:a,height:o,strokeWidth:r,absoluteStrokeWidth:n,nonScalingStroke:i,className:l="",children:s,iconNode:u=[],icon:c={node:u,aliases:[],size:24},...f},d)=>{let{size:p=24,strokeWidth:h=2,absoluteStrokeWidth:x=!1,nonScalingStroke:y=!1,color:g="currentColor",className:m=""}=kS()??{},b=Boolean(s)||CS(f),[v,k,I=[]]=SS(c,{color:e??g,width:a??t??p,height:o??t??p,strokeWidth:r??h,absoluteStrokeWidth:n??x,nonScalingStroke:i??y,className:Al(m,l),hasA11yProp:b,attributes:f});return ue(v,{ref:d,...k},[...I.map(([_,z])=>ue(_,z)),...Array.isArray(s)?s:[s]])});function qe(e,t=[],a=[]){let o=typeof e==="string"?vS(e,t,a):e,r=io(({className:n,...i},l)=>ue(_S,{ref:l,icon:o,className:n,...i}));if(o.name)r.displayName=yS(o.name);return r}var IS={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};IS.node;var Qa=qe(IS);var AS={name:"circle-pause",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"10",x2:"10",y1:"15",y2:"9",key:"c1nkhi"}],["line",{x1:"14",x2:"14",y1:"15",y2:"9",key:"h65svq"}]],aliases:["pause-circle"]};AS.node;var No=qe(AS);var zS={name:"circle-minus",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}]],aliases:["minus-circle"]};zS.node;var Uo=qe(zS);var TS={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5",key:"1awbb0"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};TS.node;var na=qe(TS);var RS={name:"circle-x",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],aliases:["x-circle"]};RS.node;var Ja=qe(RS);var DS={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};DS.node;var Ho=qe(DS);var ES={name:"triangle-exclamation-point",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["alert-triangle","triangle-alert"]};ES.node;var ia=qe(ES);var MS={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};MS.node;var Fo=qe(MS);var OS={name:"circle-dashed",size:24,node:[["path",{d:"M10.1 2.182a10 10 0 0 1 3.8 0",key:"5ilxe3"}],["path",{d:"M13.9 21.818a10 10 0 0 1-3.8 0",key:"11zvb9"}],["path",{d:"M17.609 3.721a10 10 0 0 1 2.69 2.7",key:"1iw5b2"}],["path",{d:"M2.182 13.9a10 10 0 0 1 0-3.8",key:"c0bmvh"}],["path",{d:"M20.279 17.609a10 10 0 0 1-2.7 2.69",key:"1ruxm7"}],["path",{d:"M21.818 10.1a10 10 0 0 1 0 3.8",key:"qkgqxc"}],["path",{d:"M3.721 6.391a10 10 0 0 1 2.7-2.69",key:"1mcia2"}],["path",{d:"M6.391 20.279a10 10 0 0 1-2.69-2.7",key:"1fvljs"}]]};OS.node;var zl=qe(OS);var BS={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};BS.node;var Tl=qe(BS);function Fz({active:e=!0}={}){let t=null,a=!1,o=!1,r=null,n=null,i=!1,l=new Set,s=(x)=>x?{...x,details:x.details?.map((y)=>({...y}))}:null,u=()=>(t?.status??"pending")==="pending",c=()=>Boolean(t&&u()&&!t.busy&&!a&&!o),f=()=>Number.isFinite(t?.expiresAt);function d(x=Date.now()){if(!Number.isFinite(x))throw TypeError("Approval time must be finite");if(f())r=Math.max(0,t.expiresAt-x);else if(e&&n!==null&&r!==null&&!l.size&&c())r=Math.max(0,r-Math.max(0,x-n));return n=e?x:null,p()}function p(){return{status:t?.status??"pending",busy:u()&&Boolean(t?.busy||a),submitted:a,expired:o,remainingMs:r,always:i,paused:!f()&&l.size>0,canDecide:c()&&r!==0,needsTick:e&&u()&&r!==null&&(c()||f()&&r>0)}}function h(x,{now:y=Date.now(),allowAlways:g=!0}={}){if(x!=="approve"&&x!=="deny")throw TypeError("Approval decision must be approve or deny");if(!c())return null;d(y);let m=r!==null&&r<=0?"timeout":"user";if(m==="timeout")x="deny",o=!0;return a=!0,{id:t.id,decision:x,always:g===!0&&x==="approve"&&t.allowAlways===!0&&i,reason:m}}return{get request(){return s(t)},get state(){return p()},setRequest(x,y=Date.now()){let g=t,m=!g||!x||g.id!==x.id||g.expiresAt!==x.expiresAt||g.reviewTimeoutMs!==x.reviewTimeoutMs;if(d(y),t=s(x),m)r=f()?Math.max(0,t.expiresAt-y):Number.isFinite(t?.reviewTimeoutMs)?Math.max(0,t.reviewTimeoutMs):null,o=!1,i=x?.always===!0;if(typeof x?.always==="boolean")i=x.always;let b=(g?.status??"pending")!=="pending"&&u();if(m||b||g?.busy&&x?.busy===!1)a=!1;return n=e?y:null,p()},setAlways(x){return i=x===!0,p()},setPaused(x,y,g=Date.now()){if(d(g),y)l.add(x);else l.delete(x);return p()},setActive(x,y=Date.now()){if(d(y),e=Boolean(x),n=e?y:null,!e)l.clear();return p()},decide:h,tick(x=Date.now()){return d(x),e&&r!==null&&r<=0?h("deny",{now:x}):null}}}class PS extends HTMLElement{#e=Fz({active:!1});#t={};#a=null;#n=!1;#o=!1;#r=null;#c=null;#d=null;#u=null;#s={};static observedAttributes=["variant","lang"];attributeChangedCallback(e){if(e==="variant")this.#r=null;this.#_()}get labels(){return{...this.#t}}set labels(e){this.#t={...e},this.#_()}constructor(){super();this.attachShadow({mode:"open"}),this.shadowRoot.innerHTML=`
			<style>
:host { display:block; min-width:0; }
[hidden] { display:none !important; }
.ui-apc {
	--ui-apc-tray: var(--_apc-raised, var(--_apc-surface, light-dark(#f0f0f0, #111113)));
	--ui-apc-bg: var(--_apc-surface, light-dark(#ffffff, #19191b));
	--ui-apc-ink: var(--_apc-ink, light-dark(#171717, #ededed));
	--ui-apc-text: var(--_apc-text, light-dark(#6b6b6b, #a1a1a1));
	--ui-apc-muted: var(--_apc-faint, light-dark(#8a8a8a, #8b8b92));
	--ui-apc-line: var(--_apc-border, light-dark(#ececec, #2a2a2e));
	--ui-apc-hover: var(--_apc-subtle, var(--_apc-raised, light-dark(#e4e4e5, #222225)));
	--ui-apc-primary: var(--_apc-primary, light-dark(#171717, #ededed));
	--ui-apc-primary-hover: var(--_apc-primary-hover, light-dark(#2e2e2e, #ffffff));
	--ui-apc-primary-ink: var(--_apc-on-primary, light-dark(#ffffff, #19191b));
	--ui-apc-primary-kbd: var(--_apc-primary-kbd, light-dark(rgba(255, 255, 255, 0.14), rgba(0, 0, 0, 0.08)));
	--ui-apc-primary-kbd-ink: var(--_apc-on-primary, light-dark(rgba(255, 255, 255, 0.72), rgba(25, 25, 27, 0.6)));
	--ui-apc-kbd: var(--_apc-subtle, light-dark(rgba(0, 0, 0, 0.055), rgba(255, 255, 255, 0.07)));
	--ui-apc-box: var(--_apc-strong-border, light-dark(#d4d4d4, rgba(255, 255, 255, 0.2)));
	--ui-apc-box-hover: var(--_apc-box-hover, light-dark(#b5b5b5, rgba(255, 255, 255, 0.32)));
	--ui-apc-focus: var(--_apc-focus, light-dark(rgba(0, 96, 226, 0.7), rgba(77, 141, 255, 0.8)));
	--ui-apc-timer-low: var(--_apc-warn, light-dark(#b25e00, #e6c24d));
	--ui-apc-neutral-bg: var(--_apc-subtle, light-dark(#f2f2f2, rgba(255, 255, 255, 0.07)));
	--ui-apc-med-bg: var(--_apc-warn-soft, light-dark(#fbf5e2, color-mix(in srgb, #e6c24d 12%, transparent)));
	--ui-apc-med-ink: var(--_apc-warn, light-dark(#8f6c00, #e6c24d));
	--ui-apc-high-bg: var(--_apc-danger-soft, light-dark(#fdedeb, color-mix(in srgb, #ff6b5f 12%, transparent)));
	--ui-apc-high-ink: var(--_apc-danger, light-dark(#c4320a, #ff8a7a));
	--ui-apc-ok-bg: var(--_apc-success-soft, light-dark(#e9f6ee, color-mix(in srgb, #7dcf9f 13%, transparent)));
	--ui-apc-ok-ink: var(--_apc-success, light-dark(#1e8a4f, #5fc88a));
	--ui-apc-ease: cubic-bezier(0.22, 1, 0.36, 1);
	position: relative;
	box-sizing: border-box;
	width: 100%;
	min-width: 0;
	overflow: hidden;
	container-type: inline-size;
	padding: 4px;
	border-radius: calc(var(--paui-radius-lg, 10px) + 10px);
	background: var(--ui-apc-tray);
	color: var(--ui-apc-text);
	font-family: var(
		--paui-font,
		"Inter",
		ui-sans-serif,
		system-ui,
		-apple-system,
		"Segoe UI",
		Roboto,
		sans-serif
	);
	font-size: 13px;
	line-height: 1.45;
	letter-spacing: -0.006em;
	text-align: left;
	-webkit-font-smoothing: antialiased;
	transition: height 520ms var(--ui-apc-ease);
}
:host([theme="host"]) .ui-apc {
	--_apc-surface: var(--paui-surface);
	--_apc-raised: var(--paui-surface-raised);
	--_apc-ink: var(--paui-ink);
	--_apc-text: var(--paui-muted);
	--_apc-faint: var(--paui-faint, var(--paui-muted));
	--_apc-border: var(--paui-border);
	--_apc-strong-border: var(--paui-border-strong, var(--paui-border));
	--_apc-subtle: var(--paui-subtle);
	--_apc-primary: var(--paui-primary, var(--paui-ink));
	--_apc-on-primary: var(--paui-on-primary, var(--paui-surface));
	--_apc-primary-hover: color-mix(in srgb, var(--_apc-primary) 86%, var(--ui-apc-bg));
	--_apc-primary-kbd: color-mix(in srgb, var(--_apc-on-primary) 14%, transparent);
	--_apc-box-hover: color-mix(in srgb, var(--_apc-strong-border) 80%, var(--ui-apc-ink));
	--_apc-focus: var(--paui-focus, var(--paui-accent));
	--_apc-warn: var(--paui-warn);
	--_apc-warn-soft: var(--paui-warn-soft, color-mix(in srgb, var(--_apc-warn) 14%, transparent));
	--_apc-danger: var(--paui-danger);
	--_apc-danger-soft: var(--paui-danger-soft, color-mix(in srgb, var(--_apc-danger) 14%, transparent));
	--_apc-success: var(--paui-success);
	--_apc-success-soft: var(--paui-success-soft, color-mix(in srgb, var(--_apc-success) 14%, transparent));
	box-shadow: var(--paui-shadow-card, none);
}
.ui-apc *,
.ui-apc *::before,
.ui-apc *::after {
	box-sizing: border-box;
}
.ui-apc__card {
	position: relative;
	border-radius: calc(var(--paui-radius-lg, 10px) + 6px);
	background: var(--ui-apc-bg);
	box-shadow: var(
		--aui-shadow-card,
		0 0 0 1px var(--ui-apc-line),
		0 1px 2px rgba(0, 0, 0, 0.04)
	);
}
.ui-apc__pending > .ui-apc__card {
	padding: 16px;
}
.ui-apc__pending[data-leaving] {
	position: absolute;
	top: 4px;
	left: 4px;
	right: 4px;
	pointer-events: none;
	animation: ui-apc-out 280ms var(--ui-apc-ease) both;
}
.ui-apc__pending[data-entering] {
	animation: ui-apc-in 420ms var(--ui-apc-ease) 80ms both;
}
.ui-apc[data-busy] .ui-apc__pending {
	pointer-events: none;
}
.ui-apc__head {
	display: grid;
	grid-template-columns: auto minmax(0, 1fr) auto;
	align-items: start;
	gap: 12px;
}
.ui-apc__icon {
	display: grid;
	place-items: center;
	width: 32px;
	height: 32px;
	border-radius: 9px;
	background: transparent;
	box-shadow: inset 0 0 0 1px var(--ui-apc-line);
	color: var(--ui-apc-ink);
}
.ui-apc__icon svg {
	width: 16px;
	height: 16px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.7;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-apc__titles {
	min-width: 0;
	padding-top: 1px;
}
.ui-apc__title {
	margin: 0;
	overflow: hidden;
	color: var(--ui-apc-ink);
	font-size: 14px;
	font-weight: 550;
	line-height: 20px;
	letter-spacing: -0.011em;
	text-align: start;
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-apc__desc {
	margin: 1px 0 0;
	overflow: hidden;
	font-size: 13px;
	line-height: 18px;
	text-align: start;
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-apc__risk {
	display: inline-flex;
	align-items: center;
	gap: 0;
	height: 22px;
	margin-top: 1px;
	padding: 0 7px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	background: var(--ui-apc-neutral-bg);
	color: var(--ui-apc-text);
	font-size: 12px;
	font-weight: 500;
	line-height: 1;
	white-space: nowrap;
}
.ui-apc__risk-dot {
	display: none;
}
.ui-apc__risk-word {
	white-space: pre;
}
.ui-apc__risk[data-risk="medium"] {
	background: var(--ui-apc-med-bg);
	color: var(--ui-apc-med-ink);
}
.ui-apc__risk[data-risk="high"] {
	background: var(--ui-apc-high-bg);
	color: var(--ui-apc-high-ink);
}
.ui-apc__preview {
	display: grid;
	gap: 12px;
	max-height: 360px;
	overflow-y: auto;
	overscroll-behavior: contain;
	margin-top: 14px;
	padding-top: 14px;
	border-top: 1px solid var(--ui-apc-line);
}
.ui-apc__custom {
	min-width: 0;
}
.ui-apc__custom + .ui-apc__details {
	padding-top: 2px;
}
.ui-apc__details {
	display: grid;
	grid-template-columns: fit-content(min(40%, 180px)) minmax(0, 1fr);
	gap: 6px 16px;
	margin: 0;
}
.ui-apc__detail {
	display: contents;
}
.ui-apc__detail dt {
	min-width: 0;
	overflow: hidden;
	color: var(--ui-apc-muted);
	overflow-wrap: normal;
	text-overflow: ellipsis;
}
.ui-apc__detail dd {
	min-width: 0;
	margin: 0;
	overflow-x: auto;
	color: var(--ui-apc-ink);
	text-align: start;
	overflow-wrap: anywhere;
}
.ui-apc__always {
	display: flex;
	width: fit-content;
	max-width: 100%;
	margin-top: 14px;
	align-items: flex-start;
	gap: 8px;
	min-width: 0;
	cursor: pointer;
	user-select: none;
}
.ui-apc__always-label {
	min-width: 0;
	overflow-wrap: anywhere;
}
.ui-apc__box {
	position: relative;
	display: grid;
	flex: none;
	margin-top: 1.5px;
	width: 16px;
	height: 16px;
}
.ui-apc__box input {
	appearance: none;
	-webkit-appearance: none;
	width: 16px;
	height: 16px;
	margin: 0;
	border-radius: 5px;
	background: var(--ui-apc-bg);
	box-shadow: inset 0 0 0 1px var(--ui-apc-box);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		box-shadow 160ms ease;
}
.ui-apc__box input:hover {
	box-shadow: inset 0 0 0 1px var(--ui-apc-box-hover);
}
.ui-apc__box input:checked {
	background: var(--ui-apc-primary);
	box-shadow: inset 0 0 0 1px var(--ui-apc-primary);
}
.ui-apc__box input:focus-visible {
	outline: 2px solid var(--ui-apc-focus);
	outline-offset: 2px;
}
.ui-apc__box svg {
	position: absolute;
	inset: 0;
	width: 16px;
	height: 16px;
	fill: none;
	stroke: var(--ui-apc-primary-ink);
	stroke-width: 1.8;
	stroke-linecap: round;
	stroke-linejoin: round;
	opacity: 0;
	transform: scale(0.6);
	transition:
		opacity 160ms ease,
		transform 260ms var(--ui-apc-ease);
	pointer-events: none;
}
.ui-apc__box input:checked + svg {
	opacity: 1;
	transform: none;
}
.ui-apc__label {
	overflow: hidden;
	padding: 6px 8px 4px;
	color: var(--ui-apc-muted);
	font-size: 12.5px;
	line-height: 16px;
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-apc[data-label] .ui-apc__pending[data-leaving] {
	top: 30px;
}
.ui-apc[data-actions="card"] {
	padding: 0;
	border-radius: calc(var(--paui-radius-lg, 10px) + 6px);
	background: transparent;
}
.ui-apc[data-actions="card"] .ui-apc__card,
:host([theme="host"]) .ui-apc__card {
	box-shadow: inset 0 0 0 1px var(--ui-apc-line);
}
.ui-apc[data-actions="card"] .ui-apc__pending[data-leaving] {
	top: 0;
	left: 0;
	right: 0;
}
.ui-apc[data-actions="card"][data-label] .ui-apc__pending[data-leaving] {
	top: 26px;
}
.ui-apc[data-actions="card"] .ui-apc__label {
	padding-left: 2px;
}
.ui-apc__card > .ui-apc__foot {
	min-height: 0;
	margin-top: 16px;
	padding: 14px 0 0;
	border-top: 1px solid var(--ui-apc-line);
}
.ui-apc__card > .ui-apc__foot .ui-apc__always {
	margin-top: 0;
}
.ui-apc__foot {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 6px 12px;
	min-height: 44px;
	padding: 6px 2px 2px 10px;
}
.ui-apc__expires {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	min-width: 0;
	color: var(--ui-apc-muted);
	font-size: 12.5px;
	font-variant-numeric: tabular-nums;
	white-space: nowrap;
	transition: color 300ms ease;
}
.ui-apc__expires svg {
	width: 14px;
	height: 14px;
	flex: none;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.5;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-apc__expires[data-low] {
	color: var(--ui-apc-timer-low);
}
.ui-apc__actions {
	display: flex;
	flex: 0 1 auto;
	flex-wrap: wrap;
	justify-content: flex-end;
	gap: 4px;
	min-width: 0;
	margin-left: auto;
}
.ui-apc__btn {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	height: 34px;
	padding: 0 12px;
	border: 0;
	border-radius: calc(var(--paui-radius, 7px) + 3px);
	font: inherit;
	font-size: 13px;
	font-weight: 500;
	line-height: 1;
	white-space: nowrap;
	cursor: pointer;
	-webkit-tap-highlight-color: transparent;
	transition:
		background-color 160ms ease,
		box-shadow 160ms ease,
		transform 160ms var(--ui-apc-ease),
		opacity 160ms ease;
}
.ui-apc__btn:active,
.ui-apc__btn[data-pressed] {
	transform: scale(0.97);
}
.ui-apc__btn:focus-visible {
	outline: 2px solid var(--ui-apc-focus);
	outline-offset: 2px;
}
.ui-apc__btn--primary {
	padding-right: 8px;
	background: var(--ui-apc-primary);
	color: var(--ui-apc-primary-ink);
	box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
}
.ui-apc__btn--primary:hover,
.ui-apc__btn--primary[data-pressed] {
	background: var(--ui-apc-primary-hover);
}
.ui-apc__btn--quiet {
	padding-right: 8px;
	background: transparent;
	color: var(--ui-apc-ink);
}
.ui-apc__btn--quiet:hover,
.ui-apc__btn--quiet[data-pressed] {
	background: var(--ui-apc-hover);
}
.ui-apc__btn--ghost {
	background: transparent;
	color: var(--ui-apc-text);
}
.ui-apc__btn--ghost:hover {
	background: var(--ui-apc-hover);
	color: var(--ui-apc-ink);
}
.ui-apc[data-busy] .ui-apc__btn:not(.ui-apc__approve),
.ui-apc[data-busy] .ui-apc__always {
	opacity: 0.5;
}
.ui-apc[data-busy] .ui-apc__approve {
	cursor: progress;
}
.ui-apc__kbd {
	display: inline-grid;
	place-items: center;
	min-width: 20px;
	height: 20px;
	padding: 0 5px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	background: var(--ui-apc-kbd);
	color: var(--ui-apc-muted);
	font: inherit;
	font-size: 11px;
	font-weight: 500;
	line-height: 1;
}
.ui-apc__btn--primary .ui-apc__kbd {
	background: var(--ui-apc-primary-kbd);
	color: var(--ui-apc-primary-kbd-ink);
}
.ui-apc__spinner {
	width: 20px;
	height: 14px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.8;
	stroke-linecap: round;
	stroke-dasharray: 26 38;
	transform-origin: 50% 50%;
	animation: ui-apc-spin 800ms linear infinite;
}
.ui-apc__resolved {
	display: flex;
	align-items: center;
	gap: 10px;
	min-height: 48px;
	padding: 12px 14px;
	outline: none;
	animation: ui-apc-in 420ms var(--ui-apc-ease) 120ms both;
}
.ui-apc__resolved:focus-visible {
	outline: 2px solid var(--ui-apc-focus);
	outline-offset: -2px;
}
.ui-apc__mark {
	display: grid;
	flex: none;
	place-items: center;
	width: 22px;
	height: 22px;
	border-radius: 50%;
	background: var(--ui-apc-ok-bg);
	color: var(--ui-apc-ok-ink);
	animation: ui-apc-pop 460ms var(--ui-apc-ease) 140ms both;
}
.ui-apc__resolved[data-status="denied"] .ui-apc__mark {
	background: var(--ui-apc-neutral-bg);
	color: var(--ui-apc-text);
}
.ui-apc__mark svg {
	width: 14px;
	height: 14px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.9;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-apc__mark path {
	stroke-dasharray: 1;
	stroke-dashoffset: 1;
	animation: ui-apc-draw 420ms var(--ui-apc-ease) 300ms forwards;
}
.ui-apc__row-title {
	flex: 1 1 auto;
	min-width: 0;
	overflow: hidden;
	color: var(--ui-apc-ink);
	font-size: 13.5px;
	font-weight: 500;
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-apc__row-status {
	flex: none;
	color: var(--ui-apc-muted);
	white-space: nowrap;
}
.ui-apc__sr {
	position: absolute;
	width: 1px;
	height: 1px;
	margin: -1px;
	padding: 0;
	overflow: hidden;
	clip: rect(0 0 0 0);
	white-space: nowrap;
	border: 0;
}
@container (max-width: 400px) {
	.ui-apc__actions {
		flex: 1 1 100%;
		margin-left: 0;
	}
	.ui-apc__foot {
		padding-left: 2px;
	}
	.ui-apc__expires {
		padding-left: 8px;
	}
	.ui-apc__actions .ui-apc__btn {
		flex: 1 1 0;
		padding: 0 10px;
	}
	.ui-apc__kbd {
		display: none;
	}
}
@container (max-width: 340px) {
	.ui-apc__pending > .ui-apc__card {
		padding: 14px;
	}
	.ui-apc__head {
		gap: 10px;
	}
	.ui-apc__risk-word {
		display: none;
	}
	.ui-apc__row-time {
		display: none;
	}
	.ui-apc__details {
		column-gap: 12px;
	}
}
@media (hover: none) {
	.ui-apc__kbd {
		display: none;
	}
}
@keyframes ui-apc-out {
	to {
		opacity: 0;
		transform: translateY(-6px) scale(0.985);
		filter: blur(2px);
	}
}
@keyframes ui-apc-in {
	from {
		opacity: 0;
		transform: translateY(4px);
		filter: blur(2px);
	}
	to {
		opacity: 1;
		transform: none;
		filter: none;
	}
}
@keyframes ui-apc-pop {
	from {
		opacity: 0;
		transform: scale(0.5);
	}
	to {
		opacity: 1;
		transform: none;
	}
}
@keyframes ui-apc-draw {
	to {
		stroke-dashoffset: 0;
	}
}
@keyframes ui-apc-spin {
	to {
		transform: rotate(360deg);
	}
}
@media (prefers-reduced-motion: reduce) {
	.ui-apc,
	.ui-apc *,
	.ui-apc *::before,
	.ui-apc *::after {
		animation-duration: 1ms !important;
		animation-delay: 0ms !important;
		transition-duration: 1ms !important;
	}
	.ui-apc__spinner {
		animation: ui-apc-spin 1.6s linear infinite !important;
	}
	.ui-apc__mark path {
		stroke-dashoffset: 0;
	}
}

.ui-apc__box input { border:0; }
.ui-apc__expires { margin:0; }
.ui-apc__custom slot { display:contents; }
.ui-apc__mark { animation:none; }
.ui-apc__mark path { animation:none; stroke-dashoffset:0; }
.ui-apc__resolved { animation:none; }
.ui-apc__resolved[data-entering] { animation:ui-apc-in 420ms var(--ui-apc-ease) 120ms both; }
.ui-apc__resolved[data-entering] .ui-apc__mark { animation:ui-apc-pop 460ms var(--ui-apc-ease) 140ms both; }
.ui-apc__resolved[data-entering] .ui-apc__mark path { stroke-dashoffset:1; animation:ui-apc-draw 420ms var(--ui-apc-ease) 300ms forwards; }
.result:focus-visible { outline:2px solid var(--ui-apc-focus); outline-offset:2px; }
@media (prefers-reduced-motion:reduce) { .ui-apc__resolved[data-entering] .ui-apc__mark path { stroke-dashoffset:0; } }

:host([variant="inline"]) .ui-apc {
	font-size: .8125rem;
	padding: 0;
	border-radius: 0;
	background: transparent;
	overflow: visible;
	transition: none;
}
:host([variant="inline"]) .pending > .card {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 8px 16px;
	min-height: 36px;
	padding: 6px 0;
	border-radius: 0;
	background: transparent;
	box-shadow: none;
}
:host([variant="inline"]) .ui-apc__head {
	display: block;
	flex: 1 1 12em;
	min-width: 0;
}
:host([variant="inline"]) .ui-apc__title,
:host([variant="inline"]) .ui-apc__desc {
	overflow: visible;
	white-space: normal;
	overflow-wrap: anywhere;
	line-height: 1.45;
}
:host([variant="inline"]) .ui-apc__title {
	font-size: 1em;
}
:host([variant="inline"]) .ui-apc__desc {
	font-size: .9375em;
}
:host([variant="inline"]) .ui-apc__title:focus-visible {
	outline: 2px solid var(--ui-apc-focus);
	outline-offset: 3px;
}
:host([variant="inline"]) .card > .ui-apc__foot {
	flex: 0 1 auto;
	min-width: 0;
	margin: 0;
	padding: 0;
	border: 0;
}
:host([variant="inline"]) .ui-apc__actions {
	flex: 0 1 auto;
	justify-content: flex-start;
	margin: 0;
}
:host([variant="inline"]) .ui-apc__btn {
	flex: 0 1 auto;
	max-width: 100%;
	height: auto;
	min-height: 30px;
	padding: .5em .75em;
	font-size: 1em;
	line-height: 1.3;
	white-space: normal;
	overflow-wrap: anywhere;
}
:host([variant="inline"]) .ui-apc__expires {
	padding: 0;
	font-size: .9375em;
	white-space: normal;
	overflow-wrap: anywhere;
}
:host([variant="inline"]) slot[name="approve"],
:host([variant="inline"]) slot[name="deny"] {
	min-width: 0;
	max-width: 100%;
}
:host([variant="inline"]) ::slotted(button) {
	box-sizing: border-box;
	max-width: 100%;
	white-space: normal;
	overflow-wrap: anywhere;
}
:host([theme="host"][variant="inline"]) .ui-apc {
	font-size: var(--paui-row-font-size, .8125rem);
	box-shadow: none;
}
:host([theme="host"][variant="inline"]) .pending > .card {
	min-height: var(--paui-row-min-height, 36px);
	padding-inline: var(--paui-row-padding-inline, 0px);
}
:host([theme="host"][variant="inline"]) .ui-apc__desc,
:host([theme="host"][variant="inline"]) .ui-apc__expires {
	font-size: var(--paui-row-meta-size, .9375em);
}

</style>
			<section class="approval ui-apc" data-actions="card" role="group" aria-labelledby="title" hidden>
				<div class="pending ui-apc__pending"><div class="card ui-apc__card">
					<div class="ui-apc__head">
						<span class="ui-apc__icon" aria-hidden="true"><slot name="icon"><svg viewBox="0 0 20 20"><path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5zM3 6.5l7 4 7-4M10 10.5V17"/></svg></slot></span>
						<div class="ui-apc__titles"><h3 class="ui-apc__title" id="title" dir="auto"></h3><p class="description ui-apc__desc" id="description" dir="auto"></p></div>
						<span class="risk ui-apc__risk"><span class="ui-apc__risk-dot" aria-hidden="true"></span><span class="risk-label"></span><span class="ui-apc__risk-word"></span></span>
					</div>
					<div class="preview ui-apc__preview"><div class="ui-apc__custom" hidden><slot name="preview"></slot></div><dl class="ui-apc__details"></dl></div>
					<div class="ui-apc__foot">
						<label class="always ui-apc__always"><span class="ui-apc__box"><input type="checkbox"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8.3 6.8 11 12 5.2"/></svg></span><span class="ui-apc__always-label"></span></label>
						<p class="timer ui-apc__expires"></p>
						<div class="actions ui-apc__actions">
							<button type="button" class="deny ui-apc__btn ui-apc__btn--quiet ui-apc__deny" aria-keyshortcuts="Escape"><span class="deny-label"></span><kbd class="ui-apc__kbd" aria-hidden="true">Esc</kbd></button>
							<slot name="deny" hidden></slot>
							<button type="button" class="approve ui-apc__btn ui-apc__btn--primary ui-apc__approve" aria-keyshortcuts="Meta+Enter Control+Enter"><span class="approve-label"></span><kbd class="ui-apc__kbd" aria-hidden="true">⌘↵</kbd><svg class="ui-apc__spinner" viewBox="0 0 16 16" aria-hidden="true" hidden><circle cx="8" cy="8" r="6"/></svg></button>
							<slot name="approve" hidden></slot>
						</div>
					</div>
				</div></div>
				<div class="resolved ui-apc__card ui-apc__resolved" tabindex="-1" hidden>
					<span class="ui-apc__mark" aria-hidden="true"><svg viewBox="0 0 16 16"><path pathLength="1" d="M4.2 8.4 6.9 11 11.8 5.6"/></svg></span>
					<span id="resolved-title" class="resolved-title ui-apc__row-title" dir="auto"></span><span class="result ui-apc__row-status"><span class="result-label"></span><span class="ui-apc__row-extra"></span><span class="ui-apc__row-time"></span></span>
				</div>
				<span id="outcome" class="announcement ui-apc__sr" role="status" aria-live="polite"></span>
			</section>`,this.shadowRoot.querySelector('slot[name="preview"]').addEventListener("slotchange",()=>this.#_());for(let e of["deny","approve"]){let t=this.shadowRoot.querySelector(`slot[name="${e}"]`),a=this.shadowRoot.querySelector(`.${e}`),o={slot:t,fallback:a,custom:void 0};this.#s[e]=o,a.addEventListener("click",()=>{if(!o.custom)this.#p(e)}),t.addEventListener("slotchange",()=>this.#h(o)),t.addEventListener("click",(r)=>{this.#h(o);let n=o.custom?.button;if(!n||!r.composedPath().includes(n)||r.defaultPrevented)return;if(r.preventDefault(),!this.#v(n))this.#p(e)})}if(this.shadowRoot.querySelector("input").addEventListener("change",(e)=>{this.#e.setAlways(e.target.checked)}),this.addEventListener("pointerenter",()=>this.#S("hover",!0)),this.addEventListener("pointerleave",()=>this.#S("hover",!1)),this.addEventListener("focusin",()=>this.#S("focus",!0)),this.addEventListener("focusout",()=>{queueMicrotask(()=>this.#S("focus",this.#g()))}),this.shadowRoot.addEventListener("keydown",(e)=>{if(e.defaultPrevented||e.isComposing||e.repeat)return;if(e.key==="Escape"||e.key==="Enter"&&(e.ctrlKey||e.metaKey)){let t=e.key==="Escape"?"deny":"approve",a=this.#s[t].custom?.button;if(!this.#L()||this.#v(a))return;e.preventDefault(),e.stopPropagation(),this.#p(t)}}),Object.hasOwn(this,"request")){let e=this.request;delete this.request,this.request=e}if(Object.hasOwn(this,"labels")){let e=this.labels;delete this.labels,this.labels=e}}connectedCallback(){if(this.#n=!0,this.#e.setActive(!0,Date.now()),this.#r&&this.#r!=="pending"){let e=this.shadowRoot.querySelector(".pending");e.hidden=!0,e.removeAttribute("data-leaving")}this.#_(),this.#C()}disconnectedCallback(){this.#n=!1,this.#e.setActive(!1,Date.now()),clearInterval(this.#a),clearTimeout(this.#d),clearTimeout(this.#u),this.#a=null,this.shadowRoot.querySelector(".approval").style.height="",this.shadowRoot.querySelector(".pending").removeAttribute("data-entering"),this.shadowRoot.querySelector(".resolved").removeAttribute("data-entering")}set request(e){let t=this.#i,a=this.shadowRoot.activeElement,o=t&&(t.status??"pending")!=="pending"&&(a===this.shadowRoot.querySelector(".resolved")||this.getAttribute("variant")==="inline"&&a===this.shadowRoot.querySelector("h3")),r=this.#g()||this.#o&&this.ownerDocument.activeElement===this.ownerDocument.body;if(this.#e.setRequest(e,Date.now()),!t||!e||t.id!==e.id||t.expiresAt!==e.expiresAt||t.reviewTimeoutMs!==e.reviewTimeoutMs)this.#o=!1;if(this.#_(),this.#C(),o&&e&&(e.status??"pending")==="pending"){let n=e.id;queueMicrotask(()=>{if(!this.isConnected||this.#i?.id!==n||!this.#L()||this.shadowRoot.activeElement!==a&&this.ownerDocument.activeElement!==this.ownerDocument.body)return;for(let i of["approve","deny"]){let l=this.#s[i];this.#h(l);let s=l.custom?.button??l.fallback;if(this.#v(s))continue;if(s.focus(),s.getRootNode().activeElement===s)break}})}if(r&&t&&t.id===e?.id&&(t.status??"pending")==="pending"&&e?.status&&e.status!=="pending"&&this.isConnected){if(this.getAttribute("variant")==="inline")queueMicrotask(()=>{if(this.isConnected&&this.getAttribute("variant")==="inline"&&this.#i?.id===e.id&&this.#i.status!=="pending"&&(this.#g()||this.ownerDocument.activeElement===this.ownerDocument.body))this.shadowRoot.querySelector("h3").focus()});else this.shadowRoot.querySelector(".resolved").focus();this.#o=!1}}get request(){return this.#e.request}get#i(){return this.#e.request}get#m(){return this.#e.state.remainingMs}get#b(){return this.#e.state.expired}get#x(){return this.#e.state.always}#L(){return this.#e.state.canDecide}#g(){let e=this.getRootNode().activeElement;return Boolean(this.shadowRoot.activeElement||e&&e!==this&&this.contains(e))}#v(e){return e?.matches(":disabled")||e?.getAttribute("aria-disabled")==="true"}#h(e){let{slot:t,fallback:a,custom:o}=e,[r,n]=t.assignedElements(),i=!n&&r?.localName==="button"&&r.namespaceURI===this.namespaceURI?r:void 0;if(i!==o?.button){if(o)this.#w(o,!1),this.#f(o.button,"aria-keyshortcuts",o.shortcuts);if(e.custom=i?{button:i,shortcuts:i.getAttribute("aria-keyshortcuts")}:void 0,t.hidden=!i,a.hidden=Boolean(i),i)i.setAttribute("aria-keyshortcuts",a.getAttribute("aria-keyshortcuts"))}if(e.custom)this.#w(e.custom,!this.#L()||this.#m===0)}#w(e,t){if(t){if(e.ariaDisabled===void 0)e.ariaDisabled=e.button.getAttribute("aria-disabled");e.button.setAttribute("aria-disabled","true")}else if(e.ariaDisabled!==void 0)this.#f(e.button,"aria-disabled",e.ariaDisabled),delete e.ariaDisabled}#f(e,t,a){if(a===null)e.removeAttribute(t);else e.setAttribute(t,a)}#p(e){let t=this.#e.decide(e,{now:Date.now(),allowAlways:this.getAttribute("variant")!=="inline"});this.#y(t)}#y(e){if(!e)return;this.#o=this.#g(),this.#_(),this.dispatchEvent(new CustomEvent("paui-approval-decision",{bubbles:!0,composed:!0,detail:e}))}#S(e,t){this.#e.setPaused(e,t,Date.now()),this.#k()}#C(){if(clearInterval(this.#a),this.#a=null,!this.#n||!this.isConnected||!this.#e.state.needsTick)return;this.#a=setInterval(()=>{let e=this.#e.tick(Date.now());if(this.#k(),!this.#e.state.needsTick)clearInterval(this.#a),this.#a=null;this.#y(e)},250)}#k(){let e=this.shadowRoot.querySelector(".timer");if(e.hidden=this.#m===null||(this.#i?.status??"pending")!=="pending",!e.hidden){let a=this.getAttribute("variant")==="inline"?this.#z():null,o=Math.ceil(this.#m/1000),r=this.#e.state.paused;e.textContent=this.#m<=0?this.#b&&a?.expiredPending||a?.deadlinePassed||"승인 기한이 지났어요.":`${o}${a?.timeRemaining??"초 남음"}${r?` · ${a?.timerPaused??"읽는 동안 멈춤"}`:""}`}}#z(){let e=this.getAttribute("variant")==="inline";return{...(this.#i?.locale??(e?this.closest("[lang]")?.lang??this.getRootNode().host?.closest("[lang]")?.lang:""))?.startsWith("en")?{approve:e?"Confirm":"Approve",deny:e?"Cancel":"Deny",always:"Always allow this action",approved:"Approved",denied:"Denied",riskLow:"Low",riskMedium:"Medium",riskHigh:"High",riskSuffix:" risk",alwaysResult:"Always",justNow:"just now",busy:"Sending your decision.",expiredPending:"Approval deadline passed. Requesting denial.",expiredDenied:"Denied because the approval deadline passed.",deadlinePassed:"Approval deadline passed.",timeRemaining:"s remaining",timerPaused:"Paused while reading"}:{approve:e?"확인":"승인",deny:e?"취소":"거절",always:"이 작업은 앞으로도 허용",approved:"승인했어요.",denied:"거절했어요.",riskLow:"낮은 위험",riskMedium:"주의 필요",riskHigh:"높은 위험",riskSuffix:"",alwaysResult:"항상 허용",justNow:"방금",busy:"결정을 전달하고 있어요.",expiredPending:"기한이 지나 거절을 요청했어요.",expiredDenied:"기한이 지나 거절됐어요."},...this.#i?.labels,...this.#t}}#T(e){if(!Number.isFinite(e)||!Number.isFinite(new Date(e).getTime()))return"";let t={hour:"numeric",minute:"2-digit"};try{return new Intl.DateTimeFormat(this.#i.locale??"ko",t).format(e)}catch{return new Intl.DateTimeFormat("ko",t).format(e)}}#_(){let e=this.shadowRoot,t=e.querySelector(".approval");t.hidden=!this.#i;for(let I of Object.values(this.#s))this.#h(I);if(!this.#i){clearTimeout(this.#u),clearTimeout(this.#d),t.style.height="",this.#r=null,this.#c=null;return}let a=this.#i,o=this.getAttribute("variant")==="inline",r=this.#z(),n=a.status??"pending",i=e.querySelector(".pending"),l=e.querySelector(".resolved"),s=this.#r!==n,u=this.#c===a.id,c=!o&&s&&(this.#r==="pending"||n==="pending")&&this.#r!==null&&u&&this.isConnected,f=t.getBoundingClientRect().height;if(s||!u)clearTimeout(this.#u),clearTimeout(this.#d),t.style.height="",i.removeAttribute("data-entering"),l.removeAttribute("data-entering");if(t.dataset.status=n,t.setAttribute("aria-labelledby",n==="pending"||o?"title":"resolved-title"),a.description&&(n==="pending"||o))t.setAttribute("aria-describedby","description");else t.removeAttribute("aria-describedby");let d=this.#e.state.busy;if(t.setAttribute("aria-busy",String(d)),t.toggleAttribute("data-busy",d),n==="pending"||o)i.hidden=!1;else if(c&&this.#r==="pending")i.hidden=!1;else if(s||!u)i.hidden=!0;if(i.toggleAttribute("data-leaving",!o&&n!=="pending"&&u&&!i.hidden),i.inert=!o&&n!=="pending",!o&&n!=="pending")i.setAttribute("aria-hidden","true");else i.removeAttribute("aria-hidden");l.hidden=o||n==="pending";let p=e.querySelector("h3");if(o&&n!=="pending")p.setAttribute("tabindex","-1"),p.setAttribute("aria-describedby","outcome");else p.removeAttribute("tabindex"),p.removeAttribute("aria-describedby");e.querySelector(".ui-apc__icon").hidden=o,e.querySelector(".ui-apc__foot").hidden=o&&n!=="pending",l.dataset.status=n,e.querySelector(".resolved-title").textContent=a.title??"",e.querySelector(".resolved-title").title=a.title??"",e.querySelector("h3").textContent=a.title??"",e.querySelector("h3").title=a.title??"",e.querySelector(".description").textContent=a.description??"",e.querySelector(".description").title=a.description??"",e.querySelector(".description").hidden=!a.description;let h=e.querySelector('slot[name="icon"] svg');h.setAttribute("viewBox",a.icon==="mail"?"0 0 24 24":"0 0 20 20"),h.innerHTML=a.icon==="mail"?'<path d="M4 6.5h16v11H4z"></path><path d="m4.5 7 7.5 6 7.5-6"></path>':'<path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5zM3 6.5l7 4 7-4M10 10.5V17"></path>';let x=e.querySelector(".risk");x.dataset.risk=a.risk??"low",x.hidden=o||!a.risk,e.querySelector(".risk-label").textContent={low:r.riskLow,medium:r.riskMedium,high:r.riskHigh}[a.risk]??"",e.querySelector(".ui-apc__risk-word").textContent=r.riskSuffix;let y=e.querySelector(".ui-apc__custom");y.hidden=e.querySelector('slot[name="preview"]').assignedNodes({flatten:!0}).length===0,e.querySelector(".preview").hidden=o||y.hidden&&!a.details?.length;let g=e.querySelector("dl");g.replaceChildren(),g.hidden=!a.details?.length;for(let I of a.details??[]){let _=document.createElement("div");_.className="detail ui-apc__detail";let z=document.createElement("dt");z.dir="auto",z.textContent=I.label,z.title=I.label;let O=document.createElement("dd");O.dir="auto",O.textContent=I.value,_.append(z,O),g.append(_)}e.querySelector(".always").hidden=o||!a.allowAlways,e.querySelector(".ui-apc__always-label").textContent=r.always,e.querySelector(".approve-label").textContent=r.approve,e.querySelector(".deny-label").textContent=r.deny;let m=e.querySelector("input");m.checked=this.#x;let b=!this.#L()||this.#m===0;m.disabled=b;for(let I of e.querySelectorAll("button"))I.disabled=b,I.setAttribute("aria-disabled",String(b));e.querySelector(".approve kbd").hidden=o||d,e.querySelector(".deny kbd").hidden=o,e.querySelector(".ui-apc__spinner").toggleAttribute("hidden",!d),e.querySelector(".ui-apc__mark path").setAttribute("d",n==="denied"?"M5.2 5.2 10.8 10.8M10.8 5.2 5.2 10.8":"M4.2 8.4 6.9 11 11.8 5.6");let v=n==="approved"?r.approved:n==="denied"?r.denied:"";if(this.#b&&(o||!a.locale?.startsWith("en")))v=n==="denied"?r.expiredDenied:r.expiredPending;e.querySelector(".result-label").textContent=v,e.querySelector(".ui-apc__row-extra").textContent=n==="approved"&&this.#x?` · ${r.alwaysResult}`:"";let k=a.resultTime??this.#T(a.resolvedAt);if(e.querySelector(".ui-apc__row-time").textContent=k&&n!=="pending"?` · ${k}`:"",e.querySelector(".result").hidden=!v,e.querySelector(".announcement").textContent=n==="pending"?this.#b&&o?r.expiredPending:d?r.busy:"":`${v}: ${a.title}`,this.#k(),c){if(n==="pending")i.setAttribute("data-entering","true");else l.setAttribute("data-entering","true"),clearTimeout(this.#u),this.#u=setTimeout(()=>{i.hidden=!0,i.removeAttribute("data-leaving")},this.ownerDocument.defaultView.matchMedia("(prefers-reduced-motion: reduce)").matches?1:300);let I=t.getBoundingClientRect().height;t.style.height=`${f}px`,t.offsetHeight,t.style.height=`${I}px`,this.#d=setTimeout(()=>{t.style.height="",i.removeAttribute("data-entering"),l.removeAttribute("data-entering")},740)}this.#r=n,this.#c=a.id}}if(!customElements.get("paui-approval-card"))customElements.define("paui-approval-card",PS);class qS extends HTMLElement{static observedAttributes=["expanded","label"];#e;#t;#a=null;#n;constructor(){super();this.attachShadow({mode:"open"}).innerHTML=`
			<style>
				:host { display: block; min-inline-size: 0; color: var(--paui-ink, #ebebee); }
				[part="trigger"] {
					box-sizing: border-box;
					display: flex;
					align-items: center;
					gap: var(--paui-space-6, 6px);
					inline-size: 100%;
					min-block-size: var(--paui-row-min-height, var(--paui-control-lg, 32px));
					padding: var(--paui-space-6, 6px) var(--paui-row-padding-inline, var(--paui-space-8, 8px));
					border: 0;
					border-radius: var(--paui-radius, 7px);
					background: transparent;
					color: inherit;
					font: inherit;
					font-size: var(--paui-row-font-size, inherit);
					text-align: start;
					cursor: pointer;
				}
				[part="trigger"]:hover { background: var(--paui-subtle, rgb(255 255 255 / 7%)); }
				[part="trigger"]:focus-visible {
					outline: 2px solid var(--paui-focus, #4d8dff);
					outline-offset: -2px;
				}
				[part="summary"] { flex: 1; min-inline-size: 0; overflow-wrap: anywhere; }
				slot[name="icon"] { display: contents; }
				[part="indicator"] {
					flex: none;
					inline-size: 6px;
					block-size: 6px;
					margin-inline: 4px;
					border: solid currentColor;
					border-width: 0 1px 1px 0;
					transform: translateY(-2px) rotate(45deg);
				}
				:host([expanded]) [part="indicator"] { transform: translateY(2px) rotate(225deg); }
				:host([hide-indicator]) [part="indicator"] { display: none; }
				[hidden] { display: none !important; }
			</style>
			<button type="button" part="trigger" aria-expanded="false" aria-controls="disclosure-panel">
				<slot name="icon" part="icon" aria-hidden="true"></slot>
				<span part="summary"><slot name="summary"></slot></span>
				<span part="indicator" aria-hidden="true"></span>
			</button>
			<slot name="trigger" hidden></slot>
			<div id="disclosure-panel" part="panel" hidden><slot></slot></div>
		`,this.#e=this.shadowRoot.querySelector("button"),this.#t=this.shadowRoot.querySelector('slot[name="trigger"]'),this.#n=this.shadowRoot.getElementById("disclosure-panel"),this.#e.addEventListener("click",()=>this.#o()),this.#t.addEventListener("slotchange",()=>this.#r()),this.#t.addEventListener("click",(e)=>{this.#r();let t=this.#a?.button;if(!t||!e.composedPath().includes(t)||e.defaultPrevented||t.matches(":disabled"))return;if(t.type!=="button")e.preventDefault();this.#o()})}connectedCallback(){if(this.#r(),!Object.hasOwn(this,"expanded"))return;let e=this.expanded;delete this.expanded,this.expanded=e}get primaryControl(){return this.#a?.button??this.#e}get panel(){return this.#n}get expanded(){return this.hasAttribute("expanded")}set expanded(e){this.toggleAttribute("expanded",Boolean(e))}attributeChangedCallback(e){if(e==="label"){this.#c();return}if(!this.expanded){let t=this.getRootNode().activeElement;if(this.#n.querySelector("slot").assignedElements().some((o)=>o.contains(t)))this.primaryControl.focus({preventScroll:!0})}this.primaryControl.setAttribute("aria-expanded",String(this.expanded)),this.#n.hidden=!this.expanded}#o(){let e=!this.expanded;if(this.dispatchEvent(new CustomEvent("paui-toggle",{detail:{expanded:e},bubbles:!0,composed:!0,cancelable:!0}))&&!this.hasAttribute("controlled"))this.expanded=e}#r(){let[e,t]=this.#t.assignedElements(),a=!t&&e?.localName==="button"&&e.namespaceURI===this.namespaceURI?e:null,o=this.#a;if(a===(o?.button??null))return;if(o)this.#d(o),this.#u(o.button,"aria-expanded",o.expanded);this.#a=a?{button:a,expanded:a.getAttribute("aria-expanded")}:null,this.#t.hidden=!a,this.#e.hidden=Boolean(a),this.primaryControl.setAttribute("aria-expanded",String(this.expanded)),this.#c()}#c(){let e=this.getAttribute("label"),t=this.#a;if(!t)this.#u(this.#e,"aria-label",e||null);else if(e){if(t.label===void 0)t.label=t.button.getAttribute("aria-label");t.button.setAttribute("aria-label",e)}else this.#d(t)}#d(e){if(e.label===void 0)return;this.#u(e.button,"aria-label",e.label),delete e.label}#u(e,t,a){if(a===null)e.removeAttribute(t);else e.setAttribute(t,a)}}function Um(){if(!customElements.get("paui-disclosure"))customElements.define("paui-disclosure",qS)}Um();var Zz=customElements.get("paui-disclosure");function $z(){return typeof window<"u"}function pc(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Hm(e){if(!$z())return!1;return e instanceof HTMLElement||e instanceof pc(e).HTMLElement}var Fm={...ut};var NS={};function Rl(e,t){let a=_e(NS);if(a.current===NS)a.current=e(t);return a}var Zm=Fm.useInsertionEffect,Gz=Zm&&Zm!==Fm.useLayoutEffect?Zm:(e)=>e();function US(e){let t=Rl(jz).current;return t.next=e,Gz(t.effect),t.trampoline}function jz(){let e={next:void 0,callback:Vz,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Vz(){}var Xz=()=>{},HS=typeof document<"u"?ms:Xz;function Dl(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t};return}var FS={};function Ml(e,t,a,o,r){if(!a&&!o&&!r&&!e)return mc(t);let n=mc(e);if(t)n=El(n,t);if(a)n=El(n,a);if(o)n=El(n,o);if(r)n=El(n,r);return n}function ZS(e){if(e.length===0)return FS;if(e.length===1)return mc(e[0]);let t=mc(e[0]);for(let a=1;a<e.length;a+=1)t=El(t,e[a]);return t}function mc(e){if(GS(e))return{...e(FS)};return Wz(e)}function El(e,t){if(GS(t))return t(e);return Kz(e,t)}function Wz(e){let t={...e};for(let a in t){let o=t[a];if($S(a,o))t[a]=jS(o)}return t}function Kz(e,t){if(!t)return e;for(let a in t){let o=t[a];switch(a){case"style":{e[a]=Dl(e.style,o);break}case"className":{e[a]=$m(e.className,o);break}default:if($S(a,o))e[a]=Yz(e[a],o);else e[a]=o}}return e}function $S(e,t){let a=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return a===111&&o===110&&r>=65&&r<=90&&(typeof t==="function"||typeof t>"u")}function GS(e){return typeof e==="function"}function Yz(e,t){if(!t)return e;if(!e)return jS(t);return(...a)=>{let o=a[0];if(VS(o)){let n=o;Ol(n);let i=t(...a);if(!n.baseUIHandlerPrevented)e?.(...a);return i}let r=t(...a);return e?.(...a),r}}function jS(e){if(!e)return e;return(...t)=>{let a=t[0];if(VS(a))Ol(a);return e(...t)}}function Ol(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function $m(e,t){if(t){if(e)return t+" "+e;return t}return e}function VS(e){return e!=null&&typeof e==="object"&&"nativeEvent"in e}function Qz(e,t){return function(o,...r){let n=new URL(e);return n.searchParams.set("code",o.toString()),r.forEach((i)=>n.searchParams.append("args[]",i)),`${t} error #${o}; visit ${n} for the full message.`}}var Jz=Qz("https://base-ui.com/production-error","Base UI"),XS=Jz;var e4=jr(void 0);function WS(e=!1){let t=Xr(e4);if(t===void 0&&!e)throw Error(XS(16));return t}function KS(e){let{focusableWhenDisabled:t,disabled:a,composite:o=!1,tabIndex:r=0,isNativeButton:n}=e,i=o&&t!==!1,l=o&&t===!1;return{props:ci(()=>{let u={onKeyDown(c){if(a&&t&&c.key!=="Tab")c.preventDefault()}};if(!o){if(u.tabIndex=r,!n&&a)u.tabIndex=t?r:-1}if(n&&(t||i)||!n&&a)u["aria-disabled"]=a;if(n&&(!t||l))u.disabled=a;return u},[o,a,t,i,l,n,r])}}function hc(e,t,{detail:a=0,pointerType:o=""}={}){e.dispatchEvent(new(pc(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:a,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function YS(e={}){let{disabled:t=!1,focusableWhenDisabled:a,tabIndex:o=0,native:r=!0,composite:n}=e,i=_e(null),l=WS(!0),s=n??l!==void 0,{props:u}=KS({focusableWhenDisabled:a,disabled:t,composite:s,tabIndex:o,isNativeButton:r}),c=lo(()=>{let p=i.current;if(!Gm(p))return;if(s&&t&&u.disabled===void 0&&p.disabled)p.disabled=!1},[t,u.disabled,s]);HS(c,[c]);let f=lo((p={})=>{let{onClick:h,onMouseDown:x,onKeyUp:y,onKeyDown:g,onPointerDown:m,...b}=p;return Ml({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){if(!t)x?.(v)},onKeyDown(v){if(t)return;if(Ol(v),g?.(v),v.baseUIHandlerPrevented)return;let k=v.target===v.currentTarget,I=v.currentTarget,_=Gm(I),z=!r&&t4(I),O=k&&(r?_:!z),B=v.key==="Enter",ae=v.key===" ",we=I.getAttribute("role"),nt=we?.startsWith("menuitem")||we==="option"||we==="gridcell";if(k&&s&&ae){if(v.defaultPrevented&&nt)return;if(v.preventDefault(),!r||_)v.preventBaseUIHandler(),hc(I,v);return}if(!O||r||!ae&&!B){if(k&&z&&ae)v.preventDefault();return}if(v.defaultPrevented)return;if(v.preventDefault(),B)v.preventBaseUIHandler(),hc(I,v)},onKeyUp(v){if(t)return;if(Ol(v),y?.(v),v.target===v.currentTarget&&r&&s&&Gm(v.currentTarget)&&v.key===" "){v.preventDefault();return}if(v.baseUIHandlerPrevented)return;if(v.target===v.currentTarget&&!r&&!s&&!v.defaultPrevented&&v.key===" ")v.preventBaseUIHandler(),hc(v.currentTarget,v)},onPointerDown(v){if(t){v.preventDefault();return}m?.(v)}},r?{type:"button"}:{role:"button"},u,b)},[t,u,s,r]),d=US((p)=>{i.current=p,c()});return{getButtonProps:f,buttonRef:d}}function Gm(e){return Hm(e)&&e.tagName==="BUTTON"}function t4(e){return Hm(e)&&e.tagName==="A"&&Boolean(e.href)}function jm(e,t,a,o){let r=Rl(JS).current;if(a4(r,e,t,a,o))e1(r,[e,t,a,o]);return r.callback}function QS(e){let t=Rl(JS).current;if(o4(t,e))e1(t,e);return t.callback}function JS(){return{callback:null,cleanup:null,refs:[]}}function a4(e,t,a,o,r){return e.refs[0]!==t||e.refs[1]!==a||e.refs[2]!==o||e.refs[3]!==r}function o4(e,t){return e.refs.length!==t.length||e.refs.some((a,o)=>a!==t[o])}function e1(e,t){if(e.refs=t,t.every((a)=>a==null)){e.callback=null;return}e.callback=(a)=>{if(e.cleanup)e.cleanup(),e.cleanup=null;if(a!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let n=t[r];if(n==null)continue;switch(typeof n){case"function":{let i=n(a);if(typeof i==="function")o[r]=i;break}case"object":{n.current=a;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let n=t[r];if(n==null)continue;switch(typeof n){case"function":{let i=o[r];if(typeof i==="function")i();else n(null);break}case"object":{n.current=null;break}default:}}}}}}var r4=parseInt(Kr,10);function t1(e){return r4>=e}function Vm(e){if(!Vr(e))return null;let t=e,a=t.props;return(t1(19)?a?.ref:t.ref)??null}var Nxa=Object.freeze([]),Gn=Object.freeze({});function a1(e,t){let a={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let n=t[o](r);if(n!=null)Object.assign(a,n);continue}if(r===!0)a[`data-${o.toLowerCase()}`]="";else if(r)a[`data-${o.toLowerCase()}`]=r.toString()}return a}function o1(e,t){return typeof e==="function"?e(t):e}function r1(e,t){return typeof e==="function"?e(t):e}function n1(e,t,a={}){let o=t.render;if(a.enabled!==!1)o=s4(o);let r=n4(t,a,o);if(a.enabled===!1)return null;let n=a.state??Gn;return u4(e,o,r,n)}function n4(e,t,a){let{className:o,style:r}=e,{state:n=Gn,ref:i,props:l,stateAttributesMapping:s,enabled:u=!0}=t,c=u?o1(o,n):void 0,f=u?r1(r,n):void 0,d=u?a1(n,s):Gn,p=u&&l?i4(l):void 0,h=u?Dl(d,p)??{}:Gn;if(typeof document<"u")if(!u)jm(null,null);else if(Array.isArray(i))h.ref=QS([h.ref,Vm(a),...i]);else h.ref=jm(h.ref,Vm(a),i);if(!u)return Gn;if(c!==void 0)h.className=$m(h.className,c);if(f!==void 0)h.style=Dl(h.style,f);return h}function i4(e){if(Array.isArray(e))return ZS(e);return Ml(void 0,e)}var l4=Symbol.for("react.lazy");function s4(e){if(e?.$$typeof!==l4)return e;let t=fs.toArray(e)[0];return Vr(t)?t:e}function u4(e,t,a,o){if(t){if(typeof t==="function")return t(a,o);let r=Ml(a,t.props);return r.ref=a.ref,ps(t,r)}return c4(e,a)}function c4(e,t){if(e==="button")return ue("button",{type:"button",...t,key:t.key});if(e==="img")return ue("img",{alt:"",...t,key:t.key});return ue(e,t)}var Xm=io(function(t,a){let{render:o,className:r,disabled:n=!1,focusableWhenDisabled:i=!1,nativeButton:l=!0,style:s,...u}=t,{getButtonProps:c,buttonRef:f}=YS({disabled:n,focusableWhenDisabled:i,native:l});return n1("button",t,{state:{disabled:n},ref:[a,f],props:[u,c]})});function i1(e){var t,a,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(a=i1(e[t]))&&(o&&(o+=" "),o+=a)}else for(a in e)e[a]&&(o&&(o+=" "),o+=a);return o}function l1(){for(var e,t,a=0,o="",r=arguments.length;a<r;a++)(e=arguments[a])&&(t=i1(e))&&(o&&(o+=" "),o+=t);return o}var s1=(e)=>typeof e==="boolean"?`${e}`:e===0?"0":e,u1=l1,c1=(e,t)=>(a)=>{var o;if((t===null||t===void 0?void 0:t.variants)==null)return u1(e,a===null||a===void 0?void 0:a.class,a===null||a===void 0?void 0:a.className);let{variants:r,defaultVariants:n}=t,i=Object.keys(r).map((u)=>{let c=a===null||a===void 0?void 0:a[u],f=n===null||n===void 0?void 0:n[u];if(c===null)return null;let d=s1(c)||s1(f);return r[u][d]}),l=a&&Object.entries(a).reduce((u,c)=>{let[f,d]=c;if(d===void 0)return u;return u[f]=d,u},{}),s=t===null||t===void 0?void 0:(o=t.compoundVariants)===null||o===void 0?void 0:o.reduce((u,c)=>{let{class:f,className:d,...p}=c;return Object.entries(p).every((h)=>{let[x,y]=h;return Array.isArray(y)?y.includes({...n,...l}[x]):{...n,...l}[x]===y})?[...u,f,d]:u},[]);return u1(e,i,s,a===null||a===void 0?void 0:a.class,a===null||a===void 0?void 0:a.className)};var wa=(e,t=0)=>{let a=new Int32Array(e.length);for(let o=0;o<e.length;o++)a[o]=e.charCodeAt(o)-48-t;return a},gc=(e)=>{let t=new Int32Array(e.length+1);for(let a=0;a<e.length;a++)t[a+1]=t[a]+e[a];return t},Zo=(e)=>{let t=new Int32Array(e.length),a=0;for(let o=0;o<e.length;o++){let r=e.charCodeAt(o)-48;a+=r>>>1^-(r&1),t[o]=a}return t};var d4=[],zr=gc(wa("E050000200528200000000200015000002002182000001120000000302220200020004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010")),f4=gc(wa(":11111111211111119311546544411119731869:67139741568643244111111111116111415121431343415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3"));var p4=(()=>{let e=zr.length-1,t=new Int32Array(e);for(let r=e-1;r>=0;r--){let n=1,i=r+1;for(let l=zr[r];l<zr[r+1];l++)n+=t[i],i+=t[i];t[r]=n}let a=new Int32Array(zr[e]),o=0;for(let r=0;r<e;r++){let n=r+1;for(let i=zr[r];i<zr[r+1];i++)a[o++]=n,n+=t[n]}return a})(),m4=wa("02000000000000900<=0?000B000000F00ŎI0J0LNPRTVX0000]_a0000000000000000000000qrs0000000yŎ00000000000Ŏ0000000Ŏ00000000000000000000000000000000000000000000000000000000000000Ê000000000000000000000Ý000000000000000000ï0000000÷0øùúûüýþÿĀāĂăĄą000000000000000000000000000000000000000000Ħ0ħĩ00000000000000000000Ļļ00000ū000000",1),h4=gc(wa("123333593463463635126367151576")),g4=wa("93203242383253248325D>E?F@03263243255B:032325523853:0325B:8GA032542H<C=12727B:03253;D>E?3257D>03258432585:0325B:;0328B:032"),x4=wa("01211311455155555567811194::::::::;;;:::952888<151=52>>?51921@ABCD;;;588595;9999:9?995;9E11;FGGHGGGGHGG1GG1GG1GGGGGG999IJ;;;;999I;;;;;;1581:5;;;;;11;2;;;;;9:K555544444444444444488855555;;;;;;;;;;;;;;;;;;;;;;225?59555;;L8M?D911199995DI188"),b4=Zo("0202002020200202020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020020200200200200200200200200200202000200202002020022020020020020020020020020020020002002002000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j00020020002002000200200020020002002000200200020002000200000200200200200200020002000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200"),v4=(()=>{let e=new Int32Array(318).fill(-1),t=Zo("02422242:22222224222422224244222222242222224444224226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222"),a=Zo("0222222222222222222220222222222222222222222222142222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222Ŀł222222222222222222");for(let o=0;o<t.length;o++)e[t[o]]=a[o];return e})(),L4="container|break-after-all break-after-auto break-after-avoid break-after-avoid-page break-after-column break-after-left break-after-page break-after-right|break-before-all break-before-auto break-before-avoid break-before-avoid-page break-before-column break-before-left break-before-page break-before-right|break-inside-auto break-inside-avoid break-inside-avoid-column break-inside-avoid-page|box-decoration-clone box-decoration-slice|box-border box-content|contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group|not-sr-only sr-only|float-end float-left float-none float-right float-start|clear-both clear-end clear-left clear-none clear-right clear-start|isolate isolation-auto|overflow-auto overflow-clip overflow-hidden overflow-scroll overflow-visible|overflow-x-auto overflow-x-clip overflow-x-hidden overflow-x-scroll overflow-x-visible|overflow-y-auto overflow-y-clip overflow-y-hidden overflow-y-scroll overflow-y-visible|overscroll-auto overscroll-contain overscroll-none|overscroll-x-auto overscroll-x-contain overscroll-x-none|overscroll-y-auto overscroll-y-contain overscroll-y-none|absolute fixed relative static sticky|collapse invisible visible|justify-around justify-baseline justify-between justify-center justify-center-safe justify-end justify-end-safe justify-evenly justify-normal justify-start justify-stretch|justify-items-center justify-items-center-safe justify-items-end justify-items-end-safe justify-items-normal justify-items-start justify-items-stretch|justify-self-auto justify-self-center justify-self-center-safe justify-self-end justify-self-end-safe justify-self-start justify-self-stretch|items-baseline items-baseline-last items-center items-center-safe items-end items-end-safe items-start items-stretch|self-auto self-baseline self-baseline-last self-center self-center-safe self-end self-end-safe self-start self-stretch|place-content-around place-content-baseline place-content-between place-content-center place-content-center-safe place-content-end place-content-end-safe place-content-evenly place-content-start place-content-stretch|place-items-baseline place-items-center place-items-center-safe place-items-end place-items-end-safe place-items-start place-items-stretch|place-self-auto place-self-center place-self-center-safe place-self-end place-self-end-safe place-self-start place-self-stretch|antialiased subpixel-antialiased|italic not-italic|normal-nums|ordinal|slashed-zero|lining-nums oldstyle-nums|proportional-nums tabular-nums|diagonal-fractions stacked-fractions|no-underline overline|capitalize lowercase normal-case uppercase|truncate|whitespace-break-spaces whitespace-normal whitespace-nowrap whitespace-pre whitespace-pre-line whitespace-pre-wrap|break-all break-keep break-normal break-words|wrap-anywhere wrap-break-word wrap-normal|hyphens-auto hyphens-manual hyphens-none|mix-blend-color mix-blend-color-burn mix-blend-color-dodge mix-blend-darken mix-blend-difference mix-blend-exclusion mix-blend-hard-light mix-blend-hue mix-blend-lighten mix-blend-luminosity mix-blend-multiply mix-blend-normal mix-blend-overlay mix-blend-plus-darker mix-blend-plus-lighter mix-blend-saturation mix-blend-screen mix-blend-soft-light|table-auto table-fixed|caption-bottom caption-top|backface-hidden backface-visible|appearance-auto appearance-none|scheme-dark scheme-light scheme-light-dark scheme-normal scheme-only-dark scheme-only-light|field-sizing-content field-sizing-fixed|pointer-events-auto pointer-events-none|resize resize-none resize-x resize-y|snap-align-none snap-center snap-end snap-start|snap-always snap-normal|snap-both snap-none snap-x snap-y|snap-mandatory snap-proximity|touch-auto touch-manipulation touch-none|touch-pan-left touch-pan-right touch-pan-x|touch-pan-down touch-pan-up touch-pan-y|touch-pinch-zoom|select-all select-auto select-none select-text|forced-color-adjust-auto forced-color-adjust-none|normal size|baseline bottom middle sub super text-bottom text-top top|bounce none ping pulse spin|auto square video|auto fr max min|none|auto full px|fixed local scroll|clip-border clip-content clip-padding clip-text|origin-border origin-content origin-padding|bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right|no-repeat repeat repeat-round repeat-space repeat-x repeat-y|auto contain cover|blend-color blend-color-burn blend-color-dodge blend-darken blend-difference blend-exclusion blend-hard-light blend-hue blend-lighten blend-luminosity blend-multiply blend-normal blend-overlay blend-saturation blend-screen blend-soft-light|to-b to-bl to-br to-l to-r to-t to-tl to-tr|auto dvh fit full lh lvh max min px screen svh|dashed dotted double hidden none solid|collapse separate|px|auto|full|around baseline between center center-safe end end-safe evenly normal start stretch|alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out|dashed dotted double solid wavy|auto from-font|reverse|initial|in in-out initial linear out|col col-reverse row row-reverse|nowrap wrap wrap-reverse|auto initial none|black bold extrabold extralight light medium normal semibold thin|condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow-col flow-col-dense flow-dense flow-row flow-row-dense|none subgrid|auto dvh dvw fit full lh lvh lvw max min px screen svh svw|block flex grid table|auto dvw fit full lvw max min px screen svw|loose none normal px relaxed snug tight|through|item|inside outside|decimal disc none|auto px|clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip|add exclude intersect subtract|alpha luminance match|origin-border origin-content origin-fill origin-padding origin-stroke origin-view|type-alpha type-luminance|circle ellipse|closest-corner closest-side farthest-corner farthest-side|at-bottom at-bottom-left at-bottom-right at-center at-left at-left-bottom at-left-top at-right at-right-bottom at-right-top at-top at-top-left at-top-right|dvh fit full lh lvh max min none px screen svh|dvw fit full lvw max min none px screen svw|auto dvh dvw fit full lvh lvw max min none prose px svh svw|auto dvh dvw fit full lh lvh lvw max min none px screen svh svw|auto dvh dvw fit full lvh lvw max min none px screen svh svw|contain cover fill none scale-down|first last none|distant dramatic midrange near none normal|inset|full none|3d|auto smooth|gutter-auto gutter-both gutter-stable|auto none thin|auto dvh dvw fit full lvh lvw max min px svh svw|base|center end justify left right start|clip ellipsis|balance nowrap pretty wrap|normal tight tighter wide wider widest|cpu gpu none|3d flat|all colors none opacity shadow transform|discrete normal|full px|auto dvh dvw fit full lvh lvw max min px screen svh svw|auto contents scroll transform".split("|").map((e)=>e.split(" ")),d1=Zo("0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4426046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422"),y4=Zo("ɞ222222222222222222222222222222222222222222222222222222222222˓4222226>6ʮ22ʵʸʵʸʵ42ʲ2ʑ22>62144ɴɯɲɯɲ22ɩ42222ɠ2ɟ26622ɐɋ244ƸƵ222]d24242ǖǓƚ¼ȣ2263ȠȝȠ2222222Ǜ222222222222222222ƺƵ2ƶƭ2222222422222ƔƉ22222222222222222222144Şś22Śŗ222222222222222222222İ2ĩ68ĞěĞəŰ4Ę£¦ĕ822ČĉČ2ċ2222622"),w4=Zo("02222222222222222222222222222222222222222222222222222222222222222202021422222222CF2200GJ021KP222?B0WZ2Y10^2222K00N202QT2m0000120porsv22y|{:22p22222222QT2E000gSVI00000q2<40000@00000G000 00000000000000021K¢¡00¤0000000000000000000002§ª>=>U1¬222±2²2222»¾000¡¤2¥"),f1=new Int32Array(974),p1=new Int32Array(974),m1=new Int32Array(974),Wm="",Km=new Int32Array(1008);{let e=new Map,t=0,a=0;for(let o=0;o<d1.length;o++)for(let r of L4[w4[o]]){let n=e.get(r);if(n===void 0)n=t++,e.set(r,n),Km[n*2]=Wm.length,Km[n*2+1]=r.length,Wm+=r;f1[a]=d1[o],p1[a]=y4[o],m1[a]=n,a++}}var S4=Zo("0b2N:222`>F@286¦2@H2D266226FB22B2>BD\\6N22222Z222"),C4=gc(wa("1::2222232:222:22:22>222222:22:222132251111131114")),k4=Zo("24A;33N=C@H4A;33N=C@<2;363@QTQC¸ŴŽ2R2=18cƴÅŅÜÛŲǛȆ:ħ25=11D3A@216Er25;11B3?<438Cn9@7=<8192>2E121@9@EHE@9>2T25511<398216=V25511<398216=ƧNž2ĈÝ242L222290000f22500³222"),_4=wa("Ĳ"),I4=wa(""),A4=wa("1"),z4="* ** after backdrop before details-content file first-letter first-line marker placeholder selection",h1={GROUP_COUNT:379,customValidatorNames:d4,edgeStart:zr,labelStart:f4,labelText:"@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom",edgeTarget:p4,nodeGroup:m4,nodeVlist:v4,vlistPat:h4,vlistOps:g4,vlistRef:x4,vlistGroup:b4,litAnchor:f1,litGroup:p1,litPool:m1,poolOffsets:Km,poolText:Wm,adjGid:S4,adjStart:C4,adjTgt:k4,patGid:_4,patTgt:I4,postfixLookupGroups:A4,orderSensitiveModifiers:z4};var Ym=(e,t,a)=>{let o=2166136261;for(let r=t;r<a;r++)o=Math.imul(o^e.charCodeAt(r),16777619);return o},T4=(e,t,a)=>{let o=a-t,r=Math.imul(o,2654435761)^e.charCodeAt(t);if(o>3){let n=o>>2,i=o>>1;r=Math.imul(r^e.charCodeAt(t+1)<<8^e.charCodeAt(t+2)<<16^e.charCodeAt(t+n),2246822507),r=Math.imul(r^e.charCodeAt(t+i)<<8^e.charCodeAt(t+i+n)<<16^e.charCodeAt(a-3),3266489909),r^=e.charCodeAt(a-2)<<8^e.charCodeAt(a-1)<<16}return r^r>>>15|0},g1=(e,t,a={})=>{let{GROUP_COUNT:o,edgeStart:r,labelStart:n,labelText:i,edgeTarget:l,nodeGroup:s,nodeVlist:u,vlistPat:c,vlistOps:f,vlistRef:d,vlistGroup:p,litAnchor:h,litGroup:x,litPool:y,poolOffsets:g,poolText:m,adjGid:b,adjStart:v,adjTgt:k,patGid:I,patTgt:_,postfixLookupGroups:z,customValidatorNames:O,orderSensitiveModifiers:B}=e,ae=new Int32Array(o).fill(-1);for(let w=0;w<b.length;w++)ae[b[w]]=w;let we=new Int32Array(d.length+1);for(let w=0;w<d.length;w++)we[w+1]=we[w]+c[d[w]+1]-c[d[w]];let nt=new Uint8Array(o);for(let w=0;w<z.length;w++)nt[z[w]]=1;let Dt=r.length-1,Kt=new Uint8Array(Dt),Se=0,at=!0;for(let w=0;w<h.length;w++){Kt[h[w]]=1;let T=g[y[w]*2+1];if(T>Se)Se=T;let R=m.charCodeAt(g[y[w]*2]);if(R===91||R===40)at=!1}let Fe=1;while(Fe<h.length*2)Fe<<=1;let vt=new Int32Array(Fe).fill(-1);for(let w=0;w<h.length;w++){let T=g[y[w]*2],R=(Ym(m,T,T+g[y[w]*2+1])^Math.imul(h[w],2654435761)|0)&Fe-1;while(vt[R]!==-1)R=R+1&Fe-1;vt[R]=w}let la=(w,T,R,q)=>{let j=(Ym(T,R,q)^Math.imul(w,2654435761)|0)&Fe-1,U=q-R;for(;;){let Y=vt[j];if(Y===-1)return-1;if(h[Y]===w&&g[y[Y]*2+1]===U){let Te=g[y[Y]*2],ne=!0;for(let H=0;H<U;H++)if(m.charCodeAt(Te+H)!==T.charCodeAt(R+H)){ne=!1;break}if(ne)return x[Y]}j=j+1&Fe-1}},Dr=a.cacheSize??8192,Sa=a.prefix??e.prefix??"",ql=Sa===""?"":Sa+":",jo=ql.length,_c=(O??[]).map((w)=>{let T=t&&t[w];if(!T)throw Error("cn: missing validator "+w);return T}),Nl=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,Wn=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,Vo=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,Ul=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,st=0,Xo=-1,Kn=-1,Ca=-1,to=-1,Hl=(w)=>w>=97&&w<=122||w>=65&&w<=90||w>=48&&w<=57||w===95,Fl=(w,T,R)=>{if(st=0,Xo=-1,R-T<3)return;let q=w.charCodeAt(T),j=w.charCodeAt(R-1);if(q===91&&j===93)st=1;else if(q===40&&j===41)st=2;else return;Ca=T+1,to=R-1;let U=T+1;if(Hl(w.charCodeAt(U))){U++;while(U<R-1){let Y=w.charCodeAt(U);if(!Hl(Y)&&Y!==45)break;U++}if(U<R-2&&w.charCodeAt(U)===58)Xo=T+1,Kn=U,Ca=U+1}},Er=(w,T,R,q)=>{if(R-T!==q.length)return!1;for(let j=0;j<q.length;j++)if(w.charCodeAt(T+j)!==q.charCodeAt(j))return!1;return!0},Wo=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,Zl=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,Mr=(w)=>!!w&&!Number.isNaN(Number(w)),$l=(w,T,R)=>{if(R-T<11||!Er(w,T,T+10,"@container"))return!1;if(w.charCodeAt(T+10)===47)return R-T>=12;let q=w.charCodeAt(T+11);return q===115&&R-T>=17&&Er(w,T+10,T+16,"-size/")||q===110&&R-T>=19&&Er(w,T+10,T+18,"-normal/")},Ic=[1,1,1,1,1,1,1,1,2,2,2,2,2,2,2],Gl="length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight".split("|").map((w)=>w.split(" ")),D=[2,3,1,0,0,0,4,5,0,0,0,0,0,1,1],P=(w,T,R,q)=>{if(w>=10){if(w>=25)return _c[w-25](T.slice(R,q));let j=w-10;if(st!==Ic[j])return!1;if(Xo>=0){for(let U of Gl[j])if(Er(T,Xo,Kn,U))return!0;return!1}switch(D[j]){case 0:return!1;case 1:return!0;case 2:{let U=T.slice(Ca,to);return Nl.test(U)&&!Wn.test(U)}case 3:return Mr(T.slice(Ca,to));case 4:return Ul.test(T.slice(Ca,to));default:return Vo.test(T.slice(Ca,to))}}switch(w){case 0:return!0;case 1:return st===0;case 2:return st===1;case 3:return st===2;case 4:return Wo.test(T.slice(R,q));case 5:return Mr(T.slice(R,q));case 6:{let j=T.slice(R,q);return!!j&&Number.isInteger(Number(j))}case 7:return q>R&&T.charCodeAt(q-1)===37&&Mr(T.slice(R,q-1));case 8:return Zl.test(T.slice(R,q));default:return $l(T,R,q)}},ve=new Set(typeof B==="string"?B.split(" "):B),Ko=(w,T,R,q,j,U)=>{let Y=Ym(T,R,q)^(j?2654435769:0)|0,Te=w.get(Y);if(Te!==void 0)e:for(let Z=0;Z<Te.length;Z++){let J=Te[Z];if(J.imp!==j||J.k.length!==q-R)continue;for(let Ne=0;Ne<J.k.length;Ne++)if(J.k.charCodeAt(Ne)!==T.charCodeAt(R+Ne))continue e;return J.id}else w.set(Y,Te=[]);let ne=T.slice(R,q),H=U(ne);return Te.push({k:ne,imp:j,id:H}),H},vh=new Map,Ac=new Map,zc=2,xC=4096,bC=(w,T)=>{let R=[],q=0,j=0,U=0;for(let H=0;H<w.length;H++){let Z=w.charCodeAt(H);if(q===0&&j===0&&Z===58)R.push(w.slice(U,H)),U=H+1;else if(Z===91)q++;else if(Z===93)q--;else if(Z===40)j++;else if(Z===41)j--}R.push(w.slice(U));let Y=R[0];if(R.length>1){let H=[],Z=[];for(let J of R)if(J.charCodeAt(0)===91||ve.has(J)){if(Z.length)H.push(...Z.sort()),Z=[];H.push(J)}else Z.push(J);if(Z.length)H.push(...Z.sort());Y=H.join(":")}let Te=T?Y+" !":Y,ne=Ac.get(Te);if(ne===void 0)Ac.set(Te,ne=zc++);return ne},Lh=new Map,Tc=o,vC=o+4096,LC=()=>Tc++,Yn=8192,Rc=new Int32Array(Yn),ka=Array(Yn).fill(null),yh=new Int32Array(Yn),wh=new Int32Array(Yn),Sh=new Uint8Array(Yn),Ch=0,kh=(w,T,R,q,j,U,Y,Te)=>{let ne=w;if(ka[w]!==null)if(ka[w|1]===null)ne=w|1;else if((Ch++&3)===0)ne=w|Ch>>2&1;else return;ka[ne]=T.slice(R,q),Rc[ne]=j,yh[ne]=U,wh[ne]=Y,Sh[ne]=Te},_h=()=>ka.fill(null),Yt=256,jl=[new Int32Array(Yt),new Int32Array(Yt),new Int32Array(Yt),new Int32Array(Yt)],[Or,Br,Pr,Vl]=jl,Qn=new Uint8Array(Yt),qr=new Uint8Array(Yt),yC=()=>{Yt*=2,jl=jl.map((T)=>{let R=new Int32Array(Yt);return R.set(T),R}),[Or,Br,Pr,Vl]=jl;let w=new Uint8Array(Yt);w.set(Qn),Qn=w,qr=new Uint8Array(Yt)},Nr=64,Jn=new Int32Array(Nr),ei=new Int32Array(Nr),Ih=new Int32Array(o),ao=2048,Ah=21,Dc=new Int32Array(ao),Ec=new Int32Array(ao),ti=0,Mc=(w,T)=>{if(w===0&&T<o){if(Ih[T]===ti)return 1;return Ih[T]=ti,0}let R=(w<<13|T)+1,q=Math.imul(R,2654435761)>>>Ah;for(;;){if(Ec[q]!==ti)break;if(Dc[q]===R)return 1;q=q+1&ao-1}return Dc[q]=R,Ec[q]=ti,0},Xl=(w,T,R,q,j)=>{if(R-T>=2&&w.charCodeAt(T)===91&&w.charCodeAt(R-1)===93){let U=-1;for(let Y=T+1;Y<R-1;Y++)if(w.charCodeAt(Y)===58){U=Y;break}if(U===-1||U===T+1)return-1;return Ko(Lh,w,T+1,U,0,LC)}if(q>=0&&s[q]>=0)return s[q];for(let U=j-1;U>=0;U--){let Y=ei[U];if(Y>R)continue;let Te=Jn[U],ne=R-Y;if(Kt[Te]===1&&ne>0&&ne<=Se){let Ze=w.charCodeAt(Y);if(at===!1||Ze!==91&&Ze!==40){let oo=la(Te,w,Y,R);if(oo>=0)return oo}}let H=u[Te];if(H<0)continue;let Z=d[H],J=c[Z],Ne=c[Z+1];if(J===Ne)continue;Fl(w,Y,R);let ot=we[H]-J;for(let Ze=J;Ze<Ne;Ze++)if(P(f[Ze],w,Y,R))return p[ot+Ze]}return-1},Oc=(w)=>{let T=w.length,R=0,q=0,j=!1;if(zc>xC)vh=new Map,Ac=new Map,zc=2,_h();if(Tc>vC)Lh=new Map,Tc=o,_h();let U=0;while(U<T){let H=w.charCodeAt(U);if(H===32||H>=9&&H<=13){if(H!==32)j=!0;U++;continue}let Z=U,J=0;while(U<T){if(H=w.charCodeAt(U),H<=32){if(H===32)break;if(H>=9&&H<=13){j=!0;break}}J=Math.imul(J^H,16777619),U++}let Ne=U,ot=Ne-Z;if(R===Yt)yC();let Ze=R++;Or[Ze]=Z,Br[Ze]=Ne,q+=ot,J^=Math.imul(ot,2654435761);let oo=J^J>>>15|0,sa=oo&8190;{let se=-1;if(Rc[sa]===oo&&ka[sa]!==null&&ka[sa].length===ot)se=sa;else if(Rc[sa|1]===oo&&ka[sa|1]!==null&&ka[sa|1].length===ot)se=sa|1;if(se>=0){let Qt=ka[se],_a=!0;for(let Ia=0;Ia<ot;Ia++)if(Qt.charCodeAt(Ia)!==w.charCodeAt(Z+Ia)){_a=!1;break}if(_a){Pr[Ze]=yh[se],Vl[Ze]=wh[se],Qn[Ze]=Sh[se];continue}}}let Ur=Z;if(jo!==0){if(Ne-Z<=jo||!w.startsWith(ql,Z)){Pr[Ze]=-1,kh(sa,w,Z,Ne,oo,-1,0,0);continue}Ur=Z+jo}let qc=0,Nc=0,ri=-1,Uc=-1;for(let se=Ur;se<Ne;se++){let Qt=w.charCodeAt(se);if(qc===0&&Nc===0){if(Qt===58){ri=se;continue}if(Qt===47){Uc=se;continue}}if(Qt===91)qc++;else if(Qt===93)qc--;else if(Qt===40)Nc++;else if(Qt===41)Nc--}let Mh=ri>=Ur?ri+1:Ur,Et=Mh,Mt=Ne,ni=!1,Oh=0;if(Mt>Et&&w.charCodeAt(Mt-1)===33)ni=!0,Mt--;else if(Mt>Et&&w.charCodeAt(Et)===33)ni=!0,Et++,Oh=1;let Yo=-1;if(Uc>Mh){if(Yo=Uc+Oh,Yo>=Mt)Yo=-1}let Hc=Et;if(Mt-Et>1&&w.charCodeAt(Et)===45)Hc=Et+1;let ua=0,ro=0,Hr=0,Bh=-1,ca=0;if(u[0]>=0||Kt[0]===1)Jn[0]=0,ei[0]=Hc,ca=1;let Fc=-1,Zc=0;for(let se=Hc;se<Mt;se++){if(se===Yo)Fc=ro<Hr?-1:ua,Zc=ca;if(ua!==-1){let Qt=w.charCodeAt(se),_a=-1;if(ro<Hr)if(i.charCodeAt(ro)===Qt){if(ro++,ro===Hr)_a=ua=Bh}else ua=-1;else{let Ia=r[ua],Yl=r[ua+1],Vc=-1;for(let Qo=Ia;Qo<Yl;Qo++){let Xc=n[Qo];if(i.charCodeAt(Xc)===Qt){if(n[Qo+1]-Xc===1)_a=Vc=l[Qo];else ro=Xc+1,Hr=n[Qo+1],Bh=l[Qo],Vc=ua;break}}ua=Vc}if(_a>=0&&(u[_a]>=0||Kt[_a]===1)&&se+1<Mt&&w.charCodeAt(se+1)===45){if(ca===Nr){Nr*=2;let Ia=new Int32Array(Nr);Ia.set(Jn),Jn=Ia;let Yl=new Int32Array(Nr);Yl.set(ei),ei=Yl}Jn[ca]=_a,ei[ca]=se+2,ca++}}}if(Yo===Mt)Fc=ro<Hr?-1:ua,Zc=ca;let $c=ro<Hr?-1:ua,Ot,Kl=!1;if(Yo>=0){if(Kl=!0,Ot=Xl(w,Et,Yo,Fc,Zc),Ot!==-1&&Ot<o&&nt[Ot]){let se=Xl(w,Et,Mt,$c,ca);if(se!==-1&&se!==Ot)Ot=se,Kl=!1}else if(Ot===-1)Ot=Xl(w,Et,Mt,$c,ca),Kl=!1}else Ot=Xl(w,Et,Mt,$c,ca);let Gc=0,jc=0;if(Ot===-1)Pr[Ze]=-1;else jc=Kl?1:0,Gc=Ur>=ri?ni?1:0:Ko(vh,w,Ur,ri,ni?1:0,(se)=>bC(se,ni)),Pr[Ze]=Ot,Qn[Ze]=jc,Vl[Ze]=Gc;kh(sa,w,Z,Ne,oo,Ot,Gc,jc)}if(R===0)return"";if(R===1)return Or[0]===0&&Br[0]===T?w:w.slice(Or[0],Br[0]);if(R*32>ao){while(R*32>ao)ao<<=1,Ah--;Dc=new Int32Array(ao),Ec=new Int32Array(ao)}ti++;let Y=!1;for(let H=R-1;H>=0;H--){let Z=Pr[H];if(Z===-1){qr[H]=1;continue}let J=Vl[H];if(Mc(J,Z)===1){qr[H]=0,Y=!0;continue}if(qr[H]=1,Z<o){let Ne=ae[Z];if(Ne>=0)for(let ot=v[Ne];ot<v[Ne+1];ot++)Mc(J,k[ot]);if(Qn[H]&1){for(let ot=0;ot<I.length;ot++)if(I[ot]===Z)Mc(J,_[ot])}}}if(!Y&&!j&&T===q+R-1)return w;let Te="",ne=0;while(ne<R){if(!qr[ne]){ne++;continue}let H=Or[ne],Z=Br[ne],J=ne+1;while(J<R&&qr[J]&&Or[J]===Z+1&&w.charCodeAt(Z)===32)Z=Br[J],J++;if(Te.length>0)Te+=" ";Te+=w.slice(H,Z),ne=J}return Te},Wl=16384,Bc=new Int32Array(Wl*2),zh=0,ai=1,oi=Object.create(null),Th=Object.create(null),Rh=0,Dh=0,Eh=()=>{zh^=Wl,ai=ai+1|0,Dh=0},Pc=Dr>0?(w)=>{let T=oi[w];if(T!==void 0)return T;let R=T4(w,0,w.length),q=(R&16383)+zh,j=Bc[q]===(R^ai)||Bc[q^Wl]===(R^ai-1);if(j){if(T=Th[w],T!==void 0)return oi[w]=T,T}if(T=Oc(w),j){if(oi[w]=T,++Rh>Dr)Rh=0,Th=oi,oi=Object.create(null),Eh()}else if(Bc[q]=R^ai,++Dh>Wl)Eh();return T}:Oc;return{merge:function(){return arguments.length===1&&typeof arguments[0]==="string"?Pc(arguments[0]):Pc(b1.apply(null,arguments))},mergeString:Pc,mergeUncached:Oc}},Qm=(e,t)=>{if(!e)return"";if(typeof e==="string")return e;let a="";if(typeof e.length==="number"&&Array.isArray(e)){for(let o=0;o<e.length;o++){let r=e[o];if(!r)continue;let n=typeof r==="string"?r:Qm(r,t);if(n){if(a)a+=" ";a+=n}}return a}if(t){if(typeof e==="number")return""+e;if(typeof e==="object"){for(let o in e)if(e[o]){if(a)a+=" ";a+=o}}}return a},x1=(e,t)=>{let a="";for(let o=0;o<e.length;o++){let r=e[o];if(!r)continue;let n=typeof r==="string"?r:Qm(r,t);if(n){if(a)a+=" ";a+=n}}return a},b1=function(){return x1(arguments,!1)},v1=function(){return x1(arguments,!0)},L1=(e)=>{let t=new Map,a=new Map,o=0,r=null,n=(s,u,c,f)=>{let d=0;if(u){if(u!==s.a0)return!1;d=1}if(c){if(c!==(d===0?s.a0:s.a1))return!1;d++}if(f){if(f!==(d===0?s.a0:d===1?s.a1:s.a2))return!1;d++}return d===s.t},i=(s,u)=>{let c=s.a,f=0;for(let d=0;d<u.length;d++){let p=u[d];if(!p)continue;if(p!==c[f])return!1;f++}return f===s.t},l=(s,u)=>{let c=s.length,f=r===null?null:r.n;if(!u){if(f!==null&&i(f,s))return r=f,f.r;if(r!==null&&r!==f&&i(r,s))return r.r}let d="",p=-1,h=0;for(let g=0;g<c;g++){let m=s[g];if(!m)continue;if(typeof m!=="string")return e(v1.apply(null,s));if(p<0)d=m,p=g;h++}if(h===0)return"";if(h===1)return e(d);let x=t.get(d);if(x===void 0){if(x=a.get(d),x!==void 0)t.set(d,x)}let y=null;if(x!==void 0)e:for(let g=0;g<x.length;g++){let m=x[g];if(m.t!==h)continue;let b=m.a,v=1;for(let k=p+1;k<c;k++){let I=s[k];if(I&&I!==b[v++])continue e}y=m;break}if(y===null){let g=d,m=[d];for(let b=p+1;b<c;b++){let v=s[b];if(!v)continue;g+=" "+v,m.push(v)}if(y={r:e(g),t:m.length,a0:m[0],a1:m[1],a2:m[2]??"",a:m,n:null},x===void 0)t.set(d,x=[]);if(x.length>=8)x.shift();if(x.push(y),++o>1000)o=0,a=t,t=new Map}if(r!==null&&r!==y)r.n=y;return r=y,y.r};return function(s,u,c){let f=arguments.length;if((f|1)===3){let p=r;if(p!==null){let h=p.n;if(h!==null&&n(h,s,u,c))return r=h,h.r;if(p!==h&&n(p,s,u,c))return p.r}return l([s,u,c],!0)}if(f===1)return e(typeof s==="string"?s:Qm(s,!0));let d=Array(f);for(let p=0;p<f;p++)d[p]=arguments[p];return l(d,!1)}};var y1=g1(h1),xc=L1(y1.mergeString),p0a=y1.merge;var R4=Symbol.for("react.transitional.element"),D4=Symbol.for("react.fragment");function w1(e,t,a){var o=null;if(a!==void 0&&(o=""+a),t.key!==void 0&&(o=""+t.key),"key"in t){a={};for(var r in t)r!=="key"&&(a[r]=t[r])}else a=t;return t=a.ref,{$$typeof:R4,type:e,key:o,ref:t!==void 0?t:null,props:a}}var He=D4,L=w1,A=w1;var E4=c1("group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium max-w-full whitespace-normal text-start transition-colors motion-reduce:transition-none outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive  [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/80",outline:"border-border bg-background hover:bg-accent hover:text-accent-foreground aria-expanded:bg-accent aria-expanded:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",ghost:"hover:bg-accent hover:text-accent-foreground aria-expanded:bg-accent aria-expanded:text-accent-foreground data-[current=true]:bg-accent data-[current=true]:text-accent-foreground",destructive:"bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",link:"text-primary underline-offset-4 hover:underline"},size:{default:"min-h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",xs:"h-6 gap-1 rounded-md px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h-7 gap-1 rounded-md px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",lg:"h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",icon:"size-8","icon-xs":"size-6 rounded-md in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-7 rounded-md in-data-[slot=button-group]:rounded-md","icon-lg":"size-9"}},defaultVariants:{variant:"default",size:"default"}});function bt({className:e,variant:t="default",size:a="default",...o}){return L(Xm,{"data-slot":"button",className:xc(E4({variant:t,size:a,className:e})),...o})}function bc({className:e,...t}){return L("textarea",{"data-slot":"textarea",className:xc("flex field-sizing-content min-h-16 w-full rounded-md border border-border bg-input px-2.5 py-2 text-base sm:text-sm transition-colors motion-reduce:transition-none outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive",e),...t})}class S1 extends HTMLElement{static observedAttributes=["wrap","hide-toolbar","lang","label"];#e="";#t={};#a="";#n;#o;#r;#c;#d;#u;constructor(){super();this.attachShadow({mode:"open"}).innerHTML=`
			<style>
				:host { display: block; min-inline-size: 0; color: var(--paui-ink, inherit); }
				[part="toolbar"] {
					display: flex;
					flex-wrap: wrap;
					align-items: center;
					gap: .375rem;
					margin-block-end: .5rem;
				}
				button {
					max-inline-size: 100%;
					min-block-size: var(--paui-row-min-height, 2rem);
					padding: .2em var(--paui-row-padding-inline, .5rem);
					border: 1px solid var(--paui-border, currentColor);
					border-radius: var(--paui-radius, .375rem);
					background: transparent;
					color: inherit;
					font: inherit;
					font-size: var(--paui-row-meta-size, .8125rem);
					overflow-wrap: anywhere;
					cursor: pointer;
				}
				button[aria-pressed="true"] { background: var(--paui-subtle, rgb(128 128 128 / 16%)); }
				button:disabled { opacity: .6; cursor: default; }
				button:focus-visible, pre:focus-visible {
					outline: 2px solid var(--paui-focus, currentColor);
					outline-offset: 2px;
				}
				pre {
					box-sizing: border-box;
					margin: 0;
					max-inline-size: 100%;
					overflow: auto;
					padding: .625rem var(--paui-row-padding-inline, .75rem);
					border: 1px solid var(--paui-border, transparent);
					border-radius: var(--paui-radius, .375rem);
					background: var(--paui-surface-raised, var(--paui-subtle, transparent));
					font: var(--paui-row-font-size, .875rem)/1.5 var(--paui-mono, ui-monospace, monospace);
					white-space: pre;
				}
				code { font: inherit; }
				:host([wrap]) pre { white-space: pre-wrap; overflow-wrap: anywhere; }
				[part="status"] {
					color: var(--paui-muted, inherit);
					font-size: var(--paui-row-meta-size, .8125rem);
					overflow-wrap: anywhere;
				}
				:host([hide-toolbar]) [part="toolbar"] {
					position: absolute;
					inline-size: 1px;
					block-size: 1px;
					margin: -1px;
					overflow: hidden;
					clip-path: inset(50%);
				}
				:host([hide-toolbar]) button { display: none; }
			</style>
			<div part="toolbar">
				<button type="button" part="copy"></button>
				<button type="button" part="wrap" aria-pressed="false"></button>
				<span part="status" role="status"></span>
			</div>
			<pre part="pre" tabindex="0" role="region"><code part="code"></code></pre>
		`,this.#o=this.shadowRoot.querySelector('[part="copy"]'),this.#r=this.shadowRoot.querySelector('[part="wrap"]'),this.#c=this.shadowRoot.querySelector("pre"),this.#d=this.shadowRoot.querySelector("code"),this.#u=this.shadowRoot.querySelector('[part="status"]'),this.#o.addEventListener("click",()=>this.copy()),this.#r.addEventListener("click",()=>this.toggleAttribute("wrap"));for(let e of["value","labels","wrap"]){if(!Object.hasOwn(this,e))continue;let t=this[e];delete this[e],this[e]=t}}connectedCallback(){this.#s()}disconnectedCallback(){this.#n=void 0,this.#a=""}attributeChangedCallback(){this.#s()}get value(){return this.#e}set value(e){let t=String(e??"");if(this.#e===t)return;this.#e=t,this.#d.textContent=t,this.#n=void 0,this.#a="",this.#s()}get labels(){return{...this.#t}}set labels(e){this.#t={...e},this.#s()}get wrap(){return this.hasAttribute("wrap")}set wrap(e){this.toggleAttribute("wrap",Boolean(e))}#s(){let e=this.closest("[lang]")?.lang??this.getRootNode().host?.closest("[lang]")?.lang,t={.../^en(?:-|$)/i.test(e??"")?{code:"File contents",copy:"Copy",wrap:"Wrap lines",copied:"Copied",copyFailed:"Could not copy"}:{code:"파일 내용",copy:"복사",wrap:"줄바꿈",copied:"복사했어요",copyFailed:"복사하지 못했어요"},...this.#t};this.#c.setAttribute("aria-label",this.getAttribute("label")||t.code),this.#o.textContent=t.copy,this.#o.disabled=!this.#e.length,this.#r.textContent=t.wrap,this.#r.setAttribute("aria-pressed",String(this.hasAttribute("wrap"))),this.#u.textContent=t[this.#a]??""}async copy(){if(!this.isConnected||!this.#e.length)return!1;let e=Symbol();this.#n=e,this.#a="",this.#s();let t;try{await navigator.clipboard.writeText(this.#e),t="copied"}catch{t="copyFailed"}if(this.#n!==e)return!1;return this.#a=t,this.#s(),t==="copied"}}if(!customElements.get("paui-code-block"))customElements.define("paui-code-block",S1);var M4=0;class C1 extends HTMLElement{static observedAttributes=["label"];#e=`paui-tabs-${++M4}`;#t=0;#a=new Map;#n=[];#o=null;#r=!1;#c;constructor(){super();this.attachShadow({mode:"open"}).innerHTML=`
			<style>
				:host { display: block; min-inline-size: 0; max-inline-size: 100%; }
				[part="tablist"] {
					display: flex;
					gap: var(--paui-space-4, 4px);
					padding: 2px;
					overflow-x: auto;
					border-block-end: 1px solid var(--paui-border, rgb(255 255 255 / 14%));
				}
				::slotted(button) {
					flex: none;
					min-block-size: var(--paui-control-lg, 32px);
					padding: 4px 8px;
					border: 0;
					border-radius: var(--paui-radius, 7px);
					background: transparent;
					color: var(--paui-muted, #a7acb9);
					font: inherit;
					white-space: nowrap;
					cursor: pointer;
				}
				::slotted(button[aria-selected="true"]) {
					background: var(--paui-subtle, rgb(255 255 255 / 7%));
					color: var(--paui-ink, #ebebee);
				}
				::slotted(button:focus-visible) {
					outline: 2px solid var(--paui-focus, #4d8dff);
					outline-offset: -2px;
				}
				::slotted(button:disabled) { opacity: 0.5; cursor: default; }
			</style>
			<div role="tablist" part="tablist"><slot name="tab"></slot></div>
		`,this.#c=this.shadowRoot.querySelector('[role="tablist"]'),this.addEventListener("keydown",(e)=>this.#i(e)),this.addEventListener("focusout",(e)=>{if(!this.contains(e.relatedTarget))this.#s()})}connectedCallback(){for(let t of["selectedId","tabs"]){if(!Object.hasOwn(this,t))continue;let a=this[t];delete this[t],this[t]=a}let e=this.tabControl(this.selectedId);if(e)this.#m(e)}get tabs(){return this.#n.map((e)=>({...e}))}set tabs(e){let t=this.getRootNode().activeElement,a=[...this.#a].find(([,l])=>l===t)?.[0],o=new Set;this.#n=[];let r=this.firstElementChild;for(let l of e??[]){if(!l?.id||o.has(l.id))continue;o.add(l.id),this.#n.push({...l});let s=this.#a.get(l.id)??this.#d(l.id);if(s.disabled=Boolean(l.disabled),s.textContent=l.count==null?l.label:`${l.label} (${l.count})`,l.panelId)s.setAttribute("aria-controls",l.panelId);else s.removeAttribute("aria-controls");if(s!==r)this.insertBefore(s,r);r=s.nextElementSibling}for(let[l,s]of this.#a){if(o.has(l))continue;s.remove(),this.#a.delete(l)}if(!this.#r)this.#o=this.selectedId;let n=a&&this.#a.get(a),i=this.#s(n);if(i){if(a&&this.getRootNode().activeElement!==i)i.focus({preventScroll:!0});this.#m(i)}}get selectedId(){if(this.#n.some((e)=>e.id===this.#o&&!e.disabled))return this.#o;return this.#r?null:this.#n.find((e)=>!e.disabled)?.id??null}set selectedId(e){this.#r=!0,this.#u(e)}tabControl(e){return this.#a.get(e)??null}attributeChangedCallback(){let e=this.getAttribute("label");if(e)this.#c.setAttribute("aria-label",e);else this.#c.removeAttribute("aria-label")}#d(e){let t=this.ownerDocument.createElement("button");return t.type="button",t.id=`${this.#e}-${++this.#t}`,t.slot="tab",t.setAttribute("role","tab"),t.addEventListener("click",()=>{let a=new CustomEvent("paui-select",{detail:{id:e},bubbles:!0,composed:!0,cancelable:!0});if(this.dispatchEvent(a)&&!this.#r)this.#u(e);this.#m(t)}),this.#a.set(e,t),t}#u(e){this.#o=e;let t=this.getRootNode().activeElement;this.#s(t);let a=this.contains(t)?t:this.tabControl(this.selectedId);if(a)this.#m(a)}#s(e=this.getRootNode().activeElement){let t=this.selectedId,a=[...this.#a.values()].find((o)=>o===e&&!o.disabled)??this.tabControl(t)??this.tabControl(this.#n.find((o)=>!o.disabled)?.id);for(let[o,r]of this.#a)r.setAttribute("aria-selected",String(o===t)),r.tabIndex=r===a?0:-1;return a}#i(e){let t=this.#n.map(({id:i})=>this.tabControl(i)).filter((i)=>!i.disabled),a=t.indexOf(e.target);if(a===-1||e.altKey||e.ctrlKey||e.metaKey)return;let o,r=getComputedStyle(this).direction==="rtl";switch(e.key){case"ArrowLeft":o=a+(r?1:-1);break;case"ArrowRight":o=a+(r?-1:1);break;case"Home":o=0;break;case"End":o=t.length-1;break;default:return}e.preventDefault();let n=t[(o+t.length)%t.length];n.focus({preventScroll:!0}),this.#s(n),this.#m(n)}#m(e){let t=this.#c.getBoundingClientRect(),a=e.getBoundingClientRect();if(a.left<t.left)this.#c.scrollLeft+=a.left-t.left-2;if(a.right>t.right)this.#c.scrollLeft+=a.right-t.right+2}}if(!customElements.get("paui-compact-tabs"))customElements.define("paui-compact-tabs",C1);class k1 extends HTMLElement{static observedAttributes=["state"];#e;constructor(){super();this.attachShadow({mode:"open"}).innerHTML=`
			<style>
				:host {
					display: block;
					padding: var(--paui-space-12, 12px);
					min-inline-size: 0;
					border: 1px solid var(--paui-border, rgb(255 255 255 / 14%));
					border-radius: var(--paui-radius, 7px);
					color: var(--paui-muted, #a7acb9);
					overflow-wrap: anywhere;
				}
				[part="title"] { display: block; font-weight: 600; color: var(--paui-ink, #ebebee); }
				:host([state="collecting"]) [part="title"] { color: var(--paui-info, #4fb0fe); }
				:host([state="error"]) [part="title"] { color: var(--paui-danger, #ff8a7a); }
				::slotted([slot="action"]) { margin-block-start: var(--paui-space-8, 8px); }
			</style>
			<div part="message">
				<slot name="icon" part="icon" aria-hidden="true"></slot>
				<span part="title"><slot name="title"></slot></span>
				<div part="description"><slot></slot></div>
			</div>
			<slot name="action" part="action"></slot>
		`,this.#e=this.shadowRoot.querySelector('[part="message"]')}attributeChangedCallback(e,t,a){if(a==="collecting")this.#e.setAttribute("role","status");else if(a==="error")this.#e.setAttribute("role","alert");else this.#e.removeAttribute("role")}}if(!customElements.get("paui-empty-state"))customElements.define("paui-empty-state",k1);class _1 extends HTMLElement{static get observedAttributes(){return["w","h","shape","lines"]}constructor(){super();this.attachShadow({mode:"open"}),this.shadowRoot.innerHTML=`
			<style>
				:host { display: block; font-family: var(--paui-font, system-ui); }
				.wrap {
					display: grid;
					gap: 8px;
					position: relative;
					overflow: hidden;
				}
				.piece {
					background: linear-gradient(
						100deg,
						var(--paui-surface-raised, #1f1f22) 40%,
						color-mix(in srgb, var(--paui-border-strong, #3a3a40) 55%, transparent) 50%,
						var(--paui-surface-raised, #1f1f22) 60%
					);
					background-size: 200% 100%;
					animation: sheen 1.4s ease-in-out infinite;
					border-radius: var(--paui-radius-sm, 5px);
					width: var(--piece-w, 100%);
					height: var(--piece-h, 14px);
				}
				.piece.circle { border-radius: 50%; }
				@keyframes sheen { to { background-position: -200% 0; } }
				@media (prefers-reduced-motion: reduce) {
					.piece { animation: none; }
				}
			</style>
			<div class="wrap" role="status" aria-label="내용을 불러오는 중"></div>
		`,this._wrap=this.shadowRoot.querySelector(".wrap")}attributeChangedCallback(){this.#e()}connectedCallback(){this.#e()}#e(){let e=this.getAttribute("shape")??"rect",t=this.getAttribute("w"),a=this.getAttribute("h"),o=e==="text"?Math.max(1,Number(this.getAttribute("lines"))||3):1;this._wrap.textContent="";for(let r=0;r<o;r+=1){let n=document.createElement("span");n.className=`piece${e==="circle"?" circle":""}`;let i=e==="text"&&r===o-1&&!t;n.style.setProperty("--piece-w",i?"60%":t??"100%"),n.style.setProperty("--piece-h",e==="circle"?t??a??"32px":a??"14px"),this._wrap.append(n)}}}customElements.define("paui-skeleton",_1);class I1 extends HTMLElement{static get observedAttributes(){return["label","side"]}#e=null;constructor(){super();this.attachShadow({mode:"open"}),this.shadowRoot.innerHTML=`
			<style>
				:host { display: inline-block; position: relative; font-family: var(--paui-font, system-ui); }
				slot { display: inline-block; }
				.bubble {
					position: absolute; z-index: 10;
					background: var(--paui-ink, #ededed);
					color: var(--paui-canvas, #101012);
					font-size: 12px; line-height: 1.4;
					padding: 5px 8px; border-radius: 6px;
					white-space: nowrap;
					opacity: 0; pointer-events: none;
					transition: opacity 0.12s ease 0s;
				}
				:host(:hover) .bubble.show,
				:host(:focus-within) .bubble.show { opacity: 1; }
				/* 방향 */
				.bubble.top { bottom: calc(100% + 6px); left: 50%; translate: -50% 0; }
				.bubble.bottom { top: calc(100% + 6px); left: 50%; translate: -50% 0; }
				.bubble.left { right: calc(100% + 6px); top: 50%; translate: 0 -50%; }
				.bubble.right { left: calc(100% + 6px); top: 50%; translate: 0 -50%; }
				@media (prefers-reduced-motion: reduce) { .bubble { transition: none; } }
			</style>
			<slot></slot>
			<span class="bubble top" role="tooltip" hidden></span>
		`,this._bubble=this.shadowRoot.querySelector(".bubble"),this.addEventListener("mouseenter",()=>{this.#e=setTimeout(()=>this.#a(),350)}),this.addEventListener("mouseleave",()=>{clearTimeout(this.#e),this.#n()}),this.addEventListener("focusin",()=>this.#a()),this.addEventListener("focusout",()=>this.#n()),this.addEventListener("keydown",(e)=>{if(e.key==="Escape")this.#n()})}attributeChangedCallback(){this.#t()}connectedCallback(){this.#t()}disconnectedCallback(){clearTimeout(this.#e)}#t(){this._bubble.textContent=this.getAttribute("label")??"";let e=this.getAttribute("side");if(this._bubble.className=`bubble ${["top","bottom","left","right"].includes(e)?e:"top"}`,!this._bubble.hidden)this._bubble.classList.add("show")}#a(){if(this.#t(),!this._bubble.textContent)return;this._bubble.hidden=!1;let e=this._bubble.getBoundingClientRect(),t=this._bubble.classList[1],a={top:e.top<4?"bottom":null,bottom:e.bottom>innerHeight-4?"top":null,left:e.left<4?"right":null,right:e.right>innerWidth-4?"left":null}[t];if(a)this._bubble.classList.replace(t,a);this._bubble.classList.add("show")}#n(){clearTimeout(this.#e),this._bubble.classList.remove("show"),this._bubble.hidden=!0}}customElements.define("paui-tooltip",I1);var O4={"paui-step-list":"steps","paui-approval-card":"request","paui-trace-waterfall":"trace","paui-code-block":"value"};function $o({name:e,value:t,attributes:a,onEvent:o,children:r}){let n=_e(null);$e(()=>{let l=n.current;if(!l||!o)return;return l.addEventListener(o.type,o.handle),()=>l.removeEventListener(o.type,o.handle)},[o]);let i=_e("");return $e(()=>{let l=n.current;if(!l)return;let s=JSON.stringify([e,t]);if(i.current===s)return;i.current=s,Reflect.set(l,O4[e],t)},[e,t]),ue(e,{ref:n,...a,theme:"host"},r)}var Jm=new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1});function vc(e){let t=e.cacheReadTokens>0?` (${Jm.format(e.cacheReadTokens)} cached)`:"";return`${Jm.format(e.inputTokens)} in${t} · ${Jm.format(e.outputTokens)} out`}function A1(e){let t=e.filter((o)=>o!==void 0);if(t.length===0)return;let a=(o)=>t.reduce((r,n)=>r+o(n),0);return{inputTokens:a((o)=>o.inputTokens),outputTokens:a((o)=>o.outputTokens),cacheReadTokens:a((o)=>o.cacheReadTokens)}}function Tr(e){return new Intl.DateTimeFormat("en-US",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e).replace(",","")}function z1(e){if(e<1000)return"<1s";let t=Math.round(e/1000);if(t<60)return`${t}s`;if(t<3600)return`${Math.floor(t/60)}m ${t%60}s`;let a=Math.round(t/60);return`${Math.floor(a/60)}h ${a%60}m`}function eo({state:e,title:t,children:a,action:o}){return ue("paui-empty-state",{state:e},L("span",{slot:"title",children:t},"title"),a,o&&L("span",{slot:"action",children:o},"action"))}function eh({label:e,lines:t=2,rows:a}){return A("div",{role:"status",style:a?{minBlockSize:`calc(${a} * var(--panel-row))`}:void 0,children:[L("span",{className:"sr-only",children:e}),ue("paui-skeleton",{shape:"text",lines:t})]})}function T1({label:e,children:t}){return ue("paui-tooltip",{label:e},t)}function Lc({label:e,tabs:t,selected:a,onSelect:o}){let r=_e(null),n=JSON.stringify(t);return $e(()=>{if(!r.current)return;Reflect.set(r.current,"tabs",JSON.parse(n)),Reflect.set(r.current,"selectedId",a)},[n,a]),$e(()=>{let i=r.current;if(!i)return;let l=(s)=>{let u=s instanceof CustomEvent?s.detail?.id:void 0,c=t.find((f)=>f.id===u);if(c)o(c.id)};return i.addEventListener("paui-select",l),()=>i.removeEventListener("paui-select",l)}),ue("paui-compact-tabs",{ref:r,label:e})}var yc={data:void 0,failed:!1,loading:!0};function B4(e){let t=new Map,a=(l)=>{let s=t.get(l);if(!s)s={state:yc,listeners:new Set},t.set(l,s);return s},o=(l,s)=>{l.state=s;for(let u of l.listeners)u()},r=(l,s)=>{let u=a(l),{state:c}=u,f=c.data!==void 0&&JSON.stringify(c.data)===JSON.stringify(s);if(f&&!c.failed&&!c.loading)return;o(u,{data:f?c.data:s,failed:!1,loading:!1})},n=(l,s)=>{let u=a(l);return u.listeners.add(s),()=>{u.listeners.delete(s)}},i=(l,s)=>{let u=a(l);return u.pending??=s().then((c)=>r(l,c),()=>o(u,{data:u.state.data,failed:!0,loading:!1})).finally(()=>{u.pending=void 0}),u.pending};return{snapshot(l){return t.get(l)?.state??yc},subscribe:n,fetch:i,watch(l,s,u={}){let c=()=>e?.visible()??!0,f=()=>t.get(l)?.state.data,d,p=!1,h=()=>{let m=f();if(m!==void 0&&(u.settled?.(m)??!1))return Promise.resolve();return i(l,s)},x=()=>{if(clearTimeout(d),d=void 0,p||!c())return;let m=u.every?.(f())??!1;if(m===!1)return;d=setTimeout(()=>void h().then(x),m)},y=n(l,x),g=e?.subscribe(()=>{if(c())h().then(x);x()});if(c())h().then(x);return x(),()=>{p=!0,clearTimeout(d),y(),g?.()}},set(l,s){r(l,s)},clear(l){for(let[s,u]of t){if(!s.startsWith(l))continue;if(u.listeners.size>0)o(u,yc);else t.delete(s)}}}}var R1=new WeakMap;function Rr(e){let t=R1.get(e);if(!t)t=B4(e.visibility),R1.set(e,t);return t}function Bl(e,t,a,o={}){let r=Wr(lo((l)=>t===null?()=>{}:e.subscribe(t,l),[e,t]),()=>t===null?yc:e.snapshot(t)),n=_e({load:a,options:o});n.current={load:a,options:o};let i=lo(()=>t===null?Promise.resolve():e.fetch(t,()=>n.current.load()),[e,t]);return $e(()=>{if(t===null)return;return e.watch(t,()=>n.current.load(),{settled:(l)=>n.current.options.settled?.(l)??!1,every:(l)=>n.current.options.every?.(l)??!1})},[e,t]),{...r,refetch:i}}function D1(e,t,a){let o=a!==void 0&&a!==e.revision;if(t==="live"){let r=e.outline.phases.flatMap((n)=>n.steps).filter((n)=>n.kind==="agent");return{kind:"confirm-live",agents:{count:r.length,more:r.some((n)=>n.repeated)},changed:o}}if(e.blockers.length===0||a===e.revision)return{kind:"start"};return{kind:"confirm-test",calls:e.blockers,changed:o}}var P4="The script changed since you last approved it.";function th(e){let t=(r)=>[e.changed&&P4,r].filter(Boolean).join(" ");if(e.kind==="confirm-test")return{note:t("Agents answer from recorded replies, but these calls run for real on this Mac."),request:{id:"test-run",title:"Run test",risk:"medium",locale:"en",details:e.calls.map(({call:r,line:n})=>({label:r,value:`line ${n}`}))}};let{count:a,more:o}=e.agents;return{note:t("Runs this workflow's script on this Mac. Each agent runs as an Orca worker with your access and uses model quota. Agents work in a new Orca workspace; the run's record and results are kept outside this workspace."),request:{id:"live-run",title:"Run live",risk:"medium",locale:"en",details:[{label:"Agents",value:`${a}${o?" or more":""} agent ${a===1&&!o?"step":"steps"}`},{label:"Where",value:"A new Orca workspace for this run"}]}}}function E1(e){return{id:`resume-anyway-${e.id}`,title:"Resume in a new workspace",description:"The remaining steps run in a new Orca workspace. Files the earlier agents wrote are not there.",risk:"medium",locale:"en"}}var oh=(e)=>`definition:${e}`,wc=(e)=>`run:${e}`,rh="unlisted",M1=(e)=>e.runWorkflow({kind:"unlisted"}),nh=(e,t)=>e.runWorkflow({kind:"describe",workflowId:t});async function O1(e,t,a){let o=await e.runWorkflow({kind:"inspect",workflowId:t,runId:a});if(o.kind!=="run")throw Error("The run is unavailable");return o.run}var ih=(e)=>e.engine!=="running",B1=(e)=>e?.engine==="running"&&(e.mode==="live"?2000:1000);function q4(e,t){let a=Rr(e),o=new Set,r={busy:!1,notice:void 0,exported:{}},n=null,i=(u)=>{r={...r,...u};for(let c of o)c()},l=()=>void a.fetch(oh(t),()=>nh(e,t));async function s(u,c,f){if(r.busy)return;i({busy:!0,notice:void 0});let d,p;try{let h=await e.runWorkflow(u);if(f?.(),h.kind==="run")p=h.run,a.set(wc(p.id),p);else d=h.kind==="unavailable"?h.message:c,l()}catch{d=c,l()}return i({busy:!1,notice:d}),p}return{getSnapshot:()=>r,subscribe(u){return o.add(u),()=>{o.delete(u)}},start(u){if(r.busy)return Promise.resolve(void 0);let c=JSON.stringify([u.revision,u.mode,u.caseName,u.args]);if(n?.key!==c)n={key:c,runId:crypto.randomUUID()};let{caseName:f,...d}=u;return s({kind:"start",workflowId:t,...d,...f!==void 0&&{caseName:f},runId:n.runId},"Could not confirm the run started. Start it again to retry the same request.",()=>{n=null})},stop:(u)=>s({kind:"stop",workflowId:t,runId:u},"Could not confirm the run stopped."),resume:(u,c=!1)=>s({kind:"resume",workflowId:t,runId:u,...c?{force:c}:{}},"Could not confirm the run resumed."),clean:(u,c)=>s({kind:"clean",workflowId:t,runId:u,...c?{force:c}:{}},"Could not confirm the workspace was removed."),inspect:(u)=>s({kind:"inspect",workflowId:t,runId:u},"Could not open this run."),async exportResults(u){if(r.busy)return;i({busy:!0,notice:void 0});let c="Could not confirm the results were put into the workspace.",f;try{let d=await e.runWorkflow({kind:"export",workflowId:t,runId:u});if(d.kind==="exported")i({exported:{...r.exported,[u]:d}});else f=d.kind==="unavailable"?d.message:c}catch{f=c}i({busy:!1,notice:f})}}}var ah=new WeakMap;function P1(e,t){let a=ah.get(e);if(!a)a=new Map,ah.set(e,a);let o=a.get(t);if(!o)o=q4(e,t),a.set(t,o);return o}function q1(e){Rr(e).clear("definition:"),Rr(e).clear(rh),ah.delete(e)}class N1 extends HTMLElement{static observedAttributes=["interactive","href","label","icon-label"];#e;#t;constructor(){super();this.attachShadow({mode:"open"}).innerHTML=`
			<style>
				:host {
					display: block;
					min-inline-size: 0;
					color: var(--paui-ink, #ebebee);
				}
				[part="row"] {
					display: flex;
					align-items: flex-start;
					gap: var(--paui-space-6, 6px);
				}
				[part="primary"] {
					box-sizing: border-box;
					display: flex;
					flex: 1;
					align-items: center;
					gap: var(--paui-space-8, 8px);
					min-inline-size: 0;
					min-block-size: var(--paui-row-min-height, var(--paui-control-lg, 32px));
					padding: var(--paui-space-6, 6px) var(--paui-row-padding-inline, var(--paui-space-8, 8px));
					border: 0;
					border-radius: var(--paui-radius, 7px);
					background: transparent;
					color: inherit;
					font: inherit;
					font-size: var(--paui-row-font-size, inherit);
					text-align: start;
					text-decoration: none;
				}
				:is(a, button) { cursor: pointer; }
				:is(a, button):hover { background: var(--paui-subtle, rgb(255 255 255 / 7%)); }
				:is(a, button):focus-visible {
					outline: 2px solid var(--paui-focus, #4d8dff);
					outline-offset: -2px;
				}
				.content {
					display: flex;
					flex: 1;
					flex-direction: column;
					min-inline-size: 0;
					overflow-wrap: anywhere;
				}
				[part="description"], [part="meta"] {
					color: var(--paui-muted, #a7acb9);
					font-size: var(--paui-row-meta-size, .8125rem);
				}
				::slotted([slot="meta"]) { max-inline-size: 45%; overflow-wrap: anywhere; }
				[part="action"], [part="icon"], [part="end"] { display: contents; }
				#row-icon-label {
					position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden;
					clip-path: inset(50%); white-space: nowrap;
				}
				#row-icon-label[hidden] { display: none; }
			</style>
			<div part="row">
				<span part="primary">
					<slot name="icon" part="icon" aria-hidden="true"></slot>
					<span class="content">
						<span id="row-title" part="title"><span id="row-icon-label" hidden></span><slot></slot></span>
						<slot name="description" part="description"></slot>
					</span>
					<slot name="meta" part="meta"></slot>
					<slot name="end" part="end"></slot>
				</span>
				<slot name="action" part="action"></slot>
			</div>
		`,this.#e=this.shadowRoot.querySelector('[part="primary"]')}get primaryControl(){return this.#e.matches("button, a")?this.#e:null}connectedCallback(){this.#a()}disconnectedCallback(){this.#t?.disconnect()}attributeChangedCallback(){let e=this.getAttribute("href"),t=e!==null?"a":this.hasAttribute("interactive")?"button":"span";if(this.#e.localName!==t){let a=this.ownerDocument.createElement(t);if(a.setAttribute("part","primary"),t==="button")a.type="button";let o=this.shadowRoot.activeElement===this.#e;if(a.append(...this.#e.childNodes),this.#e.replaceWith(a),this.#e=a,o&&t!=="span")a.focus({preventScroll:!0})}if(t==="a")this.#e.setAttribute("href",e);this.#a()}#a(){let e=this.getAttribute("icon-label")?.trim(),t=this.shadowRoot.querySelector("#row-icon-label"),a=e?`${e} `:"";if(t.textContent!==a)t.textContent=a;if(t.hidden=!e||Boolean(this.primaryControl),this.#t?.disconnect(),!this.primaryControl)return;let o=this.getAttribute("label");if(e&&!o){if(o=this.shadowRoot.querySelector("#row-title slot").assignedNodes().map((r)=>r.textContent).join("").trim().replace(/\s+/g," "),this.isConnected)this.#t??=new MutationObserver(()=>this.#a()),this.#t.observe(this,{childList:!0,characterData:!0,subtree:!0})}if(e||o)this.#e.setAttribute("aria-label",[e,o].filter(Boolean).join(", ")),this.#e.removeAttribute("aria-labelledby");else this.#e.removeAttribute("aria-label"),this.#e.setAttribute("aria-labelledby","row-title")}}function lh(){if(!customElements.get("paui-row"))customElements.define("paui-row",N1)}lh();var N4=customElements.get("paui-row");class U1 extends HTMLElement{constructor(){super();this.attachShadow({mode:"open"}).innerHTML=`
			<style>
				:host {
					--badge-ink: var(--paui-neutral, var(--paui-muted, #a7acb9));
					--badge-surface: var(--paui-neutral-soft, var(--paui-subtle, rgb(255 255 255 / 7%)));
					display: inline-flex;
					min-inline-size: 0;
					max-inline-size: 100%;
					vertical-align: middle;
				}
				:host([tone="info"]) {
					--badge-ink: var(--paui-info, #4fb0fe);
					--badge-surface: var(--paui-info-soft, rgb(79 176 254 / 14%));
				}
				:host([tone="success"]) {
					--badge-ink: var(--paui-success, #7dcf9f);
					--badge-surface: var(--paui-success-soft, rgb(125 207 159 / 14%));
				}
				:host([tone="warning"]) {
					--badge-ink: var(--paui-warn, #ffb35c);
					--badge-surface: var(--paui-warn-soft, rgb(242 161 92 / 14%));
				}
				:host([tone="danger"]) {
					--badge-ink: var(--paui-danger, #ff8a7a);
					--badge-surface: var(--paui-danger-soft, rgb(255 107 95 / 14%));
				}
				[part="badge"] {
					box-sizing: border-box;
					display: inline-flex;
					align-items: center;
					gap: 4px;
					min-inline-size: 0;
					padding: 2px 6px;
					border-radius: var(--paui-radius-sm, 5px);
					background: var(--badge-surface);
					color: var(--badge-ink);
					font-size: var(--paui-row-meta-size, .8125rem);
					line-height: 1.35;
					overflow-wrap: anywhere;
				}
				slot[name="icon"] { display: contents; }
			</style>
			<span part="badge"><slot name="icon" part="icon" aria-hidden="true"></slot><span part="label"><slot></slot></span></span>
		`}}function sh(){if(!customElements.get("paui-status-badge"))customElements.define("paui-status-badge",U1)}sh();var U4=customElements.get("paui-status-badge");function H1(){sh(),lh(),Um()}var F1={queued:["neutral","예정","Queued"],running:["info","진행 중","Running"],waiting:["warning","확인 필요","Needs you"],paused:["neutral","일시정지","Paused"],done:["success","완료","Done"],failed:["danger","실패","Failed"],stopped:["neutral","중지됨","Stopped"],unconfirmed:["warning","종료 미확인","Unconfirmed"],unfollowed:["neutral","추적 끊김","Not followed"],unknown:["neutral","알 수 없음","Unknown"]};function H4(e,t,a){let o=Object.hasOwn(F1,e.state)?e.state:"unknown",[r,n,i]=F1[o];return{tone:e.tone??r,label:e.statusLabel||a[o]||(t?i:n)}}function F4(e){return e.action!=="open"&&[e.tool,e.detail].some((t)=>typeof t==="string"&&t.trim())}function Z4(e){return e.localName!=="slot"||e.assignedNodes({flatten:!0}).some((t)=>t.nodeType===Node.ELEMENT_NODE||t.textContent.trim())}class Z1 extends HTMLElement{static observedAttributes=["lang","quiet-success"];#e=[];#t=new Set;#a=!1;#n={};#o=new Map;#r=new Map;#c=null;#d=new MutationObserver((e)=>{if(e.some((t)=>t.target===this||t.type==="attributes"&&t.target.parentNode===this))this.#g()});constructor(){super();this.attachShadow({mode:"open"}).innerHTML=`
			<style>
				:host { display: block; min-inline-size: 0; }
				ul { margin: 0; padding: 0; list-style: none; }
				li { position: relative; margin: 0; min-inline-size: 0; }
				li[data-parallel]::before {
					content: ""; position: absolute; inset-block: 0; inset-inline-start: 0; inline-size: 2px;
					background: var(--paui-border, rgb(128 128 128 / 25%)); pointer-events: none;
				}
				.parallel-group {
					padding: .25em var(--paui-row-padding-inline, var(--paui-space-8, 8px));
					color: var(--paui-muted, inherit); font-size: var(--paui-row-meta-size, .8125rem);
					overflow-wrap: anywhere;
				}
				li:focus-visible { outline: 2px solid var(--paui-focus, #4d8dff); outline-offset: -2px; }
				.step-line { display: contents; }
				.step-line.has-action {
					display: grid; grid-template-columns: minmax(0, 1fr) fit-content(50%);
					align-items: start; column-gap: var(--paui-space-6, 6px);
				}
				.step-line.has-action > paui-disclosure { display: contents; }
				.step-line > paui-row, .step-line > paui-disclosure::part(trigger) { grid-area: 1 / 1; }
				.step-line > paui-disclosure::part(panel) { grid-area: 2 / 1 / auto / -1; }
				.step-actions {
					grid-area: 1 / 2; display: flex; flex-wrap: wrap; align-items: center;
					gap: .25em; min-inline-size: 0;
					min-block-size: var(--paui-row-min-height, var(--paui-control-lg, 32px));
				}
				paui-disclosure::part(trigger) { padding: 0; }
				paui-row[aria-current="step"], paui-row[data-hot] {
					background: var(--paui-subtle, rgb(128 128 128 / 11%));
					border-radius: var(--paui-radius, 7px);
				}
				.step-meta { display: flex; flex-wrap: wrap; align-items: center; gap: .25em .5em; min-inline-size: 0; }
				.open-arrow { flex: none; color: var(--paui-muted, inherit); }
				.open-arrow:dir(rtl) { transform: scaleX(-1); }
				.time { font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
				.icon {
					display: grid; place-items: center; flex: none; inline-size: 1.25em; block-size: 1.25em;
					border-radius: var(--paui-radius-sm, 5px); background: var(--paui-surface, transparent);
				}
				.icon img { inline-size: 100%; block-size: 100%; object-fit: contain; }
				.step-detail {
					margin: 0 .5em .5em; padding: .5em .75em; border-radius: var(--paui-radius, 7px);
					background: var(--paui-surface-raised, transparent);
					color: var(--paui-ink, inherit); min-inline-size: 0; overflow-wrap: anywhere;
				}
				.text-detail { white-space: pre-wrap; }
				::slotted(*) { min-inline-size: 0; max-inline-size: 100%; }
				.empty { margin: 0; color: var(--paui-muted, inherit); }
				[hidden] { display: none !important; }
				[role="status"], .spoken-time, .spoken-status {
					position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden;
					clip-path: inset(50%); white-space: nowrap;
				}
			</style>
			<ul role="list"></ul>
			<p class="empty" hidden></p>
			<span role="status" aria-atomic="true"></span>
		`,this.addEventListener("slotchange",()=>this.#g()),this.shadowRoot.addEventListener("keydown",(e)=>{if(e.key!=="Escape"||e.defaultPrevented)return;let t=e.composedPath().find((r)=>r.localName==="li")?.dataset.id,a=[...this.#t].filter((r)=>this.#o.get(r)?.disclosure),o=a.includes(t)?t:a.includes(this.#c)?this.#c:a.at(-1);if(o===void 0)return;e.preventDefault(),e.stopPropagation(),this.#m(o),this.stepControl(o)?.focus()})}connectedCallback(){for(let e of["steps","labels","expandedIds"])if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}this.#d.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["slot"]}),this.#g()}disconnectedCallback(){this.#d.disconnect()}attributeChangedCallback(){this.#g()}get steps(){return this.#e.map((e)=>({...e}))}set steps(e){this.#e=(Array.isArray(e)?e:[]).map((t,a)=>({...t,id:String(t?.id??`step-${a}`)})),this.#g()}get labels(){return{...this.#n}}set labels(e){this.#n={...e},this.#g()}get expandedIds(){return[...this.#t]}set expandedIds(e){this.#a=Array.isArray(e),this.#t=new Set(this.#a?e.map(String):[]),this.#g()}stepControl(e){let t=this.#o.get(String(e));return t?.disclosure?.primaryControl??t?.row.primaryControl??null}highlightStep(e){for(let[t,a]of this.#o)a.row.toggleAttribute("data-hot",t===e)}#u(){let e=this.closest("[lang]")?.lang??this.getRootNode().host?.closest("[lang]")?.lang;return/^en(?:-|$)/i.test(e??"")}#s(e,t,a){return this.#n[e]??(this.#u()?a:t)}#i(e){if(typeof e.duration==="string"&&e.duration.trim())return e.duration;if(!Number.isFinite(e.took)||e.took<0)return"";return`${(e.took/1000).toLocaleString(this.#u()?"en":"ko",{maximumFractionDigits:3})}${this.#u()?"s":"초"}`}#m(e){let t=new Set(this.#t),a=!t.delete(e);if(a)t.add(e);if(!this.dispatchEvent(new CustomEvent("paui-toggle",{bubbles:!0,composed:!0,cancelable:!0,detail:{id:e,expanded:a,expandedIds:[...t]}})))return;if(a)this.#c=e;if(!this.#a)this.#t=t,this.#g()}#b(e,t,a){let o=a?.item??document.createElement("li");o.dataset.id=e.id;let r=a?.groupMarker??document.createElement("div");r.className="parallel-group",r.setAttribute("part","parallel-group"),r.setAttribute("aria-hidden","true"),r.hidden=!0;let n=a?.line??document.createElement("div");n.className="step-line";let i=a?.actionSlot??document.createElement("slot");if(i.name=`action-${e.id}`,i.className="step-actions",i.setAttribute("part","action"),!a)n.append(i),o.append(r,n);else(a.disclosure??a.row).remove(),a.spokenTime?.remove();let l=document.createElement("paui-row");l.setAttribute("exportparts","row, primary, title, title:label, description, meta, icon"),l.innerHTML=`
			<span slot="icon" class="icon" aria-hidden="true" hidden></span>
			<span class="title"></span>
			<span slot="description" class="description" hidden></span>
			<span slot="meta" class="step-meta">
				<paui-status-badge exportparts="badge, label:status-label"></paui-status-badge><span class="spoken-status" hidden></span><span class="time" part="time" hidden></span>
			</span>`,l.addEventListener("pointerenter",(h)=>{if(h.pointerType!=="touch")this.#x(e.id)}),l.addEventListener("pointerleave",(h)=>{if(h.pointerType!=="touch")this.#x(null)});let s={mode:t,item:o,groupMarker:r,line:n,actionSlot:i,row:l,icon:l.querySelector(".icon"),title:l.querySelector(".title"),description:l.querySelector(".description"),badge:l.querySelector("paui-status-badge"),spokenStatus:l.querySelector(".spoken-status"),time:l.querySelector(".time")};if(t!=="static")s.time.setAttribute("aria-hidden","true"),s.spokenTime=document.createElement("span"),s.spokenTime.className="spoken-time";if(t==="open"){l.setAttribute("interactive","");let h=document.createElement("span");h.className="open-arrow",h.slot="end",h.setAttribute("aria-hidden","true"),h.textContent="→",l.append(h),l.primaryControl.addEventListener("click",()=>{this.dispatchEvent(new CustomEvent("paui-step-open",{bubbles:!0,composed:!0,detail:{id:e.id}}))})}if(t!=="disclosure"){if(n.insertBefore(l,i),s.spokenTime)o.append(s.spokenTime);return s}let u=document.createElement("paui-disclosure");u.setAttribute("controlled",""),u.setAttribute("exportparts","trigger, indicator, panel"),l.slot="summary",l.setAttribute("aria-hidden","true");let c=document.createElement("div");c.className="step-detail",c.setAttribute("part","detail"),c.setAttribute("role","region");let f=document.createElement("slot");f.name=`detail-${e.id}`;let d=document.createElement("div"),p=document.createElement("div");return d.className=p.className="text-detail",f.append(d,p),c.append(f),u.append(l,c),u.addEventListener("paui-toggle",(h)=>{if(h.target!==u)return;h.stopPropagation(),this.#m(e.id)}),n.insertBefore(u,i),o.append(s.spokenTime),{...s,disclosure:u,detail:c,detailSlot:f,tool:d,result:p}}#x(e){this.dispatchEvent(new CustomEvent("paui-step-point",{detail:{id:e}}))}#L(e,t,{tone:a,label:o},r,n){let{row:i,title:l,description:s,badge:u,spokenStatus:c,time:f,icon:d,disclosure:p,detail:h,spokenTime:x,tool:y,result:g}=e,m=r?`${this.#s("parallelGroup","병렬","Parallel")} · ${r}`:"";if(e.item.toggleAttribute("data-parallel",Boolean(r)),e.groupMarker.hidden=!n,e.groupMarker.textContent!==m)e.groupMarker.textContent=m;if(m&&e.mode==="static")e.item.setAttribute("aria-description",m);else e.item.removeAttribute("aria-description");if(t.current)i.setAttribute("aria-current","step");else i.removeAttribute("aria-current");let b=String(t.label??"");if(l.textContent!==b)l.textContent=b;let v=String(t.description??"");if(s.textContent!==v)s.textContent=v;if(s.hidden=!s.textContent.trim(),u.getAttribute("tone")!==a)u.setAttribute("tone",a);if(u.textContent!==o)u.textContent=o;let k=t.state==="done"&&this.hasAttribute("quiet-success");if(u.hidden=k,c.hidden=!k||e.mode!=="static",!c.hidden&&c.textContent!==o)c.textContent=o;let I=this.#i(t);if(f.textContent!==I)f.textContent=I;if(f.hidden=!f.textContent,d.dataset.src!==(t.icon??""))if(d.dataset.src=t.icon??"",t.icon){let _=document.createElement("img");_.alt="",_.src=t.icon,d.replaceChildren(_)}else d.replaceChildren();if(d.hidden=!t.icon,x){let _=I?`${this.#s("elapsedTime","걸린 시간","Elapsed time")} ${I}`:"";if(x.textContent!==_)x.textContent=_;x.hidden=!_}if(e.mode==="open"){let _=this.#s("openStep","열기","Open"),z=[t.label,t.description,o,m,_].filter(Boolean).join(", ");if(i.getAttribute("label")!==z)i.setAttribute("label",z);if(t.current)i.primaryControl.setAttribute("aria-current","step");else i.primaryControl.removeAttribute("aria-current")}if(p){let _=this.#t.has(t.id);p.expanded=_;let z=[t.label,this.#s("details","상세","details")].filter(Boolean).join(" ");if(h.getAttribute("aria-label")!==z)h.setAttribute("aria-label",z);let O=_?this.#s("closeDetails","상세 닫기","Close details"):this.#s("openDetails","상세 열기","Open details"),B=[t.label,t.description,o,m,O].filter(Boolean).join(", ");if(p.getAttribute("label")!==B)p.setAttribute("label",B);if(t.current)p.primaryControl.setAttribute("aria-current","step");else p.primaryControl.removeAttribute("aria-current");let ae=String(t.tool??"");if(y.textContent!==ae)y.textContent=ae;y.hidden=!ae.trim();let we=String(t.detail??"");if(g.textContent!==we)g.textContent=we;g.hidden=!we.trim()}}#g(){if(!this.isConnected)return;H1();let e=this.shadowRoot.querySelector("ul"),t=this.shadowRoot.activeElement?.closest("li")??[...this.#o.values()].find((f)=>[f.detailSlot,f.actionSlot].some((d)=>d?.assignedElements({flatten:!0}).some((p)=>p.contains(p.getRootNode().activeElement))))?.item,a=t&&this.#o.get(t.dataset.id)?.mode,o=new Set([...this.children].filter(Z4).map((f)=>f.slot)),r=this.shadowRoot.querySelector(".empty");r.textContent=this.#s("noSteps","아직 실행 단계가 없어요.","No steps yet."),r.hidden=Boolean(this.#e.length),e.hidden=!this.#e.length;let n=new Map,i=new Map,l=[],s=this.#u();for(let[f,d]of this.#e.entries()){let p=typeof d.group==="string"&&d.group.trim()&&(this.#e[f-1]?.group===d.group||this.#e[f+1]?.group===d.group)?d.group:"",h=Boolean(p&&this.#e[f-1]?.group!==p),x=d.action==="open"?"open":F4(d)||o.has(`detail-${d.id}`)?"disclosure":"static";if(x!=="disclosure"&&!this.#a)this.#t.delete(d.id);let y=this.#o.get(d.id);if(y?.mode!==x)y=this.#b(d,x,y);let g=o.has(`action-${d.id}`);y.line.classList.toggle("has-action",g),y.actionSlot.hidden=!g;let m=H4(d,s,this.#n);this.#L(y,d,m,p,h),n.set(d.id,y);let b=this.#r.get(d.id);if(i.set(d.id,{state:d.state,label:m.label}),b&&(b.state!==d.state||b.label!==m.label))l.push(`${d.label}: ${m.label}`)}for(let[f,d]of this.#o)if(n.get(f)!==d)d.item.remove();let u=null;for(let{item:f}of[...n.values()].reverse()){if(f.parentNode!==e)e.insertBefore(f,u);else if(f.nextElementSibling!==u){if(e.moveBefore)e.moveBefore(f,u);else if(f!==t)e.insertBefore(f,u)}u=f}if(!this.#a){for(let f of this.#t)if(!n.has(f))this.#t.delete(f)}this.#o=n,this.#r=i;let c=t&&n.get(t.dataset.id);if(c&&(c.item!==t||c.mode!==a)&&this.ownerDocument.activeElement===this.ownerDocument.body){let f=this.stepControl(t.dataset.id);if(!f)c.item.tabIndex=-1;(f??c.item).focus({preventScroll:!0})}if(l.length)this.shadowRoot.querySelector('[role="status"]').textContent=l.join(". ")}}function $4(){if(!customElements.get("paui-step-list"))customElements.define("paui-step-list",Z1)}$4();var Q0a=customElements.get("paui-step-list");var V1=`:host { display:block; min-width:0; }
[hidden] { display:none !important; }
/* Colors and motion as variables – override them on .ui-tclc / .ui-tclc-group */
.ui-tclc,
.ui-tclc-group {
	--ui-tclc-card: light-dark(#ffffff, #1c1c1e);
	--ui-tclc-surface: var(--_tclc-surface, var(--aui-surface, var(--ui-tclc-card)));
	--ui-tclc-strong: var(--_tclc-ink, light-dark(var(--aui-ink, #000000), var(--aui-ink, #ffffff)));
	--ui-tclc-ink: var(--_tclc-ink, light-dark(var(--aui-ink, rgba(0, 0, 0, 0.88)), var(--aui-ink, rgba(255, 255, 255, 0.9))));
	--ui-tclc-text: var(--_tclc-muted, light-dark(var(--aui-muted, rgba(0, 0, 0, 0.61)), var(--aui-muted, rgba(255, 255, 255, 0.62))));
	--ui-tclc-muted: var(--_tclc-muted, light-dark(var(--aui-muted, rgba(0, 0, 0, 0.45)), var(--aui-muted, rgba(255, 255, 255, 0.46))));
	--ui-tclc-faint: light-dark(var(--aui-placeholder, rgba(0, 0, 0, 0.27)), var(--aui-placeholder, rgba(255, 255, 255, 0.3)));
	--ui-tclc-icon: var(--_tclc-muted, light-dark(var(--aui-muted, rgba(0, 0, 0, 0.447)), var(--aui-muted, rgba(255, 255, 255, 0.5))));
	--ui-tclc-line: var(--_tclc-border, light-dark(var(--aui-border, rgba(0, 0, 0, 0.06)), var(--aui-border, rgba(255, 255, 255, 0.08))));
	--ui-tclc-wash: var(--_tclc-subtle, light-dark(var(--aui-subtle, rgba(0, 0, 0, 0.03)), var(--aui-subtle, rgba(255, 255, 255, 0.04))));
	--ui-tclc-wash-big: var(--_tclc-subtle, light-dark(var(--aui-subtle, rgba(0, 0, 0, 0.015)), var(--aui-subtle, rgba(255, 255, 255, 0.025))));
	/* The code panel: a 2% black frame, kept opaque so the fade of capped blocks can end on it */
	--ui-tclc-code: var(--_tclc-raised, light-dark(#fafafa, #212123));
	--ui-tclc-accent: var(--_tclc-accent, light-dark(rgba(0, 96, 226, 0.765), var(--aui-blue, #4fb0fe)));
	--ui-tclc-info: var(--_tclc-info, var(--ui-tclc-accent));
	--ui-tclc-success: var(--_tclc-success, var(--ui-tclc-accent));
	--ui-tclc-red: var(--_tclc-danger, light-dark(var(--aui-red, #f04438), var(--aui-danger, #ff8a7a)));
	--ui-tclc-red-bg: var(--_tclc-danger-soft, light-dark(
		color-mix(in srgb, var(--_tclc-danger, var(--aui-red, #f04438)) 4%, transparent),
		color-mix(in srgb, var(--_tclc-danger, var(--aui-red, #ff6b5f)) 7%, transparent)
	));
	--ui-tclc-red-line: light-dark(color-mix(
		in srgb,
		var(--_tclc-danger, var(--aui-red, #f04438)) 14%,
		transparent
	), color-mix(
		in srgb,
		var(--_tclc-danger, var(--aui-red, #ff6b5f)) 18%,
		transparent
	));
	--ui-tclc-key: var(--_tclc-ink, light-dark(rgba(0, 0, 0, 0.88), rgba(255, 255, 255, 0.9)));
	--ui-tclc-str: var(--_tclc-info, light-dark(color-mix(in srgb, var(--aui-cyan, #14b3f0) 90%, transparent), var(--aui-cyan, #5cc6ee)));
	--ui-tclc-num: var(--_tclc-warn, light-dark(var(--aui-warning, #b25e00), var(--aui-orange, #f2a15c)));
	--ui-tclc-lit: var(--_tclc-accent, light-dark(var(--aui-purple, #a651f0), #cfaff5));
	--ui-tclc-shine: light-dark(rgba(255, 255, 255, 0.82), #ffffff);
	/* Strokes are shadows: a 0.5px hairline plus a soft lift */
	--ui-tclc-shadow:
    0 0 0 0.5px var(--_tclc-border, light-dark(rgba(0,0,0,.06),rgba(255,255,255,.1))),
    0 1px 1px -1px light-dark(rgba(0,0,0,.1),transparent),
    0 1px 2px 0 light-dark(rgba(0,0,0,.05),rgba(0,0,0,.4));
	--ui-tclc-focus: var(--_tclc-focus, light-dark(var(--aui-focus, rgba(0, 96, 226, 0.7)), var(--aui-focus, rgba(77, 141, 255, 0.8))));
	--ui-tclc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
	--ui-tclc-mono: var(
		--paui-mono,
		ui-monospace,
		"SF Mono",
		Menlo,
		monospace
	);
	box-sizing: border-box;
	container-type: inline-size;
	min-width: 0;
	color: var(--ui-tclc-ink);
	font-family: var(
		--paui-font,
		"Inter",
		"InterVariable",
		ui-sans-serif,
		system-ui,
		-apple-system,
		"Segoe UI",
		Roboto,
		sans-serif
	);
	font-size: 13px;
	line-height: 20px;
	font-weight: 400;
	-webkit-font-smoothing: antialiased;
}
:host([theme="host"]) :is(.ui-tclc, .ui-tclc-group) {
	--_tclc-surface: var(--paui-surface);
	--_tclc-raised: var(--paui-surface-raised, var(--paui-surface));
	--_tclc-ink: var(--paui-ink);
	--_tclc-muted: var(--paui-muted);
	--_tclc-border: var(--paui-border);
	--_tclc-subtle: var(--paui-subtle);
	--_tclc-accent: var(--paui-accent);
	--_tclc-focus: var(--paui-focus);
	--_tclc-info: var(--paui-info, var(--paui-accent));
	--_tclc-success: var(--paui-success);
	--_tclc-warn: var(--paui-warn);
	--_tclc-danger: var(--paui-danger);
	--_tclc-danger-soft: var(--paui-danger-soft);
}
.ui-tclc *,
.ui-tclc-group * {
	box-sizing: border-box;
}

.ui-tclc {
	position: relative;
	border-radius: var(--paui-radius-lg, 10px);
	background: var(--ui-tclc-surface);
	box-shadow: var(--aui-shadow-card, var(--ui-tclc-shadow));
}
.ui-tclc-sr {
	position: absolute;
	width: 1px;
	height: 1px;
	overflow: hidden;
	clip-path: inset(50%);
	white-space: nowrap;
}

/* Header row: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tclc__head {
	all: unset;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	gap: 10px;
	width: 100%;
	min-height: 44px;
	padding: 0 14px;
	border-radius: var(--paui-radius-lg, 10px);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		border-radius 0ms linear 380ms;
}
.ui-tclc__headline { display: contents; }
.ui-tclc[data-has-link] .ui-tclc__headline {
	display: flex;
	align-items: stretch;
}
.ui-tclc[data-has-link] .ui-tclc__head { flex: 1; min-width: 0; }
.ui-tclc__link {
	flex: none;
	min-inline-size: max(2em, var(--paui-control-lg, 32px));
	padding: 0 .35em;
	border: 0;
	border-radius: var(--paui-radius, 7px);
	background: transparent;
	color: var(--ui-tclc-strong);
	font: inherit;
	cursor: pointer;
}
.ui-tclc__link:hover { background: var(--ui-tclc-wash-big); }
:host([theme="host"]) .ui-tclc__head {
	min-height: var(--paui-row-min-height, 44px);
	font-size: var(--paui-row-font-size, inherit);
	padding-inline: var(--paui-row-padding-inline, 14px);
}
:host([theme="host"]) .ui-tclc__name { font-size: var(--paui-row-font-size, 12px); }
:host([theme="host"]) .ui-tclc__status { font-size: var(--paui-row-meta-size, 12px); line-height: 1.35; }
:host([theme="host"]) .ui-tclc__link { font-size: var(--paui-row-meta-size, inherit); }
.ui-tclc[data-open] .ui-tclc__head {
	border-radius: var(--paui-radius-lg, 10px) var(--paui-radius-lg, 10px) 0 0;
	transition: background-color 160ms ease;
}
.ui-tclc__head:focus-visible,
.ui-tclc__link:focus-visible,
.ui-tclc-group__head:focus-visible,
.ui-tclc__copy:focus-visible,
.ui-tclc__more:focus-visible,
.ui-tclc__retry:focus-visible {
	outline: 2px solid var(--ui-tclc-focus);
	outline-offset: 2px;
}
@media (hover: hover) {
	.ui-tclc__head:hover {
		background: var(--ui-tclc-wash-big);
	}
	.ui-tclc__head:hover .ui-tclc__chevron {
		stroke: var(--ui-tclc-ink);
	}
	.ui-tclc-group__head:hover {
		background: var(--ui-tclc-wash);
		color: var(--ui-tclc-ink);
	}
	.ui-tclc__copy:hover {
		background: var(--ui-tclc-wash-big);
		color: var(--ui-tclc-ink);
	}
	.ui-tclc__more:hover {
		color: var(--ui-tclc-ink);
	}
	.ui-tclc__retry:hover {
		background: var(--ui-tclc-wash-big);
	}
}

/* The tool's icon: a plain 16px glyph, no tile */
.ui-tclc__icon {
	display: grid;
	place-items: center;
	flex: none;
	width: 16px;
	height: 16px;
	color: var(--ui-tclc-icon);
}
.ui-tclc__icon svg {
	width: 16px;
	height: 16px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.4;
	stroke-linecap: round;
	stroke-linejoin: round;
}

.ui-tclc__main {
	display: flex;
	align-items: baseline;
	gap: 8px;
	flex: 1;
	min-width: 0;
}
.ui-tclc__name {
	flex: 0 1 auto;
	max-width: 55%;
	overflow: hidden;
	color: var(--ui-tclc-strong);
	font-family: var(--ui-tclc-mono);
	font-size: 12px;
	font-weight: 500;
	letter-spacing: 0;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.ui-tclc__summary {
	flex: 1 1 0;
	min-width: 0;
	overflow: hidden;
	color: var(--ui-tclc-text);
	text-overflow: ellipsis;
	white-space: nowrap;
}

.ui-tclc__status {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	flex: none;
	color: var(--ui-tclc-muted);
	font-size: 12px;
	line-height: 16px;
	font-variant-numeric: tabular-nums;
	white-space: nowrap;
	animation: ui-tclc-in 360ms var(--ui-tclc-ease) both;
}
.ui-tclc[data-status="error"] .ui-tclc__status {
	color: var(--ui-tclc-red);
	font-weight: 500;
}
.ui-tclc:is([data-status="unobserved"], [data-status="stopped"], [data-status="unconfirmed"]) .ui-tclc__status {
	flex: 0 1 auto;
	flex-wrap: wrap;
	justify-content: end;
	max-inline-size: 45%;
	color: var(--ui-tclc-text);
	text-align: end;
	white-space: normal;
	overflow-wrap: anywhere;
}
.ui-tclc[data-status="unconfirmed"] .recorded-status { color: var(--ui-tclc-num); }

.ui-tclc__status > svg {
	width: 14px;
	height: 14px;
	flex: none;
	fill: none;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-tclc__spinner circle {
	stroke: var(--ui-tclc-line);
	stroke-width: 1.6;
}
.ui-tclc__spinner path {
	stroke: var(--ui-tclc-info);
	stroke-width: 1.6;
}
.ui-tclc__spinner {
	animation: ui-tclc-spin 800ms linear infinite;
}
/* Done: a solid dot whose white check draws itself */
.ui-tclc__ok {
	animation: ui-tclc-pop 460ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.ui-tclc__ok circle {
	fill: var(--ui-tclc-success);
}
.ui-tclc__ok path {
	stroke: #fff;
	stroke-width: 1.5;
	stroke-dasharray: 1;
	stroke-dashoffset: 1;
	animation: ui-tclc-draw 360ms var(--ui-tclc-ease) 160ms forwards;
}
.ui-tclc__err circle {
	fill: var(--ui-tclc-red);
}
.ui-tclc__err path {
	stroke: #fff;
	stroke-width: 1.6;
	stroke-linecap: round;
}

.ui-tclc__chevron {
	flex: none;
	width: 12px;
	height: 12px;
	fill: none;
	stroke: var(--ui-tclc-icon);
	stroke-width: 1.2;
	stroke-linecap: round;
	stroke-linejoin: round;
	transition:
		transform 360ms var(--ui-tclc-ease),
		stroke 160ms ease;
}
.ui-tclc[data-open] .ui-tclc__head .ui-tclc__chevron,
.ui-tclc-group[data-open] > .ui-tclc-group__head .ui-tclc__chevron {
	transform: rotate(180deg);
}

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tclc__body {
	display: grid;
	grid-template-rows: 0fr;
	opacity: 0;
	transition:
		grid-template-rows 380ms var(--ui-tclc-ease),
		opacity 240ms ease;
}
.ui-tclc[data-open] > .ui-tclc__body,
.ui-tclc-group[data-open] > .ui-tclc__body {
	grid-template-rows: 1fr;
	opacity: 1;
}
.ui-tclc__clip {
	min-height: 0;
	overflow: hidden;
}
.ui-tclc__sections {
	display: grid;
	gap: 14px;
	padding: 12px 14px 14px;
	border-top: 0.5px solid var(--ui-tclc-line);
}

.ui-tclc__section {
	display: grid;
	gap: 6px;
	min-width: 0;
}
.ui-tclc__result-content {
	display: block;
	overflow-x: auto;
	overflow-wrap: anywhere;
}
.ui-tclc__section-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	min-height: 28px;
}
/* Tiny uppercase labels: "ARGUMENTS", "RESULT" */
.ui-tclc__label {
	color: var(--ui-tclc-muted);
	font-size: 10px;
	line-height: 16px;
	font-weight: 500;
	letter-spacing: 0.5px;
	text-transform: uppercase;
}
.ui-tclc__pending {
	margin: 0;
	color: var(--ui-tclc-muted);
	font-size: 12px;
	line-height: 16px;
}

/* Copy: a small white icon button with the card's hairline */
.ui-tclc__copy {
	all: unset;
	position: relative;
	display: grid;
	place-items: center;
	width: 28px;
	height: 28px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	background: var(--ui-tclc-surface);
	box-shadow: var(--ui-tclc-shadow);
	color: var(--ui-tclc-icon);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		color 160ms ease;
}
.ui-tclc__copy svg {
	position: absolute;
	width: 16px;
	height: 16px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.4;
	stroke-linecap: round;
	stroke-linejoin: round;
	transition:
		opacity 200ms ease,
		transform 320ms var(--ui-tclc-ease),
		filter 200ms ease;
}
.ui-tclc__copy-icon rect {
	fill: currentColor;
	stroke: none;
}
.ui-tclc__copy-done {
	opacity: 0;
	transform: scale(0.6);
	filter: blur(2px);
	stroke-width: 1.7;
}
.ui-tclc__copy[data-copied] {
	color: var(--ui-tclc-accent);
}
.ui-tclc__copy[data-copied] .ui-tclc__copy-icon {
	opacity: 0;
	transform: scale(0.6);
	filter: blur(2px);
}
.ui-tclc__copy[data-copied] .ui-tclc__copy-done {
	opacity: 1;
	transform: none;
	filter: none;
}

/* Code: a faint panel with a 0.5px frame; wraps instead of scrolling sideways, capped blocks fade out */
.ui-tclc__code {
	position: relative;
	margin: 0;
	padding: 10px 12px;
	overflow: hidden;
	border-radius: calc(var(--paui-radius-sm, 5px) + 3px);
	background: var(--ui-tclc-code);
	box-shadow: inset 0 0 0 0.5px var(--ui-tclc-line);
	color: var(--ui-tclc-muted);
	font-family: var(--ui-tclc-mono);
	font-size: 12px;
	line-height: 20px;
	white-space: pre-wrap;
	overflow-wrap: anywhere;
	tab-size: 2;
	transition: max-height 420ms var(--ui-tclc-ease);
}
.ui-tclc__code code {
	display: block;
	font: inherit;
}
.ui-tclc__code::after {
	content: "";
	position: absolute;
	left: 0.5px;
	right: 0.5px;
	bottom: 0.5px;
	height: 56px;
	border-radius: 0 0 calc(var(--paui-radius-sm, 5px) + 2.5px)
		calc(var(--paui-radius-sm, 5px) + 2.5px);
	background: linear-gradient(to bottom, transparent, var(--ui-tclc-code));
	opacity: 0;
	transition: opacity 240ms ease;
	pointer-events: none;
}
.ui-tclc__code[data-capped]::after {
	opacity: 1;
}
.ui-tclc__code[data-scroll] {
	overflow-y: auto;
	overscroll-behavior: contain;
}
.ui-tclc__t-key {
	color: var(--ui-tclc-key);
}
.ui-tclc__t-str {
	color: var(--ui-tclc-str);
}
.ui-tclc__t-num {
	color: var(--ui-tclc-num);
}
.ui-tclc__t-lit {
	color: var(--ui-tclc-lit);
}

.ui-tclc__more {
	all: unset;
	justify-self: start;
	padding: 2px 4px;
	margin-left: -4px;
	border-radius: 6px;
	color: var(--ui-tclc-text);
	font-size: 12px;
	line-height: 16px;
	font-weight: 500;
	cursor: pointer;
	transition: color 160ms ease;
}

/* Error: the message on a faint red panel and an optional white Retry button */
.ui-tclc__error {
	display: flex;
	align-items: center;
	gap: 8px;
	min-height: 44px;
	padding: 8px 8px 8px 12px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 3px);
	background: var(--ui-tclc-red-bg);
	box-shadow: inset 0 0 0 0.5px var(--ui-tclc-red-line);
}
.ui-tclc__error > .ui-tclc__err {
	flex: none;
	align-self: flex-start;
	width: 16px;
	height: 16px;
	margin-top: 6px;
}
.ui-tclc__error-text {
	flex: 1;
	min-width: 0;
	/* A stack trace stops at 10 lines and scrolls, so Retry and the arguments stay close */
	max-height: 200px;
	margin: 0;
	overflow-y: auto;
	overscroll-behavior: contain;
	white-space: pre-line;
	color: var(--ui-tclc-red);
	font-size: 13px;
	line-height: 20px;
	overflow-wrap: anywhere;
}
.ui-tclc__retry {
	all: unset;
	box-sizing: border-box;
	display: inline-flex;
	align-items: center;
	gap: 6px;
	flex: none;
	height: 28px;
	padding: 0 10px 0 6px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	background: var(--ui-tclc-surface);
	box-shadow: var(--ui-tclc-shadow);
	color: var(--ui-tclc-strong);
	font-size: 13px;
	line-height: 20px;
	font-weight: 500;
	cursor: pointer;
	transition: background-color 160ms ease;
}
.ui-tclc__retry svg {
	width: 16px;
	height: 16px;
	fill: none;
	stroke: var(--ui-tclc-icon);
	stroke-width: 1.5;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-tclc__retry:active svg {
	transform: rotate(-60deg);
	transition: transform 200ms var(--ui-tclc-ease);
}

/* Group: one quiet line with the tool icons stacked on small white tiles, the cards below */
.ui-tclc-group {
	display: grid;
}
.ui-tclc-group__head {
	all: unset;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	gap: 8px;
	justify-self: start;
	max-width: 100%;
	min-height: 32px;
	margin-left: -6px;
	padding: 4px 10px 4px 6px;
	border-radius: calc(var(--paui-radius, 7px) + 1px);
	color: var(--ui-tclc-ink);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		color 160ms ease;
}
.ui-tclc-group__stack {
	display: flex;
	flex: none;
	padding: 0.5px;
}
.ui-tclc-group__stack .ui-tclc__icon {
	width: 22px;
	height: 22px;
	border-radius: 6px;
	background: var(--ui-tclc-card);
	box-shadow: var(--ui-tclc-shadow);
	animation: ui-tclc-pop 420ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__stack .ui-tclc__icon + .ui-tclc__icon {
	margin-left: -4px;
}
.ui-tclc-group__stack .ui-tclc__icon svg {
	width: 12px;
	height: 12px;
	stroke-width: 1.5;
}
.ui-tclc-group__title {
	display: flex;
	align-items: baseline;
	gap: 6px;
	min-width: 0;
	white-space: nowrap;
	animation: ui-tclc-in 360ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__label {
	position: relative;
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	color: inherit;
	font-weight: 500;
}
.ui-tclc-group__label.ui-tclc__shine {
	color: var(--ui-tclc-muted);
}
.ui-tclc-group__failed {
	flex: none;
	color: var(--ui-tclc-red);
}
.ui-tclc-group__time {
	flex: none;
	color: var(--ui-tclc-faint);
	font-variant-numeric: tabular-nums;
}
.ui-tclc-group__list {
	display: grid;
	gap: 8px;
	padding: 6px 0 2px;
}

.ui-tclc-group__empty {
	margin: 0;
	color: var(--ui-tclc-text);
	overflow-wrap: anywhere;
}

/* A soft light sweeping over "Using tools…" */
.ui-tclc__shine::after {
	content: attr(data-text);
	content: attr(data-text) / "";
	position: absolute;
	inset: 0;
	white-space: nowrap;
	color: transparent;
	background:
		linear-gradient(
			90deg,
			transparent 38%,
			var(--ui-tclc-shine) 50%,
			transparent 62%
		)
		100% 0 / 300% 100% no-repeat;
	-webkit-background-clip: text;
	background-clip: text;
	animation: ui-tclc-sweep 1.8s linear infinite;
	pointer-events: none;
}

@keyframes ui-tclc-in {
	from {
		opacity: 0;
		transform: translateY(3px);
		filter: blur(2px);
	}
	to {
		opacity: 1;
		transform: none;
		filter: none;
	}
}
@keyframes ui-tclc-pop {
	from {
		opacity: 0;
		transform: scale(0.6);
	}
	to {
		opacity: 1;
		transform: none;
	}
}
@keyframes ui-tclc-spin {
	to {
		transform: rotate(360deg);
	}
}
@keyframes ui-tclc-draw {
	to {
		stroke-dashoffset: 0;
	}
}
@keyframes ui-tclc-sweep {
	from {
		background-position: 100% 0;
	}
	to {
		background-position: 0% 0;
	}
}

/* Narrow (phones): a little less padding, the summary gives way first */
@container (max-width: 360px) {
	.ui-tclc__head {
		gap: 8px;
		padding: 0 12px;
	}
	:host([theme="host"]) .ui-tclc__head {
		padding-inline: var(--paui-row-padding-inline, 12px);
	}
	:host([theme="host"]) .ui-tclc:is([data-has-link], [data-status="stopped"], [data-status="unconfirmed"]) .ui-tclc__head {
		padding-block: .25em;
		line-height: 1.35;
	}
	:host([theme="host"]) .ui-tclc:is([data-has-link], [data-status="stopped"], [data-status="unconfirmed"]) .ui-tclc__main {
		display: grid;
		gap: 0;
	}
	:host([theme="host"]) .ui-tclc:is([data-has-link], [data-status="stopped"], [data-status="unconfirmed"]) :is(.ui-tclc__name, .ui-tclc__summary) {
		max-inline-size: 100%;
		overflow-wrap: anywhere;
		white-space: normal;
	}
	.ui-tclc__sections {
		padding: 12px 12px 12px;
	}
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
	.ui-tclc__head {
		min-height: 52px;
	}
	:host([theme="host"]) .ui-tclc__head {
		min-height: var(--paui-row-min-height, 52px);
	}
}
@media (prefers-reduced-motion: reduce) {
	.ui-tclc *,
	.ui-tclc-group *,
	.ui-tclc *::after,
	.ui-tclc-group *::after {
		animation-duration: 1ms !important;
		animation-delay: 0ms !important;
		animation-iteration-count: 1 !important;
		transition-duration: 1ms !important;
	}
	.ui-tclc__shine::after {
		display: none;
	}
    .ui-tclc__spinner { animation:none !important; animation-duration:1ms !important; }
	.ui-tclc__ok path {
		stroke-dashoffset: 0;
	}
}


.ui-tclc__copy:disabled,.ui-tclc__retry:disabled { cursor:default; }
::slotted(svg[slot="icon"]) { width:16px; height:16px; fill:none; stroke:currentColor; stroke-width:1.4; stroke-linecap:round; stroke-linejoin:round; }
`;function uh(e="",t=""){let a=t||(/database|crm|데이터|고객/.test(e)?"database":/fetch|page|file|write|파일|저장/.test(e)?"file":/run|code|exec|실행|코드/.test(e)?"terminal":"search"),o={search:'<circle cx="7" cy="7" r="4.25"></circle><path d="m10.25 10.25 3 3"></path>',file:'<path d="M4 2.75h5l3 3v7.5H4z"></path><path d="M9 2.75v3h3M6 9h4M6 11h3"></path>',database:'<ellipse cx="8" cy="4" rx="4.75" ry="1.75"></ellipse><path d="M3.25 4v8c0 .97 2.13 1.75 4.75 1.75s4.75-.78 4.75-1.75V4M3.25 8c0 .97 2.13 1.75 4.75 1.75S12.75 8.97 12.75 8"></path>',terminal:'<rect x="2" y="3" width="12" height="10" rx="2"></rect><path d="m5 6 2 2-2 2m4 0h2"></path>'};return`<svg viewBox="0 0 16 16" aria-hidden="true">${o[a]||o.search}</svg>`}var $1='<svg class="ui-tclc__err" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7"></circle><path d="M8 4.9v3.5M8 10.9v.1"></path></svg>',G4='<svg class="chevron ui-tclc__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 5.25 6 7.75l2.5-2.5"></path></svg>',G1={unobserved:["응답 기록 없음","Response unrecorded","이 호출의 응답이 기록되지 않았어요.","No response was recorded for this call."],stopped:["중지됨","Stopped","호출이 중지됐어요.","This call was stopped."],unconfirmed:["종료 미확인","Unconfirmed","이 호출이 어떻게 끝났는지 확인되지 않았어요.","The outcome of this call is unconfirmed."]};function j1(e){return`<button type="button" class="ui-tclc__copy" data-copy="${e}"><svg class="copy-glyph ui-tclc__copy-icon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5" rx="2"></rect><path d="M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"></path></svg><svg class="ui-tclc__copy-done" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.4 6.6 11.3 12.5 4.9" pathLength="1"></path></svg></button>`}class X1 extends HTMLElement{static observedAttributes=["data-call-id","tool","status","summary","args","result","error","started-at","duration","recorded","retry","open","args-open","result-expanded","locale","lang","href","icon"];#e;#t;#a;#n;#o=!1;#r=!1;#c=!1;#d;#u;#s=new Map;#i;#m={};#b;constructor(){super();this.attachShadow({mode:"open"}),this.shadowRoot.innerHTML=`<style>${`:host { display:block; min-width:0; }
[hidden] { display:none !important; }
/* Colors and motion as variables – override them on .ui-tclc / .ui-tclc-group */
.ui-tclc,
.ui-tclc-group {
	--ui-tclc-card: light-dark(#ffffff, #1c1c1e);
	--ui-tclc-surface: var(--_tclc-surface, var(--aui-surface, var(--ui-tclc-card)));
	--ui-tclc-strong: var(--_tclc-ink, light-dark(var(--aui-ink, #000000), var(--aui-ink, #ffffff)));
	--ui-tclc-ink: var(--_tclc-ink, light-dark(var(--aui-ink, rgba(0, 0, 0, 0.88)), var(--aui-ink, rgba(255, 255, 255, 0.9))));
	--ui-tclc-text: var(--_tclc-muted, light-dark(var(--aui-muted, rgba(0, 0, 0, 0.61)), var(--aui-muted, rgba(255, 255, 255, 0.62))));
	--ui-tclc-muted: var(--_tclc-muted, light-dark(var(--aui-muted, rgba(0, 0, 0, 0.45)), var(--aui-muted, rgba(255, 255, 255, 0.46))));
	--ui-tclc-faint: light-dark(var(--aui-placeholder, rgba(0, 0, 0, 0.27)), var(--aui-placeholder, rgba(255, 255, 255, 0.3)));
	--ui-tclc-icon: var(--_tclc-muted, light-dark(var(--aui-muted, rgba(0, 0, 0, 0.447)), var(--aui-muted, rgba(255, 255, 255, 0.5))));
	--ui-tclc-line: var(--_tclc-border, light-dark(var(--aui-border, rgba(0, 0, 0, 0.06)), var(--aui-border, rgba(255, 255, 255, 0.08))));
	--ui-tclc-wash: var(--_tclc-subtle, light-dark(var(--aui-subtle, rgba(0, 0, 0, 0.03)), var(--aui-subtle, rgba(255, 255, 255, 0.04))));
	--ui-tclc-wash-big: var(--_tclc-subtle, light-dark(var(--aui-subtle, rgba(0, 0, 0, 0.015)), var(--aui-subtle, rgba(255, 255, 255, 0.025))));
	/* The code panel: a 2% black frame, kept opaque so the fade of capped blocks can end on it */
	--ui-tclc-code: var(--_tclc-raised, light-dark(#fafafa, #212123));
	--ui-tclc-accent: var(--_tclc-accent, light-dark(rgba(0, 96, 226, 0.765), var(--aui-blue, #4fb0fe)));
	--ui-tclc-info: var(--_tclc-info, var(--ui-tclc-accent));
	--ui-tclc-success: var(--_tclc-success, var(--ui-tclc-accent));
	--ui-tclc-red: var(--_tclc-danger, light-dark(var(--aui-red, #f04438), var(--aui-danger, #ff8a7a)));
	--ui-tclc-red-bg: var(--_tclc-danger-soft, light-dark(
		color-mix(in srgb, var(--_tclc-danger, var(--aui-red, #f04438)) 4%, transparent),
		color-mix(in srgb, var(--_tclc-danger, var(--aui-red, #ff6b5f)) 7%, transparent)
	));
	--ui-tclc-red-line: light-dark(color-mix(
		in srgb,
		var(--_tclc-danger, var(--aui-red, #f04438)) 14%,
		transparent
	), color-mix(
		in srgb,
		var(--_tclc-danger, var(--aui-red, #ff6b5f)) 18%,
		transparent
	));
	--ui-tclc-key: var(--_tclc-ink, light-dark(rgba(0, 0, 0, 0.88), rgba(255, 255, 255, 0.9)));
	--ui-tclc-str: var(--_tclc-info, light-dark(color-mix(in srgb, var(--aui-cyan, #14b3f0) 90%, transparent), var(--aui-cyan, #5cc6ee)));
	--ui-tclc-num: var(--_tclc-warn, light-dark(var(--aui-warning, #b25e00), var(--aui-orange, #f2a15c)));
	--ui-tclc-lit: var(--_tclc-accent, light-dark(var(--aui-purple, #a651f0), #cfaff5));
	--ui-tclc-shine: light-dark(rgba(255, 255, 255, 0.82), #ffffff);
	/* Strokes are shadows: a 0.5px hairline plus a soft lift */
	--ui-tclc-shadow:
    0 0 0 0.5px var(--_tclc-border, light-dark(rgba(0,0,0,.06),rgba(255,255,255,.1))),
    0 1px 1px -1px light-dark(rgba(0,0,0,.1),transparent),
    0 1px 2px 0 light-dark(rgba(0,0,0,.05),rgba(0,0,0,.4));
	--ui-tclc-focus: var(--_tclc-focus, light-dark(var(--aui-focus, rgba(0, 96, 226, 0.7)), var(--aui-focus, rgba(77, 141, 255, 0.8))));
	--ui-tclc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
	--ui-tclc-mono: var(
		--paui-mono,
		ui-monospace,
		"SF Mono",
		Menlo,
		monospace
	);
	box-sizing: border-box;
	container-type: inline-size;
	min-width: 0;
	color: var(--ui-tclc-ink);
	font-family: var(
		--paui-font,
		"Inter",
		"InterVariable",
		ui-sans-serif,
		system-ui,
		-apple-system,
		"Segoe UI",
		Roboto,
		sans-serif
	);
	font-size: 13px;
	line-height: 20px;
	font-weight: 400;
	-webkit-font-smoothing: antialiased;
}
:host([theme="host"]) :is(.ui-tclc, .ui-tclc-group) {
	--_tclc-surface: var(--paui-surface);
	--_tclc-raised: var(--paui-surface-raised, var(--paui-surface));
	--_tclc-ink: var(--paui-ink);
	--_tclc-muted: var(--paui-muted);
	--_tclc-border: var(--paui-border);
	--_tclc-subtle: var(--paui-subtle);
	--_tclc-accent: var(--paui-accent);
	--_tclc-focus: var(--paui-focus);
	--_tclc-info: var(--paui-info, var(--paui-accent));
	--_tclc-success: var(--paui-success);
	--_tclc-warn: var(--paui-warn);
	--_tclc-danger: var(--paui-danger);
	--_tclc-danger-soft: var(--paui-danger-soft);
}
.ui-tclc *,
.ui-tclc-group * {
	box-sizing: border-box;
}

.ui-tclc {
	position: relative;
	border-radius: var(--paui-radius-lg, 10px);
	background: var(--ui-tclc-surface);
	box-shadow: var(--aui-shadow-card, var(--ui-tclc-shadow));
}
.ui-tclc-sr {
	position: absolute;
	width: 1px;
	height: 1px;
	overflow: hidden;
	clip-path: inset(50%);
	white-space: nowrap;
}

/* Header row: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tclc__head {
	all: unset;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	gap: 10px;
	width: 100%;
	min-height: 44px;
	padding: 0 14px;
	border-radius: var(--paui-radius-lg, 10px);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		border-radius 0ms linear 380ms;
}
.ui-tclc__headline { display: contents; }
.ui-tclc[data-has-link] .ui-tclc__headline {
	display: flex;
	align-items: stretch;
}
.ui-tclc[data-has-link] .ui-tclc__head { flex: 1; min-width: 0; }
.ui-tclc__link {
	flex: none;
	min-inline-size: max(2em, var(--paui-control-lg, 32px));
	padding: 0 .35em;
	border: 0;
	border-radius: var(--paui-radius, 7px);
	background: transparent;
	color: var(--ui-tclc-strong);
	font: inherit;
	cursor: pointer;
}
.ui-tclc__link:hover { background: var(--ui-tclc-wash-big); }
:host([theme="host"]) .ui-tclc__head {
	min-height: var(--paui-row-min-height, 44px);
	font-size: var(--paui-row-font-size, inherit);
	padding-inline: var(--paui-row-padding-inline, 14px);
}
:host([theme="host"]) .ui-tclc__name { font-size: var(--paui-row-font-size, 12px); }
:host([theme="host"]) .ui-tclc__status { font-size: var(--paui-row-meta-size, 12px); line-height: 1.35; }
:host([theme="host"]) .ui-tclc__link { font-size: var(--paui-row-meta-size, inherit); }
.ui-tclc[data-open] .ui-tclc__head {
	border-radius: var(--paui-radius-lg, 10px) var(--paui-radius-lg, 10px) 0 0;
	transition: background-color 160ms ease;
}
.ui-tclc__head:focus-visible,
.ui-tclc__link:focus-visible,
.ui-tclc-group__head:focus-visible,
.ui-tclc__copy:focus-visible,
.ui-tclc__more:focus-visible,
.ui-tclc__retry:focus-visible {
	outline: 2px solid var(--ui-tclc-focus);
	outline-offset: 2px;
}
@media (hover: hover) {
	.ui-tclc__head:hover {
		background: var(--ui-tclc-wash-big);
	}
	.ui-tclc__head:hover .ui-tclc__chevron {
		stroke: var(--ui-tclc-ink);
	}
	.ui-tclc-group__head:hover {
		background: var(--ui-tclc-wash);
		color: var(--ui-tclc-ink);
	}
	.ui-tclc__copy:hover {
		background: var(--ui-tclc-wash-big);
		color: var(--ui-tclc-ink);
	}
	.ui-tclc__more:hover {
		color: var(--ui-tclc-ink);
	}
	.ui-tclc__retry:hover {
		background: var(--ui-tclc-wash-big);
	}
}

/* The tool's icon: a plain 16px glyph, no tile */
.ui-tclc__icon {
	display: grid;
	place-items: center;
	flex: none;
	width: 16px;
	height: 16px;
	color: var(--ui-tclc-icon);
}
.ui-tclc__icon svg {
	width: 16px;
	height: 16px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.4;
	stroke-linecap: round;
	stroke-linejoin: round;
}

.ui-tclc__main {
	display: flex;
	align-items: baseline;
	gap: 8px;
	flex: 1;
	min-width: 0;
}
.ui-tclc__name {
	flex: 0 1 auto;
	max-width: 55%;
	overflow: hidden;
	color: var(--ui-tclc-strong);
	font-family: var(--ui-tclc-mono);
	font-size: 12px;
	font-weight: 500;
	letter-spacing: 0;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.ui-tclc__summary {
	flex: 1 1 0;
	min-width: 0;
	overflow: hidden;
	color: var(--ui-tclc-text);
	text-overflow: ellipsis;
	white-space: nowrap;
}

.ui-tclc__status {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	flex: none;
	color: var(--ui-tclc-muted);
	font-size: 12px;
	line-height: 16px;
	font-variant-numeric: tabular-nums;
	white-space: nowrap;
	animation: ui-tclc-in 360ms var(--ui-tclc-ease) both;
}
.ui-tclc[data-status="error"] .ui-tclc__status {
	color: var(--ui-tclc-red);
	font-weight: 500;
}
.ui-tclc:is([data-status="unobserved"], [data-status="stopped"], [data-status="unconfirmed"]) .ui-tclc__status {
	flex: 0 1 auto;
	flex-wrap: wrap;
	justify-content: end;
	max-inline-size: 45%;
	color: var(--ui-tclc-text);
	text-align: end;
	white-space: normal;
	overflow-wrap: anywhere;
}
.ui-tclc[data-status="unconfirmed"] .recorded-status { color: var(--ui-tclc-num); }

.ui-tclc__status > svg {
	width: 14px;
	height: 14px;
	flex: none;
	fill: none;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-tclc__spinner circle {
	stroke: var(--ui-tclc-line);
	stroke-width: 1.6;
}
.ui-tclc__spinner path {
	stroke: var(--ui-tclc-info);
	stroke-width: 1.6;
}
.ui-tclc__spinner {
	animation: ui-tclc-spin 800ms linear infinite;
}
/* Done: a solid dot whose white check draws itself */
.ui-tclc__ok {
	animation: ui-tclc-pop 460ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.ui-tclc__ok circle {
	fill: var(--ui-tclc-success);
}
.ui-tclc__ok path {
	stroke: #fff;
	stroke-width: 1.5;
	stroke-dasharray: 1;
	stroke-dashoffset: 1;
	animation: ui-tclc-draw 360ms var(--ui-tclc-ease) 160ms forwards;
}
.ui-tclc__err circle {
	fill: var(--ui-tclc-red);
}
.ui-tclc__err path {
	stroke: #fff;
	stroke-width: 1.6;
	stroke-linecap: round;
}

.ui-tclc__chevron {
	flex: none;
	width: 12px;
	height: 12px;
	fill: none;
	stroke: var(--ui-tclc-icon);
	stroke-width: 1.2;
	stroke-linecap: round;
	stroke-linejoin: round;
	transition:
		transform 360ms var(--ui-tclc-ease),
		stroke 160ms ease;
}
.ui-tclc[data-open] .ui-tclc__head .ui-tclc__chevron,
.ui-tclc-group[data-open] > .ui-tclc-group__head .ui-tclc__chevron {
	transform: rotate(180deg);
}

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tclc__body {
	display: grid;
	grid-template-rows: 0fr;
	opacity: 0;
	transition:
		grid-template-rows 380ms var(--ui-tclc-ease),
		opacity 240ms ease;
}
.ui-tclc[data-open] > .ui-tclc__body,
.ui-tclc-group[data-open] > .ui-tclc__body {
	grid-template-rows: 1fr;
	opacity: 1;
}
.ui-tclc__clip {
	min-height: 0;
	overflow: hidden;
}
.ui-tclc__sections {
	display: grid;
	gap: 14px;
	padding: 12px 14px 14px;
	border-top: 0.5px solid var(--ui-tclc-line);
}

.ui-tclc__section {
	display: grid;
	gap: 6px;
	min-width: 0;
}
.ui-tclc__result-content {
	display: block;
	overflow-x: auto;
	overflow-wrap: anywhere;
}
.ui-tclc__section-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	min-height: 28px;
}
/* Tiny uppercase labels: "ARGUMENTS", "RESULT" */
.ui-tclc__label {
	color: var(--ui-tclc-muted);
	font-size: 10px;
	line-height: 16px;
	font-weight: 500;
	letter-spacing: 0.5px;
	text-transform: uppercase;
}
.ui-tclc__pending {
	margin: 0;
	color: var(--ui-tclc-muted);
	font-size: 12px;
	line-height: 16px;
}

/* Copy: a small white icon button with the card's hairline */
.ui-tclc__copy {
	all: unset;
	position: relative;
	display: grid;
	place-items: center;
	width: 28px;
	height: 28px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	background: var(--ui-tclc-surface);
	box-shadow: var(--ui-tclc-shadow);
	color: var(--ui-tclc-icon);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		color 160ms ease;
}
.ui-tclc__copy svg {
	position: absolute;
	width: 16px;
	height: 16px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.4;
	stroke-linecap: round;
	stroke-linejoin: round;
	transition:
		opacity 200ms ease,
		transform 320ms var(--ui-tclc-ease),
		filter 200ms ease;
}
.ui-tclc__copy-icon rect {
	fill: currentColor;
	stroke: none;
}
.ui-tclc__copy-done {
	opacity: 0;
	transform: scale(0.6);
	filter: blur(2px);
	stroke-width: 1.7;
}
.ui-tclc__copy[data-copied] {
	color: var(--ui-tclc-accent);
}
.ui-tclc__copy[data-copied] .ui-tclc__copy-icon {
	opacity: 0;
	transform: scale(0.6);
	filter: blur(2px);
}
.ui-tclc__copy[data-copied] .ui-tclc__copy-done {
	opacity: 1;
	transform: none;
	filter: none;
}

/* Code: a faint panel with a 0.5px frame; wraps instead of scrolling sideways, capped blocks fade out */
.ui-tclc__code {
	position: relative;
	margin: 0;
	padding: 10px 12px;
	overflow: hidden;
	border-radius: calc(var(--paui-radius-sm, 5px) + 3px);
	background: var(--ui-tclc-code);
	box-shadow: inset 0 0 0 0.5px var(--ui-tclc-line);
	color: var(--ui-tclc-muted);
	font-family: var(--ui-tclc-mono);
	font-size: 12px;
	line-height: 20px;
	white-space: pre-wrap;
	overflow-wrap: anywhere;
	tab-size: 2;
	transition: max-height 420ms var(--ui-tclc-ease);
}
.ui-tclc__code code {
	display: block;
	font: inherit;
}
.ui-tclc__code::after {
	content: "";
	position: absolute;
	left: 0.5px;
	right: 0.5px;
	bottom: 0.5px;
	height: 56px;
	border-radius: 0 0 calc(var(--paui-radius-sm, 5px) + 2.5px)
		calc(var(--paui-radius-sm, 5px) + 2.5px);
	background: linear-gradient(to bottom, transparent, var(--ui-tclc-code));
	opacity: 0;
	transition: opacity 240ms ease;
	pointer-events: none;
}
.ui-tclc__code[data-capped]::after {
	opacity: 1;
}
.ui-tclc__code[data-scroll] {
	overflow-y: auto;
	overscroll-behavior: contain;
}
.ui-tclc__t-key {
	color: var(--ui-tclc-key);
}
.ui-tclc__t-str {
	color: var(--ui-tclc-str);
}
.ui-tclc__t-num {
	color: var(--ui-tclc-num);
}
.ui-tclc__t-lit {
	color: var(--ui-tclc-lit);
}

.ui-tclc__more {
	all: unset;
	justify-self: start;
	padding: 2px 4px;
	margin-left: -4px;
	border-radius: 6px;
	color: var(--ui-tclc-text);
	font-size: 12px;
	line-height: 16px;
	font-weight: 500;
	cursor: pointer;
	transition: color 160ms ease;
}

/* Error: the message on a faint red panel and an optional white Retry button */
.ui-tclc__error {
	display: flex;
	align-items: center;
	gap: 8px;
	min-height: 44px;
	padding: 8px 8px 8px 12px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 3px);
	background: var(--ui-tclc-red-bg);
	box-shadow: inset 0 0 0 0.5px var(--ui-tclc-red-line);
}
.ui-tclc__error > .ui-tclc__err {
	flex: none;
	align-self: flex-start;
	width: 16px;
	height: 16px;
	margin-top: 6px;
}
.ui-tclc__error-text {
	flex: 1;
	min-width: 0;
	/* A stack trace stops at 10 lines and scrolls, so Retry and the arguments stay close */
	max-height: 200px;
	margin: 0;
	overflow-y: auto;
	overscroll-behavior: contain;
	white-space: pre-line;
	color: var(--ui-tclc-red);
	font-size: 13px;
	line-height: 20px;
	overflow-wrap: anywhere;
}
.ui-tclc__retry {
	all: unset;
	box-sizing: border-box;
	display: inline-flex;
	align-items: center;
	gap: 6px;
	flex: none;
	height: 28px;
	padding: 0 10px 0 6px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	background: var(--ui-tclc-surface);
	box-shadow: var(--ui-tclc-shadow);
	color: var(--ui-tclc-strong);
	font-size: 13px;
	line-height: 20px;
	font-weight: 500;
	cursor: pointer;
	transition: background-color 160ms ease;
}
.ui-tclc__retry svg {
	width: 16px;
	height: 16px;
	fill: none;
	stroke: var(--ui-tclc-icon);
	stroke-width: 1.5;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-tclc__retry:active svg {
	transform: rotate(-60deg);
	transition: transform 200ms var(--ui-tclc-ease);
}

/* Group: one quiet line with the tool icons stacked on small white tiles, the cards below */
.ui-tclc-group {
	display: grid;
}
.ui-tclc-group__head {
	all: unset;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	gap: 8px;
	justify-self: start;
	max-width: 100%;
	min-height: 32px;
	margin-left: -6px;
	padding: 4px 10px 4px 6px;
	border-radius: calc(var(--paui-radius, 7px) + 1px);
	color: var(--ui-tclc-ink);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		color 160ms ease;
}
.ui-tclc-group__stack {
	display: flex;
	flex: none;
	padding: 0.5px;
}
.ui-tclc-group__stack .ui-tclc__icon {
	width: 22px;
	height: 22px;
	border-radius: 6px;
	background: var(--ui-tclc-card);
	box-shadow: var(--ui-tclc-shadow);
	animation: ui-tclc-pop 420ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__stack .ui-tclc__icon + .ui-tclc__icon {
	margin-left: -4px;
}
.ui-tclc-group__stack .ui-tclc__icon svg {
	width: 12px;
	height: 12px;
	stroke-width: 1.5;
}
.ui-tclc-group__title {
	display: flex;
	align-items: baseline;
	gap: 6px;
	min-width: 0;
	white-space: nowrap;
	animation: ui-tclc-in 360ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__label {
	position: relative;
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	color: inherit;
	font-weight: 500;
}
.ui-tclc-group__label.ui-tclc__shine {
	color: var(--ui-tclc-muted);
}
.ui-tclc-group__failed {
	flex: none;
	color: var(--ui-tclc-red);
}
.ui-tclc-group__time {
	flex: none;
	color: var(--ui-tclc-faint);
	font-variant-numeric: tabular-nums;
}
.ui-tclc-group__list {
	display: grid;
	gap: 8px;
	padding: 6px 0 2px;
}

.ui-tclc-group__empty {
	margin: 0;
	color: var(--ui-tclc-text);
	overflow-wrap: anywhere;
}

/* A soft light sweeping over "Using tools…" */
.ui-tclc__shine::after {
	content: attr(data-text);
	content: attr(data-text) / "";
	position: absolute;
	inset: 0;
	white-space: nowrap;
	color: transparent;
	background:
		linear-gradient(
			90deg,
			transparent 38%,
			var(--ui-tclc-shine) 50%,
			transparent 62%
		)
		100% 0 / 300% 100% no-repeat;
	-webkit-background-clip: text;
	background-clip: text;
	animation: ui-tclc-sweep 1.8s linear infinite;
	pointer-events: none;
}

@keyframes ui-tclc-in {
	from {
		opacity: 0;
		transform: translateY(3px);
		filter: blur(2px);
	}
	to {
		opacity: 1;
		transform: none;
		filter: none;
	}
}
@keyframes ui-tclc-pop {
	from {
		opacity: 0;
		transform: scale(0.6);
	}
	to {
		opacity: 1;
		transform: none;
	}
}
@keyframes ui-tclc-spin {
	to {
		transform: rotate(360deg);
	}
}
@keyframes ui-tclc-draw {
	to {
		stroke-dashoffset: 0;
	}
}
@keyframes ui-tclc-sweep {
	from {
		background-position: 100% 0;
	}
	to {
		background-position: 0% 0;
	}
}

/* Narrow (phones): a little less padding, the summary gives way first */
@container (max-width: 360px) {
	.ui-tclc__head {
		gap: 8px;
		padding: 0 12px;
	}
	:host([theme="host"]) .ui-tclc__head {
		padding-inline: var(--paui-row-padding-inline, 12px);
	}
	:host([theme="host"]) .ui-tclc:is([data-has-link], [data-status="stopped"], [data-status="unconfirmed"]) .ui-tclc__head {
		padding-block: .25em;
		line-height: 1.35;
	}
	:host([theme="host"]) .ui-tclc:is([data-has-link], [data-status="stopped"], [data-status="unconfirmed"]) .ui-tclc__main {
		display: grid;
		gap: 0;
	}
	:host([theme="host"]) .ui-tclc:is([data-has-link], [data-status="stopped"], [data-status="unconfirmed"]) :is(.ui-tclc__name, .ui-tclc__summary) {
		max-inline-size: 100%;
		overflow-wrap: anywhere;
		white-space: normal;
	}
	.ui-tclc__sections {
		padding: 12px 12px 12px;
	}
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
	.ui-tclc__head {
		min-height: 52px;
	}
	:host([theme="host"]) .ui-tclc__head {
		min-height: var(--paui-row-min-height, 52px);
	}
}
@media (prefers-reduced-motion: reduce) {
	.ui-tclc *,
	.ui-tclc-group *,
	.ui-tclc *::after,
	.ui-tclc-group *::after {
		animation-duration: 1ms !important;
		animation-delay: 0ms !important;
		animation-iteration-count: 1 !important;
		transition-duration: 1ms !important;
	}
	.ui-tclc__shine::after {
		display: none;
	}
    .ui-tclc__spinner { animation:none !important; animation-duration:1ms !important; }
	.ui-tclc__ok path {
		stroke-dashoffset: 0;
	}
}


.ui-tclc__copy:disabled,.ui-tclc__retry:disabled { cursor:default; }
::slotted(svg[slot="icon"]) { width:16px; height:16px; fill:none; stroke:currentColor; stroke-width:1.4; stroke-linecap:round; stroke-linejoin:round; }
`}</style>
   <div class="card ui-tclc">
    <span class="state ui-tclc-sr" role="status" aria-live="polite"></span>
    <div class="ui-tclc__headline">
    <button type="button" class="head ui-tclc__head" aria-expanded="false" aria-controls="tool-details">
     <span class="ui-tclc__icon" aria-hidden="true"><slot name="icon"><span class="fallback-icon" style="display:contents"></span></slot></span>
     <span class="ui-tclc__main"><code class="tool ui-tclc__name"></code><span class="summary ui-tclc__summary" dir="auto"><slot></slot></span></span>
     <span class="status ui-tclc__status"><svg class="status-icon" hidden></svg><span class="recorded-status" hidden></span><span class="time ui-tclc__time"></span></span>${G4}
    </button>
    <button type="button" class="ui-tclc__link" hidden><span aria-hidden="true">↗</span></button>
    </div>
    <div class="body ui-tclc__body" id="tool-details" inert><div class="ui-tclc__clip"><div class="ui-tclc__sections">
     <div class="error-panel ui-tclc__error" hidden>${$1}<p class="error-result ui-tclc__error-text" dir="auto"></p><button type="button" class="retry ui-tclc__retry" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.75 8a5.25 5.25 0 1 0 1.6-3.77"></path><path d="M2.5 2.5v2.75h2.75"></path></svg><span></span></button></div>
     <div class="ui-tclc__section" data-field="args"><div class="ui-tclc__section-head"><span class="ui-tclc__label"></span>${j1("args")}</div><pre class="args ui-tclc__code"><code></code></pre></div>
     <div class="ui-tclc__section" data-field="result"><div class="ui-tclc__section-head"><span class="ui-tclc__label"></span>${j1("result")}</div><pre class="result ui-tclc__code" id="tool-result"><code></code></pre><div class="ui-tclc__result-content" part="result-content" hidden><slot name="result"></slot></div><button type="button" class="more ui-tclc__more" aria-expanded="false" aria-controls="tool-result" hidden></button><p class="waiting ui-tclc__pending" hidden></p></div>
    </div></div></div><span role="status" class="feedback ui-tclc-sr"></span>
   </div>`,this._head=this.shadowRoot.querySelector(".head"),this._card=this.shadowRoot.querySelector(".card"),this._head.addEventListener("click",()=>{this.open=!this.#o}),this.shadowRoot.querySelector(".ui-tclc__link").addEventListener("click",()=>{let a=this.getAttribute("href")?.trim();if(!a)return;this.dispatchEvent(new CustomEvent("paui-open-link",{detail:{href:a},bubbles:!0,composed:!0}))}),this.shadowRoot.querySelector(".more").addEventListener("click",()=>{this.resultExpanded=!this.resultExpanded});let e=this.shadowRoot.querySelector(".retry");e.addEventListener("click",()=>{if(this.#d||this.getAttribute("status")!=="error"||!this.hasAttribute("retry"))return;let a=new CustomEvent("paui-tool-retry",{detail:{tool:this.getAttribute("tool"),callId:this.dataset.callId??null},bubbles:!0,composed:!0,cancelable:!0});this.#d=a;let o=this.dispatchEvent(a);if(this.#d!==a)return;if(!o)this.#d=void 0;if(o&&this.shadowRoot.activeElement===e)this._head.focus();if(this.#d===a)e.disabled=!0});for(let a of this.shadowRoot.querySelectorAll("[data-copy]"))a.addEventListener("click",()=>this.#k(a));this.shadowRoot.querySelector("slot:not([name])").addEventListener("slotchange",()=>this.#g()),this.#b=this.shadowRoot.querySelector('slot[name="result"]'),this.#b.addEventListener("slotchange",()=>this.#h()),this.#u=new ResizeObserver(()=>this.#p());let t=!1;for(let a of["open","resultExpanded"]){if(!Object.hasOwn(this,a))continue;let o=this[a];if(delete this[a],a==="open")this.#c=this.hasAttribute("args-open");this[a]=o,t=!0}if(t)this.#h()}connectedCallback(){if(Object.hasOwn(this,"labels")){let e=this.labels;delete this.labels,this.#m={...e}}this.#u.observe(this),this.#h()}disconnectedCallback(){this.#S(),this.#u.disconnect(),this.#C()}attributeChangedCallback(e,t,a){if(t===a)return;if(e==="data-call-id")this.#d=void 0,this.#t=void 0,this.#a=void 0;if(e==="args"||e==="result")this.#C(e);else if(e==="data-call-id"||e==="tool")this.#C();else if(e==="status"&&a==="error")this.#C("result");if(e==="args-open"&&this.#c)this.#c=!1;else if(e==="open"||e==="args-open"){this.#r=!0;let o=this.getAttribute(e);this.#x(o!==null&&o!=="false")}this.#h()}get open(){return this.#o}get labels(){return{...this.#m}}set labels(e){this.#m={...e},this.#h()}set open(e){this.#r=!0,this.#x(Boolean(e)),this.setAttribute("open",String(Boolean(e)))}get resultExpanded(){return this.hasAttribute("result-expanded")&&this.getAttribute("result-expanded")!=="false"}set resultExpanded(e){if(!e)this.removeAttribute("result-expanded");else if(!this.resultExpanded)this.setAttribute("result-expanded","")}focus(e){this._head.focus(e)}#x(e){if(!e&&(this.shadowRoot.querySelector(".body").contains(this.shadowRoot.activeElement)||this.#L()))this._head.focus();this.#o=e,this._card.classList.toggle("open",e),this._card.toggleAttribute("data-open",e),this._head.setAttribute("aria-expanded",String(e)),this.shadowRoot.querySelector(".body").inert=!e}#L(){let e=this.getRootNode().activeElement;return this.#b.assignedElements({flatten:!0}).some((t)=>t.contains(e))}#g(){let e=this.shadowRoot.querySelector(".summary"),t=this.getAttribute("summary"),a=e.querySelector("slot");if(a.textContent!==(t??""))a.textContent=t??"";e.title=t??a.assignedNodes({flatten:!0}).map((o)=>o.textContent).join("").trim()}#v(){return(this.getAttribute("locale")??this.closest("[lang]")?.lang??this.getRootNode().host?.closest("[lang]")?.lang)?.startsWith("en")}#h(){let e=this.shadowRoot.activeElement,t=this.getAttribute("status"),a=t==="ok"?"success":t||"pending",o=a==="running",r=a==="error",n=a==="unobserved",i=!n&&this.hasAttribute("result"),l=!n&&this.#b.assignedElements({flatten:!0}).length>0,s=i||l;if(!l&&this.#L())this._head.focus();let u=this.#v(),c=Object.hasOwn(G1,a)?G1[a]:null,f=this.getAttribute("tool")??(u?"Tool":"도구"),d=a!==this.#n;if(d){if(this.#d=void 0,this.shadowRoot.activeElement?.closest(".error-panel")&&!r)this._head.focus();if(!this.#r)this.#x(r);this.#n=a,this._card.dataset.status=a;let O=this.shadowRoot.querySelector(".status-icon"),B=o?'<svg class="status-icon ui-tclc__spinner" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6"></circle><path d="M8 2a6 6 0 0 1 6 6"></path></svg>':r?$1.replace('class="','class="status-icon '):a==="success"?'<svg class="status-icon ui-tclc__ok" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7"></circle><path d="M5.1 8.2 7.1 10.1 10.9 6" pathLength="1"></path></svg>':'<svg class="status-icon" aria-hidden="true" hidden></svg>';O.outerHTML=B}let p=this.shadowRoot.querySelector(".tool");p.textContent=f,p.title=f;let h=uh(f,this.getAttribute("icon")),x=this.shadowRoot.querySelector(".fallback-icon");if(x.innerHTML!==h)x.innerHTML=h;this.#g();let y=this.getAttribute("error")??this.#w("result")??"",g=this.shadowRoot.querySelector(".ui-tclc__link"),m=this.getAttribute("href")?.trim()??"",b=this.#m.openLink??(u?"Open page":"페이지 열기");g.hidden=!m,g.setAttribute("aria-label",b),g.title=b,this._card.toggleAttribute("data-has-link",Boolean(m));let v=c?this.#m[a]??c[u?1:0]:"",k=this.shadowRoot.querySelector(".recorded-status");k.textContent=c?v:r&&this.hasAttribute("recorded")?u?"Failed":"실패":"",k.hidden=!k.textContent,this.shadowRoot.querySelector(".state").textContent=c?`${f}, ${v}`:u?`${f} ${o?"running":r?`failed: ${y}`:a==="success"?"finished":"pending"}`:`${f} ${o?"실행 중":r?`실패: ${y}`:a==="success"?"완료":"대기 중"}`;let I=this.shadowRoot.querySelector(".retry");if(I.hidden=!r||!this.hasAttribute("retry"),!this.#d)I.disabled=!1;I.querySelector("span").textContent=u?"Retry":"다시 시도",this.#f(this.shadowRoot.querySelector(".args code"),this.#w("args")),this.shadowRoot.querySelector('[data-field="args"]').hidden=!this.hasAttribute("args");let _=this.shadowRoot.querySelector(".result");this.#f(_.querySelector("code"),i&&!l?this.#w("result"):""),_.hidden=r||!i||l,this.#b.parentElement.hidden=!l,this.shadowRoot.querySelector(".waiting").hidden=!(c||o)||s,this.shadowRoot.querySelector(".waiting").textContent=c?this.#m[`${a}Description`]??c[u?3:2]:u?"Waiting for result…":"결과를 기다리는 중",this.shadowRoot.querySelector(".error-panel").hidden=!r,this.shadowRoot.querySelector(".error-result").textContent=r?y||(u?"Tool execution failed.":"도구 실행에 실패했어요."):"",this.shadowRoot.querySelector('[data-field="result"]').hidden=!l&&(r||!(c||o||i));for(let z of["args","result"]){this.shadowRoot.querySelector(`[data-field="${z}"] .ui-tclc__label`).textContent=u?z==="args"?"Arguments":"Result":z==="args"?"넘긴 값":"돌아온 결과";let O=this.shadowRoot.querySelector(`[data-copy="${z}"]`);O.hidden=z==="result"?!i:!this.hasAttribute(z);let B=u?`Copy ${z==="args"?"arguments":"result"}`:z==="args"?"인자 복사":"결과 복사";O.setAttribute("aria-label",B),O.title=B}if(o&&!this.hasAttribute("recorded")){if(d||this.#t===void 0)this.#t=Date.now();if(this.#a=void 0,this.isConnected&&this.#e===void 0)this.#e=setInterval(()=>this.#y(),100)}else{if(this.#t!==void 0)this.#a??=Date.now();this.#S()}if(this.#y(),this.#p(),e?.closest("[hidden]"))this._head.focus()}#w(e){let t=this.getAttribute(e);if(t===null)return"";try{return JSON.stringify(JSON.parse(t),null,2)}catch{return t}}#f(e,t){if(e.textContent===t)return;e.replaceChildren();let a=0,o=/"(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b|\b(?:true|false|null)\b/g;for(let r of t.matchAll(o)){e.append(document.createTextNode(t.slice(a,r.index)));let n=document.createElement("span"),i=r[0],l=i.startsWith('"')&&/^\s*:/.test(t.slice(r.index+i.length));n.className=`ui-tclc__t-${l?"key":i.startsWith('"')?"str":/^(true|false|null)$/.test(i)?"lit":"num"}`,n.textContent=i,e.append(n),a=r.index+i.length}e.append(document.createTextNode(t.slice(a)))}#p(){let e=this.shadowRoot.querySelector(".result"),t=this.shadowRoot.querySelector(".more"),a=!e.hidden&&e.scrollHeight>220,o=this.resultExpanded;e.style.maxHeight=a?o?"640px":"220px":"",e.toggleAttribute("data-capped",a&&!o),e.toggleAttribute("data-scroll",a&&o),t.hidden=!a,t.setAttribute("aria-expanded",String(o));let r=this.#v();t.textContent=r?o?"Show less":"Show all":o?"접기":"전체 보기"}#y(){let e=this.shadowRoot.querySelector(".time"),t=this.#v();if(this.#n==="error"&&!this.hasAttribute("recorded")){e.textContent=t?"Failed":"실패";return}let a=this.#n==="running",o=this.hasAttribute("started-at")?Number(this.getAttribute("started-at")):this.#t,r=this.getAttribute("duration"),n=r!==null?r.trim()?Number(r):NaN:this.hasAttribute("recorded")||this.#n==="unobserved"||this.#n==="unconfirmed"?NaN:(a?Date.now():this.#a)-o;e.textContent=Number.isFinite(n)?`${(Math.max(0,n)/1000).toFixed(1)}${t?"s":"초"}`:/^\d+(?:\.\d+)?s$/.test(r||"")?r:""}#S(){clearInterval(this.#e),this.#e=void 0}#C(e){for(let[t,a]of this.#s){if(e&&t.dataset.copy!==e)continue;clearTimeout(a.timer),t.removeAttribute("data-copied"),this.#s.delete(t)}if(this.#i!==void 0&&(!e||this.#i===e))this.shadowRoot.querySelector(".feedback").textContent="",this.#i=void 0}async#k(e){if(!this.isConnected)return;let t=e.dataset.copy,a=this.#s.get(e)??{},o=Symbol();a.latest=o,this.#s.set(e,a);let r=!0;try{await navigator.clipboard.writeText(this.#w(t))}catch{r=!1}if(this.#s.get(e)?.latest!==o)return;let n=this.#v(),i=this.shadowRoot.querySelector(".feedback");if(this.#i=t,clearTimeout(a.timer),!r){e.removeAttribute("data-copied"),i.textContent=n?"Clipboard unavailable.":"클립보드에 접근할 수 없습니다.";return}i.textContent=n?"Copied.":"복사했습니다.",e.setAttribute("data-copied",""),a.timer=setTimeout(()=>{e.removeAttribute("data-copied"),a.timer=void 0},1600)}}customElements.define("paui-tool-call-card",X1);class W1 extends HTMLElement{static observedAttributes=["open","duration","started-at","locale","label","count","empty-label","recorded"];#e;#t;#a;#n;#o=!1;#r=!1;#c=!1;#d="";constructor(){super();if(this.attachShadow({mode:"open"}),this.shadowRoot.innerHTML=`<style>${V1}</style>
		 <div class="ui-tclc-group">
		  <span class="state ui-tclc-sr" role="status" aria-live="polite"></span>
		  <button type="button" class="head ui-tclc-group__head" aria-expanded="false" aria-controls="tool-list"><span class="ui-tclc-group__stack" aria-hidden="true"></span><span class="ui-tclc-group__title"><span class="ui-tclc-group__label"></span><span class="ui-tclc-group__failed" hidden></span><span class="ui-tclc-group__time"></span></span><svg class="chevron ui-tclc__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 5.25 6 7.75l2.5-2.5"></path></svg></button>
		  <div class="body ui-tclc__body" id="tool-list" inert><div class="ui-tclc__clip"><div class="ui-tclc-group__list"><slot></slot><p class="ui-tclc-group__empty" hidden></p></div></div></div>
		 </div>`,this.shadowRoot.querySelector(".head").addEventListener("click",()=>{this.open=!this.#r}),this.shadowRoot.querySelector("slot").addEventListener("slotchange",()=>this.#s()),this.#e=new MutationObserver(()=>this.#s(!0)),Object.hasOwn(this,"open")){let e=this.open;delete this.open,this.open=e,this.#s()}}connectedCallback(){this.#e.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["status","tool","icon","duration","started-at","slot"]}),this.#s(!this.hasAttribute("open"))}disconnectedCallback(){this.#e.disconnect(),this.#m()}attributeChangedCallback(e,t,a){if(t===a)return;if(e==="open"){let o=this.getAttribute("open");this.#u(o!==null&&o!=="false")}this.#s()}get open(){return this.#r}set open(e){this.#o=!0,this.#u(Boolean(e)),this.setAttribute("open",String(Boolean(e)))}get cards(){return this.shadowRoot.querySelector("slot").assignedElements().filter((e)=>e.localName==="paui-tool-call-card")}focus(e){this.shadowRoot.querySelector(".head").focus(e)}#u(e){if(!e&&this.contains(this.getRootNode().activeElement))this.focus();if(this.#r=e,this.shadowRoot.querySelector(".ui-tclc-group").toggleAttribute("data-open",e),this.shadowRoot.querySelector(".head").setAttribute("aria-expanded",String(e)),this.shadowRoot.querySelector(".body").inert=!e,this.getAttribute("open")!==String(e))this.setAttribute("open",String(e))}#s(e=!1){let t=this.cards,a=t.some((x)=>x.getAttribute("status")==="running"),o=t.filter((x)=>x.getAttribute("status")==="error").length,r=this.getAttribute("locale")?.startsWith("en"),n=this.getAttribute("count"),i=n?.trim()?Number(n):NaN,l=Number.isSafeInteger(i)&&i>=0?i:t.length,s=this.getAttribute("label")?.trim(),u=s?`${s} · ${l}`:a?r?"Using tools…":"도구 실행 중…":r?`Used ${l} ${l===1?"tool":"tools"}`:`도구 ${l}개 실행`,c=this.shadowRoot.querySelector(".ui-tclc-group__label");c.textContent=u,c.dataset.text=u,c.classList.toggle("ui-tclc__shine",a);let f=this.shadowRoot.querySelector(".ui-tclc-group__failed");f.hidden=!o,f.textContent=r?`· ${o} failed`:`· ${o}개 실패`,this.shadowRoot.querySelector(".state").textContent=u+(o?r?`, ${o} failed`:`, ${o}개 실패`:"");let d=this.shadowRoot.querySelector(".ui-tclc-group");d.toggleAttribute("data-running",a),d.dataset.count=String(l);let p=this.shadowRoot.querySelector(".ui-tclc-group__empty");p.hidden=t.length>0,p.textContent=this.getAttribute("empty-label")??(r?"No tool calls recorded.":"기록된 도구 호출이 없어요."),d.dataset.failed=String(o);let h=[...new Set(t.map((x)=>uh(x.getAttribute("tool"),x.getAttribute("icon"))))].slice(0,3).map((x)=>`<span class="ui-tclc__icon">${x}</span>`).join("");if(h!==this.#d)this.shadowRoot.querySelector(".ui-tclc-group__stack").innerHTML=h,this.#d=h;if(!this.#o&&e)this.#u(a||o>0);if(a&&!this.hasAttribute("recorded")){if(this.#a===void 0)this.#a=Date.now();if(this.#n=void 0,this.isConnected&&this.#t===void 0)this.#t=setInterval(()=>this.#i(),100)}else{if(this.#c)this.#n=Date.now();this.#m()}this.#c=a,this.#i()}#i(){let e=this.getAttribute("locale")?.startsWith("en"),t=this.hasAttribute("started-at")?Number(this.getAttribute("started-at")):this.#a,a=this.getAttribute("duration"),o=a!==null?a.trim()?Number(a):NaN:this.hasAttribute("recorded")?NaN:(this.#c?Date.now():this.#n)-t,r=Number.isFinite(o)?`${(Math.max(0,o)/1000).toFixed(1)}${e?"s":"초"}`:/^\d+(?:\.\d+)?s$/.test(a||"")?a:"";this.shadowRoot.querySelector(".ui-tclc-group__time").textContent=r?`· ${r}`:""}#m(){clearInterval(this.#t),this.#t=void 0}}customElements.define("paui-tool-call-group",W1);var j4={chevron:[["path",{d:"M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9","stroke-width":"1.8"}]],close:[["path",{d:"M19 5L5 19M5 5L19 19","stroke-width":"1.8"}]],spinner:[["circle",{cx:"12",cy:"12",r:"8.5","stroke-opacity":".25","stroke-width":"2.5"}],["path",{d:"M12 3.5A8.5 8.5 0 0 1 20.5 12","stroke-width":"2.5"}]],error:[["path",{d:"M13.9248 21H10.0752C5.44476 21 3.12955 21 2.27636 19.4939C1.42317 17.9879 2.60736 15.9914 4.97574 11.9985L6.90057 8.75333C9.17559 4.91778 10.3131 3 12 3C13.6869 3 14.8244 4.91777 17.0994 8.75332L19.0243 11.9985C21.3926 15.9914 22.5768 17.9879 21.7236 19.4939C20.8704 21 18.5552 21 13.9248 21Z","stroke-width":"2"}],["path",{d:"M12 9V13","stroke-width":"2.2"}],["path",{d:"M12 16.8V17","stroke-width":"2.6"}]]};class K1 extends HTMLElement{static observedAttributes=["detail-mode","metrics"];#e={};#t=[];#a=new Set;#n=new Set;#o=null;#r=null;#c=0;#d=0;#u;#s;#i=[];#m=0;#b;#x;#L;#g;constructor(){super();this.attachShadow({mode:"open"}),this.shadowRoot.innerHTML=`<style>.ui-trwc {
	--ui-trwc-card: var(--paui-waterfall-surface, var(--_trwc-surface, light-dark(#ffffff, #1c1c1f)));
	--ui-trwc-raised: var(--_trwc-raised, var(--ui-trwc-card));
	--ui-trwc-strong: var(--paui-waterfall-ink, var(--_trwc-ink, light-dark(#000000, #ffffff)));
	--ui-trwc-ink: var(--paui-waterfall-ink, var(--_trwc-ink, light-dark(rgba(0, 0, 0, 0.88), rgba(255, 255, 255, 0.9))));
	--ui-trwc-text: var(--paui-waterfall-muted, var(--_trwc-muted, light-dark(rgba(0, 0, 0, 0.61), rgba(255, 255, 255, 0.62))));
	--ui-trwc-muted: var(--paui-waterfall-muted, var(--_trwc-muted, light-dark(rgba(0, 0, 0, 0.45), rgba(255, 255, 255, 0.45))));
	--ui-trwc-line: var(--paui-waterfall-border, var(--_trwc-border, light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08))));
	--ui-trwc-grid: var(--paui-waterfall-grid, var(--paui-chart-grid, var(--_trwc-border, light-dark(rgba(0, 0, 0, 0.045), rgba(255, 255, 255, 0.05)))));
	--ui-trwc-guide: var(--paui-waterfall-grid, var(--paui-chart-grid, var(--_trwc-border, light-dark(rgba(0, 0, 0, 0.08), rgba(255, 255, 255, 0.1)))));
	--ui-trwc-hover: var(--_trwc-subtle, light-dark(rgba(0, 0, 0, 0.02), rgba(255, 255, 255, 0.025)));
	--ui-trwc-selected: var(--paui-waterfall-selection, var(--paui-chart-selection, var(--_trwc-running-soft, light-dark(rgba(0, 96, 226, 0.05), color-mix(in srgb, #4fb0fe 8%, transparent)))));
	--ui-trwc-fill: var(--_trwc-subtle, light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08)));
	--ui-trwc-wash: var(--_trwc-subtle, light-dark(rgba(0, 0, 0, 0.025), rgba(255, 255, 255, 0.03)));
	--ui-trwc-accent: var(--_trwc-accent, light-dark(rgba(0, 96, 226, 0.765), #4fb0fe));
	--ui-trwc-now: var(--paui-waterfall-line, var(--paui-chart-line, var(--_trwc-accent, light-dark(rgba(0, 96, 226, 0.45), color-mix(in srgb, #4fb0fe 55%, transparent)))));
	--ui-trwc-zero: var(--paui-waterfall-line, var(--paui-chart-line, var(--_trwc-strong-border, light-dark(rgba(0,0,0,.1),rgba(255,255,255,.12)))));
	--ui-trwc-highlight: var(--paui-waterfall-highlight, var(--ui-trwc-accent));
	--ui-trwc-agent-bg: var(--_trwc-subtle, light-dark(rgba(0, 0, 0, 0.045), rgba(255, 255, 255, 0.07)));
	--ui-trwc-agent-edge: var(--_trwc-border, light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.14)));
	--ui-trwc-agent-ink: var(--_trwc-ink, light-dark(rgba(0, 0, 0, 0.61), rgba(255, 255, 255, 0.7)));
	--ui-trwc-agent-mark: var(--_trwc-muted, light-dark(rgba(0, 0, 0, 0.3), rgba(255, 255, 255, 0.4)));
	--ui-trwc-llm-bg: var(--_trwc-running-soft, light-dark(color-mix(in srgb, #a651f0 10%, transparent), color-mix(in srgb, #b98af0 16%, transparent)));
	--ui-trwc-llm-edge: var(--_trwc-border, light-dark(color-mix(in srgb, #a651f0 30%, transparent), color-mix(in srgb, #b98af0 38%, transparent)));
	--ui-trwc-llm-ink: var(--_trwc-ink, light-dark(#8a35d6, #d1b3f5));
	--ui-trwc-llm-mark: var(--_trwc-accent, light-dark(color-mix(in srgb, #a651f0 72%, transparent), color-mix(in srgb, #b98af0 80%, transparent)));
	--ui-trwc-tool-bg: var(--_trwc-running-soft, light-dark(color-mix(in srgb, #14b3f0 8.5%, transparent), color-mix(in srgb, #5cc6ee 13%, transparent)));
	--ui-trwc-tool-edge: var(--_trwc-border, light-dark(color-mix(in srgb, #14b3f0 28%, transparent), color-mix(in srgb, #5cc6ee 34%, transparent)));
	--ui-trwc-tool-ink: var(--_trwc-ink, light-dark(#08658c, #5cc6ee));
	--ui-trwc-tool-mark: var(--_trwc-running, light-dark(color-mix(in srgb, #14b3f0 62%, transparent), color-mix(in srgb, #5cc6ee 75%, transparent)));
	--ui-trwc-error-bg: var(--_trwc-danger-soft, light-dark(#f52b0018, #ff35232b));
	--ui-trwc-error-edge: light-dark(color-mix(in srgb, #f04438 34%, transparent), color-mix(in srgb, #ff6b5f 40%, transparent));
	--ui-trwc-error-ink: var(--_trwc-danger, light-dark(#d72400da, #ff8a7a));
	--ui-trwc-error-mark: light-dark(color-mix(in srgb, #f04438 62%, transparent), color-mix(in srgb, #ff6b5f 75%, transparent));
	--ui-trwc-brand-bg: var(--_trwc-running-soft, light-dark(#008ff519, #0077ff3a));
	--ui-trwc-brand-fg: var(--_trwc-running, light-dark(#006dcbf2, #70b8ff));
	--ui-trwc-ok-bg: var(--_trwc-success-soft, light-dark(#00a43319, #00f04a1f));
	--ui-trwc-ok-fg: var(--_trwc-success, light-dark(#007d2ee0, #5fc88a));
	--ui-trwc-slow-bg: var(--_trwc-warn-soft, light-dark(#ff9c0029, #fb6a0025));
	--ui-trwc-slow-fg: var(--_trwc-warn, light-dark(#b25e00, #ffb35c));
	--ui-trwc-focus: var(--paui-waterfall-focus, var(--_trwc-focus, light-dark(rgba(0, 96, 226, 0.7), rgba(77, 141, 255, 0.8))));
	--ui-trwc-shine: var(--_trwc-muted, light-dark(rgba(0, 0, 0, 0.22), rgba(255, 255, 255, 0.35)));
	--ui-trwc-shadow: var(--_trwc-shadow, var(--ui-trwc-default-shadow));
	--ui-trwc-pop: var(--_trwc-pop, var(--ui-trwc-default-pop));
	--ui-trwc-default-shadow: 0 0 0 .5px light-dark(rgb(0 0 0 / .06),rgb(255 255 255 / .1)), 0 1px 2px 0 light-dark(rgb(0 0 0 / .05),rgb(0 0 0 / .4));
	--ui-trwc-default-pop: 0 0 0 .5px light-dark(rgb(0 0 0 / .08),rgb(255 255 255 / .12)), 0 12px 28px -10px light-dark(rgb(0 0 0 / .18),rgb(0 0 0 / .6));
	--ui-trwc-row: 30px;
	--ui-trwc-bar: 14px;
	--ui-trwc-axis: 30px;
	--ui-trwc-name: 232px;
	--ui-trwc-pad: 10px;
	--ui-trwc-gap: 14px;
	--ui-trwc-end: 16px;
	--ui-trwc-indent: 14px;
	--ui-trwc-depth: 8;
	--ui-trwc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
	--ui-trwc-range: 10000;
	position: relative;
	box-sizing: border-box;
	width: 100%;
	border-radius: calc(var(--paui-radius-lg, 10px) + 2px);
	background: var(--ui-trwc-card);
	box-shadow: var(--ui-trwc-shadow);
	container: ui-trwc / inline-size;
	font-family: var(
		--paui-font,
		"Inter",
		"InterVariable",
		ui-sans-serif,
		system-ui,
		-apple-system,
		"Segoe UI",
		Roboto,
		sans-serif
	);
	font-size: 13px;
	font-weight: 400;
	line-height: 20px;
	color: var(--ui-trwc-text);
	text-align: left;
	-webkit-font-smoothing: antialiased;
}
:host([theme="host"]) .ui-trwc {
	--_trwc-surface: var(--paui-surface);
	--_trwc-raised: var(--paui-surface-raised);
	--_trwc-ink: var(--paui-ink);
	--_trwc-muted: var(--paui-muted);
	--_trwc-border: var(--paui-border);
	--_trwc-strong-border: var(--paui-border-strong, var(--paui-border));
	--_trwc-subtle: var(--paui-subtle);
	--_trwc-accent: var(--paui-accent);
	--_trwc-focus: var(--paui-focus);
	--_trwc-running: var(--paui-info, var(--paui-accent));
	--_trwc-running-soft: var(--paui-info-soft);
	--_trwc-success: var(--paui-success);
	--_trwc-success-soft: var(--paui-success-soft);
	--_trwc-warn: var(--paui-warn);
	--_trwc-warn-soft: var(--paui-warn-soft);
	--_trwc-danger: var(--paui-danger);
	--_trwc-danger-soft: var(--paui-danger-soft);
	--_trwc-shadow: var(--paui-shadow-card);
	--_trwc-pop: var(--paui-shadow-popover);
}
:host([view="chart"]) {
	min-width: 0;
}
:host([view="chart"]) .ui-trwc {
	border-radius: 0;
	box-shadow: none;
}
:host([view="chart"]) :is(.ui-trwc__bar-head, .ui-trwc__stats),
.ui-trwc :is(.ui-trwc__stats, .ui-trwc__bar, .ui-trwc__tag, .ui-trwc__mark, .ui-trwc__meta)[hidden] {
	display: none;
}
:host([view="chart"]) .ui-trwc__body {
	padding-bottom: 4px;
}
:host([metrics="provided"]) .ui-trwc__stats {
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 82px), 1fr));
}
.ui-trwc *,
.ui-trwc *::before,
.ui-trwc *::after {
	box-sizing: border-box;
}
:where(.ui-trwc) button {
	margin: 0;
	padding: 0;
	border: 0;
	background: none;
	font: inherit;
	color: inherit;
	text-align: inherit;
	cursor: pointer;
	-webkit-tap-highlight-color: transparent;
}
.ui-trwc button:focus-visible {
	outline: 2px solid var(--ui-trwc-focus);
	outline-offset: 2px;
}
.ui-trwc :is(p, dl, dd) {
	margin: 0;
}
.ui-trwc svg {
	display: block;
	flex: none;
}
.ui-trwc__bar-head {
	display: flex;
	align-items: center;
	gap: 8px;
	min-width: 0;
	padding: 12px 14px 12px 16px;
	border-bottom: 0.5px solid var(--ui-trwc-line);
}
.ui-trwc__spark {
	display: grid;
	flex: none;
	place-items: center;
	width: 16px;
	color: var(--ui-trwc-accent);
}
.ui-trwc__heading {
	flex: 0 1 auto;
	min-width: 0;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
	font-weight: 500;
	color: var(--ui-trwc-strong);
}
.ui-trwc__task {
	flex: 1;
	min-width: 0;
	overflow: hidden;
	color: var(--ui-trwc-muted);
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-trwc__pill {
	display: inline-flex;
	flex: none;
	align-items: center;
	gap: 5px;
	height: 20px;
	padding: 0 7px;
	border-radius: var(--paui-radius-sm, 5px);
	background: var(--ui-trwc-fill);
	font-size: 12px;
	font-weight: 500;
	line-height: 16px;
	color: var(--ui-trwc-text);
	white-space: nowrap;
}
.ui-trwc__pill[data-status="running"] {
	background: var(--ui-trwc-brand-bg);
	color: var(--ui-trwc-brand-fg);
}
.ui-trwc__pill[data-status="done"] {
	background: var(--ui-trwc-ok-bg);
	color: var(--ui-trwc-ok-fg);
}
.ui-trwc__pill[data-status="failed"] {
	background: var(--ui-trwc-error-bg);
	color: var(--ui-trwc-error-ink);
}
.ui-trwc__pulse {
	width: 6px;
	height: 6px;
	border-radius: 50%;
	background: currentColor;
	animation: ui-trwc-pulse 1400ms ease-in-out infinite;
}
.ui-trwc__stats {
	display: grid;
	grid-template-columns: repeat(6, minmax(0, 1fr));
	padding: 12px 0;
	border-bottom: 0.5px solid var(--ui-trwc-line);
}
.ui-trwc__stat {
	display: grid;
	gap: 2px;
	min-width: 0;
	padding: 0 16px;
}
.ui-trwc__stat:first-child {
	padding-left: 22px;
}
.ui-trwc__stat:last-child {
	padding-right: 10px;
}
.ui-trwc__stat + .ui-trwc__stat {
	border-left: 0.5px solid var(--ui-trwc-line);
}
.ui-trwc__stat dt {
	overflow: hidden;
	font-size: 10px;
	font-weight: 500;
	line-height: 16px;
	letter-spacing: 0.5px;
	text-transform: uppercase;
	color: var(--ui-trwc-muted);
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-trwc__stat dd {
	overflow: hidden;
	font-size: 15px;
	font-weight: 500;
	line-height: 24px;
	color: var(--ui-trwc-ink);
	white-space: nowrap;
	font-variant-numeric: tabular-nums;
}
.ui-trwc__stat[data-kind="failed"] dd {
	color: var(--ui-trwc-error-ink);
}
.ui-trwc__body {
	position: relative;
	padding-bottom: 18px;
}
.ui-trwc__layer {
	position: absolute;
	top: 0;
	bottom: 0;
	left: calc(var(--ui-trwc-pad) + var(--ui-trwc-name) + var(--ui-trwc-gap));
	right: var(--ui-trwc-end);
	overflow: hidden;
	pointer-events: none;
}
.ui-trwc__tick {
	position: absolute;
	top: 0;
	bottom: 0;
	left: calc(var(--v) * 100% / var(--ui-trwc-range));
	width: 0.5px;
	background: var(--ui-trwc-grid);
	animation: ui-trwc-fade 420ms ease both;
	transition: opacity 420ms ease;
}
.ui-trwc__tick[data-zero] {
	width: 0.5px;
	background: var(--ui-trwc-zero);
}
.ui-trwc__tick[data-leaving] {
	opacity: 0;
}
:is(.ui-trwc__tick > span, .ui-trwc__measure) {
	position: absolute;
	top: 7px;
	left: 6px;
	font-size: 12px;
	line-height: 16px;
	color: var(--ui-trwc-muted);
	white-space: nowrap;
	font-variant-numeric: tabular-nums;
}
.ui-trwc__measure-clip {
	position: absolute;
	width: 0;
	height: 0;
	overflow: hidden;
	visibility: hidden;
	pointer-events: none;
}
.ui-trwc__measure {
	width: max-content;
	white-space: pre;
}
.ui-trwc__measure > span {
	display: inline-block;
}
.ui-trwc__now {
	position: absolute;
	top: 0;
	bottom: 0;
	left: calc(var(--ui-trwc-at) * 100% / var(--ui-trwc-range));
	width: 1px;
	background: var(--ui-trwc-now);
}
.ui-trwc__now::before {
	content: "";
	position: absolute;
	top: calc(var(--ui-trwc-axis) - 2.5px);
	left: -2px;
	width: 5px;
	height: 5px;
	border-radius: 50%;
	background: var(--paui-waterfall-line, var(--paui-chart-line, var(--ui-trwc-accent)));
	box-shadow: 0 0 0 3px var(--ui-trwc-card);
}
.ui-trwc__axis {
	display: flex;
	align-items: center;
	height: var(--ui-trwc-axis);
	padding-left: calc(var(--ui-trwc-pad) + 6px);
	border-bottom: 0.5px solid var(--ui-trwc-line);
	font-size: 10px;
	font-weight: 500;
	line-height: 16px;
	letter-spacing: 0.5px;
	text-transform: uppercase;
	color: var(--ui-trwc-muted);
}
.ui-trwc__rows {
	position: relative;
	padding-top: 4px;
}
.ui-trwc__row {
	display: grid;
	grid-template-columns: var(--ui-trwc-name) minmax(0, 1fr);
	column-gap: var(--ui-trwc-gap);
	height: var(--ui-trwc-row);
	padding: 0 var(--ui-trwc-end) 0 var(--ui-trwc-pad);
	overflow: hidden;
	outline: none;
	cursor: pointer;
	transition:
		height 360ms var(--ui-trwc-ease),
		opacity 260ms ease,
		background-color 140ms ease;
	animation: ui-trwc-row 420ms var(--ui-trwc-ease) backwards;
}
.ui-trwc__row:hover {
	background: var(--ui-trwc-hover);
}
.ui-trwc__row[data-open] {
	background: var(--ui-trwc-selected);
}
.ui-trwc__row[data-highlighted] {
	box-shadow: inset 2px 0 var(--ui-trwc-highlight);
}
.ui-trwc__row:focus-visible {
	outline: 2px solid var(--ui-trwc-focus);
	outline-offset: -2px;
}
.ui-trwc__row:is([data-hidden], [data-leaving]) {
	height: 0;
	opacity: 0;
	pointer-events: none;
}
.ui-trwc__row[data-leaving] {
	animation: ui-trwc-leave 280ms var(--ui-trwc-ease) both;
}
.ui-trwc__row[data-leaving][data-hidden] {
	animation: none;
}
.ui-trwc__row[data-leaving]
	:is(.ui-trwc__bar, .ui-trwc__tag, .ui-trwc__more, .ui-trwc__slow) {
	animation: none;
}
.ui-trwc__name {
	display: flex;
	align-items: center;
	min-width: 0;
	height: var(--ui-trwc-row);
}
.ui-trwc__guides {
	flex: none;
	align-self: stretch;
	background: repeating-linear-gradient(
		90deg,
		transparent 0 7.75px,
		var(--ui-trwc-guide) 7.75px 8.25px,
		transparent 8.25px var(--ui-trwc-indent)
	);
}
.ui-trwc__chev {
	display: grid;
	flex: none;
	place-items: center;
	width: 16px;
	height: 20px;
	margin-right: 4px;
	border-radius: calc(var(--paui-radius-sm, 5px) - 1px);
	color: var(--ui-trwc-muted);
	transition:
		background-color 140ms ease,
		color 140ms ease;
}
.ui-trwc__chev:not([data-leaf]):hover {
	background: var(--ui-trwc-fill);
	color: var(--ui-trwc-ink);
}
.ui-trwc__chev > svg {
	transition: transform 240ms var(--ui-trwc-ease);
}
.ui-trwc__row[data-folded] .ui-trwc__chev > svg {
	transform: rotate(-90deg);
}
.ui-trwc__icon {
	display: grid;
	flex: none;
	place-items: center;
	width: 20px;
	height: 20px;
	margin-right: 8px;
	border-radius: 5px;
	background: var(--ui-trwc-card);
	box-shadow: var(--ui-trwc-shadow);
}
.ui-trwc__icon > svg {
	width: 12px;
	height: 12px;
}
.ui-trwc__swatch {
	width: 8px;
	height: 8px;
	border-radius: 2px;
	background: var(--k-mark);
}
.ui-trwc__label {
	display: flex;
	align-items: baseline;
	gap: 6px;
	flex: 1;
	min-width: 0;
	overflow: hidden;
	white-space: nowrap;
}
.ui-trwc__title {
	flex: none;
	max-width: 100%;
	overflow: hidden;
	color: var(--ui-trwc-ink);
	text-overflow: ellipsis;
}
.ui-trwc__row[data-parent] .ui-trwc__title {
	font-weight: 500;
	color: var(--ui-trwc-strong);
}
.ui-trwc__detail {
	min-width: 0;
	overflow: hidden;
	font-size: 12px;
	color: var(--ui-trwc-muted);
	text-overflow: ellipsis;
}
.ui-trwc__more {
	flex: none;
	height: 18px;
	margin-left: 6px;
	padding: 0 5px;
	border-radius: calc(var(--paui-radius-sm, 5px) - 1px);
	background: var(--ui-trwc-fill);
	font-size: 11px;
	font-weight: 500;
	line-height: 18px;
	color: var(--ui-trwc-text);
	font-variant-numeric: tabular-nums;
	animation: ui-trwc-pop 220ms var(--ui-trwc-ease) both;
}
.ui-trwc__state {
	display: grid;
	flex: none;
	place-items: center;
	width: 16px;
	margin-left: 4px;
}
.ui-trwc__state[data-status="running"] {
	color: var(--ui-trwc-brand-fg);
}
.ui-trwc__state[data-status="failed"] {
	color: var(--ui-trwc-error-ink);
}
.ui-trwc__spin {
	animation: ui-trwc-spin 900ms linear infinite;
}
.ui-trwc__meta {
	display: none;
}
.ui-trwc [data-kind] {
	--k-bg: var(--paui-waterfall-bar-agent, var(--paui-waterfall-bar, var(--paui-chart-bar, var(--ui-trwc-agent-bg))));
	--k-edge: var(--ui-trwc-agent-edge);
	--k-ink: var(--ui-trwc-agent-ink);
	--k-mark: var(--ui-trwc-agent-mark);
}
.ui-trwc [data-kind="llm"] {
	--k-bg: var(--paui-waterfall-bar-llm, var(--paui-waterfall-bar, var(--paui-chart-bar, var(--ui-trwc-llm-bg))));
	--k-edge: var(--ui-trwc-llm-edge);
	--k-ink: var(--ui-trwc-llm-ink);
	--k-mark: var(--ui-trwc-llm-mark);
}
.ui-trwc [data-kind="tool"] {
	--k-bg: var(--paui-waterfall-bar-tool, var(--paui-waterfall-bar, var(--paui-chart-bar, var(--ui-trwc-tool-bg))));
	--k-edge: var(--ui-trwc-tool-edge);
	--k-ink: var(--ui-trwc-tool-ink);
	--k-mark: var(--ui-trwc-tool-mark);
}
.ui-trwc [data-kind][data-status="failed"] {
	--k-bg: var(--paui-waterfall-bar-error, var(--paui-waterfall-bar, var(--paui-chart-bar, var(--ui-trwc-error-bg))));
	--k-edge: var(--_trwc-danger, var(--ui-trwc-error-edge));
	--k-ink: var(--ui-trwc-error-ink);
	--k-mark: var(--_trwc-danger, var(--ui-trwc-error-mark));
}
.ui-trwc__track {
	position: relative;
	min-width: 0;
	height: var(--ui-trwc-row);
	overflow: hidden;
}
.ui-trwc__bar {
	position: absolute;
	top: calc(50% - var(--ui-trwc-bar) / 2);
	left: calc(var(--s) * 100% / var(--ui-trwc-range));
	width: max(3px, calc(var(--d) * 100% / var(--ui-trwc-range)));
	height: var(--ui-trwc-bar);
	overflow: hidden;
	border-radius: 4px;
	background: var(--k-bg);
	box-shadow: inset 0 0 0 0.5px var(--k-edge);
	transition:
		box-shadow 160ms ease,
		background-color 240ms ease,
		opacity 240ms ease;
	animation: ui-trwc-grow 560ms var(--ui-trwc-ease) backwards;
}
.ui-trwc__row:is(:hover, [data-open]) .ui-trwc__bar {
	box-shadow: inset 0 0 0 1px var(--k-mark);
}
.ui-trwc__row[data-folded] .ui-trwc__bar {
	opacity: 0.75;
}
.ui-trwc__mark {
	position: absolute;
	top: calc(50% - 2.5px);
	left: calc(var(--s) * 100% / var(--ui-trwc-range));
	width: max(2px, calc(var(--d) * 100% / var(--ui-trwc-range)));
	height: 5px;
	border-radius: 1.5px;
	background: var(--k-mark);
	opacity: 0;
	transform: scaleY(0.2);
	transition:
		opacity 200ms ease,
		transform 200ms var(--ui-trwc-ease);
	pointer-events: none;
}
.ui-trwc__row[data-folded] .ui-trwc__mark {
	opacity: 0.9;
	transform: none;
	transition-delay: 140ms;
}
.ui-trwc__bar[data-status="running"]::before {
	content: "";
	position: absolute;
	inset: 0;
	background:
		linear-gradient(90deg, transparent, var(--ui-trwc-card), transparent) -60px
		0 / 60px 100% no-repeat;
	opacity: 0.7;
	animation: ui-trwc-sweep 1500ms linear infinite;
}
.ui-trwc__bar[data-status="running"]::after {
	content: "";
	position: absolute;
	top: 0;
	right: 0;
	bottom: 0;
	width: min(28px, 100%);
	background: linear-gradient(90deg, transparent, var(--k-edge));
	animation: ui-trwc-glow 1100ms ease-in-out infinite alternate;
}
.ui-trwc__tag {
	position: absolute;
	top: calc(50% - 9px);
	display: flex;
	align-items: center;
	gap: 6px;
	height: 18px;
	padding: 0 4px;
	border-radius: 4px;
	background: var(--ui-trwc-card);
	font-size: 12px;
	line-height: 16px;
	color: var(--ui-trwc-text);
	white-space: nowrap;
	font-variant-numeric: tabular-nums;
	pointer-events: none;
}
.ui-trwc__tag[data-side="after"] {
	left: calc((var(--s) + var(--d)) * 100% / var(--ui-trwc-range) + 2px);
}
.ui-trwc__tag[data-side="untimed"] {
	left: 0;
}
.ui-trwc__tag[data-side="inside"] {
	right: calc(100% - (var(--s) + var(--d)) * 100% / var(--ui-trwc-range) + 2px);
	flex-direction: row-reverse;
	background: none;
	color: var(--k-ink);
}
.ui-trwc__tag[data-side="before"] {
	right: calc(100% - var(--s) * 100% / var(--ui-trwc-range) + 2px);
	flex-direction: row-reverse;
}
.ui-trwc__row[data-open] .ui-trwc__tag {
	background: none;
}
.ui-trwc__row[data-status="failed"] .ui-trwc__tag {
	color: var(--ui-trwc-error-ink);
}
.ui-trwc__slow {
	flex: none;
	height: 16px;
	padding: 0 5px;
	border-radius: calc(var(--paui-radius-sm, 5px) - 1px);
	background: var(--ui-trwc-slow-bg);
	font-size: 10px;
	font-weight: 500;
	line-height: 16px;
	letter-spacing: 0.3px;
	text-transform: uppercase;
	color: var(--ui-trwc-slow-fg);
	animation: ui-trwc-pop 260ms var(--ui-trwc-ease) both;
}
.ui-trwc__amount[data-live] {
	background:
		linear-gradient(
			90deg,
			currentColor 0%,
			currentColor 38%,
			var(--ui-trwc-shine) 50%,
			currentColor 62%,
			currentColor 100%
		)
		0 0 / 300% 100%;
	-webkit-background-clip: text;
	background-clip: text;
	-webkit-text-fill-color: transparent;
	animation: ui-trwc-shine 1100ms linear infinite;
}
.ui-trwc__pop {
	position: absolute;
	top: 0;
	left: 0;
	z-index: 5;
	display: grid;
	gap: 10px;
	width: min(320px, calc(100% - 16px));
	padding: 12px;
	border-radius: var(--paui-radius-lg, 10px);
	background: var(--ui-trwc-raised);
	box-shadow: var(--ui-trwc-pop);
	cursor: auto;
	transform-origin: 24px top;
	animation: ui-trwc-open 220ms var(--ui-trwc-ease) both;
}
.ui-trwc__pop[data-side="above"] {
	transform-origin: 24px bottom;
}
.ui-trwc__pop[data-closing] {
	animation: ui-trwc-close 160ms ease forwards;
	pointer-events: none;
}
.ui-trwc__pop-head {
	display: flex;
	align-items: center;
	min-width: 0;
}
.ui-trwc__pop-head .ui-trwc__icon {
	width: 28px;
	height: 28px;
	margin-right: 10px;
	border-radius: 6px;
}
.ui-trwc__pop-head .ui-trwc__icon > svg {
	width: 15px;
	height: 15px;
}
.ui-trwc__pop-who {
	display: grid;
	flex: 1;
	min-width: 0;
}
.ui-trwc__pop-name {
	overflow: hidden;
	font-weight: 500;
	line-height: 18px;
	color: var(--ui-trwc-strong);
	overflow-wrap: anywhere;
}
.ui-trwc__pop-kind {
	overflow: hidden;
	font-size: 12px;
	line-height: 16px;
	color: var(--ui-trwc-muted);
	overflow-wrap: anywhere;
}
.ui-trwc__pop-head .ui-trwc__pill {
	height: 18px;
	margin-left: 8px;
	padding: 0 6px;
	font-size: 11px;
	border-radius: calc(var(--paui-radius-sm, 5px) - 1px);
}
.ui-trwc__close {
	display: grid;
	flex: none;
	place-items: center;
	width: 28px;
	height: 28px;
	margin: -2px -4px 0 4px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	color: var(--ui-trwc-muted);
	transition:
		background-color 140ms ease,
		color 140ms ease;
}
.ui-trwc__close:hover {
	background: var(--ui-trwc-fill);
	color: var(--ui-trwc-ink);
}
.ui-trwc__pop-stats {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 8px;
	padding: 8px 10px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 3px);
	background: var(--ui-trwc-wash);
	box-shadow: inset 0 0 0 0.5px var(--ui-trwc-line);
}
.ui-trwc__pop-stats dt {
	font-size: 10px;
	font-weight: 500;
	line-height: 16px;
	letter-spacing: 0.5px;
	text-transform: uppercase;
	color: var(--ui-trwc-muted);
}
.ui-trwc__pop-stats dd {
	font-weight: 500;
	line-height: 20px;
	color: var(--ui-trwc-ink);
	font-variant-numeric: tabular-nums;
}
.ui-trwc__pop-error {
	display: flex;
	gap: 8px;
	padding: 8px 10px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 3px);
	background: var(--ui-trwc-error-bg);
	font-size: 12px;
	line-height: 16px;
	color: var(--ui-trwc-error-ink);
}
.ui-trwc__pop-error > svg {
	margin-top: 2px;
}
.ui-trwc__pop-error-text {
	min-width: 0;
	overflow-wrap: anywhere;
}
.ui-trwc__pop-io {
	display: grid;
	gap: 2px;
}
.ui-trwc__pop-io > span {
	font-size: 10px;
	font-weight: 500;
	line-height: 16px;
	letter-spacing: 0.5px;
	text-transform: uppercase;
	color: var(--ui-trwc-muted);
}
.ui-trwc__pop-io > p {
	display: -webkit-box;
	overflow: hidden;
	overflow-wrap: anywhere;
	font-size: 12px;
	line-height: 16px;
	color: var(--ui-trwc-text);
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
}
@container ui-trwc (max-width: 560px) {
	.ui-trwc__bar-head {
		padding: 10px 12px;
	}
	.ui-trwc__stats {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		row-gap: 10px;
		padding: 10px 0;
	}
	.ui-trwc__stat {
		padding: 0 12px;
	}
	.ui-trwc__stat:is(:first-child, :nth-child(4)) {
		padding-left: 16px;
	}
	.ui-trwc__stat:is(:nth-child(3), :last-child) {
		padding-right: 8px;
	}
	.ui-trwc__stat:nth-child(4) {
		border-left: 0;
	}
	.ui-trwc__body {
		--ui-trwc-row: 46px;
		--ui-trwc-depth: 6;
		--ui-trwc-bar: 10px;
		--ui-trwc-end: 12px;
	}
	.ui-trwc__layer {
		left: var(--ui-trwc-pad);
		right: var(--ui-trwc-end);
	}
	.ui-trwc__tick {
		bottom: auto;
		height: var(--ui-trwc-axis);
	}
	.ui-trwc__now {
		bottom: auto;
		height: var(--ui-trwc-axis);
	}
	.ui-trwc__axis > span {
		display: none;
	}
	.ui-trwc__row {
		grid-template-columns: minmax(0, 1fr);
		grid-template-rows: 28px 12px;
		column-gap: 0;
	}
	.ui-trwc__name {
		height: 28px;
	}
	.ui-trwc__track {
		height: 12px;
	}
	.ui-trwc__bar {
		border-radius: 3px;
	}
	.ui-trwc__mark {
		top: calc(50% - 2px);
		height: 4px;
	}
	.ui-trwc__tag {
		display: none;
	}
	.ui-trwc__meta {
		display: flex;
		flex: none;
		align-items: center;
		gap: 6px;
		margin-left: 8px;
		font-size: 12px;
		line-height: 16px;
		color: var(--ui-trwc-text);
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}
	.ui-trwc__row[data-status="failed"] .ui-trwc__meta {
		color: var(--ui-trwc-error-ink);
	}
	.ui-trwc__pop-stats {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
}
@container ui-trwc (max-width: 400px) {
	.ui-trwc__stat {
		padding-inline: 10px;
	}
	.ui-trwc__stat:is(:first-child, :nth-child(4)) {
		padding-left: 14px;
	}
	.ui-trwc__stat dt {
		letter-spacing: 0.2px;
	}
	:host(:not([view="chart"])) .ui-trwc__meta-cost {
		display: none;
	}
	.ui-trwc__meta .ui-trwc__slow {
		width: 6px;
		height: 6px;
		padding: 0;
		border-radius: 50%;
		background: var(--ui-trwc-slow-fg);
		font-size: 0;
	}
}
@container ui-trwc (max-width: 360px) {
	.ui-trwc__detail {
		display: none;
	}
	:host([view="chart"]) .ui-trwc__body {
		--ui-trwc-depth: 5;
		--ui-trwc-indent: 10px;
	}
	:host([view="chart"]) .ui-trwc__guides {
		background: repeating-linear-gradient(90deg, transparent 0 4px, var(--ui-trwc-guide) 4px 5px, transparent 5px var(--ui-trwc-indent));
	}
}
:host([bar="inline"]) .ui-trwc__body {
	--ui-trwc-name: min(46cqi, 232px);
	--ui-trwc-gap: 10px;
	--ui-trwc-depth: 3;
	--ui-trwc-indent: 6px;
}
:host([theme="host"][bar="inline"]) .ui-trwc__body {
	--ui-trwc-row: var(--paui-row-min-height, 30px);
	--ui-trwc-pad: var(--paui-row-padding-inline, 10px);
	--ui-trwc-end: var(--paui-row-padding-inline, 10px);
	--ui-trwc-axis: max(30px, calc(var(--paui-row-meta-size, .75rem) * 1.33 + 14px));
	font-size: var(--paui-row-font-size, .8125rem);
	line-height: 1.4;
}
:host([bar="inline"]) .ui-trwc__layer {
	left: calc(var(--ui-trwc-pad) + var(--ui-trwc-name) + var(--ui-trwc-gap));
}
:host([bar="inline"]) .ui-trwc__row {
	grid-template-columns: var(--ui-trwc-name) minmax(0, 1fr);
	grid-template-rows: auto;
	column-gap: var(--ui-trwc-gap);
}
:host([bar="inline"]) .ui-trwc__row:not([data-hidden], [data-leaving]) {
	height: auto;
	min-height: var(--ui-trwc-row);
}
:host([bar="inline"]) .ui-trwc__name {
	display: grid;
	grid-template-columns: auto 16px 24px minmax(0, 1fr);
	align-content: center;
	row-gap: 2px;
	height: auto;
	padding-block: 5px;
}
:host([bar="inline"]) .ui-trwc__guides {
	grid-column: 1;
	grid-row: 1 / span 3;
	background: repeating-linear-gradient(90deg, transparent 0 2px, var(--ui-trwc-guide) 2px 3px, transparent 3px var(--ui-trwc-indent));
}
:host([bar="inline"]) .ui-trwc__chev {
	grid-column: 2;
	grid-row: 1;
	margin: 0;
}
:host([bar="inline"]) .ui-trwc__icon {
	grid-column: 3;
	grid-row: 1;
	margin: 0;
}
:host([bar="inline"]) .ui-trwc__label {
	display: grid;
	grid-column: 4;
	grid-row: 1;
	gap: 0;
	white-space: normal;
}
:host([bar="inline"]) :is(.ui-trwc__title, .ui-trwc__detail) {
	overflow-wrap: anywhere;
}
:host([bar="inline"]) .ui-trwc__meta:not([hidden]) {
	display: flex;
	grid-column: 2 / -1;
	grid-row: 2;
	flex-wrap: wrap;
	gap: 4px;
	min-width: 0;
	margin: 0;
	font-size: var(--paui-row-meta-size, .75rem);
	line-height: 1.33;
	font-variant-numeric: tabular-nums;
	white-space: normal;
	overflow-wrap: anywhere;
}
:host([bar="inline"]) .ui-trwc__more {
	grid-column: 2 / 4;
	grid-row: 3;
	justify-self: start;
	margin: 0;
}
:host([bar="inline"]) .ui-trwc__state {
	grid-column: 4;
	grid-row: 3;
	margin: 0;
}
:host([bar="inline"]) .ui-trwc__track {
	align-self: stretch;
	height: auto;
}
:host([bar="inline"]) .ui-trwc__tag {
	display: none;
}
:host([theme="host"][bar="inline"]) :is(.ui-trwc__tick > span, .ui-trwc__measure) {
	font-size: var(--paui-row-meta-size, .75rem);
	line-height: 1.33;
}
@container ui-trwc (max-width: 16rem) {
	:host([bar="inline"]) [data-explicit-step] .ui-trwc__tick:nth-child(even) > span {
		visibility: hidden;
	}
}
@keyframes ui-trwc-row {
	from {
		height: 0;
		opacity: 0;
		transform: translateY(-4px);
	}
}
@keyframes ui-trwc-leave {
	from {
		height: var(--ui-trwc-row);
		opacity: 1;
	}
	to {
		height: 0;
		opacity: 0;
	}
}
@keyframes ui-trwc-grow {
	from {
		clip-path: inset(0 100% 0 0 round 4px);
	}
	to {
		clip-path: inset(0 0 0 0 round 4px);
	}
}
@keyframes ui-trwc-fade {
	from {
		opacity: 0;
	}
}
@keyframes ui-trwc-pop {
	from {
		opacity: 0;
		transform: scale(0.9);
	}
}
@keyframes ui-trwc-open {
	from {
		opacity: 0;
		transform: translateY(-4px) scale(0.96);
	}
}
@keyframes ui-trwc-close {
	to {
		opacity: 0;
		transform: translateY(-3px) scale(0.97);
	}
}
@keyframes ui-trwc-sweep {
	to {
		background-position: calc(100% + 60px) 0;
	}
}
@keyframes ui-trwc-glow {
	from {
		opacity: 0.45;
	}
	to {
		opacity: 1;
	}
}
@keyframes ui-trwc-pulse {
	50% {
		opacity: 0.35;
	}
}
@keyframes ui-trwc-spin {
	to {
		transform: rotate(360deg);
	}
}
@keyframes ui-trwc-shine {
	from {
		background-position: 100% 0;
	}
	to {
		background-position: 0 0;
	}
}
@media (pointer: coarse) {
	.ui-trwc__chev {
		width: 24px;
		height: 28px;
		margin-left: -4px;
	}
}
@media (prefers-reduced-motion: reduce) {
	.ui-trwc *,
	.ui-trwc *::before,
	.ui-trwc *::after {
		animation: none !important;
		transition: none !important;
	}
}

:host { display: block; }
.ui-trwc__pop[hidden] { display: none; }
.ui-trwc__icon > img { display:block; flex:none; width:12px; height:12px; }
.ui-trwc__pop-head .ui-trwc__icon > img { width:15px; height:15px; }
.ui-trwc__empty { padding:24px 16px; color:var(--ui-trwc-muted); }

:host-context([data-theme="light"]) .ui-trwc { --ui-trwc-default-shadow:0 0 0 .5px rgb(0 0 0 / .06),0 1px 1px -1px rgb(0 0 0 / .1),0 1px 2px 0 rgb(0 0 0 / .05); --ui-trwc-default-pop:0 0 0 .5px rgb(0 0 0 / .08),0 12px 28px -10px rgb(0 0 0 / .18),0 1px 2px rgb(0 0 0 / .05); }
:host([hidden]) { display: none; }
</style>
		<section class="panel ui-trwc">
			<header class="summary ui-trwc__bar-head"><span class="ui-trwc__spark"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1.2c.4 2.9 1.9 4.4 4.8 4.8-2.9.4-4.4 1.9-4.8 4.8C6.6 7.9 5.1 6.4 2.2 6 5.1 5.6 6.6 4.1 7 1.2Z" fill="currentColor"/><circle cx="11.6" cy="11.4" r="1.1" fill="currentColor" opacity=".55"/></svg></span><span class="ui-trwc__heading"></span><span class="ui-trwc__task" dir="auto"></span><span class="ui-trwc__pill" id="status" aria-live="polite"></span></header>
			<div class="ui-trwc__card"><dl class="ui-trwc__stats" id="totals"></dl>
			<div class="ui-trwc__body">
				<div class="ui-trwc__layer" aria-hidden="true"></div>
				<div class="ui-trwc__measure-clip" aria-hidden="true"><span class="ui-trwc__measure" part="tick">${Array.from("0123456789.ms ",(t)=>`<span>${t}</span>`).join("")}</span></div>
				<div class="axis ui-trwc__axis" part="axis" aria-hidden="true"><span></span></div>
				<div id="rows" class="ui-trwc__rows" role="tree"></div>
				<section class="detail ui-trwc__pop" id="detail" role="dialog" hidden></section>
			</div>
		</div></section>`;let e=[];for(let t of["trace","selectedId","highlightedIds"]){if(!Object.hasOwn(this,t))continue;e.push([t,this[t]]),delete this[t]}for(let[t,a]of e)this[t]=a}connectedCallback(){this.#s?.abort(),this.#s=new AbortController,this.shadowRoot.addEventListener("click",(e)=>this.#oe(e),{signal:this.#s.signal}),this.shadowRoot.addEventListener("keydown",(e)=>this.#re(e),{signal:this.#s.signal}),this.ownerDocument.addEventListener("pointerdown",(e)=>{if(!this.#v&&this.#o!==null&&!e.composedPath().includes(this))this.#B(!1)},{signal:this.#s.signal}),this.#b=new ResizeObserver(()=>{this.#ee(),this.#X(),this.#j()}),this.#b.observe(this),this.#b.observe(this.shadowRoot.querySelector(".ui-trwc__layer")),this.#b.observe(this.shadowRoot.querySelector(".ui-trwc__measure")),this.#R(),this.#q()}disconnectedCallback(){clearInterval(this.#u),clearTimeout(this.#x),this.#x=void 0,this.#s?.abort(),this.#b?.disconnect()}attributeChangedCallback(e){if(e==="detail-mode"){let t=this.#v&&this.shadowRoot.activeElement?.matches("[data-close]");if(this.#H(),t)this.#i.find(({entry:a})=>a.span.id===this.#o)?.row.focus();return}this.#R(),this.#q()}get#v(){return this.getAttribute("detail-mode")==="external"}get#h(){return this.getAttribute("metrics")==="provided"}get#w(){return Number.isFinite(this.#e.now)||Number.isFinite(this.#e.startedAt)}get selectedId(){return this.#o}set selectedId(e){let a=this.#i.find(({entry:n,row:i})=>n.span.id===e&&!i.inert)?.entry.span.id??null;if(a===this.#o)return;let o=a===null&&this.shadowRoot.activeElement?.matches("[data-close]"),r=this.#o;if(this.#o=a,this.#U(),!this.#v)this.#H();if(o){let n=this.#i.find(({entry:i})=>i.span.id===r);if(n)this.#D(n)}}focusSpan(e){if(e==null||!this.isConnected)return!1;let t=this.#i.find(({entry:a})=>a.span.id===e);if(!t?.row.checkVisibility({visibilityProperty:!0}))return!1;for(let a=t.row;a;a=a.assignedSlot??a.parentElement??a.getRootNode().host)if(a.inert)return!1;return this.#D(t)}get highlightedIds(){return[...this.#n]}set highlightedIds(e){this.#n=new Set(Array.isArray(e)?e:[]);for(let{row:t,entry:a}of this.#i)t.toggleAttribute("data-highlighted",this.#n.has(a.span.id))}set trace(e){let t=this.#e.root?.id!=null&&e?.root?.id===this.#e.root.id,a=t?this.#E():0;this.#e=e??{},this.#t=[];let o=(n,i,l,s)=>{if(!n||s.has(n))return 0;let u={span:n,depth:i,parent:l,total:this.#f(n.cost),descendants:[]};this.#t.push(u);for(let f of s.values())f.descendants.push(u);let c=new Map(s).set(n,u);for(let f of n.children??[])u.total+=o(f,i+1,u,c);return this.#T(u)};this.#m=o(this.#e.root,0,null,new Map),this.#c=Math.max(a,0,...this.#t.map(({span:n})=>this.#f(n.end??n.start))),this.#d=Date.now();let r=new Set(this.#t.map(({span:n})=>n.id));if(!t)this.#a.clear(),this.#o=null,this.#r=null;if(Array.isArray(this.#e.collapsedIds))this.#a=new Set(this.#e.collapsedIds);if(this.#a=new Set([...this.#a].filter((n)=>r.has(n))),Object.hasOwn(this.#e,"selectedId"))this.#o=this.#e.selectedId;if(Object.hasOwn(this.#e,"highlightedIds"))this.highlightedIds=this.#e.highlightedIds;if(!r.has(this.#o))this.#o=null;if(!r.has(this.#r))this.#r=this.#t[0]?.span.id??null;this.#R(),this.#q()}get trace(){return this.#e}#f(e){return Number.isFinite(e)?Math.max(0,e):0}#p(e){return{title:["실행 흐름","Trace"],panel:["실행 시간과 비용","Run timing and cost"],calls:["호출별 실행 시간","Call durations"],empty:["실행 기록이 아직 없습니다.","No calls recorded yet."],unnamed:["이름 없는 호출","Unnamed call"],expand:["하위 호출 펼치기","Expand children"],collapse:["하위 호출 접기","Collapse children"],details:["상세","details"],circular:["순환 참조가 있어 내용을 표시할 수 없습니다.","This value contains a circular reference."],duration:["소요 시간","Duration"],cost:["비용","Cost"],tokens:["토큰","Tokens"],llmCalls:["모델 호출","LLM calls"],toolCalls:["도구 호출","Tool calls"],errors:["오류","Errors"],span:["호출","Span"],start:["시작","Started"],tokensIn:["입력 토큰","Tokens in"],tokensOut:["출력 토큰","Tokens out"],input:["입력","Input"],output:["출력","Output"],close:["상세 닫기","Close details"],agent:["에이전트 실행","Agent run"],subagent:["하위 에이전트","Sub-agent"],llm:["모델 호출","LLM call"],tool:["도구 호출","Tool call"],running:["실행 중","Running"],live:["실행 중","Live"],done:["완료","Done"],failed:["실패","Failed"],paused:["일시 정지","Paused"],cancelled:["취소됨","Cancelled"],unknown:["상태 미정","Unknown"],slow:["가장 오래 걸린 호출","Slowest"],ownCost:["이 호출 비용","Own cost"],totalCost:["하위 포함 비용","Including children"]}[e]?.[/^en(?:-|$)/i.test(this.#e.locale??"")?1:0]??e}#y(e){if(e<1000)return`${Math.round(e)}ms`;if(e<1e4)return`${(e/1000).toFixed(1)}s`;if(e<60000)return`${Math.round(e/1000)}s`;let t=Math.round(e/1000);return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`}#S(e){return`$${e===0?"0":e<0.01?Number(e.toFixed(3)):e.toFixed(2)}`}#C(e){return this.#e.costBreakdown!==!1?`$${Number(e.toFixed(8))}`:this.#S(e)}#k(e){return e>=1000?`${(e/1000).toFixed(1)}k`:String(e)}#z(e){return this.#p(e.status??"unknown")}#T(e){return Number.isFinite(e.span.totalCost)?this.#f(e.span.totalCost):e.total}#_(e){if(!this.#h)return this.#T(e)||void 0;let{cost:t,totalCost:a}=e.span;if(Number.isFinite(a))return this.#f(a);return Number.isFinite(t)?this.#f(t):void 0}#E(){if(Number.isFinite(this.#e.now))return this.#f(this.#e.now);if(Number.isFinite(this.#e.startedAt))return Math.max(0,Date.now()-this.#e.startedAt);return this.#c+Date.now()-this.#d}#P(e){return Math.max(this.#f(e.start),e.status==="running"?this.#E():this.#f(e.end??e.start))}#A(e){let t=this.#f(e.start);if(!this.#h)return this.#P(e)-t;if(!Number.isFinite(e.start))return;if(e.status==="running"&&this.#w)return Math.max(0,this.#E()-t);return Number.isFinite(e.end)?Math.max(0,e.end-t):void 0}#q(){if(clearInterval(this.#u),this.isConnected&&!Number.isFinite(this.#e.now)&&(!this.#h||this.#w)&&this.#t.some(({span:e})=>e.status==="running"))this.#u=setInterval(()=>this.#G(),100)}#K(){return this.#t.filter((e)=>{for(let t=e.parent;t;t=t.parent)if(this.#a.has(t.span.id))return!1;return!0})}#l(e,t,a){let o=document.createElement(e);if(t!==void 0)o.textContent=t;if(a)o.className=`ui-trwc__${a}`;return o}#M(e,t=12){let a=document.createElementNS("http://www.w3.org/2000/svg","svg");for(let[o,r]of Object.entries({width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"}))a.setAttribute(o,r);for(let[o,r]of j4[e]){let n=document.createElementNS(a.namespaceURI,o);for(let[i,l]of Object.entries({stroke:"currentColor","stroke-linecap":"round","stroke-linejoin":"round",...r}))n.setAttribute(i,l);a.append(n)}return a}#N(e){let t=this.#l("span",void 0,"icon");if(typeof e.icon==="string"&&this.#Y(e.icon)){let a=document.createElement("img");a.src=e.icon,a.alt="",t.append(a),t.dataset.logo=""}else t.append(this.#l("span",void 0,"swatch"));return t.setAttribute("aria-hidden","true"),t}#Y(e){try{let t=new URL(e,this.ownerDocument.baseURI);return["http:","https:","blob:"].includes(t.protocol)||e.startsWith("data:image/")}catch{return!1}}#R(){let t=this.shadowRoot.activeElement?.closest("[data-row]")?.dataset.id,a=this.#K(),o=new Set(a.map(({span:i})=>i.id));if(!o.has(this.#r))this.#r=a[0]?.span.id??null;if(!o.has(this.#o))this.#o=null;let r=new Map(this.#i.map((i)=>[i.entry.span.id,i])),n=this.shadowRoot.querySelector("#rows");this.shadowRoot.querySelector(".panel").setAttribute("aria-label",this.#p("panel")),n.setAttribute("aria-label",this.#p("calls")),n.querySelector(".ui-trwc__empty")?.remove(),this.#i=[];for(let i of this.#t){let{span:l,depth:s}=i,u=r.get(l.id)??this.#J();r.delete(l.id),u.entry=i;let{row:c,track:f,bar:d}=u;c.dataset.row=String(this.#i.length),c.dataset.id=String(l.id),c.dataset.kind=l.kind??"agent",c.dataset.status=l.status??"unknown",c.setAttribute("aria-level",String(s+1));let p=this.#t.filter((x)=>x.parent===i.parent);c.setAttribute("aria-posinset",String(p.indexOf(i)+1)),c.setAttribute("aria-setsize",String(p.length));let h=!o.has(l.id);if(c.toggleAttribute("data-hidden",h),h)c.setAttribute("aria-hidden","true");else c.removeAttribute("aria-hidden");c.inert=h,c.tabIndex=!h&&l.id===this.#r?0:-1,c.toggleAttribute("data-highlighted",this.#n.has(l.id)),c.toggleAttribute("data-parent",!!l.children?.length),c.toggleAttribute("data-folded",this.#a.has(l.id)),this.#Q(u),d.dataset.kind=l.kind??"agent",d.dataset.status=l.status??"unknown";for(let x of f.querySelectorAll(".ui-trwc__mark"))x.remove();u.markers=[];for(let x of i.descendants.filter(({span:y})=>y.kind==="llm"||y.kind==="tool")){let y=this.#l("span",void 0,"mark");y.classList.add("marker"),y.dataset.kind=x.span.kind??"agent",y.dataset.status=x.span.status??"unknown",y.style.setProperty("--s",this.#f(x.span.start)),f.insertBefore(y,u.tag),u.markers.push({marker:y,child:x})}if(n.children[this.#i.length]!==c)n.insertBefore(c,n.children[this.#i.length]??null);this.#i.push(u)}for(let{row:i}of r.values())i.remove();if(!this.#t.length)n.append(this.#l("p",this.#p("empty"),"empty"));if(this.shadowRoot.querySelector(".ui-trwc__heading").textContent=this.#e.title??this.#p("title"),this.shadowRoot.querySelector(".ui-trwc__task").textContent=this.#e.task??"",this.shadowRoot.querySelector(".ui-trwc__axis span").textContent=this.#p("span"),this.#U(),this.#G(),this.#H(),t!==void 0)this.#i.find(({entry:i})=>i.span.id===this.#r)?.row.focus()}#U(){for(let{row:e,entry:t}of this.#i){let a=this.#o!==null&&t.span.id===this.#o;e.setAttribute("aria-selected",String(a)),e.toggleAttribute("data-open",a)}}#Q(e){let{entry:t,label:a,row:o}=e,{span:r,depth:n}=t;if(!e.text)e.toggle=this.#l("span",void 0,"chev"),e.icon=this.#N(r),e.iconSource=r.icon,e.text=this.#l("span",void 0,"label"),e.title=this.#l("span",void 0,"title"),e.title.setAttribute("part","name"),e.title.dir="auto",e.text.append(e.title),e.metrics=this.#l("span",void 0,"meta"),e.metrics.classList.add("metrics"),a.append(e.toggle,e.icon,e.text,e.metrics);if(n){if(!e.guides)e.guides=this.#l("span",void 0,"guides"),e.guides.setAttribute("aria-hidden","true"),a.prepend(e.guides);e.guides.style.width=`calc(min(${n}, var(--ui-trwc-depth)) * var(--ui-trwc-indent))`}else e.guides?.remove(),e.guides=null;let i=!!r.children?.length,l=this.#a.has(r.id);if(i!==(e.toggle.tagName==="BUTTON")){let c=this.#l(i?"button":"span",void 0,"chev");e.toggle.replaceWith(c),e.toggle=c}let s=e.toggle;if(s.classList.toggle("toggle",i),s.classList.toggle("leaf",!i),i){if(s.type="button",s.tabIndex=-1,s.dataset.fold="",s.setAttribute("aria-label",`${r.name??this.#p("unnamed")} ${this.#p(l?"expand":"collapse")}`),s.setAttribute("aria-expanded",String(!l)),o.setAttribute("aria-expanded",String(!l)),!s.firstChild)s.append(this.#M("chevron"))}else s.dataset.leaf="",s.setAttribute("aria-hidden","true"),o.removeAttribute("aria-expanded");if(e.iconSource!==r.icon){let c=this.#N(r);e.icon.replaceWith(c),e.icon=c,e.iconSource=r.icon}if(this.#I(e.title,r.name??this.#p("unnamed")),r.detail){if(!e.subtitle)e.subtitle=this.#l("span",void 0,"detail"),e.subtitle.dir="auto",e.text.append(e.subtitle);this.#I(e.subtitle,r.detail)}else e.subtitle?.remove(),e.subtitle=null;if(l&&t.descendants.length){if(!e.more)e.more=this.#l("span",void 0,"more"),a.insertBefore(e.more,e.metrics);this.#I(e.more,`+${t.descendants.length}`)}else e.more?.remove(),e.more=null;let u=!i&&["running","failed"].includes(r.status)?r.status:null;if(u){if(!e.state)e.state=this.#l("span",void 0,"state"),a.insertBefore(e.state,e.metrics);if(e.state.dataset.status!==u){let c=this.#M(u==="running"?"spinner":"error");if(u==="running")c.classList.add("ui-trwc__spin");e.state.replaceChildren(c),e.state.dataset.status=u}}else e.state?.remove(),e.state=null}#J(){let e=this.#l("div",void 0,"row");e.setAttribute("part","row"),e.classList.add("row"),e.setAttribute("role","treeitem");let t=this.#l("div",void 0,"name");t.classList.add("label");let a=this.#l("div",void 0,"track");a.setAttribute("part","track"),a.classList.add("track"),a.setAttribute("aria-hidden","true");let o=this.#l("span",void 0,"bar");o.setAttribute("part","bar"),o.classList.add("bar"),o.dataset.bar="",o.style.animationDelay="60ms";let r=this.#l("span",void 0,"tag");return a.append(o,r),e.append(t,a),{row:e,label:t,track:a,bar:o,tag:r}}#Z(e,t){return e===0?t?"0ms":"0s":e<1000?`${e}ms`:this.#y(e).replace(".0s","s")}#ee(){let e=this.shadowRoot.querySelector(".ui-trwc__layer"),t=this.shadowRoot.querySelector(".ui-trwc__measure"),a=getComputedStyle(t);this.#L={width:e.getBoundingClientRect().width,inset:Number.parseFloat(a.left)||6,gap:Math.max(6,Number.parseFloat(a.fontSize)/3),glyphs:new Map(Array.from(t.children,(o)=>[o.textContent,o.getBoundingClientRect().width]))},this.#$()}#te(e,t,a){let o=this.#L;if(!o?.width)return t;for(let r=1;;r*=10)for(let n of[1,2,3,5]){let i=t*n*r;if(i>=e)return i;if(e/i>100)continue;let l=-o.gap,s=!0;for(let u=0;u<e;u+=i){let c=u/e*o.width+o.inset,f=Array.from(this.#Z(u,a)).reduce((d,p)=>d+(o.glyphs.get(p)??0),0);if(c<l+o.gap||c+f+2>o.width){s=!1;break}l=c+f}if(s)return i}}#$(){if(!this.#g)return;let{range:e,step:t,shortStep:a,explicitStep:o}=this.#g,r=o||this.#te(e,t,a),n=this.shadowRoot.querySelector(".ui-trwc__layer");n.toggleAttribute("data-explicit-step",!!o);let i=`${e}/${r}`,l=a?"ms":"s";if(n.dataset.ticks===i&&n.dataset.tickUnit===l)return;n.dataset.ticks=i,n.dataset.tickUnit=l;let s=n.querySelector(".ui-trwc__now")??this.#l("span",void 0,"now");n.replaceChildren();for(let u=0;u<e&&u/r<100;u+=r){let c=this.#l("span",void 0,"tick");c.setAttribute("part","tick-line"),c.style.setProperty("--v",u),c.toggleAttribute("data-zero",u===0);let f=this.#l("span",this.#Z(u,a));f.setAttribute("part","tick"),c.append(f),n.append(c)}n.append(s)}#G(){let e=this.#t.reduce((m,{span:b})=>{let v=this.#A(b);return v===void 0?m:Math.max(m??0,this.#f(b.start)+v)},void 0),t=e??0,a=this.#f(this.#e.range),o=this.#f(this.#e.tickInterval),r=!a&&!o&&e!==void 0&&t<1000?[1,2,5,10,25,50,100,250].find((m)=>m*4>=t):void 0,n=a||(r?r*4:Math.max(1e4,Math.ceil(t/1e4)*1e4)),i=o||r||(n<=1e4?2000:n<=30000?5000:n<=60000?1e4:20000),l=this.shadowRoot.querySelector(".panel");l.style.setProperty("--ui-trwc-range",n),l.style.setProperty("--ui-trwc-at",Number.isFinite(this.#e.now)?this.#e.now:this.#E());let s=this.#t.some(({span:m})=>m.status==="running");l.toggleAttribute("data-live",s);let u=this.shadowRoot.querySelector("#status");u.dataset.status=this.#e.root?.status??"unknown";let c=u.querySelector(".status-text");if(!c)c=document.createElement("span"),c.className="status-text",u.append(c);this.#I(c,this.#p(s?"live":this.#e.root?.status??"unknown"));let f=u.querySelector(".ui-trwc__pulse");if(s&&!f)u.prepend(this.#l("span",void 0,"pulse"));else if(!s)f?.remove();this.#ae(t,s);let d=this.shadowRoot.querySelector(".ui-trwc__layer"),p=this.#g;if(!p||p.range!==n||p.step!==i||p.shortStep!==r||p.explicitStep!==o)this.#g={range:n,step:i,shortStep:r,explicitStep:o},this.#$();d.querySelector(".ui-trwc__now").hidden=!s||this.#h&&!this.#w;let h=this.#h?void 0:this.#t.filter(({span:m})=>m.status==="done"&&["llm","tool"].includes(m.kind)).sort((m,b)=>this.#P(b.span)-this.#f(b.span.start)-(this.#P(m.span)-this.#f(m.span.start)))[0];for(let m of this.#i){let{entry:b,row:v,bar:k,tag:I,metrics:_}=m,{span:z}=b,O=this.#f(z.start),B=this.#A(z),ae=this.#_(b);for(let Se of[k,I])Se.style.setProperty("--s",O),Se.style.setProperty("--d",B??0);let we=B===void 0?"":this.#y(B),nt=ae===void 0?"":this.#S(ae),Dt=[we,nt].filter(Boolean).join(" · ");k.hidden=B===void 0,v.setAttribute("aria-label",`${z.name??this.#p("unnamed")}, ${this.#p(z.kind)}, ${this.#z(z)}${Dt?`, ${Dt}`:""}`);let Kt=z.slow??(h===b&&B>0);_.hidden=!Dt&&!Kt,I.hidden=_.hidden;for(let Se of[I,_]){let at=Se.querySelector(".ui-trwc__amount");if(!at)at=this.#l("span",void 0,"amount"),Se.append(at);if(Se===I)this.#I(at,Dt);else{let vt=at.firstChild;if(!vt||vt.nodeType!==Node.TEXT_NODE)vt=document.createTextNode(""),at.prepend(vt);if(vt.textContent!==we)vt.textContent=we;let la=at.querySelector(".ui-trwc__meta-cost");if(nt){if(!la)la=this.#l("span",void 0,"meta-cost"),at.append(la);this.#I(la,we?` · ${nt}`:nt)}else la?.remove()}at.toggleAttribute("data-live",z.status==="running");let Fe=Se.querySelector(".ui-trwc__slow");if(Kt&&!Fe)if(Fe=this.#l("span",this.#p("slow"),"slow"),Se===_)Se.prepend(Fe);else Se.append(Fe);else if(!Kt)Fe?.remove()}for(let{marker:Se,child:at}of m.markers??[]){let Fe=this.#A(at.span);Se.hidden=Fe===void 0,Se.style.setProperty("--d",Fe??0)}}this.#j();let x=this.#t.find(({span:m})=>m.id===this.#o),y=this.shadowRoot.querySelector("#duration"),g=x&&this.#A(x.span);if(y&&g!==void 0)y.textContent=this.#y(g)}#ae(e,t){let a=this.#e.stats??{},o=this.#h?a:{duration:a.duration??e,cost:a.cost??this.#m,tokens:a.tokens??this.#t.reduce((i,{span:l})=>i+this.#f(l.tokensIn)+this.#f(l.tokensOut),0),llmCalls:a.llmCalls??this.#t.filter(({span:i})=>i.kind==="llm").length,toolCalls:a.toolCalls??this.#t.filter(({span:i})=>i.kind==="tool").length,errors:a.errors??this.#t.filter(({span:i})=>i.status==="failed").length},r=this.shadowRoot.querySelector("#totals"),n=null;for(let i of["duration","cost","tokens","llmCalls","toolCalls","errors"]){let l=r.querySelector(`[data-stat=${i}]`),s=o[i];if(this.#h&&!Number.isFinite(s)){l?.remove();continue}if(!l){l=this.#l("div",void 0,"stat"),l.dataset.stat=i;let f=this.#l("dd");f.append(this.#l("span",void 0,"amount")),l.append(this.#l("dt"),f),r.insertBefore(l,n?n.nextElementSibling:r.firstElementChild)}n=l,this.#I(l.querySelector("dt"),this.#p(i));let u=l.querySelector(".ui-trwc__amount"),c=i==="duration"?this.#y(s):i==="cost"?this.#S(s):i==="tokens"?this.#k(s):String(s);if(this.#I(u,c),u.toggleAttribute("data-live",t&&["duration","cost","tokens"].includes(i)),i==="errors"&&s>0)l.dataset.kind="failed";else delete l.dataset.kind}r.hidden=!r.childElementCount}#I(e,t){if(e.textContent!==t)e.textContent=t}#j(){let e=Number(this.shadowRoot.querySelector(".panel").style.getPropertyValue("--ui-trwc-range"));for(let{entry:t,tag:a,track:o}of this.#i){let r=this.#A(t.span);if(r===void 0){a.dataset.side="untimed";continue}let n=this.#f(t.span.start),i=n+r,l=o.clientWidth;a.dataset.side=t.span.tagSide??((e-i)/e*l>a.offsetWidth+6?"after":(i-n)/e*l>a.offsetWidth+6?"inside":"before")}}#H(){let e=this.shadowRoot.querySelector("#detail"),t=this.#v?void 0:this.#t.find(({span:h})=>h.id===this.#o);if(!this.#v&&!t&&this.#x)return;if(clearTimeout(this.#x),this.#x=void 0,e.removeAttribute("data-closing"),e.hidden=!t,!t){e.replaceChildren(),delete e.dataset.spanId;return}let{span:a}=t;e.dataset.spanId=String(a.id),e.dataset.kind=a.kind??"agent",e.dataset.status=a.status??"unknown",e.setAttribute("aria-label",`${a.name??this.#p("unnamed")} ${this.#p("details")}`);let o=this.shadowRoot.activeElement?.matches("[data-close]");e.replaceChildren();let r=this.#l("div",void 0,"pop-head"),n=this.#l("span",void 0,"pop-who");n.append(this.#l("span",a.name??this.#p("unnamed"),"pop-name"),this.#l("span",`${this.#p(a.kind)}${a.detail?` · ${a.detail}`:""}`,"pop-kind"));let i=this.#l("span",this.#z(a),"pill");i.dataset.status=a.status??"unknown";let l=this.#l("button",void 0,"close");l.classList.add("close"),l.type="button",l.dataset.close="",l.setAttribute("aria-label",this.#p("close")),l.append(this.#M("close",14)),r.append(this.#N(a),n,i,l);let s=this.#l("dl",void 0,"pop-stats"),u=[],c=this.#A(a);if(c!==void 0)u.push(["duration",this.#y(c)]);if(!this.#h||Number.isFinite(a.start))u.push(["start",`+${this.#y(this.#f(a.start))}`]);let f=this.#_(t),d=this.#h?f:this.#T(t),p=!this.#h||Number.isFinite(a.cost)?this.#f(a.cost):void 0;if(f!==void 0)u.push(["cost",this.#C(f)]);if(a.children?.length&&this.#e.costBreakdown!==!1&&d!==void 0&&p!==void 0&&d!==p)u.push(["ownCost",this.#C(p)],["totalCost",this.#C(d)]);if(this.#h?Number.isFinite(a.tokensIn):a.tokensIn!==void 0)u.push(["tokensIn",this.#k(this.#f(a.tokensIn))]);if(this.#h?Number.isFinite(a.tokensOut):a.tokensOut!==void 0)u.push(["tokensOut",this.#k(this.#f(a.tokensOut))]);for(let[h,x]of u){let y=this.#l("div"),g=this.#l("dd",x);if(h==="duration")g.id="duration";y.append(this.#l("dt",this.#p(h)),g),s.append(y)}if(e.append(r),u.length)e.append(s);if(a.error!==void 0){let h=this.#l("div",void 0,"pop-error");h.append(this.#M("error"),this.#l("span",this.#V(a.error),"pop-error-text")),e.append(h)}for(let h of["input","output"])if(a[h]!==void 0){let x=this.#l("div",void 0,"pop-io"),y=this.#l("p",this.#V(a[h]));y.dir="auto",x.append(this.#l("span",this.#p(h)),y),e.append(x)}if(this.#X(),o)l.focus()}#V(e){if(typeof e==="string")return e;try{return JSON.stringify(e,null,2)}catch{return this.#p("circular")}}#X(){let e=this.shadowRoot.querySelector("#detail");if(e.hidden)return;let t=this.#i.find(({entry:y})=>y.span.id===this.#o);if(!t)return;let a=this.shadowRoot.querySelector(".ui-trwc__body"),o=a.getBoundingClientRect(),r=t.row.getBoundingClientRect(),n=o.width/a.offsetWidth||1,l=(t.bar.getBoundingClientRect().left-o.left)/n;e.style.left=`${Math.max(8,Math.min(a.offsetWidth-e.offsetWidth-8,l))}px`;let s=(r.bottom-o.top)/n+6,u=(r.top-o.top)/n-e.offsetHeight-6,f=(this.shadowRoot.querySelector("#rows").getBoundingClientRect().top-o.top)/n+4,d=t.row.offsetHeight,p=f+Math.floor((u-f)/d)*d,h=p>=f?p:u,x=s+e.offsetHeight>a.offsetHeight+24&&h>0?"above":"below";e.dataset.side=x,e.style.top=`${x==="above"?h:s}px`}#F(e,t,a={}){this.dispatchEvent(new CustomEvent(e,{detail:{id:t.span.id,span:t.span,...a},bubbles:!0,composed:!0}))}#O(e,t){if(t)this.#a.add(e.span.id);else this.#a.delete(e.span.id);this.#r=e.span.id,this.#R(),this.#F("span-toggle",e,{expanded:!t})}#W(e){if(this.#o===e.span.id){this.#B();return}clearTimeout(this.#x),this.#x=void 0,this.#o=e.span.id,this.#R(),this.#F("span-select",e,{selected:!0})}#oe(e){if(e.target.closest("[data-close]")){this.#B();return}let t=e.target.closest("[data-row]");if(!t)return;let a=this.#i[Number(t.dataset.row)],{entry:o}=a;if(this.#D(a),e.target.closest("[data-fold]"))this.#O(o,!this.#a.has(o.span.id));else this.#W(o)}#B(e=!0){let t=this.#o,a=this.#t.find(({span:n})=>n.id===t);if(!a)return;this.#o=null;let o=this.shadowRoot.querySelector("#detail"),r=()=>{this.#x=void 0,o.hidden=!0,o.removeAttribute("data-closing"),o.replaceChildren(),delete o.dataset.spanId};if(this.#v||this.ownerDocument.defaultView.matchMedia("(prefers-reduced-motion: reduce)").matches)r();else o.dataset.closing="",this.#x=setTimeout(r,160);if(this.#U(),e){let n=this.#i.find(({entry:i})=>i.span.id===t);if(n)this.#D(n)}this.#F("span-select",a,{selected:!1})}#re(e){let t=e.target.closest("[data-row]");if(e.key==="Escape"&&this.#o!==null){e.preventDefault(),this.#B(this.#v||!t);return}if(!t)return;let a=this.#i.filter((l)=>!l.row.hasAttribute("data-hidden")),o=a.findIndex((l)=>l.row===t),{entry:r}=a[o];this.#r=r.span.id;let n=o;switch(e.key){case"ArrowDown":n=Math.min(a.length-1,o+1);break;case"ArrowUp":n=Math.max(0,o-1);break;case"Home":n=0;break;case"End":n=a.length-1;break;case"ArrowRight":if(!r.span.children?.length)return;if(this.#a.has(r.span.id)){e.preventDefault(),this.#O(r,!1);return}n=o+1;break;case"ArrowLeft":if(!this.#a.has(r.span.id)&&r.span.children?.length){e.preventDefault(),this.#O(r,!0);return}if(r.parent)n=a.findIndex((l)=>l.entry===r.parent);break;case"Enter":case" ":if(e.preventDefault(),e.target.closest("[data-fold]"))this.#O(r,!this.#a.has(r.span.id));else this.#W(r);return;default:return}e.preventDefault();let i=a[n];if(i)this.#D(i)}#D(e){let t=this.#r,a=e.entry.span.id;if(this.#r=a,e.row.focus(),this.shadowRoot.activeElement!==e.row){if(this.#r===a)this.#r=t;return!1}for(let o of this.#i)o.row.tabIndex=o.row===e.row?0:-1;return!0}}customElements.define("paui-trace-waterfall",K1);function ch(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var V4=ch('<svg viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg"><path fill="#D97757" d="M 233.959793 800.214905 L 468.644287 668.536987 L 472.590637 657.100647 L 468.644287 650.738403 L 457.208069 650.738403 L 417.986633 648.322144 L 283.892639 644.69812 L 167.597321 639.865845 L 54.926208 633.825623 L 26.577238 627.785339 L 3.3e-05 592.751709 L 2.73832 575.27533 L 26.577238 559.248352 L 60.724873 562.228149 L 136.187973 567.382629 L 249.422867 575.194763 L 331.570496 580.026978 L 453.261841 592.671082 L 472.590637 592.671082 L 475.328857 584.859009 L 468.724915 580.026978 L 463.570557 575.194763 L 346.389313 495.785217 L 219.543671 411.865906 L 153.100723 363.543762 L 117.181267 339.060425 L 99.060455 316.107361 L 91.248367 266.01355 L 123.865784 230.093994 L 167.677887 233.073853 L 178.872513 236.053772 L 223.248367 270.201477 L 318.040283 343.570496 L 441.825592 434.738342 L 459.946411 449.798706 L 467.194672 444.64447 L 468.080597 441.020203 L 459.946411 427.409485 L 392.617493 305.718323 L 320.778564 181.932983 L 288.80542 130.630859 L 280.348999 99.865845 C 277.369171 87.221436 275.194641 76.590698 275.194641 63.624268 L 312.322174 13.20813 L 332.8591 6.604126 L 382.389313 13.20813 L 403.248352 31.328979 L 434.013519 101.71814 L 483.865753 212.537048 L 561.181274 363.221497 L 583.812134 407.919434 L 595.892639 449.315491 L 600.40271 461.959839 L 608.214783 461.959839 L 608.214783 454.711609 L 614.577271 369.825623 L 626.335632 265.61084 L 637.771851 131.516846 L 641.718201 93.745117 L 660.402832 48.483276 L 697.530334 24.000122 L 726.52356 37.852417 L 750.362549 72 L 747.060486 94.067139 L 732.886047 186.201416 L 705.100708 330.52356 L 686.979919 427.167847 L 697.530334 427.167847 L 709.61084 415.087341 L 758.496704 350.174561 L 840.644348 247.490051 L 876.885925 206.738342 L 919.167847 161.71814 L 946.308838 140.29541 L 997.61084 140.29541 L 1035.38269 196.429626 L 1018.469849 254.416199 L 965.637634 321.422852 L 921.825562 378.201538 L 859.006714 462.765259 L 819.785278 530.41626 L 823.409424 535.812073 L 832.75177 534.92627 L 974.657776 504.724915 L 1051.328979 490.872559 L 1142.818848 475.167786 L 1184.214844 494.496582 L 1188.724854 514.147644 L 1172.456421 554.335693 L 1074.604126 578.496765 L 959.838989 601.449829 L 788.939636 641.879272 L 786.845764 643.409485 L 789.261841 646.389343 L 866.255127 653.637634 L 899.194702 655.409424 L 979.812134 655.409424 L 1129.932861 666.604187 L 1169.154419 692.537109 L 1192.671265 724.268677 L 1188.724854 748.429688 L 1128.322144 779.194641 L 1046.818848 759.865845 L 856.590759 714.604126 L 791.355774 698.335754 L 782.335693 698.335754 L 782.335693 703.731567 L 836.69812 756.885986 L 936.322205 846.845581 L 1061.073975 962.81897 L 1067.436279 991.490112 L 1051.409424 1014.120911 L 1034.496704 1011.704712 L 924.885986 929.234924 L 882.604126 892.107544 L 786.845764 811.48999 L 780.483276 811.48999 L 780.483276 819.946289 L 802.550415 852.241699 L 919.087341 1027.409424 L 925.127625 1081.127686 L 916.671204 1098.604126 L 886.469849 1109.154419 L 853.288696 1103.114136 L 785.073914 1007.355835 L 714.684631 899.516785 L 657.906067 802.872498 L 650.979858 806.81897 L 617.476624 1167.704834 L 601.771851 1186.147705 L 565.530212 1200 L 535.328857 1177.046997 L 519.302124 1139.919556 L 535.328857 1066.550537 L 554.657776 970.792053 L 570.362488 894.68457 L 584.536926 800.134277 L 592.993347 768.724976 L 592.429626 766.630859 L 585.503479 767.516968 L 514.22821 865.369263 L 405.825531 1011.865906 L 320.053711 1103.677979 L 299.516815 1111.812256 L 263.919525 1093.369263 L 267.221497 1060.429688 L 287.114136 1031.114136 L 405.825531 880.107361 L 477.422913 786.52356 L 523.651062 732.483276 L 523.328918 724.671265 L 520.590698 724.671265 L 205.288605 929.395935 L 149.154434 936.644409 L 124.993355 914.01355 L 127.973183 876.885986 L 139.409409 864.80542 L 234.201385 799.570435 L 233.879227 799.8927 Z"/></svg>'),X4=ch('<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><style>:root{color:#171717}@media(prefers-color-scheme:dark){:root{color:#f5f5f5}}</style><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>'),W4=ch('<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gm_r_4_" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#1C7DFF"/><stop offset="0.52" stop-color="#1C69FF"/><stop offset="1" stop-color="#B04DFF"/></linearGradient></defs><path fill="url(#gm_r_4_)" d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"/></svg>');function dh(e,t){let a=[e,t].map((r)=>r?.toLowerCase()??""),o=(r)=>a.some(r);if(o((r)=>r==="codex"||/^(gpt-|o\d)/.test(r)))return X4;if(o((r)=>r.startsWith("claude")))return V4;if(o((r)=>r.startsWith("gemini")))return W4;return}var K4=(e)=>e.replace(/^\/(?:Users|home)\/[^/]+(?=\/|$)/,"~");function Y1(e){let t=K4(e).split("/");if(t.length<=4)return t.join("/");return`${t.slice(0,2).join("/")}/…/${(t.at(-1)??"").slice(0,8)}`}var Y4={written:"Written",present:"Already there, left as it was"};function Q1(e){return e.files.map((t)=>({filename:t.filename,text:t.outcome==="refused"?`Not written: ${t.reason}`:Y4[t.outcome],refused:t.outcome==="refused"}))}var ph={running:{Icon:Ho,tone:"info",label:"Running"},passed:{Icon:Qa,tone:"success",label:"Passed"},done:{Icon:Qa,tone:"success",label:"Done"},failed:{Icon:Ja,tone:"danger",label:"Failed"},stopped:{Icon:Uo,tone:"neutral",label:"Stopped"},unknown:{Icon:na,tone:"warning",label:"Unconfirmed"},interrupted:{Icon:No,tone:"warning",label:"Stopped midway"},unfollowed:{Icon:zl,tone:"neutral",label:"Not followed"}},eC="Could not confirm how it ended.";function Sc({state:e}){let{Icon:t,tone:a,label:o}=ph[e];return L(T1,{label:o,children:L(t,{role:"img","aria-label":o,"data-tone":a,className:e==="running"?"panel-spin":void 0})})}var Xn=(e)=>e.engine==="interrupted"?"interrupted":e.state,jn=(e,t)=>t.state==="running"&&e.engine!=="running"?"unfollowed":t.state,mh=(e)=>ph[Xn(e)].label,hh={live:"Live",replay:"Test"},gh=(e)=>e.slice(0,8),Pl=(e)=>[`${hh[e.mode]} run`,e.caseName].filter(Boolean).join(" · "),fh={running:"running",passed:"done",done:"done",failed:"failed",stopped:"cancelled",unknown:"unknown",interrupted:"paused",unfollowed:"unknown"},Go=(e)=>e.record.phases.flatMap((t)=>t.steps),Q4=(e)=>Math.max(e.record.createdAt,...Go(e).map((t)=>t.endedAt??t.startedAt)),Vn=(e,t,a=`${t}s`)=>`${e} ${e===1?t:a}`;function J4(e){if(!e)return;return[e.searches.length&&Vn(e.searches.length,"search","searches"),e.opened.length&&Vn(e.opened.length,"page")].filter(Boolean).join(" · ")||void 0}var tC=(e)=>e.endedAt===void 0?void 0:z1(e.endedAt-e.startedAt);function aC(e){let t=Go(e).filter((o)=>o.kind==="agent"),a=(o)=>{let r=new Set(o.filter(Boolean));return r.size===1?[...r][0]:void 0};return{agent:a(t.map((o)=>o.agent)),model:a(t.map((o)=>o.model))}}function eT(e){let t=new Map;if(e.mode!=="live")return t;for(let a of Go(e)){let o=a.kind==="agent"?dh(a.agent,a.model):void 0;if(o)t.set(a.id,o)}return new Set(t.values()).size>1?t:new Map}function tT(e,t,a){let o=e.mode==="live";return[o&&t.agent!==a.agent&&t.agent,o&&t.model!==a.model&&t.model,t.usage&&vc(t.usage),J4(t.web)].filter(Boolean).join(" · ")||void 0}var aT=(e)=>["The engine that was following this step stopped.",e.mode==="live"&&"Its agent may still be running in Orca.",e.resume.possible&&"Running the remaining steps follows it again."].filter(Boolean).join(" ");function oT(e){let t=[];for(let a of e){let o=t.at(-1);if(o?.kind===a.kind)o.steps.push(a);else t.push({kind:a.kind,steps:[a]})}return t}function rT({run:e,opened:t}){let a=e.record.phases.filter((u)=>u.steps.length>0),o=Math.min(...Go(e).map((u)=>u.startedAt)),r=(u)=>({id:u.id,name:u.title,kind:u.kind==="command"?"tool":"llm",status:fh[jn(e,u)],start:u.startedAt-o,end:u.endedAt===void 0?void 0:u.endedAt-o,icon:e.mode==="live"&&u.kind==="agent"?dh(u.agent,u.model):void 0}),n=a.map((u,c)=>{let f=u.steps.map(r),d=["running","unfollowed","failed","unknown","stopped"].find((p)=>u.steps.some((h)=>jn(e,h)===p));return{id:`phase-${c}`,name:u.title,kind:"agent",status:fh[d??"done"],start:Math.min(...f.map(({start:p})=>p)),end:f.every(({end:p})=>p!==void 0)?Math.max(...f.map(({end:p})=>p??0)):void 0,children:f}}),i=e.engine==="running",l=Math.max(...n.map(({start:u,end:c})=>c??u)),s=n.map(({id:u})=>u).filter((u)=>!t.ids.includes(u));return L($o,{name:"paui-trace-waterfall",attributes:{view:"chart",metrics:"provided"},onEvent:{type:"span-toggle",handle(u){if(!(u instanceof CustomEvent))return;let{id:c,expanded:f}=u.detail??{};if(typeof c==="string")t.toggle(c,Boolean(f))}},value:{title:"Timeline",locale:"en",startedAt:o,now:i?void 0:l,costBreakdown:!1,collapsedIds:s,root:{id:e.id,name:Pl(e),kind:"agent",status:fh[Xn(e)],start:0,end:i?void 0:l,children:n}}})}var nT={running:"running",passed:"done",done:"done",failed:"failed",stopped:"stopped",unknown:"unconfirmed",interrupted:"paused",unfollowed:"unfollowed"};function iT({run:e,steps:t,shared:a,onOpenStep:o}){let r=new Map;for(let{group:l}of t)if(l!==void 0)r.set(l,(r.get(l)??0)+1);let n=(l)=>{let s=l===void 0?0:r.get(l)??0;return s>1?Vn(s,"step"):void 0},i=eT(e);return L($o,{name:"paui-step-list",attributes:{lang:"en","quiet-success":""},onEvent:{type:"paui-step-open",handle(l){if(!(l instanceof CustomEvent))return;if(typeof l.detail?.id==="string")o(l.detail.id)}},value:t.map((l)=>({id:l.id,label:l.title,state:nT[jn(e,l)],icon:i.get(l.id),description:tT(e,l,a),duration:tC(l),action:"open",group:n(l.group)}))})}var lT={running:"running",passed:"success",done:"success",failed:"error",stopped:"stopped",unknown:"unconfirmed",interrupted:"unconfirmed",unfollowed:"unconfirmed"};function sT({run:e,steps:t}){return ue("paui-tool-call-group",{theme:"host",locale:"en",label:"Commands"},t.map((a)=>ue("paui-tool-call-card",{key:a.id,theme:"host",locale:"en",tool:"exec",status:lT[jn(e,a)],duration:a.endedAt===void 0?void 0:a.endedAt-a.startedAt,error:a.failure},a.title)))}function uT({run:e}){let t=new Map;for(let a of Go(e))for(let o of new Set(a.notApplied))t.set(o,(t.get(o)??0)+1);if(t.size===0)return null;return A("p",{className:"muted",children:["Not applied ·"," ",[...t].map(([a,o])=>o>1?`${a} (${Vn(o,"step")})`:a).join(" · ")]})}var cT=(e)=>e<1048576?`${Math.ceil(e/1024)} KB`:`${(e/1048576).toFixed(1)} MB`;function oC(e){return e.engine!=="running"&&e.files.length>0?"result":"progress"}function rC({run:e,tab:t,onTab:a,onOpenFile:o,onOpenStep:r,openedPhases:n,action:i,notice:l,workspace:s,copyText:u,exportResults:c}){let f=e.record.phases.filter((b)=>b.steps.length>0),d=Go(e),p=e.engine==="running",h=(b)=>d.filter((v)=>jn(e,v)===b).length,x=[d.length===0?p&&"Waiting for the first step":p?`${h("done")} done · ${h("running")} running`:Vn(d.length,"step"),h("failed")&&`${h("failed")} failed`,h("unknown")&&`${h("unknown")} unconfirmed`].filter(Boolean).join(" · "),y=A1(d.map((b)=>b.usage)),g=Xn(e),m=aC(e);return A(He,{children:[A("div",{className:"panel-section",children:[A("p",{className:"panel-summary",role:"status",children:[L(Sc,{state:g}),L("strong",{children:mh(e)}),L("span",{children:x})]}),L("p",{className:"muted panel-summary-meta",children:[Tr(e.createdAt),gh(e.id),e.mode==="live"?"Live":"Test: recorded replies, no model",e.mode==="live"&&m.agent,e.mode==="live"&&m.model,y&&vc(y)].filter(Boolean).join(" · ")}),g==="unknown"&&L("p",{children:eC}),e.record.failure&&L("p",{role:"alert",children:e.record.failure}),i]}),L(Lc,{label:"Run views",selected:t,onSelect:a,tabs:[{id:"progress",label:"Progress"},{id:"timeline",label:"Timeline"},{id:"result",label:"Result"}]}),l,t==="result"&&e.files.length===0&&L(eo,{state:p?"collecting":void 0,title:p?"No result yet":"No result files"}),t==="result"&&A("section",{className:"panel-section","aria-label":"Where this run is kept",children:[L(xT,{directory:e.record.directory,copyText:u}),e.files.length>0&&A(He,{children:[A("div",{className:"panel-summary",children:[L("span",{className:"muted",children:"Results · Kept with the record"}),e.engine==="ended"&&c&&L("button",{type:"button",className:"panel-link",onClick:c.onExport,children:"Put into workspace"})]}),L("section",{className:"panel-list","aria-label":"Result files",children:e.files.map((b)=>("omitted"in b)?L("div",{className:"panel-row",children:A("span",{children:[L("strong",{children:b.filename}),A("span",{className:"muted",children:[" ",cT(b.size)," ·"," ",e.engine!=="ended"||!c?"Too large to preview or save here":"Too large to preview. Put into workspace to get it."]})]})},b.filename):A("button",{type:"button",className:"panel-row",onClick:()=>o(b),children:[L("span",{children:L("strong",{children:b.filename})}),L(Fo,{"aria-hidden":"true"})]},b.filename))}),c?.exported&&L(bT,{exported:c.exported})]}),s]}),t==="result"&&L(gT,{changes:e.record.workspaceChanges}),t==="result"&&A("p",{className:"muted",children:["Run ID ",e.id]}),t!=="result"&&f.length===0&&L(eo,{state:p?"collecting":void 0,title:p?"Waiting for the first step":"No steps were recorded"}),t==="timeline"&&f.length>0&&A("section",{"aria-label":"Timeline",children:[L("p",{className:"muted",children:"Select a phase to open its steps."}),L(rT,{run:e,opened:n})]}),t==="progress"&&f.length>0&&A("section",{"aria-label":"Progress",children:[L(uT,{run:e}),f.map((b,v)=>A("div",{children:[L("h3",{className:"panel-phase",children:b.title}),oT(b.steps).map((k)=>k.kind==="command"?L(sT,{run:e,steps:k.steps},k.steps[0]?.id):L(iT,{run:e,steps:k.steps,shared:m,onOpenStep:r},k.steps[0]?.id))]},`${v}-${b.title}`))]})]})}function dT({web:e,openLink:t}){let[a,o]=pe(!1),r=[...e.searches.map((n)=>({tool:"Web search",text:n,href:void 0})),...e.opened.map((n)=>({tool:"Open page",text:n,href:t?n:void 0}))];if(r.length===0)return null;return A("section",{className:"panel-section","aria-label":"Web calls",ref:(n)=>{if(!n||!t)return;let i=(l)=>{let s=l instanceof CustomEvent?l.detail?.href:void 0;if(typeof s==="string")t(s).then((u)=>o(!u))};return n.addEventListener("paui-open-link",i),()=>n.removeEventListener("paui-open-link",i)},children:[L("div",{className:"panel-label",children:L("h2",{children:"Web calls"})}),a&&L("p",{role:"alert",children:"Could not open the page."}),L("div",{className:"panel-stack",children:r.map(({tool:n,text:i,href:l},s)=>ue("paui-tool-call-card",{key:`${s}-${i}`,theme:"host",locale:"en",tool:n,status:"success",href:l},i))})]})}function nC({run:e,step:t,openLink:a}){let o=jn(e,t),r=e.mode==="live",n=aC(e),i=[["Kind",t.kind==="agent"?"Agent":"Command"],["Agent",r&&t.agent!==n.agent&&t.agent],["Model",r&&t.model!==n.model&&t.model],["Effort",t.effort],["Started",Tr(t.startedAt)],["Took",tC(t)],["Tokens",t.usage&&vc(t.usage)]].filter((l)=>Boolean(l[1]));return A(He,{children:[A("p",{className:"panel-summary",role:"status",children:[L(Sc,{state:o}),L("strong",{children:ph[o].label})]}),o==="unknown"&&L("p",{children:eC}),o==="unfollowed"&&L("p",{children:aT(e)}),t.failure&&L("p",{role:"alert",children:t.failure}),L("ul",{className:"panel-fields","aria-label":"Step facts",children:i.map(([l,s])=>A("li",{children:[L("span",{children:l}),L("small",{children:s})]},l))}),t.notApplied&&t.notApplied.length>0&&A("section",{className:"panel-section","aria-label":"Not applied",children:[L("div",{className:"panel-label",children:L("h2",{children:"Not applied"})}),L("p",{className:"muted",children:"Parts of the script's request the runner could not apply."}),L("ul",{className:"panel-steps",children:t.notApplied.map((l,s)=>L("li",{children:L("span",{children:l})},`${s}-${l}`))})]}),t.web&&L(dT,{web:t.web,openLink:a})]})}function fT({label:e}){return e.split(/\$\{([^}]*)\}/).map((a,o)=>o%2===0?a:L("span",{className:"workflow-placeholder",title:"Filled in at run time",children:a},o))}function iC({definition:e}){let t=[...e.findings].sort((o,r)=>o.severity===r.severity?o.line-r.line:o.severity==="error"?-1:1),{phases:a}=e.outline;return A("section",{"aria-label":"Flow",children:[t.length>0&&L("section",{className:"panel-section","aria-label":"Findings",children:L("ul",{className:"workflow-steps",children:t.map((o)=>{let r=o.severity==="error",n=r?Ja:ia;return L("li",{children:ue("paui-row",{"icon-label":r?"Error":"Warning"},o.message,L(n,{slot:"icon","data-tone":r?"danger":"warning"},"icon"),L("span",{slot:"description",children:o.fix},"fix"),A("span",{slot:"meta",children:["line ",o.line]},"line"))},`${o.line}:${o.column}:${o.rule}`)})})}),!e.resumable&&L("p",{className:"muted",children:"A run of this workflow cannot be continued if it stops midway, because it runs commands or fetches pages."}),a.length===0&&L(eo,{title:"No steps found",children:"The checker found no phases in this workflow."}),a.map((o)=>A("div",{className:"workflow-outline",children:[L("h3",{className:"panel-phase",children:o.title}),o.steps.length===0&&L("p",{className:"muted",children:"No agent or command calls"}),L("ul",{className:"workflow-steps",children:o.steps.map((r,n)=>{let i=[r.kind==="command"&&"command",r.parallel&&"parallel",r.repeated&&"repeated"].filter(Boolean).join(" · ");return L("li",{children:ue("paui-row",null,r.label===null?"(label set at run time)":L(fT,{label:r.label},"label"),i&&L("span",{slot:"meta",children:i},"meta"))},`${n}-${r.line}`)})})]},o.line))]})}var pT=(e)=>e.split("/").filter(Boolean).at(-1)??e,J1=8,mT=(e)=>e.split(" -> ").at(-1)??e;function lC({label:e,paths:t}){let a=t.length-J1;return A(He,{children:[L("p",{className:"muted",children:e}),A("ul",{className:"panel-steps muted","aria-label":e,children:[t.slice(0,J1).map((o)=>L("li",{children:L("span",{children:mT(o)})},o)),a>0&&L("li",{children:A("span",{children:["and ",a," more"]})})]})]})}function hT(e){if(e.state==="failed")return{text:`Could not compare this workspace: ${e.reason}`};if(e.state==="none"||e.files.length===0)return;return{text:`${Vn(e.files.length,"file")} changed in this workspace during the run`,paths:e.files.map((t)=>t.path)}}function gT({changes:e}){let t=hT(e);if(!t)return null;return L("section",{"aria-label":"Changes in this workspace",children:t.paths?L(lC,{label:t.text,paths:t.paths}):L("p",{className:"muted",children:t.text})})}var Cc=(e)=>{if(e)requestAnimationFrame(()=>e.focus())};function sC({run:e,cleanedHere:t,onClean:a}){let[o,r]=pe(!1),[n,i]=pe(!1),l=_e(void 0),s=(d)=>(p)=>{if(!p||l.current!==d)return;l.current=void 0,p.focus()},{workspace:u}=e;if(!u)return null;let c=pT(u.path);if(e.engine==="running")return L("section",{"aria-label":"Workspace",children:L("p",{className:"panel-summary",children:A("span",{className:"muted",title:u.path,children:["Agent files · ",c]})})});if(u.state==="removed")return A("section",{"aria-label":"Workspace",children:[A("p",{className:"muted",tabIndex:-1,ref:s("removed"),children:["Agent files · ",c," · Workspace removed"]}),t&&u.discarded&&L(lC,{label:"Deleted with it",paths:u.discarded.map((d)=>d.slice(3))}),t&&u.detail&&L("p",{className:"muted",children:u.detail})]});if(u.state==="gone")return L("section",{"aria-label":"Workspace",children:A("p",{className:"muted",title:u.path,children:["Agent files · ",c," · Removed outside the panel. What it held is unknown."]})});let f=e.state==="unknown"||e.engine==="interrupted";return A("section",{"aria-label":"Workspace",children:[!o&&A("p",{className:"panel-summary",children:[A("span",{className:"muted",title:u.path,children:["Agent files · ",c]}),L("button",{type:"button",className:"panel-link",ref:s("row"),onClick:()=>r(!0),children:"Clean up"})]}),o&&A($o,{name:"paui-approval-card",attributes:{variant:"inline"},value:{id:`clean-${e.id}`,title:`Delete workspace ${c}`,description:["Deletes the Orca workspace and its sessions, and the files agents wrote there.",f&&"The remaining steps of this run cannot be run.","This cannot be undone."].filter(Boolean).join(" "),risk:"high",locale:"en",busy:n},onEvent:{type:"paui-approval-decision",handle(d){if(!(d instanceof CustomEvent))return;if(d.detail?.decision!=="approve"){l.current="row",r(!1);return}i(!0),a(f).then((p)=>{l.current=p?"removed":"row",i(!1),r(!1)})}},children:[L(bt,{type:"button",size:"xs",variant:"outline",slot:"deny",ref:Cc,children:"Cancel"}),L(bt,{type:"button",size:"xs",variant:"destructive",slot:"approve",children:"Delete workspace"})]})]})}function xT({directory:e,copyText:t}){let[a,o]=pe();return A(He,{children:[A("p",{className:"panel-summary",children:[A("span",{className:"muted",title:e,children:["Record · ",Y1(e)]}),t&&L("button",{type:"button",className:"panel-link",onClick:()=>o(t(e)),children:"Copy path"}),a&&L("span",{role:"status",children:"Copied"})]}),(a===!1||!t)&&A("p",{className:"muted",role:t?"alert":void 0,children:[t&&"Could not copy. ",e]})]})}function bT({exported:e}){return A("div",{role:"status",children:[A("p",{className:"muted",children:["In this workspace · ",e.folder]}),L("ul",{className:"panel-steps muted","aria-label":"Put into workspace",children:Q1(e).map((t)=>L("li",{children:A("span",{children:[t.filename," · ",t.text]})},t.filename))})]})}function uC({run:e,busy:t,onStop:a,onResume:o}){let[r,n]=pe(!1);if(e.engine==="running")return e.stopRequested?L("p",{className:"muted",children:"Stop requested"}):L(bt,{type:"button",size:"xs",variant:"outline",disabled:t,onClick:a,children:"Stop run"});if(e.engine!=="interrupted")return null;return A(He,{children:[A("div",{className:"panel-summary",children:[A("span",{className:"muted",children:["Last progress ",Tr(Q4(e)),!e.resume.possible&&` · ${e.resume.reason??"Its remaining steps cannot be run."}`]}),e.resume.possible&&L(bt,{type:"button",size:"xs",variant:"outline",disabled:t,onClick:()=>o(!1),children:"Run remaining steps"}),e.resume.forcible&&!r&&L(bt,{type:"button",size:"xs",variant:"outline",disabled:t,onClick:()=>n(!0),children:"Resume anyway"})]}),e.resume.forcible&&r&&A($o,{name:"paui-approval-card",attributes:{variant:"inline"},value:E1(e),onEvent:{type:"paui-approval-decision",handle(i){if(!(i instanceof CustomEvent))return;if(n(!1),i.detail?.decision==="approve")o(!0)}},children:[L(bt,{type:"button",size:"xs",variant:"outline",slot:"deny",ref:Cc,children:"Cancel"}),L(bt,{type:"button",size:"xs",slot:"approve",children:"Resume anyway"})]}),e.resume.possible&&L("p",{className:"muted",children:e.mode==="live"?"Finished steps are not run again. Steps that have not started start new agents and call models.":"Finished steps are not run again. Steps that have not started are answered from recorded replies; no model is called."})]})}var vT=(e)=>e.split("/").at(-1)??e,xh=(e)=>({id:e.workflowId,name:e.name??vT(e.workflowId),description:"",location:e.workflowId,input:"undeclared",fields:[]});function pC(e){return e.replace(/(^|\/)\.odw\/workflows\//,"$1")}function mC({services:e,onSelect:t,onSelectUnlisted:a,unlistedOpen:o}){let r=Rr(e),{data:n,loading:i,refetch:l}=Bl(r,"catalog",()=>e.listWorkflows(new AbortController().signal)),s=Bl(r,rh,()=>M1(e)),u=()=>{l(),s.refetch()},c=_e(u);c.current=u,$e(()=>e.onWorkspaceChange(()=>c.current()),[e]);let f=s.data?.kind==="unlisted"?s.data.workflows:[],d=n?{kind:"loaded",catalog:n}:i?{kind:"loading"}:{kind:"failed"};return A("section",{className:"panel-section","aria-label":"Workflow list",children:[A("div",{className:"panel-label",children:[L("h2",{children:"Workflows"}),d.kind==="loaded"&&d.catalog.workspaceName&&L("span",{children:d.catalog.workspaceName})]}),d.kind==="loading"&&L(eh,{label:"Loading workflows…",rows:2}),d.kind==="failed"&&L(eo,{state:"error",title:"Could not load workflow definitions.",action:L("button",{className:"panel-link",type:"button",onClick:u,children:"Reload workflows"})}),d.kind==="loaded"&&A(He,{children:[L("div",{className:"panel-list",children:d.catalog.entries.map((p)=>A("button",{type:"button",className:"panel-row",onClick:()=>t(p),children:[A("span",{children:[L("strong",{children:p.name}),A("small",{title:p.location,children:["Workspace · ",pC(p.location)]})]}),L(Fo,{"aria-hidden":"true"})]},p.id))}),d.catalog.workspace==="unavailable"&&L(eo,{title:"No workspace selected",children:"Select a local workspace to find its workflows."}),d.catalog.workspace!=="unavailable"&&d.catalog.entries.length===0&&L(eo,{title:"No workflows yet",children:"Workflows are read from this workspace's .odw/workflows folder."}),d.catalog.workspace==="incomplete"&&L("p",{className:"muted",children:"Some workspace workflow definitions could not be listed."})]}),f.length>0&&ue("paui-disclosure",{expanded:o.expanded,ref:(p)=>{if(!p)return;let h=(x)=>{if(x instanceof CustomEvent)o.set(Boolean(x.detail?.expanded))};return p.addEventListener("paui-toggle",h),()=>p.removeEventListener("paui-toggle",h)}},A("span",{slot:"summary",className:"muted",children:["No longer in this workspace · ",f.length]},"summary"),L("div",{className:"panel-list","aria-label":"Unlisted workflows",children:f.map((p)=>A("button",{type:"button",className:"panel-row",onClick:()=>a(p),children:[A("span",{children:[L("strong",{children:xh(p).name}),A("small",{children:[p.runs.length," ",p.runs.length===1?"run":"runs"]})]}),L(Fo,{"aria-hidden":"true"})]},p.workflowId))},"list"))]})}function bh(e){return typeof e==="object"&&e!==null&&!Array.isArray(e)?{...e}:{}}function cC({id:e,control:t,value:a,onChange:o}){if(t==="boolean")return L("input",{id:e,type:"checkbox",checked:a===!0,onChange:(r)=>o(r.target.checked)});if(t==="string")return L(bc,{id:e,rows:1,value:typeof a==="string"?a:"",onChange:(r)=>o(r.target.value)});return L("input",{id:e,type:"number",step:t==="integer"?1:"any",value:typeof a==="number"?a:"",onChange:(r)=>o(r.target.value===""?void 0:Number(r.target.value))})}function LT({field:e,value:t,onChange:a}){let o=`workflow-input-${e.name}`,r=A(He,{children:[A("label",{htmlFor:o,children:[e.name,e.required&&L("small",{children:" · required"})]}),e.description&&L("small",{children:e.description})]});if(e.control==="string_list"){let n=Array.isArray(t)?t:[],i=Math.max(n.length,e.minItems??1),l=(s,u)=>a(Array.from({length:i},(c,f)=>f===s?u:typeof n[f]==="string"?n[f]:""));return A("div",{className:"question-field",children:[r,Array.from({length:i},(s,u)=>L(bc,{id:u===0?o:void 0,"aria-label":`${e.name} ${u+1}`,rows:1,value:typeof n[u]==="string"?n[u]:"",onChange:(c)=>l(u,c.target.value)},u)),A("div",{className:"panel-summary",children:[L("button",{type:"button",className:"panel-link",onClick:()=>l(i,""),children:"Add item"}),i>(e.minItems??1)&&L("button",{type:"button",className:"panel-link",onClick:()=>a(n.slice(0,i-1)),children:"Remove last"})]})]})}if(e.control==="object"){let n=bh(t);return A("fieldset",{className:"question-field",children:[A("legend",{children:[e.name,e.required&&L("small",{children:" · required"})]}),e.description&&L("small",{children:e.description}),L("div",{className:"panel-inline-fields",children:e.fields?.map((i)=>A("label",{children:[L("small",{children:i.name}),L(cC,{id:`${o}-${i.name}`,control:i.control,value:n[i.name],onChange:(l)=>a({...n,[i.name]:l})})]},i.name))})]})}return A("div",{className:"question-field",children:[r,e.control==="json"?L(bc,{id:o,rows:2,placeholder:"JSON",value:typeof t==="string"?t:"",onChange:(n)=>a(n.target.value)}):L(cC,{id:o,control:e.control,value:t,onChange:a})]})}function dC(e,t){let a=bh(t);for(let o of e)if(o.control==="json"&&a[o.name]!==void 0)a[o.name]=JSON.stringify(a[o.name],null,2);return a}var fC=(e)=>e===void 0||e===""||e===null;function yT(e,t){let a={};for(let o of e){let r=t[o.name];if(o.control==="json"&&typeof r==="string"&&r.trim())try{r=JSON.parse(r)}catch{return{error:`${o.name} is not valid JSON.`}}else if(o.control==="string_list"){let n=(Array.isArray(r)?r:[]).filter((i)=>typeof i==="string"&&i.trim());if(n.length>0&&n.length<(o.minItems??0))return{error:`${o.name} needs at least ${o.minItems} items.`};r=n.length>0?n:void 0}else if(o.control==="object"){let n=Object.entries(bh(r)).filter(([,l])=>!fC(l)),i=o.fields?.find((l)=>l.required&&n.length>0&&!n.some(([s])=>s===l.name));if(i)return{error:`${o.name}.${i.name} is required.`};r=n.length>0?Object.fromEntries(n):void 0}else if(typeof r==="string"&&!r.trim())r=void 0;if(fC(r)){if(o.required)return{error:`${o.name} is required.`};continue}a[o.name]=r}return{args:a}}function hC({entry:e,services:t,onBack:a,openLink:o,unlisted:r}){let n=Rr(t),i=Bl(n,r?null:oh(e.id),()=>nh(t,e.id)),l=P1(t,e.id),{busy:s,notice:u,exported:c}=Wr(l.subscribe,l.getSnapshot),f=i.data?.kind==="definition"?{kind:"ready",definition:i.data}:i.data?.kind==="unavailable"?{kind:"unavailable",message:i.data.message}:i.loading?{kind:"loading"}:{kind:"unavailable"},[d,p]=pe(),h=Bl(n,d?wc(d):null,()=>O1(t,e.id,d??""),{settled:ih,every:B1}),x=d?h.data??null:null,[y,g]=pe(null),[m,b]=pe(),[v,k]=pe();$e(()=>{let D=!0;return t.approvals?.read(e.id).catch(()=>{return}).then((P)=>{if(D&&P)k((ve)=>ve??P)}),()=>{D=!1}},[t,e.id]);let[I,_]=pe(),z=_e(void 0),O=(D)=>(P)=>{if(!P||z.current!==D)return;z.current=void 0,P.focus()},[B,ae]=pe(),[we,nt]=pe(),[Dt,Kt]=pe(),[Se,at]=pe("run"),[Fe,vt]=pe("progress"),[la,Dr]=pe({}),Sa=_e(null),[ql,jo]=pe(),[_c,Nl]=pe([]),Wn=_e(void 0),Vo=x?Go(x).find(({id:D})=>D===ql):void 0,Ul=y?"file":Vo?"step":x?"run":"cases";$e(()=>{let D=Wn.current;Wn.current=void 0,((Ul==="run"&&D!==void 0?Array.from(document.querySelectorAll("paui-step-list")).map((ve)=>ve.stepControl(D)).find(Boolean):void 0)??Sa.current)?.focus()},[Ul]);let st=f.kind==="ready"?f.definition.cases:void 0;$e(()=>{if(!st)return;Kt((D)=>{if(st.some(({name:P})=>P===D))return D;return Dr(dC(e.fields,st[0]?.args)),st[0]?.name})},[st,e.fields]);let Xo=B??u;function Kn(D){jo(void 0),Nl([]),vt(oC(D)),p(D.id)}function Ca(D){D.then((P)=>P&&Kn(P))}function to(D,P){let ve=D1(D,P,v);if(ve.kind==="start")Fl(D,P);else _(ve)}function Hl(D,P,ve){let Ko=P.kind==="confirm-test"?"replay":"live";if(_(void 0),!ve){z.current=Ko;return}k(D.revision),t.approvals?.remember(e.id,D.revision).catch(()=>{}),Fl(D,Ko)}function Fl(D,P){ae(void 0);let ve=yT(e.fields,la);if("error"in ve){ae(ve.error);return}Ca(l.start({revision:D.revision,mode:P,caseName:P==="replay"?Dt:void 0,args:ve.args}))}async function Er(D){nt(void 0);let P=await t.saveWorkflowFile(D).catch(()=>null);nt(P===null?"Could not save the file.":P?"File saved":"Save cancelled")}let Wo=(D,P)=>A("button",{className:"panel-link",type:"button",onClick:P,children:["← ",D]});if(x&&y)return A(He,{children:[Wo(Pl(x),()=>{g(null),nt(void 0)}),L("h1",{tabIndex:-1,ref:Sa,children:y.filename}),A("div",{className:"panel-summary",children:[L(bt,{type:"button",size:"xs",variant:"outline",onClick:()=>void Er(y),children:"Save file"}),we&&L("span",{role:"status",children:we})]}),L($o,{name:"paui-code-block",attributes:{wrap:!0,lang:"en",label:y.filename},value:y.content})]});if(x&&Vo)return A(He,{children:[Wo(Pl(x),()=>{Wn.current=Vo.id,jo(void 0)}),L("h1",{tabIndex:-1,ref:Sa,children:Vo.title}),L("section",{"aria-label":"Step",children:L(nC,{run:x,step:Vo,openLink:o})})]});if(x)return A(He,{children:[Wo(e.name,()=>{p(void 0),i.refetch()}),L("h1",{tabIndex:-1,ref:Sa,children:Pl(x)}),L("section",{className:"workflow-run","aria-label":"Run",children:L(rC,{run:x,tab:Fe,onTab:vt,onOpenFile:g,onOpenStep:jo,openedPhases:{ids:_c,toggle:(D,P)=>Nl((ve)=>[...ve.filter((Ko)=>Ko!==D),...P?[D]:[]])},action:L(uC,{run:x,busy:s,onStop:()=>void l.stop(x.id),onResume:(D)=>void l.resume(x.id,D)}),notice:u&&L("p",{role:"alert",children:u}),copyText:t.copyText,exportResults:{exported:c[x.id],onExport:()=>void l.exportResults(x.id)},workspace:L(sC,{run:x,cleanedHere:m===x.id,onClean:(D)=>l.clean(x.id,D).then((P)=>{if(P)b(P.id);return P?.workspace?.state==="removed"})})})})]});let Zl=(D)=>[`${hh[D.mode]} run`,(st?.length??0)>1&&D.caseName].filter(Boolean).join(" · "),Mr=(D)=>`${Zl(D)} ${Tr(D.createdAt)}`,$l=(r??(f.kind==="ready"?f.definition.recent:[])).map(Mr),Ic=new Set($l.filter((D,P)=>$l.indexOf(D)!==P)),Gl=(D)=>L("section",{"aria-label":"Runs",children:L("div",{className:"panel-list",children:D.map((P)=>A("button",{type:"button",className:"panel-row",disabled:s,onClick:()=>{let ve=n.snapshot(wc(P.id)).data;if(ve&&ih(ve))Kn(ve);else Ca(l.inspect(P.id))},children:[L(Sc,{state:Xn(P)}),A("span",{className:"panel-row-text",children:[L("strong",{children:[Zl(P),Ic.has(Mr(P))&&gh(P.id)].filter(Boolean).join(" · ")}),Xn(P)!=="passed"&&L("small",{children:mh(P)})]}),L("time",{dateTime:new Date(P.createdAt).toISOString(),children:Tr(P.createdAt)})]},P.id))})});if(r)return A(He,{children:[Wo("Workflows",a),L("h1",{tabIndex:-1,ref:Sa,children:e.name}),L("p",{className:"muted",children:"This workflow's file is no longer in this workspace, so it cannot be run. Its past runs are kept."}),Gl(r)]});return A(He,{children:[Wo("Workflows",a),L("h1",{tabIndex:-1,ref:Sa,children:e.name}),A("section",{className:"panel-section","aria-label":"Workflow definition",children:[A("p",{className:"muted",title:e.location,children:["Workspace · ",pC(e.location)]}),e.description&&L("p",{children:e.description}),f.kind==="loading"&&L(eh,{label:"Checking for test cases…"}),f.kind==="unavailable"&&A("p",{className:"muted",role:"status",children:[{preview_only:"Live execution is unavailable for this workflow.",undeclared:"This workflow does not declare inputs.",unreadable:"Could not read this workflow's metadata."}[e.input],f.message&&` ${f.message}`]})]}),f.kind==="ready"&&L(Lc,{label:"Workflow views",selected:Se,onSelect:at,tabs:[{id:"run",label:"Run"},{id:"history",label:"History",count:f.definition.recent.length||void 0},{id:"flow",label:"Flow",count:f.definition.findings.length||void 0}]}),f.kind!=="ready"&&e.fields.length>0&&A("section",{className:"panel-section","aria-label":"Declared inputs",children:[L("div",{className:"panel-label",children:L("h2",{children:"Inputs"})}),L("ul",{className:"panel-fields",children:e.fields.map((D)=>A("li",{children:[A("span",{children:[L("code",{children:D.name}),D.description&&L("small",{children:D.description})]}),A("small",{children:[D.type,D.required?" · required":""]})]},D.name))})]}),f.kind==="ready"&&Se==="run"&&A("form",{className:"panel-section","aria-label":"Inputs",onSubmit:(D)=>{if(D.preventDefault(),Dt&&!s&&!I)to(f.definition,"replay")},children:[A("div",{className:"panel-label",children:[L("h2",{children:"Inputs"}),f.kind==="ready"&&L("select",{"aria-label":"Test case",value:Dt,onChange:(D)=>{let P=f.definition.cases.find(({name:ve})=>ve===D.target.value);Kt(P?.name),Dr(dC(e.fields,P?.args)),ae(void 0)},children:f.definition.cases.map(({name:D})=>L("option",{children:D},D))})]}),e.fields.map((D)=>L(LT,{field:D,value:la[D.name],onChange:(P)=>Dr((ve)=>({...ve,[D.name]:P}))},D.name)),e.fields.length===0&&L("p",{className:"muted",children:"This workflow does not declare inputs."}),Xo&&L("p",{role:"alert",children:Xo}),I?A($o,{name:"paui-approval-card",value:th(I).request,onEvent:{type:"paui-approval-decision",handle(D){if(!(D instanceof CustomEvent))return;Hl(f.definition,I,D.detail?.decision==="approve")}},children:[L("p",{slot:"preview",children:th(I).note}),L(bt,{type:"button",size:"sm",variant:"outline",slot:"deny",ref:Cc,children:"Cancel"}),L(bt,{type:"button",size:"sm",slot:"approve",children:I.kind==="confirm-test"?"Run test":"Run live"})]}):A(He,{children:[L("p",{className:"muted panel-run-note",children:`${Dt?"Run test: recorded replies, no model. ":""}${f.definition.live.available?"Run live: every agent runs as an Orca worker.":f.definition.live.reason??"Live runs are unavailable."}`}),A("div",{className:"panel-summary",children:[Dt&&A(bt,{type:"submit",size:"sm",disabled:s,ref:O("replay"),children:[L(Tl,{"aria-hidden":"true"}),"Run test"]}),L(bt,{type:"button",size:"sm",variant:"outline",disabled:s||!f.definition.live.available,ref:O("live"),onClick:()=>to(f.definition,"live"),children:"Run live"})]})]})]}),f.kind==="ready"&&Se==="history"&&f.definition.recent.length===0&&L(eo,{title:"No runs yet",children:"Test runs and live runs of this workflow appear here."}),f.kind==="ready"&&Se==="history"&&f.definition.recent.length>0&&Gl(f.definition.recent),f.kind==="ready"&&Se==="flow"&&L(iC,{definition:f.definition})]})}function gC({catalog:e,openLink:t}){let[a,o]=pe(null),[r,n]=pe(!1),i=_e(null),l=_e(!0);return $e(()=>e.onWorkspaceChange(()=>{q1(e),o(null),n(!1)}),[e]),$e(()=>{if(!l.current&&!a)i.current?.focus();l.current=!1},[a]),L("main",{className:"panel-shell",children:a?L(hC,{entry:a.entry,unlisted:a.unlisted,services:e,onBack:()=>o(null),openLink:t},a.entry.id):A(He,{children:[L("h1",{className:"sr-only",tabIndex:-1,ref:i,children:"Workflows"}),L(mC,{services:e,onSelect:(s)=>o({entry:s}),onSelectUnlisted:(s)=>o({entry:xh(s),unlisted:s.runs}),unlistedOpen:{expanded:r,set:n}})]})})}var kc=document.getElementById("root");if(!kc)throw Error("The workflow panel root element is missing.");try{let e=xS(),t=Pp(kc);t.render(L(gC,{catalog:e,openLink:e.openLink})),window.addEventListener("pagehide",()=>t.unmount(),{once:!0})}catch{kc.setAttribute("role","alert"),kc.textContent="Could not open the workflow panel. Reopen it in Orca."}
