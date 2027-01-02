// site/vendor/motion.js
/* Motion 15.0.3 (https://motion.dev), MIT licence, site/vendor/LICENSE-motion.txt.
   Only animate (the small browser-animation version), spring and stagger, bundled with esbuild as the global Motion. */
var Motion=(()=>{var X=Object.defineProperty;var tt=Object.getOwnPropertyDescriptor;var ot=Object.getOwnPropertyNames;var rt=Object.prototype.hasOwnProperty;var nt=(e,t)=>{for(var o in t)X(e,o,{get:t[o],enumerable:!0})},it=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of ot(t))!rt.call(e,n)&&n!==o&&X(e,n,{get:()=>t[n],enumerable:!(r=tt(t,n))||r.enumerable});return e};var at=e=>it(X({},"__esModule",{value:!0}),e);var Et={};nt(Et,{animate:()=>be,spring:()=>ce,stagger:()=>ve});var _=class{constructor(t){this.stop=()=>{for(let r of this.animations)r.stop()};let o=new Set;for(let r of t)r&&o.add(r.grouped||r);this.animations=[...o]}get finished(){return Promise.all(this.animations.map(t=>t.finished))}getAll(t){return this.animations[0][t]}attachTimeline(t){let o=this.animations.map(r=>r.attachTimeline(t));return()=>{o.forEach((r,n)=>{r&&r(),this.animations[n].stop()})}}get time(){return this.getAll("time")}set time(t){for(let o of this.animations)o.time=t}get speed(){return this.getAll("speed")}set speed(t){for(let o of this.animations)o.speed=t}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return Ve(this.animations,"duration")}get iterationDuration(){return Ve(this.animations,"iterationDuration")}play(){for(let t of this.animations)t.play()}pause(){for(let t of this.animations)t.pause()}cancel(){for(let t of this.animations)t.cancel()}complete(){for(let t of this.animations)t.complete()}};function Ve(e,t){let o=0;for(let r=0;r<e.length;r++){let n=e[r][t];n!==null&&n>o&&(o=n)}return o}var R=class extends _{then(t,o){return this.finished.finally(t).then(()=>{})}};var ee=(e,t,o)=>o>t?t:o<e?e:o;var te={};function oe(e){let t;return()=>(t===void 0&&(t=e()),t)}var I=e=>e;var b=e=>e*1e3,V=e=>e/1e3;var re=(e,t,o)=>e*(3*(1-e)*((1-e)*t+e*o)+e*e);function D(e,t,o,r){return e===t&&o===r?I:n=>{let i=0,s=1,m=n;for(let c=0;;c++){m>=i&&m<=s||(m=(i+s)/2);let a=re(m,e,o)-n;if(a*a<1e-28||c===40)break;a>0?s=m:i=m,m-=a*1e-7/(re(m+1e-7,e,o)-n-a)}return re(m,t,r)}}var W=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2;var z=e=>t=>1-e(1-t);var ne=D(.33,1.53,.69,.99),F=z(ne),Me=W(F);var Ee=e=>e>=1?1:(e*=2)<1?.5*F(e):.5*(2-Math.pow(2,-10*(e-1)));var K=e=>1-Math.sin(Math.acos(e)),De=z(K),Ae=W(K);var Ie=D(.42,0,1,1),Pe=D(0,0,.58,1),Be=D(.42,0,.58,1);var C=e=>Array.isArray(e)&&typeof e[0]=="number";var st={linear:I,easeIn:Ie,easeInOut:Be,easeOut:Pe,circIn:K,circInOut:Ae,circOut:De,backIn:F,backInOut:Me,backOut:ne,anticipate:Ee},mt=e=>typeof e=="string",ie=e=>{if(C(e)){let[t,o,r,n]=e;return D(t,o,r,n)}else if(mt(e))return st[e];return e};var N={delta:0,timestamp:0,isProcessing:!1};var j;function pt(){j=void 0}var ae={now:()=>(j===void 0&&ae.set(N.isProcessing||te.useManualTiming?N.timestamp:performance.now()),j),set:e=>{j=e,queueMicrotask(pt)}};var q=e=>e.startsWith("--");function Oe(e,t,o){q(t)?e.style.setProperty(t,o):e.style[t]=o}var we=(e,t,o)=>e.animate(t,o);function Ne(e,{repeat:t,repeatType:o="loop"},r,n=1){let i,s,m=0;for(let u=0;u<e.length;u++){let f=e[u];f!==null&&(m++||(i=f),s=f)}let a=n<0||t&&o!=="loop"&&t%2===1?0:m-1;return!a||r===void 0?a?s:i:r}var $=(e,t,o=10)=>{let r="",n=Math.max(Math.round(t/o),2);for(let i=0;i<n;i++)r+=Math.round(e(i/(n-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`};function H(e,t=50,o=2e4,r){let n=0,i=e.next(n);for(r==null||r.push(i.value);!i.done&&n<o;)n+=t,i=e.next(n),r==null||r.push(i.value);return n>=o?1/0:n}function Re(e,t=100,o){let{keyframes:r,velocity:n}=e,i=r&&r[r.length-1]-r[0],s=o({...e,velocity:n&&i?n*t/i:n,keyframes:[0,t]}),m=Math.min(H(s),2e4);return{type:"keyframes",ease:c=>s.next(m*c).value/t,duration:V(m)}}var Fe=100,Ce=10,lt=1,ft=800,Le=.3,ct=.3,ut=.01,dt=2,xt=.005,gt=.5,ht=.01,yt=10,Ge=.05,_e=e=>e<0?1/Math.max(1+e,Ge):Math.max(1-e,Ge);function We(e,t){if(!(e>1))return 1;let o=Math.sqrt(e*e-1),r=e-o,n=e+o,i=2*o*Math.exp(-t)*(1+t);return ze(s=>n*Math.exp(-r*s)-r*Math.exp(-n*s)-i,s=>Math.exp(-n*s)-Math.exp(-r*s),t)/t}function le(e,t){return e*Math.sqrt(1-t*t)}var St=12;function ze(e,t,o){let r=o;for(let n=1;n<St;n++)r=r-e(r)/t(r);return r}var me=.001;function Tt({duration:e=ft,bounce:t=Le}){let o,r,n=_e(t);e=ee(ht,yt,V(e)),n<1?(o=a=>{let u=a*n,f=u*e,x=le(a,n),g=Math.exp(-f);return me-u/x*g},r=a=>{let f=a*n*e,x=n*n*a*a*e,g=Math.exp(-f),h=le(a*a,n);return(-o(a)+me>0?-1:1)*-x*g/h}):(o=a=>{let u=Math.exp(-a*e),f=a*e+1;return-me+u*f},r=a=>{let u=Math.exp(-a*e),f=-a*(e*e);return u*f});let i=5/e,s=ze(o,r,i),m=s*We(n,s*e),c=m*m;return{stiffness:c,damping:n*2*Math.sqrt(c),duration:b(e)}}var fe=(e,t)=>(t?e>=0:e>0)&&e<1/0;function pe(e,t){if(fe(e,t))return e}function Ke(e){var i;let t=pe(e.stiffness),o=pe(e.damping,!0),r=pe(e.mass),n={...e,stiffness:t!=null?t:Fe,damping:o!=null?o:Ce,mass:r!=null?r:lt,isResolvedFromDuration:!1,isTimeDefined:((i=t!=null?t:o)!=null?i:r)===void 0&&(e.duration!==void 0||e.bounce!==void 0)};if(n.isTimeDefined){if(e.visualDuration){let s=_e(e.bounce||0),m=2*Math.PI/(e.visualDuration*1.2)*We(s,2*Math.PI/1.2);n.stiffness=m*m,n.damping=2*s*Math.sqrt(n.stiffness)}else Object.assign(n,Tt(n)),n.isResolvedFromDuration=!0;(!fe(n.stiffness)||!fe(n.damping,!0))&&(n.stiffness=Fe,n.damping=Ce)}return n}function ke(e=ct,t=Le){let o=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:t}:e,r=o.keyframes[0],n=o.keyframes[o.keyframes.length-1],i={done:!1,value:r},{stiffness:s,damping:m,mass:c,duration:a,isResolvedFromDuration:u,isTimeDefined:f}=Ke(o),x=l=>u?0:-V(l),g=m/(2*Math.sqrt(s*c)),h=V(Math.sqrt(s/c)),y=g*h,d={target:n,delta:n-r,velocity:x(o.velocity)||0,restSpeed:0,restDelta:0},k=()=>{let l=Math.abs(d.delta)<5;d.restSpeed=o.restSpeed||(l?ut:dt),d.restDelta=o.restDelta||(l?xt:gt)};k();let B,S,E;if(g<1){let l=le(h,g),p={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};E=()=>{p.A=(d.velocity+y*d.delta)/l,p.sinC=y*p.A+d.delta*l,p.cosC=y*d.delta-p.A*l};let M=T=>{T!==p.t&&(p.t=T,p.env=Math.exp(-y*T),p.sin=Math.sin(l*T),p.cos=Math.cos(l*T))};B=T=>(M(T),d.target-p.env*(p.A*p.sin+d.delta*p.cos)),S=T=>(M(T),p.env*(p.sinC*p.sin+p.cosC*p.cos))}else if(g===1){let l={C:0};E=()=>{l.C=d.velocity+h*d.delta},B=p=>d.target-Math.exp(-h*p)*(d.delta+l.C*p),S=p=>Math.exp(-h*p)*(h*l.C*p-d.velocity)}else{let l=h*Math.sqrt(g*g-1),p=y-l,M=y+l,T=l<1||f?1/0:300/l,L=(v,Q)=>Math.exp(Q>T?(y-v)*T-y*Q:-v*Q),w={S:0,F:0};E=()=>{let v=(d.velocity+y*d.delta)/l;w.S=(d.delta+v)/2,w.F=(d.delta-v)/2},B=v=>d.target-w.S*L(p,v)-w.F*L(M,v),S=v=>p*w.S*L(p,v)+M*w.F*L(M,v)}E();let O=u&&a||null,A={calculatedDuration:O,retarget:(l,p)=>{d.target=l[l.length-1],d.delta=d.target-l[0],d.velocity=x(p),o.restSpeed&&o.restDelta||k(),A.calculatedDuration=O,i.done=!1,E()},velocity:l=>b(S(l)),next:l=>{let p=B(l);if(u)i.done=l>=a;else{let M=b(S(l));i.done=Math.abs(M)<=d.restSpeed&&Math.abs(d.target-p)<=d.restDelta}return i.value=i.done?d.target:p,i},toString:()=>{let l=Math.min(H(A),2e4),p=$(M=>A.next(l*M).value,l,30);return l+"ms "+p}};return A}var ce=Object.assign(ke,{applyToOptions:e=>{let t=Re(e,100,ke);return e.ease=t.ease,e.duration=b(t.duration),e.type="keyframes",e}});function vt(e,t){return{kind:e,animation:t,timestamp:ae.now(),frameTimestamp:N.timestamp,frameIsProcessing:N.isProcessing}}function je(e,t,o){let r=globalThis.__MOTION_INSPECT__;if(r)try{r({...vt("animation-start",e),options:o?{...t,...o}:t})}catch{}}var U=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(t=>{this._resolve=t}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){var t;this.isResolved=!0,(t=this._resolve)==null||t.call(this)}then(t,o){return this.finished.then(t,o)}};var qe={};function Y(e,t){let o=oe(e);return()=>{var r;return(r=qe[t])!=null?r:o()}}var $e=Y(()=>window.ScrollTimeline!==void 0,"scrollTimeline");function ue(e){var t;for(let o=1;o<e.length;o++)(t=e[o])!=null||(e[o]=e[o-1])}var P=([e,t,o,r])=>`cubic-bezier(${e}, ${t}, ${o}, ${r})`;var de={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:P([0,.65,.55,1]),circOut:P([.55,0,1,.45]),backIn:P([.31,.01,.66,-.59]),backOut:P([.33,1.53,.69,.99])};var Z=Y(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");function xe(e,t){if(e)return typeof e=="function"?Z()?$(e,t):"ease-out":C(e)?P(e):Array.isArray(e)?e.map(o=>xe(o,t)||de.easeOut):de[e]}function He(e,t,o,{delay:r=0,duration:n=300,repeat:i=0,repeatType:s,ease:m="easeOut",times:c}={},a){let u={[t]:o};c&&(u.offset=c);let f=xe(m,n);Array.isArray(f)&&(u.easing=f);let x={delay:r,duration:n,easing:Array.isArray(f)?"linear":f,fill:"both",iterations:i+1,direction:s==="reverse"?"alternate":"normal"};return a&&(x.pseudoElement=a),we(e,u,x)}function Ue(e){return typeof e=="function"&&"applyToOptions"in e}function Ye({type:e,...t}){var o,r;return Ue(e)&&Z()?e.applyToOptions(t):((o=t.duration)!=null||(t.duration=300),(r=t.ease)!=null||(t.ease="easeOut"),t)}var G=class extends U{constructor(t){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!t)return;let{element:o,name:r,keyframes:n,pseudoElement:i,allowFlatten:s=!1,finalKeyframe:m,onComplete:c}=t;this.isPseudoElement=!!i,this.allowFlatten=s,this.options=t;let a=Ye(t);this.animation=He(o,r,n,a,i),a.autoplay===!1&&this.animation.pause(),this.animation.onfinish=this.onFinish=()=>{var u;if(this.animation.onfinish=null,this.finishedTime=this.time,!i){let f=Ne(n,this.options,m,this.speed);(u=this.updateMotionValue)==null||u.call(this,f),Oe(o,r,f),this.animation.cancel()}c==null||c(),this.notifyFinished()},je(this,t,a)}play(){this.isStopped||(this.manualStartTime=null,this.animation.onfinish=this.onFinish,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var t,o;this.isStopped||(this.animation.onfinish=this.onFinish),(o=(t=this.animation).finish)==null||o.call(t)}cancel(){this.animation.onfinish=null;try{this.animation.cancel()}catch{}}stop(){this.isStopped||(this.isStopped=!0,!(this.state==="idle"||this.finishedTime!==null)&&(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel()))}commitStyles(){var o,r,n;let t=(o=this.options)==null?void 0:o.element;!this.isPseudoElement&&(t!=null&&t.isConnected)&&((n=(r=this.animation).commitStyles)==null||n.call(r))}get duration(){var o,r;let t=((r=(o=this.animation.effect)==null?void 0:o.getComputedTiming)==null?void 0:r.call(o).duration)||0;return V(Number(t))}get iterationDuration(){let{delay:t=0}=this.options||{};return this.duration+V(t)}get time(){return V(Number(this.animation.currentTime)||0)}set time(t){let o=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=b(t),o&&(this.animation.pause(),this.updateFinished())}get speed(){return this.animation.playbackRate}set speed(t){t<0&&(this.finishedTime=null),this.animation.playbackRate=t}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){var t;return(t=this.manualStartTime)!=null?t:Number(this.animation.startTime)}set startTime(t){this.manualStartTime=this.animation.startTime=t}attachTimeline({timeline:t,onAttach:o,observe:r}){var n;return this.allowFlatten&&((n=this.animation.effect)==null||n.updateTiming({easing:"linear"})),this.animation.onfinish=this.onFinish=null,t&&$e()?(this.animation.timeline=t,o==null||o(this.animation),I):r(this)}};var Ze=new WeakMap,ge=(e,t="")=>`${e}:${t}`;function he(e){let t=Ze.get(e);return t||(t=new Map,Ze.set(e,t)),t}function Je(e,t){if(e!=null&&e.inherit&&t){let{inherit:o,...r}=e;return{...t,...r}}return e}function ye(e,t){var r,n;let o=(n=(r=e==null?void 0:e[t])!=null?r:e==null?void 0:e.default)!=null?n:e;return o!==e?Je(o,e):o}var Qe=new Set(["borderWidth","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","borderRadius","borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius","width","maxWidth","height","maxHeight","top","right","bottom","left","inset","insetBlock","insetBlockStart","insetBlockEnd","insetInline","insetInlineStart","insetInlineEnd","padding","paddingTop","paddingRight","paddingBottom","paddingLeft","paddingBlock","paddingBlockStart","paddingBlockEnd","paddingInline","paddingInlineStart","paddingInlineEnd","margin","marginTop","marginRight","marginBottom","marginLeft","marginBlock","marginBlockStart","marginBlockEnd","marginInline","marginInlineStart","marginInlineEnd","fontSize","backgroundPositionX","backgroundPositionY"]);function Se(e,t){for(let o=0;o<e.length;o++)typeof e[o]=="number"&&Qe.has(t)&&(e[o]=e[o]+"px")}var Xe={};function Te(e,t,o){var r,n;if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e=="string"){let i=t?t.current:((r=Xe.current)==null?void 0:r.root)||document,s=(n=o==null?void 0:o[e])!=null?n:i.querySelectorAll(e);return s?Array.from(s):[]}return Array.from(e).filter(i=>i!=null)}function J(e,t){let o=window.getComputedStyle(e);return q(t)?o.getPropertyValue(t):o[t]}function ve(e=.1,{startDelay:t=0,from:o=0,ease:r,grid:n}={}){let i={};return(s,m)=>{let c=i[m];if(!c){let[f,x]=n||[1/0,1],g=Math.min(f,m)-1,h=Math.max(x,Math.ceil(m/f))-1,y=typeof o=="number",d=o==="first"?0:o==="last"?1:.5,k=y?o%f:g*d,B=y?Math.floor(o/f):h*d;c=i[m]=[];for(let S=0;S<m;S++){let E=S%f,O=Math.floor(S/f),A=Math.min(E,g-E),l=Math.min(O,h-O);if(o==="random"){let p=Math.random()*(S+1)|0;c[S]=c[p],c[p]=S}else c[S]=o==="edges"?Math.min(g?A:l,h?l:A):Math.hypot(E-k,O-B)}c.push(n?Math.max(...c):m)}let a=e*c[s],u=e*c[m];return r&&u&&(a=ie(r)(a/u)*u),t+a}}function et(e,t,o,r){let n=[];return bt(n,e,t,o,r),Vt(n)}function bt(e,t,o,r,n){if(t==null)return;let i=Te(t,n),s=i.length;for(let m=0;m<s;m++){let c=i[m],a={...r};typeof a.delay=="function"&&(a.delay=a.delay(m,s));for(let u in o){let f=o[u];Array.isArray(f)||(f=[f]);let x={...ye(a,u)};x.duration&&(x.duration=b(x.duration)),x.delay&&(x.delay=b(x.delay));let g=he(c),h=ge(u,x.pseudoElement||""),y=g.get(h);y&&y.stop(),e.push({map:g,key:h,unresolvedKeyframes:f,options:{...x,element:c,name:u,allowFlatten:!a.type&&!a.ease}})}}}function Vt(e){for(let o=0;o<e.length;o++){let{unresolvedKeyframes:r,options:n}=e[o],{element:i,name:s,pseudoElement:m}=n;!m&&r[0]===null&&(r[0]=J(i,s)),ue(r),Se(r,s),!m&&r.length<2&&r.unshift(J(i,s)),n.keyframes=r}let t=[];for(let o=0;o<e.length;o++){let{map:r,key:n,options:i}=e[o],s=new G(i);r.set(n,s),s.finished.finally(()=>r.delete(n)),t.push(s)}return t}var Mt=e=>{function t(o,r,n){return new R(et(o,r,n,e))}return t},be=Mt();return at(Et);})();

;
// site/feel.js
/* Corkboard's feel: the springy movements the games share, built on Motion (site/vendor/motion.js).
   Each one does nothing when Motion is missing or the visitor asks for reduced motion, so the games work the same without it. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};
const M = () => window.Motion;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const live = () => !!M() && !calm();
const tidy = (el, ...props) => () => props.forEach(p => el.style.removeProperty(p));
const feel = site.feel = {live};

// Cards slide from where they were (before: key -> rect) to where they are now, on a spring.
// how.tilt twists each card a little in flight, like paper; how.stagger delays each card after the last.
feel.glide = (before, els, key, how = {}) => {
  if (!live()) return false;
  const m = M();
  let n = 0;
  els.forEach(el => {
    const b = before.get(key(el));
    if (!b) return;
    const a = el.getBoundingClientRect(), dx = b.left - a.left, dy = b.top - a.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    const tilt = how.tilt ? (n % 2 ? 1 : -1) * (1.5 + Math.random() * 3.5) : 0;
    m.animate(el, {transform: [`translate(${dx}px,${dy}px) rotate(${tilt.toFixed(1)}deg)`, 'none']},
      {type: m.spring, bounce: how.bounce == null ? .2 : how.bounce, duration: how.duration || .55, delay: how.stagger ? n * how.stagger : 0})
      .then(tidy(el, 'transform'), () => {});
    n++;
  });
  return true;
};

// A solved group lands: its four black tiles have just come together, so the bar fills the gaps between them, its name and
// words come up into it, and the board (stage) takes the weight. Paper only flies at the end.
feel.land = (band, stage) => {
  if (!band || !live()) return;
  const m = M();
  band.classList.remove('rh-fresh', 'kn-fresh', 'gk-fresh');
  m.animate(band, {transform: ['scale(.965)', 'none']}, {type: m.spring, bounce: .5, duration: .5}).then(tidy(band, 'transform'), () => {});
  [...band.children].forEach((el, k) => {
    m.animate(el, {transform: ['translateY(16px)', 'none'], opacity: [0, 1]}, {type: m.spring, bounce: .3, duration: .45, delay: .04 + k * .07}).then(tidy(el, 'transform', 'opacity'), () => {});
  });
  if (stage) stage.animate([{transform: 'none'}, {transform: 'translateY(4px)'}, {transform: 'translateY(-1px)'}, {transform: 'none'}], {duration: 240, easing: 'ease-out'});
};

// Squares of paper thrown out from x, y (in the viewport) and falling away: the end of a game.
// o.n pieces, spread over o.w by o.h at the start; o.speed [lowest, highest] in px a second; o.size scales them;
// o.fan is how wide they spread, in radians around straight up. Returns the layer, so a skip can take it away early;
// null when motion is off.
feel.burst = (x, y, o = {}) => {
  if (calm()) return null;
  const n = o.n || 40, [v0, v1] = o.speed || [560, 1120], size = o.size || 1, life = o.life || 1.15, gr = o.gravity || 2100;
  const cols = o.cols || ['var(--yellow)', 'var(--orange)', 'var(--blue)', 'var(--pink)'];
  const layer = document.createElement('div');
  layer.className = 'fx-bits';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < n; i++) {
    const el = document.createElement('i'), side = (12 + Math.random() * 12) * size;
    el.className = 'fx-bit';
    el.style.background = cols[i % cols.length];
    el.style.width = side.toFixed(1) + 'px';
    el.style.height = (side * (i % 3 ? 1 : .36)).toFixed(1) + 'px';
    el.style.left = (x + (Math.random() - .5) * (o.w || 0)).toFixed(1) + 'px';
    el.style.top = (y + (Math.random() - .5) * (o.h || 0)).toFixed(1) + 'px';
    layer.appendChild(el);
    const a = -Math.PI / 2 + (Math.random() - .5) * (o.fan || 2.6), v = v0 + Math.random() * (v1 - v0), k = 1.9;
    const T = life + Math.random() * life * .5, vx = Math.cos(a) * v, vy = Math.sin(a) * v;
    const spin = (Math.random() < .5 ? -1 : 1) * (200 + Math.random() * 500), frames = [];
    for (let f = 0; f <= 18; f++) {
      const t = T * f / 18, e = (1 - Math.exp(-k * t)) / k;
      const dx = vx * e, dy = gr * t / k + (vy - gr / k) * e;
      frames.push({transform: `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) rotate(${(spin * t / T).toFixed(0)}deg)`, opacity: t > T * .8 ? Math.max(0, 1 - (t - T * .8) / (T * .2)) : 1});
    }
    el.animate(frames, {duration: T * 1000, easing: 'linear', fill: 'forwards'});
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), (life * 1.5 + .3) * 1000);
  return layer;
};

// The result card fills in after a win: the title pops and each row of squares springs in, one after another.
feel.tally = (title, rows) => {
  if (!live()) return;
  const m = M();
  if (title) m.animate(title, {transform: ['scale(.6)', 'none'], opacity: [0, 1]}, {type: m.spring, bounce: .5, duration: .5, delay: .08}).then(tidy(title, 'transform', 'opacity'), () => {});
  rows.forEach((row, r) => [...row.children].forEach((sq, c) =>
    m.animate(sq, {transform: ['scale(0)', 'none']}, {type: m.spring, bounce: .5, duration: .4, delay: .2 + r * .07 + c * .02}).then(tidy(sq, 'transform'), () => {})));
};

// A mistake: one of the dots jumps and falls away; done() runs when it has gone.
feel.drop = (dot, done) => {
  if (!live()) { done(); return; }
  M().animate(dot, {transform: ['none', 'translateY(-12px) scale(1.25)', 'translate(10px,32px) scale(.6)'], opacity: [1, 1, 0]}, {duration: .65, ease: [.3, .1, .6, 1]})
    .then(() => { done(); tidy(dot, 'transform', 'opacity')(); }, done);
};
})();

;
// site/icons.js
/* The few signs Corkboard needs, drawn as heavy as its type. Corkboard.icon('next') returns the <svg>; it is loaded before
   the games so their templates can use it. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};
const PATHS = {prev: 'm15.5 4-8 8 8 8', next: 'm8.5 4 8 8-8 8', down: 'm4 8.5 8 8 8-8', close: 'm5 5 14 14M19 5 5 19'};
site.icon = name => PATHS[name] ? `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PATHS[name]}"/></svg>` : '';
})();

;
// site/press.js
/* Corkboard's touch: what pressing feels like, a light buzz on Android phones, and sounds.
   Every button, link and card gets the class "down" while it is held, and for at least a moment after a quick tap,
   so the press always shows (the styles say what down looks like). Corkboard.cue('pick') plays the buzz and the sound
   for a moment in a game. Each part does nothing where it is switched off or the device can't do it.
   The switches live in the footer: sound and vibration are on until a visitor turns them off (vibration only where a phone can buzz).
   iPhones can't vibrate for a website at all; the one thing they allow is the tick of a native switch, so there
   every card and button carries an invisible switch that the visitor's own tap flips (see Ticks below).
   In the iPhone app none of that is needed: the app brings site.native.buzz(kind, o), which has the phone do it. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};

const KEYS = {sound: ['corkboard-sound', true], buzz: ['corkboard-buzz', true]};
const pref = name => { const [key, def] = KEYS[name]; try { const v = localStorage.getItem(key); return v === null ? def : v === '1'; } catch (e) { return def; } };
// Every choice is kept, so a later change of default never overrides what a visitor picked.
const setPref = (name, on) => { const [key] = KEYS[name]; try { localStorage.setItem(key, on ? '1' : '0'); } catch (e) {} };

// Pressing. iPhones only show :active when the page listens for touches, so listen.
const PRESS = 'button,a[href],[role=button]';
const KEYCAP = '.btn,.rh-btn,.kn-btn,.gk-btn,.rh-chip,.kn-chip,.gk-chip,.menu .pill,.block,.set,.d-now';
const HOLD = 90;   // ms: the shortest a press shows, so a quick tap still reads as one
let down = null, since = 0, pend = null, timer = 0;
const release = el => el.classList.remove('down');
function press(el) {
  if (pend) { clearTimeout(timer); release(pend); pend = null; }
  if (down && down !== el) release(down);
  down = el;
  since = performance.now();
  el.classList.add('down');
}
function up() {
  if (!down) return;
  const el = down, left = HOLD - (performance.now() - since);
  down = null;
  if (left <= 0) { release(el); return; }
  pend = el;
  timer = setTimeout(() => { release(el); if (pend === el) pend = null; }, left);
}
const pressable = el => el && !el.disabled && el.getAttribute('aria-disabled') !== 'true';
document.addEventListener('touchstart', () => {}, {passive: true});
document.addEventListener('pointerdown', e => {
  if (e.button !== 0 || !e.isPrimary) return;
  const el = e.target.closest && e.target.closest(PRESS);
  if (!pressable(el)) return;
  press(el);
  if (el.matches(KEYCAP)) { if (e.pointerType !== 'mouse') buzz('press'); play('press'); }
}, {capture: true, passive: true});
['pointerup', 'pointercancel', 'dragstart'].forEach(t => document.addEventListener(t, up, {capture: true, passive: true}));
document.addEventListener('pointerout', e => { if (down && !down.contains(e.relatedTarget)) up(); }, {capture: true, passive: true});
document.addEventListener('keydown', e => {
  if (e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return;
  const el = document.activeElement;
  if (!el || !el.matches || !el.matches(PRESS) || !pressable(el) || (e.key === ' ' && el.matches('a'))) return;
  press(el);
}, true);
document.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') up(); }, true);
addEventListener('blur', up);

// Vibration, on phones that can do it (Android).
const coarse = matchMedia('(pointer: coarse)');
const vibrates = () => typeof navigator.vibrate === 'function' && coarse.matches;
// Every solved group lands with a thump, a little heavier each time, and two ticks after it. When a puzzle is solved the
// groups tick in turn, the words come down with a heavy thud and a little trill, and the result card ticks once per row
// as it fills.
const BUZZ = {press: 7, pick: 10, unpick: 6, wrong: 80,
  solve: o => [20 + 4 * Math.min(4, Math.max(1, o.n || 1)), 70, 14, 60, 14],
  roll: [10, 100, 10, 100, 10, 100, 10],
  stamp: [55, 90, 14, 60, 14, 60, 30],
  tally: o => [0, 200, ...Array.from({length: Math.min(8, o.n || 4) * 2 - 1}, (_, i) => i % 2 ? 62 : 8)]};   // waits for the rows to start
const native = site.native && site.native.buzz;
function buzz(kind, o = {}) {
  if (native) { if (!document.hidden && pref('buzz')) native(kind, o); return; }
  const p = typeof BUZZ[kind] === 'function' ? BUZZ[kind](o) : BUZZ[kind];
  if (!vibrates() || document.hidden || !pref('buzz') || !p) return;
  try { navigator.vibrate(p); } catch (e) {}
}

// Ticks, on iPhones. Flipping an <input type=checkbox switch> plays the system tick, and since iOS 26.5 only when the
// visitor's own tap flips it, never a click from script. So each card and button gets an invisible label wired to a
// hidden switch, laid over the whole button: the tap lands on the label, the switch flips and the phone ticks, and the
// tap still reaches the button as usual. The switch's own click goes no further, so nothing happens twice.
// One light tick per tap is all an iPhone gives a web page: no double tick for a solved group, no long one for a mistake.
// iPads have no tick to give, and announce themselves as Macs, so they are left alone. Links don't get one either.
const iphone = !native && /iPhone|iPod/.test(navigator.userAgent) && navigator.maxTouchPoints > 0;
const canBuzz = () => !!native || vibrates() || iphone;
// Only type=button: a label inside a submit button would take over the tap, and the form would not send.
const TICK = 'button[type=button]:is(.rh-card,.kn-card,.gk-card,.btn,.rh-btn,.kn-btn,.gk-btn,.rh-chip,.kn-chip,.gk-chip),.theme button[type=button]';
function ticks() {
  if (!iphone) return;
  if (!pref('buzz')) { document.querySelectorAll('.tick').forEach(t => t.remove()); return; }
  document.querySelectorAll(TICK).forEach(el => {
    if (el.querySelector(':scope > .tick')) return;
    const t = document.createElement('label');
    t.className = 'tick';
    t.setAttribute('aria-hidden', 'true');
    t.innerHTML = '<input type="checkbox" switch tabindex="-1">';
    el.append(t);
  });
}
if (iphone) {
  document.addEventListener('click', e => { if (e.target.matches && e.target.matches('.tick > input')) e.stopPropagation(); }, true);
  new MutationObserver(recs => { if (recs.some(r => r.addedNodes.length || r.removedNodes.length)) ticks(); })
    .observe(document.documentElement, {childList: true, subtree: true});
}

// Sound, made on the spot with Web Audio, so there are no sound files to load.
let ac = null, out = null, noise = null;
const strings = new Map();
function engine() {
  if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac.state === 'closed' ? null : ac; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}   // mix with music, and stay quiet when an iPhone is on silent
  try { ac = new AC({latencyHint: 'interactive'}); } catch (e) { return null; }
  const soft = ac.createWaveShaper(), curve = new Float32Array(1025);   // rounds off the rare moment when sounds pile up, and leaves quiet ones alone
  for (let i = 0; i < curve.length; i++) curve[i] = Math.tanh(i / 512 - 1);
  soft.curve = curve;
  soft.oversample = '2x';
  out = ac.createGain();
  out.gain.value = .7;
  out.connect(soft);
  soft.connect(ac.destination);
  noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  if (ac.state === 'suspended') ac.resume().catch(() => {});
  return ac;
}
// A gain that swells to peak and dies away, feeding the output.
function env(t, peak, attack, decay, into = out) {
  const g = ac.createGain();
  g.gain.setValueAtTime(.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(.0001, t + attack + decay);
  g.connect(into);
  return g;
}
function tone(t, {type = 'sine', f, to, glide, peak, attack = .002, decay}) {
  const o = ac.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + (glide || decay));
  o.connect(env(t, peak, attack, decay));
  o.start(t);
  o.stop(t + attack + decay + .05);
}
function hiss(t, {f, to, q = 1, kind = 'bandpass', peak, attack = .002, decay}) {
  const s = ac.createBufferSource(), flt = ac.createBiquadFilter();
  s.buffer = noise;
  flt.type = kind;
  flt.Q.value = q;
  flt.frequency.setValueAtTime(f, t);
  if (to) flt.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
  s.connect(flt);
  flt.connect(env(t, peak, attack, decay));
  s.start(t, Math.random() * .6);
  s.stop(t + attack + decay + .05);
}
// A plucked string (Karplus-Strong), kept once made. damp below 1 mutes it.
function string(f, damp = .9985) {
  const key = `${Math.round(f)}/${damp}`;
  if (strings.has(key)) return strings.get(key);
  const sr = ac.sampleRate, b = ac.createBuffer(1, Math.round(sr * 1.4), sr), d = b.getChannelData(0);
  const n = Math.max(2, Math.round(sr / f - .5));
  let last = 0, peak = 0;
  for (let i = 0; i < n; i++) { last = last * .45 + (Math.random() * 2 - 1) * .55; d[i] = last; }
  for (let i = n; i < d.length; i++) d[i] = damp * .5 * (d[i - n] + d[i - n - 1 < 0 ? 0 : i - n - 1]);
  for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i]));
  if (peak) for (let i = 0; i < d.length; i++) d[i] /= peak;
  strings.set(key, b);
  return b;
}
function pluck(t, f, peak = .32, damp) {
  const s = ac.createBufferSource(), soft = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = string(f, damp);
  soft.type = 'lowpass';
  soft.frequency.value = 3200;
  g.gain.setValueAtTime(peak, t);
  g.gain.setTargetAtTime(.0001, t + .5, .25);
  s.connect(soft);
  soft.connect(g);
  g.connect(out);
  s.start(t);
  s.stop(t + 1.4);
}
const G = [392, 493.88, 587.33, 783.99];   // G B D G: each group found rings a little higher
const pin = (t, lift = 1, peak = .34) => {   // a tile going down: a short woody knock with a tick on top
  tone(t, {type: 'triangle', f: 560 * lift, to: 280 * lift, glide: .04, peak, decay: .08});
  tone(t, {f: 300 * lift, to: 150 * lift, glide: .04, peak: peak * .6, decay: .07});
  hiss(t, {f: 3400, q: 1.2, peak: peak * .7, decay: .012});
};
const rustle = (t, span, grains, peak) => {   // paper: short bursts of filtered noise
  for (let i = 0; i < grains; i++) hiss(t + Math.random() * span, {f: 2200 + Math.random() * 3200, q: .7 + Math.random() * .8, peak: peak * (.4 + Math.random() * .6), decay: .02 + Math.random() * .035});
};
const strum = (t, notes, peak) => notes.forEach((f, k) => pluck(t + k * .028, f, peak));
const SOUNDS = {
  press: t => { hiss(t, {f: 3000, q: .8, peak: .22, decay: .01}); tone(t, {type: 'triangle', f: 1400, to: 900, peak: .08, decay: .02}); },
  pick: (t, o) => pin(t, [1, 1.122, 1.26, 1.335][Math.min(3, Math.max(0, (o.n || 1) - 1))] * (.98 + Math.random() * .04)),
  unpick: t => { tone(t, {type: 'triangle', f: 600, to: 900, glide: .03, peak: .2, decay: .045}); hiss(t, {f: 4500, q: 1.4, peak: .14, decay: .008}); },
  clear: (t, o) => { for (let k = 0; k < Math.min(4, o.n || 1); k++) SOUNDS.unpick(t + k * .045); },
  shuffle: t => { hiss(t, {f: 900, to: 3000, q: .6, peak: .2, attack: .06, decay: .22}); rustle(t, .3, 11, .32); },
  solve: (t, o) => {   // a string plucked, a brighter note on top, and two knocks after it
    const f = G[Math.min(3, Math.max(0, (o.n || 1) - 1))];
    pluck(t, f, .4);
    pluck(t + .03, f * 2, .13);
    pin(t + .1, 1.3, .24);
    pin(t + .18, 1.4, .2);
  },
  roll: t => { for (let k = 0; k < 4; k++) pin(t + k * .11, 1.15 + k * .1, .2); },   // each group hops in turn
  tally: (t, o) => { for (let k = 0; k < Math.min(8, o.n || 4); k++) tone(t + .2 + k * .07, {type: 'triangle', f: 1500 + k * 140, to: 1350 + k * 126, peak: .14, decay: .04}); },
  reveal: t => pluck(t, 196, .3, .992),
  wrong: t => {
    [[0, 1, .38], [.12, .86, .3]].forEach(([at, low, peak]) => {   // two wooden knocks, the second lower: no
      tone(t + at, {f: 640 * low, to: 560 * low, peak: peak * .7, decay: .06});
      tone(t + at, {type: 'triangle', f: 300 * low, to: 170 * low, peak, decay: .1});
      hiss(t + at, {f: 1000 * low, q: 1.5, peak: peak * .8, decay: .02});
    });
    tone(t + .56, {type: 'triangle', f: 2600, to: 2350, peak: .08, decay: .05});   // the dot hits the floor
    tone(t + .69, {type: 'triangle', f: 2500, to: 2300, peak: .04, decay: .04});
  },
  stamp: t => {
    hiss(t, {f: 1800, kind: 'lowpass', peak: .7, attack: .001, decay: .08});   // the words come down
    tone(t, {f: 125, to: 46, glide: .18, peak: .9, decay: .3});
    tone(t, {type: 'triangle', f: 220, to: 110, glide: .1, peak: .35, decay: .15});
    strum(t + .07, [196, 293.66, 392, 493.88, 587.33], .2);
    rustle(t + .12, .8, 16, .1);
  }
};
function play(kind, o = {}) {
  if (!SOUNDS[kind] || document.hidden || !pref('sound') || !engine()) return;
  try { SOUNDS[kind](ac.currentTime + .005, o); } catch (e) {}
}

// A moment in a game: pick, unpick, clear, shuffle, solve, reveal, wrong, roll, stamp or tally.
// o.n says which tile or group it was, or how many rows the result card has.
site.cue = (kind, o = {}) => { buzz(kind, o); play(kind, o); };

// The footer switches: sound for everyone, vibration only where a phone can buzz.
const NAMES = {sound: 'Sound', buzz: 'Vibration'};
function paint() {
  const which = (canBuzz() ? ['sound', 'buzz'] : ['sound']).join(' ');
  document.querySelectorAll('[data-senses]').forEach(box => {
    if (box.dataset.has !== which) {
      box.innerHTML = which.split(' ').map(n => `<button type="button" data-sense="${n}"></button>`).join('');
      box.dataset.has = which;
    }
    box.querySelectorAll('[data-sense]').forEach(b => {
      const n = b.dataset.sense, on = pref(n);
      b.setAttribute('aria-pressed', String(on));
      b.textContent = `${NAMES[n]} ${on ? 'on' : 'off'}`;
    });
  });
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-sense]');
  if (!b) return;
  const n = b.dataset.sense, on = !pref(n);
  setPref(n, on);
  paint();
  if (n === 'buzz') ticks();
  if (on && n === 'sound') play('pick', {n: 1});
  if (on && n === 'buzz') buzz('solve');
});
addEventListener('storage', e => { if (e.key === KEYS.sound[0] || e.key === KEYS.buzz[0]) { paint(); ticks(); } });
coarse.addEventListener && coarse.addEventListener('change', paint);
const start = () => { paint(); ticks(); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
site.senses = {paint, on: pref};
})();

;
// site/names.js
/* The names of the games, which are drawings (tools/make_names.py puts them in the home page) and join in.
   Hoodwink's eye follows the pointer or your last tap, and winks when you get one wrong. Knot turns a notch with every
   group and comes undone when you win. A needle pulls thread through Thread the Needle as your own thread grows, and
   Running Stitch gets sewn, a quarter of its letters for each group.
   Corkboard.names.title(id) is the drawing for a game's own page; names.show(box, id, how it's going) moves it. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const NAME = {'red-herring': 'Hoodwink', knot: 'Knot', 'thread-the-needle': 'Thread the Needle', 'running-stitch': 'Running Stitch'};
const names = site.names = {};

// A copy of the home page's drawing. Its clip paths get ids of their own.
names.title = id => {
  const nm = document.querySelector(`#home [data-game="${id}"] .nm`);
  if (!nm) return NAME[id] || '';
  return `<span class="sr">${NAME[id]}</span><span class="${nm.className.replace(/ (wink|wide|loose|run)\b/g, '')}" aria-hidden="true">${nm.innerHTML.replace(/\bnm(\d)/g, 'pl$1')}</span>`;
};

// Eyes ------------------------------------------------------------------------------------------
let at = null, raf = 0;
function look() {
  raf = 0;
  if (!at) return;
  document.querySelectorAll('.nm .open').forEach(eye => {
    const white = eye.querySelector('.white'), svg = eye.ownerSVGElement, r = svg.getBoundingClientRect();
    if (!r.width || r.bottom < -200 || r.top > innerHeight + 200) return;
    const unit = r.height / svg.viewBox.baseVal.height, cx = r.left + white.cx.baseVal.value * unit, cy = r.top + (white.cy.baseVal.value - svg.viewBox.baseVal.y) * unit;
    const dx = at.x - cx, dy = at.y - cy, d = Math.hypot(dx, dy) || 1, far = Math.min(1, d / (r.height * .9));
    eye.style.setProperty('--px', (dx / d * far * white.rx.baseVal.value * .36).toFixed(2));
    eye.style.setProperty('--py', (dy / d * far * white.ry.baseVal.value * .5).toFixed(2));
  });
}
const see = e => { at = {x: e.clientX, y: e.clientY}; if (!raf && !calm()) raf = requestAnimationFrame(look); };
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') see(e); }, {passive: true});
addEventListener('pointerdown', see, {passive: true});
function wink(nm, ms = 520) {
  if (!nm || calm()) return;
  nm.classList.add('wink');
  setTimeout(() => { if (nm.dataset.end !== 'lost') nm.classList.remove('wink'); }, ms);
}

// Thread ----------------------------------------------------------------------------------------
// f is how much of the thread is through, from 0 to 1. The needle sits at its end.
function pull(nm, f) {
  const runs = [...nm.querySelectorAll('.run')], needles = [...nm.querySelectorAll('.needle')];
  if (!runs.length) return;
  const long = runs.map(p => p.getTotalLength()), all = long[0] + long[1], to = f * all;
  nm.dataset.f = f;
  runs.forEach((p, k) => {
    const d = Math.max(0, Math.min(long[k], to - (k ? long[0] : 0)));
    p.style.strokeDasharray = d > .5 ? `${d} ${long[k] + 20}` : `0 ${long[k] + 20}`;
    p.style.opacity = d > .5 ? '' : '0';
    const here = k ? to > long[0] : to <= long[0], n = needles[k];
    n.classList.toggle('off', !here);
    if (!here) return;
    const b = p.getPointAtLength(d), a = p.getPointAtLength(Math.max(0, d - 4)), turn = d > 1 ? Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI : -8;
    n.setAttribute('transform', `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${turn.toFixed(1)}) translate(-3 0)`);
  });
}
const pulling = new WeakMap();
function pullTo(nm, f, ms = 620, from = +(nm.dataset.f || 0)) {
  cancelAnimationFrame(pulling.get(nm));
  if (calm() || !ms || Math.abs(f - from) < .001) { pull(nm, f); return; }
  const t0 = performance.now();
  const step = t => {
    const q = Math.min(1, Math.max(0, (t - t0) / ms)), e = 1 - Math.pow(1 - q, 3);
    pull(nm, from + (f - from) * e);
    if (q < 1 && nm.isConnected) pulling.set(nm, requestAnimationFrame(step));
  };
  pull(nm, from);
  pulling.set(nm, requestAnimationFrame(step));
}

// How a game is going: {part: 0 to 1, groups found, mistakes, status: 'play', 'won' or 'lost'}. Safe to call as often as
// you like; only a change moves anything. The first call for a drawing just sets it.
names.show = (box, id, {part = 0, found = 0, mistakes = 0, status = 'play'}) => {
  const nm = box && box.querySelector('.nm');
  if (!nm) return;
  const was = nm._was, now = `${part} ${found} ${mistakes} ${status}`;
  if (was && was.now === now) return;
  const slipped = was && status === 'play' && mistakes > was.mistakes;
  nm._was = {now, mistakes};
  nm.dataset.end = status;
  if (id === 'red-herring') {
    nm.classList.toggle('wide', status === 'won');
    nm.classList.toggle('wink', status === 'lost');
    if (slipped) wink(nm, 800);
  } else if (id === 'knot') {
    nm.style.setProperty('--turn', found);
    nm.classList.toggle('loose', status === 'won');
  } else if (id === 'thread-the-needle') pullTo(nm, part, was ? 620 : 0);
  else if (id === 'running-stitch') {
    const sew = [...nm.querySelectorAll('.sew')], n = Math.round(sew.length * found / 4);
    sew.forEach((g, k) => {
      const off = k >= n;
      if (g.classList.contains('off') === off) return;
      g.style.transitionDelay = was && !off ? `${(k % 4) * 90}ms` : '';
      g.classList.toggle('off', off);
    });
  }
};

// The home page: each name does its trick once as you arrive, and again under the mouse.
const TRICK = {
  'red-herring': nm => wink(nm, 260),
  knot: nm => nm.style.setProperty('--turn', (+nm.style.getPropertyValue('--turn') || 0) + 1),
  'thread-the-needle': nm => pullTo(nm, 1, 1100, 0),
  'running-stitch': nm => { nm.classList.add('run'); setTimeout(() => { if (!nm.matches('.block:hover .nm')) nm.classList.remove('run'); }, 1200); }
};
names.home = root => {
  root.querySelectorAll('.block').forEach((b, k) => {
    const nm = b.querySelector('.nm'), trick = () => { if (!calm()) TRICK[b.dataset.game](nm); };
    if (b.dataset.game === 'thread-the-needle') pull(nm, 1);
    setTimeout(() => { if (b.offsetParent) trick(); }, 500 + k * 170);
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') trick(); });
    b.addEventListener('pointerleave', () => nm.classList.remove('run'));
  });
};
})();

;
// games/red-herring.js
/* Hoodwink: sort sixteen words into four groups of four. It was called Red Herring until December 2026 and kept that ID.
   Registers itself on window.Corkboard.games; the site calls mount(root, opts) and gets back {go, state, destroy}. */
(() => {
'use strict';
const P = [
  [['Weather','RAIN SNOW SLEET FOG'],['Citrus fruits','ORANGE GRAPEFRUIT TANGERINE KUMQUAT'],['___ bean','BROAD RUNNER BAKED JELLY'],['___stone','HAIL LIME KIDNEY CORNER']],
  [['Freshwater fish','TROUT PIKE CARP PERCH'],['Film genres','THRILLER WESTERN HORROR MYSTERY'],['Look over quickly','SKIM SCAN BROWSE GLANCE'],['Hidden countries','SCUBA PIRANHA PERUSE ROMANCE']],
  [['Dairy products','MILK CHEESE CREAM YOGHURT'],['Mythical creatures','UNICORN GRIFFIN PHOENIX HYDRA'],['Chinese zodiac animals','RAT OX PIG ROOSTER'],['___fly','BUTTER DRAGON HORSE FIRE']],
  [['Question words','WHO WHAT WHERE WHEN'],['Meals','BRUNCH LUNCH SUPPER DINNER'],['Female animals','SOW MARE HEN VIXEN'],['Sound like letters','WHY TEA EWE BEE']],
  [['Spices','CINNAMON NUTMEG CLOVE SAFFRON'],['Leafy greens','KALE LETTUCE SPINACH CHARD'],['Flooring','TILE PARQUET LINOLEUM LAMINATE'],['Starts with a vehicle','CABBAGE VANILLA CARPET TRAMPOLINE']],
  [['Capital cities','OSLO CAIRO ATHENS ROME'],['Dances','WALTZ SALSA RUMBA POLKA'],['Shakespeare title roles','HAMLET OTHELLO MACBETH LEAR'],['NATO alphabet','FOXTROT ROMEO LIMA KILO']],
  [['Shellfish','OYSTER CLAM SCALLOP COCKLE'],['Rubbish','LITTER TRASH GARBAGE REFUSE'],['Conceited','SMUG ARROGANT BOASTFUL COCKY'],['Sound like body parts','MUSSEL WASTE VAIN NAVAL']],
  [['Units of length','INCH YARD FURLONG METRE'],['Kinds of sugar','CASTER ICING DEMERARA BROWN'],['Tacky','GAUDY KITSCH CHEESY TAWDRY'],['Fruit anagrams','MILE LUMP CHEAP LEMON']],
  [['Spirits','RUM VODKA BRANDY TEQUILA'],['Fireside kit','TONGS BELLOWS GRATE SHOVEL'],['Virtues','FAITH HOPE CHARITY PRUDENCE'],['Card games','POKER PATIENCE GIN SNAP']],
  [['Currencies','YEN RAND PESO RUPEE'],['Past tenses','SANG DRANK SWAM RANG'],['In addition','ALSO BESIDES LIKEWISE MOREOVER'],['Sound like numbers','WON TOO FOR ATE']],
  [['Stoppers','BUNG PLUG CAP LID'],['Bowling terms','STRIKE SPARE GUTTER FRAME'],['Take a ___','NAP HINT BOW SEAT'],['European cities','SPLIT CORK BATH NICE']],
  [['Snakes','COBRA VIPER MAMBA ADDER'],['Gemstones','EMERALD SAPPHIRE TOPAZ OPAL'],['SI units','NEWTON JOULE KELVIN HERTZ'],['Programming languages','PYTHON RUBY PASCAL JAVA']],
  [['Drinking vessels','MUG GLASS BEAKER TUMBLER'],['Sea fish','COD HADDOCK PLAICE HALIBUT'],['Punctuation','COMMA COLON HYPHEN APOSTROPHE'],['___board','CUP SKATE DASH KEY']],
  [['Parts of a rose','PETAL STEM BUD HIP'],['Newspaper titles','TIMES POST MIRROR GUARDIAN'],['Bears','GRIZZLY POLAR SLOTH SUN'],['Starts with a god','THORN PANDA HERALD MARSHAL']],
  [['Furniture','DESK SOFA STOOL BENCH'],['Exercises','SQUAT PLANK BURPEE CRUNCH'],['Baby gear','COT PRAM BIB RATTLE'],['Body part plus a letter','CHAIR LUNGE CRIB SNAIL']],
  [['Units of weight','POUND OUNCE GRAM TONNE'],['How often','ALWAYS SELDOM RARELY NEVER'],['Teeth','INCISOR MOLAR FANG TUSK'],['Hidden numbers','CANINE OFTEN STONE FREIGHT']],
  [['Brass instruments','TRUMPET TUBA TROMBONE CORNET'],['Nordic nationalities','DANISH SWEDISH FINNISH NORWEGIAN'],['Breakfast','CEREAL PORRIDGE MUESLI CROISSANT'],['French ___','HORN TOAST POLISH PRESS']],
  [['Fight','SPAR BRAWL WRESTLE SCRAP'],['Yearn','LONG ACHE HANKER ITCH'],['Smarten up','TIDY NEATEN GROOM PREEN'],['Trees','PINE SPRUCE BOX PLANE']],
  [['Garments','TUNIC ROBE SARI KIMONO'],['Soothing rubs','SALVE LOTION OINTMENT GEL'],['Teachers','MENTOR COACH LECTURER PROFESSOR'],['Animal anagrams','TOGA BALM TUTOR SNEAK']],
  [['Crack ___','JOKE WHIP SMILE CODE'],['Set ___','TABLE ALARM SAIL RECORD'],['Keep ___','SECRET DIARY SCORE PROMISE'],['Break ___','NEWS BANK SPELL SWEAT']],
  [['Things you fly','KITE FLAG DRONE GLIDER'],['Birds','ROBIN STARLING CRANE PLOVER'],['Quick','SWIFT RAPID BRISK NIMBLE'],['___craft','AIR SPACE HOVER WITCH']],
  [['Dog breeds','BEAGLE POODLE SETTER BOXER'],['Sportspeople','SKIER JOCKEY ROWER GOLFER'],['Hints','TIP CLUE NUDGE POINTER'],['Hidden fish','SOLEMN FORTUNATE DARLING ARRAY']],
  [['Chemical elements','NICKEL NEON ARGON KRYPTON'],['Ducks','MALLARD EIDER WIGEON TEAL'],['Shades of blue','AZURE CERULEAN COBALT SKY'],['___ seal','WAX ELEPHANT HARP NAVY']],
  [['Grand ___','PIANO CANYON SLAM PRIX'],['Things with keys','LOCK TYPEWRITER LAPTOP FLUTE'],['Things with scales','FISH PANGOLIN CROCODILE MAP'],['Things you draw','CURTAINS BLOOD SWORD BREATH']],
  [['British rivers','THAMES TRENT SEVERN TWEED'],['Fabrics','DENIM VELVET SATIN SILK'],['Wedding anniversaries','PAPER CRYSTAL PEARL DIAMOND'],['Cut ___','DEAL CORNERS TEETH CLASS']],
  [['Board games','CHESS LUDO DRAUGHTS BACKGAMMON'],['Danger','PERIL HAZARD MENACE RISK'],['Leave','EXIT DEPART QUIT GO'],['Hidden insects','PANTRY MOTHER BEETROOT LICENCE']],
  [['Footwear','CLOG SANDAL SLIPPER MOCCASIN'],['Hats','BERET FEDORA TRILBY BONNET'],['Car parts','BUMPER WING EXHAUST BOOT'],['On a cricket field','BATTER FIELDER UMPIRE BOWLER']],
  [['Seeds','POPPY SUNFLOWER PUMPKIN CARAWAY'],['Tempo markings','ADAGIO LARGO ANDANTE ALLEGRO'],['Magic words','ABRACADABRA ALAKAZAM PRESTO SESAME'],['Hidden trees','CLOAK HELMET FIRST SPINE']],
  [['Breads','BAGEL BAGUETTE NAAN BRIOCHE'],['Laze about','LOUNGE IDLE LOLL LOAF'],['___nut','DOUGH COCO PEA HAZEL'],['Head, in slang','NOODLE BEAN NOGGIN NUT']],
  [['Mystery words','ALIBI MOTIVE CULPRIT SLEUTH'],['Catch sight of','SPOT GLIMPSE OBSERVE WITNESS'],['Mistrust','DOUBT QUESTION DISTRUST SUSPECT'],['Sound like vegetables','LEAK BEAT MAZE CARAT']],
  [['Boats','YACHT FERRY CANOE DINGHY'],['Pull','TOW HAUL YANK TUG'],['Push','SHOVE JOSTLE ELBOW BARGE'],['Eye___','SHADOW LINER LASH SIGHT']],
  [['Greek letters','ALPHA SIGMA OMEGA LAMBDA'],['Landforms','FJORD MESA PLATEAU DELTA'],['A tiny amount','JOT SHRED TRACE IOTA'],['___ ray','STING MANTA DEATH GAMMA']],
  [['Keyboard keys','TAB ENTER DELETE INSERT'],['Run away','BOLT SCARPER ABSCOND ESCAPE'],['Work period','STINT TURN SESSION SHIFT'],['Power','COMMAND AUTHORITY SWAY CONTROL']],
  [['Kitchen appliances','OVEN TOASTER FRIDGE BLENDER'],['Parties','GALA SOIREE RAVE MIXER'],['___ gown','NIGHT DRESSING WEDDING BALL'],['___ drum','EAR SNARE BASS KETTLE']],
  [['Zodiac signs','ARIES VIRGO PISCES SCORPIO'],['Greek gods','HERMES ATHENA HADES POSEIDON'],['Space programmes','VOSTOK GEMINI APOLLO ARTEMIS'],['Hidden metals','MARIGOLD DESTINY MISLEAD IRONIC']],
  [['Cooking methods','BAKE BOIL BRAISE SIMMER'],['Steal','PINCH NICK SWIPE POACH'],['Criticise harshly','SLATE KNOCK PAN ROAST'],['Question closely','QUIZ PROBE INTERROGATE GRILL']],
  [['In a wallet','CASH RECEIPT PHOTO COUPON'],['Penalties','FINE FORFEIT SANCTION TICKET'],['Walk heavily','STOMP TRUDGE PLOD STAMP'],['Ends with an animal','DRAPE KITCHEN SCOWL DIAGRAM']],
  [['Tennis terms','DEUCE VOLLEY SERVE LET'],['Fondness','AFFECTION PASSION DEVOTION LOVE'],['Demonstrations','MARCH PROTEST VIGIL RALLY'],['Experts','WHIZZ MAESTRO VIRTUOSO ACE']],
  [['Rulers','TSAR SULTAN EMPEROR PHARAOH'],['Chess pieces','ROOK BISHOP PAWN QUEEN'],['Things with teeth','COMB SAW ZIP COG'],['Silent K','KNIFE KNEE KNACK KNIGHT']],
  [['Flowers','TULIP DAISY ORCHID ROSE'],['Fish','ANCHOVY SPRAT PILCHARD MULLET'],['___house','GREEN WARE FARM LIGHT'],['Red ___','TAPE ALERT HANDED HERRING']]
].map(p => p.map(([n, w]) => [n, w.split(' ')]));

const EMO = ['🟨', '🟦', '🟧', '🟪'];
const KEY = 'red-herring-v1';
// Before it was Red Herring, this game was Common Thread: carry over progress saved under that name's key.
try { const old = localStorage.getItem('common-thread-v1'); if (old !== null && localStorage.getItem(KEY) === null) localStorage.setItem(KEY, old); } catch (e) {}
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICON = (name, alt = '') => (window.Corkboard && window.Corkboard.icon && window.Corkboard.icon(name)) || alt;
const gOf = (i, w) => P[i].findIndex(gr => gr[1].includes(w));
const rng = seed => { let s = seed % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const shuffle = (a, r = Math.random) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function fresh(i, random) {
  const words = P[i].flatMap(gr => gr[1]);
  let order, n = 0;
  do { order = shuffle(words.slice(), random ? Math.random : rng(7919 * (i + 1) + n)); n++; }
  while (n < 40 && [0, 1, 2, 3].some(r => new Set(order.slice(r * 4, r * 4 + 4).map(w => gOf(i, w))).size === 1));
  return {order, solved: [], mistakes: 0, guesses: [], wrong: [], status: 'play'};
}
function valid(x, i) {
  if (!x || !Array.isArray(x.order) || !Array.isArray(x.solved) || !Array.isArray(x.guesses) || !Array.isArray(x.wrong)) return false;
  if (!Number.isInteger(x.mistakes) || !['play', 'won', 'lost'].includes(x.status)) return false;
  const seen = x.order.concat(...x.solved.map(k => P[i][k] ? P[i][k][1] : ['?']));
  return seen.length === 16 && P[i].flatMap(gr => gr[1]).every(w => seen.includes(w));
}
function readStore(saved) {
  let s = saved && typeof saved === 'object' && saved.games ? saved : null;
  if (!s) { try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; } }
  if (!s || typeof s !== 'object' || !s.games || typeof s.games !== 'object') return {current: 0, games: {}};
  return {current: Number.isInteger(s.current) ? s.current : 0, games: s.games};
}

const title = () => { const n = (window.Corkboard || {}).names; return n ? n.title('red-herring') : 'Hoodwink'; };   // the name, as a drawing
const template = () => `
<div class="rh">
  <div class="rh-wrap">
    <header class="rh-top">
      <div class="rh-title"><h1>${title()}</h1></div>
      <nav class="rh-nav" aria-label="Cases">
        <button class="rh-chip" data-act="prev" type="button" aria-label="Previous case">${ICON('prev', '‹')}</button>
        <button class="rh-chip" data-act="files" type="button">No. 1 ${ICON('down', '▾')}</button>
        <button class="rh-chip" data-act="next" type="button" aria-label="Next case">${ICON('next', '›')}</button>
      </nav>
      <button class="rh-chip rh-help" data-act="help" type="button">Rules</button>
    </header>
    <p class="rh-lede" data-ref="lede">Sort the cards into four groups of four.</p>
    <div class="rh-stage">
      <div class="rh-toast" data-ref="toast" role="status" aria-live="polite"></div>
      <div class="rh-board" data-ref="board" role="group" aria-label="Puzzle board"></div>
      <div class="rh-stamp" data-ref="stamp" aria-hidden="true" hidden><div><b>Case closed</b><small data-ref="stampNo">No. 1</small></div></div>
    </div>
    <div class="rh-deck">
    <div class="rh-mist">Mistakes left <span class="rh-sr" data-ref="mleft">4</span><span class="rh-pins" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>
    <div class="rh-ctrl" data-ref="play">
      <button class="rh-btn" data-act="shuffle" type="button">Shuffle</button>
      <button class="rh-btn" data-act="deselect" type="button" disabled>Deselect all</button>
      <button class="rh-btn rh-go" data-act="submit" type="button" disabled>Submit</button>
    </div>
    <div class="rh-ctrl" data-ref="after" hidden>
      <button class="rh-btn rh-go" data-act="result" type="button">See result</button>
      <button class="rh-btn" data-act="again" type="button">Play again</button>
      <button class="rh-btn" data-act="next" type="button">Next case</button>
    </div>
    </div>
  </div>

  <dialog class="rh-dialog" data-ref="how" aria-labelledby="rh-howT">
    <div class="rh-sheet">
      <button class="rh-x" data-act="close" type="button" aria-label="Close">${ICON('close', '×')}</button>
      <h2 id="rh-howT">How to play</h2>
      <p>Sort the sixteen cards into four groups of four. Each group has something in common, and Hoodwink does its best to hide which is which.</p>
      <ul>
        <li>Tap four cards, then press <b>Submit</b>. If they belong together, they turn black and move to the top.</li>
        <li>Four mistakes and you’ve been hoodwinked. <b>One away</b> means three of your four belong together.</li>
        <li>Some links are plain, like garden birds. Others are sneakier, like hidden words, sound-alikes, anagrams, or words that go in front of another word. Every puzzle also plants a few cards that seem to fit two groups. They’re there to lead you astray, and only one way of sorting them works.</li>
      </ul>
      <div class="rh-ex rh-l1"><b>Garden birds</b><span>Robin, wren, finch, crow</span></div>
      <div class="rh-ex rh-l4"><b>___cake</b><span>Pan, cheese, fish, sponge</span></div>
      <div class="rh-scale" aria-hidden="true"><i class="rh-l1"></i><i class="rh-l2"></i><i class="rh-l3"></i><i class="rh-l4"></i></div>
      <div class="rh-scale-t"><span>Plain</span><span>Devious</span></div>
      <p class="rh-small">There are ${P.length} cases. Your progress is saved ${site.native ? site.native.here : 'in this browser'}${window.Corkboard && window.Corkboard.cloud ? ', and in your account if you sign in' : ''}.</p>
    </div>
  </dialog>

  <dialog class="rh-dialog" data-ref="result" aria-labelledby="rh-rT">
    <div class="rh-sheet">
      <button class="rh-x" data-act="close" type="button" aria-label="Close">${ICON('close', '×')}</button>
      <h2 id="rh-rT" data-ref="rTitle">Case closed</h2>
      <p data-ref="rText"></p>
      <div class="rh-rows" data-ref="rows" role="img" aria-label="Your guesses, one row per guess"></div>
      <div class="rh-ctrl">
        <button class="rh-btn rh-go" data-act="copy" type="button">Copy result</button>
        <button class="rh-btn" data-act="next-close" type="button">Next case</button>
      </div>
      <textarea class="rh-copybox" data-ref="copyBox" rows="6" readonly hidden aria-label="Result to copy"></textarea>
      <p class="rh-again"><button class="rh-link" data-act="again-close" type="button">Play this case again</button></p>
    </div>
  </dialog>

  <dialog class="rh-dialog" data-ref="files" aria-labelledby="rh-fT">
    <div class="rh-sheet">
      <button class="rh-x" data-act="close" type="button" aria-label="Close">${ICON('close', '×')}</button>
      <h2 id="rh-fT">Case files</h2>
      <p data-ref="tally"></p>
      <div class="rh-files" data-ref="fileGrid"></div>
      <p class="rh-key"><span><i class="won"></i>solved</span><span><i class="lost"></i>not solved</span><span><i class="prog"></i>started</span></p>
    </div>
  </dialog>
</div>`;

function mount(root, opts = {}) {
  // opts.daily, when set, plays a daily case checked on the server: {number, load(), guess(words), lede(state), note(state), boardHref, saveKey},
  // and name for a puzzle that isn't a daily but works like one
  const daily = opts.daily || null;
  root.innerHTML = template();
  const ref = n => root.querySelector(`[data-ref="${n}"]`), act = n => root.querySelector(`[data-act="${n}"]`);
  const board = ref('board'), toastEl = ref('toast'), pins = [...root.querySelectorAll('.rh-pins i')];
  const stage = root.querySelector('.rh-stage'), stampEl = ref('stamp');
  const howD = ref('how'), resD = ref('result'), filesD = ref('files');
  const ctx = document.createElement('canvas').getContext('2d');
  const wait = ms => new Promise(r => setTimeout(r, reduced() ? 0 : ms));
  let store = daily ? null : readStore(opts.saved), cur = 0, g = null, sel = [], busy = false, alive = true, tt = 0, raf = 0, party = null;
  const F = (window.Corkboard || {}).feel || null;   // springy movements, when Motion loaded
  let armT = 0;
  const cue = (kind, o) => { const c = (window.Corkboard || {}).cue; if (c) c(kind, o); };   // the buzz and the sound for a moment (site/press.js)
  let pinsShown = null;   // mistakes left on show; null after a new case starts, so its dots appear without falling
  let D = null;   // the groups on the board: P[cur] in practice; in a daily case, each group arrives from the server once it is found
  // Today's daily is "Hoodwink of the day"; an older one keeps its number.
  const dayName = daily ? (daily.name || (daily.today ? 'Hoodwink of the day' : `Daily No. ${daily.number}`)) : '';
  const label = () => daily ? dayName : `Case ${cur + 1}`;
  const stampSay = () => `${label()}, ${g.mistakes ? `${g.mistakes} mistake${g.mistakes > 1 ? 's' : ''}` : 'no mistakes'}`;
  if (daily) {
    root.querySelector('.rh-nav').outerHTML = `<nav class="rh-nav" aria-label="Daily case"><a class="rh-chip rh-daychip" href="#daily">${dayName}</a></nav>`;
    ref('after').innerHTML = `<button class="rh-btn rh-go" data-act="result" type="button">See result</button><a class="rh-btn" href="${daily.boardHref}">Leaderboard</a><a class="rh-btn" href="#daily">All dailies</a>`;
    act('next-close').outerHTML = `<a class="rh-btn" href="${daily.boardHref}">Leaderboard</a>`;
    root.querySelector('.rh-again').hidden = true;
    ref('lede').hidden = true;   // until the case arrives: an older daily gets a line, today's gets none
    howD.querySelector('.rh-small').textContent = 'There’s a new daily case every day at midnight.';
    ref('rText').insertAdjacentHTML('afterend', '<p class="rh-note" data-ref="rNote" hidden></p>');
  }

  function game(i) {
    let x = store.games[i + 1];
    if (!valid(x, i)) x = store.games[i + 1] = fresh(i);
    if (x.status === 'lost' && x.solved.length < 4) { x.solved.push(...[0, 1, 2, 3].filter(k => !x.solved.includes(k))); x.order = []; }
    return x;
  }
  function dailySaves() { try { const s = JSON.parse(localStorage.getItem('corkboard-daily-v1')); return s && typeof s === 'object' ? s : {}; } catch (e) { return {}; } }
  function save() {
    if (!daily) {
      try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
      if (opts.onSave) opts.onSave(store);
      return;
    }
    if (!g) return;
    const all = dailySaves();
    delete all[daily.saveKey];
    all[daily.saveKey] = {order: g.order};
    const keys = Object.keys(all);
    keys.slice(0, Math.max(0, keys.length - 14)).forEach(k => delete all[k]);
    try { localStorage.setItem('corkboard-daily-v1', JSON.stringify(all)); } catch (e) {}
  }

  function fit() {
    const cards = board.querySelectorAll('.rh-card');
    if (!cards.length) return;
    const cs = getComputedStyle(cards[0]), base = parseFloat(cs.fontSize), room = cards[0].clientWidth - 10;
    if (!(room > 0)) return;
    ctx.font = `400 ${base}px ${cs.fontFamily}`;
    cards.forEach(c => {
      const s = c.firstElementChild, t = s.textContent;
      const w = ctx.measureText(t).width + t.length * base * 0.01;
      s.style.fontSize = w > room ? Math.max(10, Math.floor(base * room / w * 10) / 10) + 'px' : '';
    });
  }
  function bandHTML(k, isNew) {
    const [name, words] = D[k];
    return `<div class="rh-band rh-l${k + 1}${isNew ? ' rh-fresh' : ''}" role="group" aria-label="${name}: ${words.join(', ')}"><b>${name}</b><span>${words.join(', ')}</span></div>`;
  }
  function render(newBand = -1) {
    if (!g) return;
    board.innerHTML = g.solved.map(k => bandHTML(k, k === newBand)).join('') +
      g.order.map(w => `<button type="button" class="rh-card" data-w="${w}" aria-pressed="${sel.includes(w)}"><span>${w}</span></button>`).join('');
    if (newBand > -1 && F) F.land(board.querySelector('.rh-fresh'), stage);
    fit();
    meta();
  }
  function meta() {
    const done = !!g && g.status !== 'play', left = 4 - (g ? g.mistakes : 0);
    if (!party && g) {
      stampEl.hidden = g.status !== 'won';
      stampEl.classList.toggle('rh-set', g.status === 'won');
      ref('stampNo').textContent = stampSay();
    }
    const was = pinsShown;
    pinsShown = left;
    pins.forEach((p, k) => {
      if (k >= left && was !== null && k < was && F && !p.dataset.falling) {
        p.dataset.falling = '1';
        F.drop(p, () => { delete p.dataset.falling; p.classList.toggle('rh-gone', k >= pinsShown); });
      } else if (!p.dataset.falling) p.classList.toggle('rh-gone', k >= left);
    });
    ref('mleft').textContent = String(left);
    const names = (window.Corkboard || {}).names;
    if (names && g) names.show(root.querySelector('h1'), 'red-herring', {found: g.solved.length, mistakes: g.mistakes, status: g.status});
    ref('play').hidden = done;
    ref('after').hidden = !done;
    act('submit').disabled = !g || busy || sel.length !== 4;
    act('deselect').disabled = !g || busy || !sel.length;
    act('shuffle').disabled = !g || busy;
    const f = act('files');
    if (!f) return;
    f.innerHTML = `No. ${cur + 1} ${ICON('down', '▾')}`;
    f.setAttribute('aria-label', `Case ${cur + 1} of ${P.length}, choose a case`);
  }
  function flip(change, how) {
    const before = new Map();
    board.querySelectorAll('.rh-card').forEach(el => before.set(el.dataset.w, el.getBoundingClientRect()));
    change();
    if (reduced()) return;
    if (F && F.glide(before, board.querySelectorAll('.rh-card'), el => el.dataset.w, how)) return;
    board.querySelectorAll('.rh-card').forEach(el => {
      const b = before.get(el.dataset.w);
      if (!b) return;
      const a = el.getBoundingClientRect(), dx = b.left - a.left, dy = b.top - a.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      el.style.transition = 'none';
      el.style.transform = `translate(${dx}px,${dy}px)`;
      el.getBoundingClientRect();
      el.style.transition = 'transform .42s cubic-bezier(.25,.8,.25,1),background-color .15s,color .15s';
      el.style.transform = '';
      setTimeout(() => { el.style.transition = ''; }, 460);
    });
  }
  // The win: the groups pulse in turn, the words land across the board and paper flies. A tap or a key skips to the end.
  function celebrate() {
    return new Promise(done => {
      const anims = [], timers = [];
      let bits = null;
      const eat = e => { e.stopPropagation(); e.preventDefault(); };
      const finish = skipped => {
        if (party !== finish) return;
        party = null;
        timers.forEach(clearTimeout);
        anims.forEach(a => { try { a.finish(); } catch (e) {} });
        if (skipped === true && bits) bits.remove();
        root.removeEventListener('pointerdown', skip, true);
        removeEventListener('keydown', skip, true);
        stampEl.classList.add('rh-set');
        if (skipped === true) {
          addEventListener('click', eat, {capture: true, once: true});
          setTimeout(() => removeEventListener('click', eat, true), 600);
        }
        done();
      };
      const skip = () => finish(true);
      party = finish;
      stampEl.classList.remove('rh-set');
      ref('stampNo').textContent = stampSay();
      stampEl.hidden = false;
      if (reduced()) {
        anims.push(stampEl.animate([{opacity: 0}, {opacity: 1}], {duration: 250, fill: 'backwards'}));
        cue('stamp');
        timers.push(setTimeout(finish, 900));
        return;
      }
      root.addEventListener('pointerdown', skip, true);
      addEventListener('keydown', skip, true);
      cue('roll');
      board.querySelectorAll('.rh-band').forEach((b, k) => {
        anims.push(b.animate([{transform: 'none'}, {transform: 'scale(1.025)', offset: .4}, {transform: 'none'}], {duration: 320, delay: k * 110, easing: 'ease-out'}));
      });
      const at = 560, land = at + 200, flat = 'translate(-50%,-50%) rotate(-3deg)';
      anims.push(stampEl.animate([
        {opacity: 0, transform: 'translate(-50%,-50%) rotate(-9deg) scale(2)', easing: 'cubic-bezier(.6,0,.95,.55)'},
        {opacity: 1, transform: 'translate(-50%,-50%) rotate(-2.5deg) scale(.95)', offset: .62, easing: 'ease-out'},
        {opacity: 1, transform: flat}], {duration: 320, delay: at, fill: 'backwards'}));
      timers.push(setTimeout(() => {
        anims.push(stage.animate([{transform: 'none'}, {transform: 'translateY(6px)'}, {transform: 'translateY(-1px)'}, {transform: 'none'}], {duration: 240, easing: 'ease-out'}));
        if (F && F.burst) {
          const r = stampEl.getBoundingClientRect();
          bits = F.burst(r.left + r.width / 2, r.top + r.height / 2, {n: g.mistakes ? 50 : 72, w: r.width * .8, h: r.height * .5});
        }
        cue('stamp');
      }, land));
      timers.push(setTimeout(finish, land + 1150));
    });
  }
  function toast(m, ms = 1500) {
    toastEl.textContent = m;
    toastEl.classList.add('rh-show');
    clearTimeout(tt);
    tt = setTimeout(() => toastEl.classList.remove('rh-show'), ms);
  }

  async function solve(k) {
    const words = D[k][1];
    const front = g.order.filter(w => words.includes(w)), rest = g.order.filter(w => !words.includes(w));
    flip(() => { g.order = front.concat(rest); render(); });
    await wait(460);
    if (!alive) return;
    g.order = rest;
    g.solved.push(k);
    sel = sel.filter(w => !words.includes(w));
    render(k);
    cue(g.status === 'lost' ? 'reveal' : 'solve', {n: g.solved.length});
    save();
  }
  // Daily cases: the server holds the answers, checks each guess and hands back the board afterwards.
  let lastS = null;   // the last state the server sent, for a result card opened later
  function known(s) {
    lastS = s;
    s.solved.forEach(x => { D[x.i] = [x.name, x.words]; });
    if (s.groups) s.groups.forEach((x, k) => { D[k] = [x.name, x.words]; });
  }
  function wait4(msg, retry) {
    board.innerHTML = `<div class="rh-wait"><p>${String(msg).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)}</p>${retry ? '<button class="rh-btn" data-act="retry" type="button">Try again</button>' : ''}</div>`;
  }
  async function loadDaily() {
    pinsShown = null;
    g = null;
    sel = [];
    D = [null, null, null, null];
    meta();
    wait4('Fetching the case…');
    let s;
    try { s = await daily.load(); } catch (e) { if (alive) { wait4(e.message, true); } return; }
    if (!alive) return;
    if (!s) { wait4('There’s no daily case for this day.'); return; }
    known(s);
    const mine = (dailySaves()[daily.saveKey] || {}).order;
    const order = Array.isArray(mine) && mine.length === s.board.length && s.board.every(w => mine.includes(w)) ? mine.slice() : s.board.slice();
    g = {order, solved: s.solved.map(x => x.i), mistakes: s.mistakes, guesses: s.grid || [], wrong: s.wrong.slice(), status: s.status};
    if (g.status === 'lost' && D.every(Boolean)) { g.solved.push(...[0, 1, 2, 3].filter(k => !g.solved.includes(k))); g.order = []; }
    const lede = daily.lede(s);
    ref('lede').textContent = lede;
    ref('lede').hidden = !lede;
    render();
  }
  async function submitDaily() {
    if (busy || !g || sel.length !== 4 || g.status !== 'play') return;
    const key = sel.slice().sort().join('|');
    if (g.wrong.includes(key)) { toast('Already guessed!'); return; }
    busy = true;
    meta();
    let settled = false;
    const req = daily.guess(sel.slice()).then(s => ({s}), e => ({e}));
    req.then(() => { settled = true; });
    const els = [...board.querySelectorAll('.rh-card')].filter(el => sel.includes(el.dataset.w));
    els.forEach((el, k) => setTimeout(() => el.classList.add('rh-hop'), reduced() ? 0 : k * 90));
    await wait(els.length * 90 + 300);
    if (!alive) return;   // left in the middle of a guess; the server has it
    const sub = act('submit');
    if (!settled && alive) { sub.classList.add('rh-checking'); sub.textContent = 'Checking…'; }
    const {s, e} = await req;
    sub.classList.remove('rh-checking');
    sub.textContent = 'Submit';
    if (!alive) return;
    els.forEach(el => el.classList.remove('rh-hop'));
    if (e || !s) { toast(e ? e.message : 'Something went wrong. Try again.', 3200); busy = false; meta(); return; }
    if (s.result === 'already') { g.wrong.push(key); toast('Already guessed!'); busy = false; meta(); return; }
    known(s);
    if (s.result === 'correct') {
      await solve(s.solved[s.solved.length - 1].i);
      if (!alive) return;
      if (s.status === 'won') {
        g.status = 'won';
        g.guesses = s.grid || [];
        save();
        await wait(F && F.live() ? 520 : 250);
        if (!alive) return;
        await celebrate();
        if (!alive) return;
        busy = false;
        meta();
        openResult(s, true);
        return;
      }
    } else {
      g.wrong = s.wrong.slice();
      g.mistakes = s.mistakes;
      els.forEach(el => el.classList.add('rh-shake'));
      cue('wrong');
      if (s.result === 'one_away') toast('One away…');
      await wait(400);
      if (!alive) return;
      els.forEach(el => el.classList.remove('rh-shake'));
      if (s.status === 'lost') {
        g.status = 'lost';
        g.guesses = s.grid || [];
        sel = [];
        save();
        board.querySelectorAll('.rh-card').forEach(c => c.setAttribute('aria-pressed', 'false'));
        meta();
        await wait(600);
        for (const k of [0, 1, 2, 3].filter(k => !g.solved.includes(k) && D[k])) {
          if (!alive) return;
          await solve(k);
          await wait(300);
        }
        if (!alive) return;
        await wait(400);
        if (!alive) return;
        busy = false;
        meta();
        openResult(s);
        return;
      }
    }
    busy = false;
    save();
    meta();
  }

  async function submit() {
    if (daily) return submitDaily();
    if (busy || sel.length !== 4 || g.status !== 'play') return;
    const key = sel.slice().sort().join('|');
    if (g.wrong.includes(key)) { toast('Already guessed!'); return; }
    busy = true;
    meta();
    const els = [...board.querySelectorAll('.rh-card')].filter(el => sel.includes(el.dataset.w));
    els.forEach((el, k) => setTimeout(() => el.classList.add('rh-hop'), reduced() ? 0 : k * 90));
    await wait(els.length * 90 + 300);
    if (!alive) return;
    els.forEach(el => el.classList.remove('rh-hop'));
    const gs = sel.map(w => gOf(cur, w));
    g.guesses.push(gs);
    const top = Math.max(...[0, 1, 2, 3].map(k => gs.filter(x => x === k).length));
    if (top === 4) {
      await solve(gs[0]);
      if (!alive) return;
      if (g.solved.length === 4) {
        g.status = 'won';
        save();
        await wait(F && F.live() ? 520 : 250);
        if (!alive) return;
        await celebrate();
        if (!alive) return;
        busy = false;
        meta();
        openResult(undefined, true);
        return;
      }
    } else {
      g.wrong.push(key);
      g.mistakes++;
      els.forEach(el => el.classList.add('rh-shake'));
      cue('wrong');
      if (top === 3) toast('One away…');
      await wait(400);
      if (!alive) return;
      els.forEach(el => el.classList.remove('rh-shake'));
      if (g.mistakes >= 4) {
        g.status = 'lost';
        sel = [];
        save();
        board.querySelectorAll('.rh-card').forEach(c => c.setAttribute('aria-pressed', 'false'));
        meta();
        await wait(600);
        for (const k of [0, 1, 2, 3].filter(k => !g.solved.includes(k))) {
          if (!alive) return;
          await solve(k);
          await wait(300);
        }
        if (!alive) return;
        await wait(400);
        if (!alive) return;
        busy = false;
        meta();
        openResult();
        return;
      }
    }
    busy = false;
    save();
    meta();
  }

  function show(d) { try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } }
  // fresh: straight after a win, so the card fills in with a little ceremony
  function openResult(s, fresh) {
    const won = g.status === 'won', m = g.mistakes, name = daily ? (daily.name || (daily.today ? 'Hoodwink of the day' : `Daily case No. ${daily.number}`)) : `Case ${cur + 1}`;
    ref('rTitle').textContent = won ? ['Perfect!', 'Nice one!', 'Got there!', 'Phew!'][m] : 'You’ve been hoodwinked!';
    ref('rText').textContent = won
      ? (m ? `${name} solved with ${m} mistake${m > 1 ? 's' : ''}.` : `${name} solved without a single mistake.`)
      : `${name} fooled you this time. The full solution is on the board.`;
    if (daily) {
      const note = ref('rNote'), html = daily.note(s || lastS);
      note.innerHTML = html || '';
      note.hidden = !html;
    }
    ref('rows').innerHTML = g.guesses.map(r => `<div>${r.map(x => `<i class="rh-l${x + 1}"></i>`).join('')}</div>`).join('');
    act('copy').textContent = site.native ? 'Share result' : 'Copy result';
    ref('copyBox').hidden = true;
    show(resD);
    if (fresh && won) {
      cue('tally', {n: g.guesses.length});
      if (F && F.tally) F.tally(ref('rTitle'), [...ref('rows').children]);
    }
  }
  function openFiles() {
    let solved = 0;
    ref('fileGrid').innerHTML = P.map((p, i) => {
      const x = store.games[i + 1];
      const st = !x ? 'new' : x.status === 'won' ? 'won' : x.status === 'lost' ? 'lost' : Array.isArray(x.guesses) && x.guesses.length ? 'prog' : 'new';
      if (st === 'won') solved++;
      const label = {won: 'solved', lost: 'unsolved', prog: 'in progress', new: 'not started'}[st];
      return `<button type="button" class="rh-file ${st}${i === cur ? ' cur' : ''}" data-i="${i}" aria-label="Case ${i + 1}, ${label}"><span>${i + 1}</span></button>`;
    }).join('');
    ref('tally').textContent = `${solved} of ${P.length} cases solved.`;
    show(filesD);
  }
  function go(i, first) {
    if (busy || daily) return;
    pinsShown = null;
    cur = (i + P.length) % P.length;
    store.current = cur;
    D = P[cur];
    g = game(cur);
    sel = [];
    render();
    save();
    if (opts.onCase) opts.onCase(cur + 1, !!first);
  }
  function replay() {
    if (busy || daily) return;
    pinsShown = null;
    store.games[cur + 1] = fresh(cur, true);
    g = store.games[cur + 1];
    sel = [];
    render();
    save();
  }
  function pick(c) {
    if (busy || !g || g.status !== 'play') return;
    const w = c.dataset.w, k = sel.indexOf(w);
    if (k > -1) sel.splice(k, 1);
    else if (sel.length < 4) sel.push(w);
    else return;
    c.setAttribute('aria-pressed', String(k < 0));
    meta();
    cue(k < 0 ? 'pick' : 'unpick', {n: sel.length});
    if (k < 0 && sel.length === 4) arm();
  }
  function arm() {
    const b = act('submit');
    if (!b || b.disabled) return;
    b.classList.remove('rh-armed');
    void b.offsetWidth;
    b.classList.add('rh-armed');
    clearTimeout(armT);
    armT = setTimeout(() => b.classList.remove('rh-armed'), 800);
  }
  async function copy(btn) {
    const text = `Hoodwink, ${daily ? `daily No. ${daily.number}` : `case ${cur + 1}`}\n` + g.guesses.map(r => r.map(x => EMO[x]).join('')).join('\n');
    if (site.native) { site.native.share({text}); return; }
    const box = ref('copyBox');
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {}
    if (!ok) {
      box.value = text;
      box.hidden = false;
      box.select();
      try { ok = document.execCommand('copy'); } catch (e) {}
      if (ok) box.hidden = true;
    }
    btn.innerHTML = ok ? `Copied` : 'Copy it from the box';
  }

  function onClick(e) {
    const t = e.target, dlg = t.closest('dialog');
    if (dlg && t === dlg) { dlg.close(); return; }
    const card = t.closest('.rh-card');
    if (card) { pick(card); return; }
    const file = t.closest('.rh-file');
    if (file) { filesD.close(); go(+file.dataset.i); return; }
    const a = t.closest('[data-act]');
    if (!a) return;
    switch (a.dataset.act) {
      case 'prev': go(cur - 1); break;
      case 'next': go(cur + 1); break;
      case 'files': openFiles(); break;
      case 'help': show(howD); break;
      case 'submit': submit(); break;
      case 'retry': loadDaily(); break;
      case 'shuffle':
        if (!busy && g && g.status === 'play') { flip(() => { shuffle(g.order); render(); }, {tilt: true, stagger: .014}); save(); cue('shuffle'); }
        break;
      case 'deselect':
        if (!busy && g) { if (sel.length) cue('clear', {n: sel.length}); sel = []; board.querySelectorAll('.rh-card').forEach(c => c.setAttribute('aria-pressed', 'false')); meta(); }
        break;
      case 'result': if (!busy && g) openResult(); break;
      case 'again': replay(); break;
      case 'copy': copy(a); break;
      case 'next-close': resD.close(); go(cur + 1); break;
      case 'again-close': resD.close(); replay(); break;
      case 'close': a.closest('dialog').close(); break;
    }
  }
  root.addEventListener('click', onClick);
  const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); });
  ro.observe(board);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (alive) fit(); });

  if (daily) loadDaily();
  else {
    let first = Number.isInteger(opts.caseIndex) ? opts.caseIndex : store.current;
    if (!(first >= 0 && first < P.length)) first = 0;
    go(first, true);
  }

  return {
    go(n) { if (!daily && Number.isInteger(n) && n >= 1 && n <= P.length && n - 1 !== cur) go(n - 1); },
    state: () => store,
    destroy() {
      alive = false;
      if (party) party(true);
      ro.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(tt);
      root.removeEventListener('click', onClick);
      root.querySelectorAll('dialog').forEach(d => { if (d.open) d.close(); });
      root.innerHTML = '';
    }
  };
}

const site = window.Corkboard = window.Corkboard || {};
site.games = site.games || {};
site.games['red-herring'] = {title: 'Hoodwink', cases: P.length, key: KEY, mount};
})();

;
// games/knot.js
/* Knot: twelve cards, four groups of four joined in a loop, so four cards belong to two groups.
   Registers itself on window.Corkboard.games; the site calls mount(root, opts) and gets back {go, state, destroy}.
   Each puzzle lists its groups in loop order: group 1 shares a card with group 2, 2 with 3, 3 with 4, 4 with 1. */
(() => {
'use strict';
const P = [
  [['Birds','EAGLE CANARY WREN HERON'],['Golf terms','EAGLE IRON PUTT BOGEY'],['Metals','IRON COPPER ZINC TIN'],['Colours','COPPER CANARY MAUVE CRIMSON']],
  [['Card suits','SPADE CLUB HEART DIAMOND'],['Garden tools','SPADE FORK RAKE HOE'],['Kitchen utensils','FORK CLEAVER LADLE WHISK'],['Weapons','CLEAVER CLUB SWORD SPEAR']],
  [['Trees','PALM CHESTNUT OAK BIRCH'],['Parts of a hand','PALM NAIL KNUCKLE THUMB'],['Fasteners','NAIL BUTTON SCREW RIVET'],['Mushrooms','BUTTON CHESTNUT OYSTER SHIITAKE']],
  [['In a theatre','PIT BOX STALLS WINGS'],['Fruit parts','PIT STONE PEEL CORE'],['Weights','STONE POUND OUNCE GRAM'],['Hit','POUND BOX THUMP WALLOP']],
  [['Chess pieces','BISHOP ROOK PAWN KNIGHT'],['Clergy','BISHOP MINISTER VICAR DEACON'],['Politics','MINISTER HAWK WHIP SPEAKER'],['Birds','HAWK ROOK FINCH STARLING']],
  [['Fish','CARP SOLE MACKEREL SARDINE'],['Complain','CARP BEEF MOAN GRUMBLE'],['Meats','BEEF TONGUE PORK VEAL'],['Shoe parts','TONGUE SOLE LACE EYELET']],
  [['Clock parts','HAND FACE DIAL PENDULUM'],['Card game terms','HAND SUIT TRICK DEAL'],['Formal wear','SUIT TAILS WAISTCOAT CUMMERBUND'],['On a coin','TAILS FACE HEADS EDGE']],
  [['Fish','PIKE SALMON TUNA HADDOCK'],['Weapons','PIKE MACE SABRE DAGGER'],['Spices','MACE SAFFRON CUMIN CARDAMOM'],['Colours','SAFFRON SALMON MAGENTA INDIGO']],
  [['Puddings','FOOL COBBLER TRIFLE MOUSSE'],['Idiots','FOOL GOOSE DUNCE CHUMP'],['Birds','GOOSE WEAVER SPARROW PELICAN'],['Old trades','WEAVER COBBLER COOPER TANNER']],
  [['___ball','SNOW FOOT BASKET MEAT'],['___print','FOOT THUMB NEWS PAW'],['___nail','THUMB TOE HANG HOB'],['___cap','TOE SNOW KNEE NIGHT']],
  [['Parts of a tree','STUMP NEEDLE CONE TWIG'],['Cricket','STUMP BAT PAD CREASE'],['Out at night','BAT BADGER OWL HEDGEHOG'],['Pester','BADGER NEEDLE NAG HARASS']],
  [['Colours','BLUE GREEN SCARLET BEIGE'],['Golf terms','GREEN SWING BUNKER CADDIE'],['Music terms','SWING FLAT TEMPO CHORD'],['Down in the dumps','FLAT BLUE GLUM DOWNCAST']],
  [['Animal noises','QUACK CROAK NEIGH BRAY'],['Fake','QUACK DUMMY SHAM BOGUS'],['Football moves','DUMMY PASS TACKLE HEADER'],['Die','PASS CROAK PERISH EXPIRE']],
  [['Computer kit','MOUSE MONITOR PRINTER WEBCAM'],['Rodents','MOUSE RAT VOLE GERBIL'],['Chinese zodiac','RAT DRAGON TIGER GOAT'],['Lizards','DRAGON MONITOR GECKO IGUANA']],
  [['Flops','TURKEY LEMON DUD WASHOUT'],['Christmas dinner','TURKEY GRAVY SPROUTS STUFFING'],['Savoury sauces','GRAVY MUSTARD KETCHUP PESTO'],['Shades of yellow','MUSTARD LEMON CUSTARD PRIMROSE']],
  [['___fish','STAR CAT SWORD GOLD'],['___light','STAR FOOT FLASH SPOT'],['___work','FOOT FIRE TEAM CLOCK'],['___bird','FIRE CAT SONG LOVE']],
  [['Black ___','BERRY CURRANT SMITH MAIL'],['Blue ___','BERRY BELT PRINT BELL'],['Green ___','BELT WOOD HOUSE FINCH'],['Red ___','WOOD CURRANT BRICK BREAST']],
  [['Hot ___','BLOODED DOG POTATO ROD'],['Cold ___','BLOODED CREAM FEET SHOULDER'],['Ice ___','CREAM SHELF AGE CUBE'],['Top ___','SHELF DOG HAT NOTCH']],
  [['Sea___','BED FRONT HORSE SHELL'],['Sun___','BED LIGHT FLOWER BURN'],['Fire___','LIGHT PROOF ARM PLACE'],['Water___','PROOF FRONT FALL MELON']],
  [['Copy','APE PARROT MIMIC MIRROR'],['Birds','PARROT SWALLOW FINCH THRUSH'],['Gulp down','SWALLOW WOLF DEVOUR GUZZLE'],['Mammals','WOLF APE OTTER HARE']]
].map(p => p.map(([n, w]) => [n, w.split(' ')]));

const EMO = ['🟨', '🟦', '🟧', '🟪'], KNOT = '🪢';
const KEY = 'knot-v1';
// The rule in one line: always above a practice board, and above today's daily until a player has untied a knot.
const RULE = 'Find the four groups. They link up in a loop, so four of the cards belong to two groups.';
const BADGE = '<svg class="kn-badge" viewBox="0 0 24 15" aria-hidden="true"><circle cx="7.5" cy="7.5" r="6"/><circle cx="16.5" cy="7.5" r="6"/></svg>';
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICON = (name, alt = '') => (window.Corkboard && window.Corkboard.icon && window.Corkboard.icon(name)) || alt;
const groupsOf = i => P[i].map(g => g[1]);
const totals = i => { const t = {}; groupsOf(i).forEach(g => g.forEach(w => { t[w] = (t[w] || 0) + 1; })); return t; };
const rng = seed => { let s = seed % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const shuffle = (a, r = Math.random) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function fresh(i, random) {
  const gs = groupsOf(i), words = Object.keys(totals(i));
  let order, n = 0;
  do { order = shuffle(words.slice(), random ? Math.random : rng(104729 * (i + 1) + n)); n++; }
  while (n < 40 && [0, 1, 2].some(r => gs.some(g => g.every(w => order.slice(r * 4, r * 4 + 4).includes(w)))));
  return {order, found: [], mistakes: 0, guesses: [], wrong: [], status: 'play'};
}
function valid(x, i) {
  if (!x || !Array.isArray(x.order) || !Array.isArray(x.found) || !Array.isArray(x.guesses) || !Array.isArray(x.wrong)) return false;
  if (!Number.isInteger(x.mistakes) || !['play', 'won', 'lost'].includes(x.status)) return false;
  if (x.found.some(k => !(k >= 0 && k < 4)) || new Set(x.found).size !== x.found.length) return false;
  const gs = groupsOf(i), t = totals(i);
  const expect = Object.keys(t).filter(w => x.found.filter(k => gs[k].includes(w)).length < t[w]).sort().join('|');
  return x.order.slice().sort().join('|') === expect;
}
function readStore(saved) {
  let s = saved && typeof saved === 'object' && saved.games ? saved : null;
  if (!s) { try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; } }
  if (!s || typeof s !== 'object' || !s.games || typeof s.games !== 'object') return {current: 0, games: {}};
  return {current: Number.isInteger(s.current) ? s.current : 0, games: s.games};
}

const EXAMPLE = (() => {
  const c = (k, name, rest) => `<div class="kn-rc kn-l${k}"><b>${name}</b><span>${rest}</span></div>`;
  const kc = w => `<div class="kn-rk">${w}</div>`;
  return `<div class="kn-ring kn-small" aria-hidden="true"><svg class="kn-loop" viewBox="0 0 100 100" preserveAspectRatio="none"><rect x="16.7" y="16.7" width="66.6" height="66.6"/></svg>${kc('Foot')}${c(1, '___ball', 'snow, basket')}${kc('Fire')}${c(4, '___fall', 'night, rain')}<div class="kn-rmid"></div>${c(2, 'Elements', 'earth, air')}${kc('Land')}${c(3, '___mark', 'book, bench')}${kc('Water')}</div>`;
})();

const title = () => { const n = (window.Corkboard || {}).names; return n ? n.title('knot') : 'Knot'; };   // the name, as a drawing
const template = () => `
<div class="kn">
  <div class="kn-wrap">
    <header class="kn-top">
      <div class="kn-title"><h1>${title()}</h1></div>
      <nav class="kn-nav" aria-label="Knots">
        <button class="kn-chip" data-act="prev" type="button" aria-label="Previous knot">${ICON('prev', '‹')}</button>
        <button class="kn-chip" data-act="files" type="button">No. 1 ${ICON('down', '▾')}</button>
        <button class="kn-chip" data-act="next" type="button" aria-label="Next knot">${ICON('next', '›')}</button>
      </nav>
      <button class="kn-chip kn-help" data-act="help" type="button">Rules</button>
    </header>
    <p class="kn-lede" data-ref="lede">${RULE}</p>
    <div class="kn-stage">
      <div class="kn-toast" data-ref="toast" role="status" aria-live="polite"></div>
      <div class="kn-board" data-ref="board" role="group" aria-label="Puzzle board"></div>
      <div class="kn-stamp" data-ref="stamp" aria-hidden="true" hidden><div><b>Untied</b><small data-ref="stampNo">No. 1</small></div></div>
    </div>
    <div class="kn-deck">
    <div class="kn-mist">Mistakes left <span class="kn-sr" data-ref="mleft">4</span><span class="kn-pins" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>
    <div class="kn-ctrl" data-ref="play">
      <button class="kn-btn" data-act="shuffle" type="button">Shuffle</button>
      <button class="kn-btn" data-act="deselect" type="button" disabled>Deselect all</button>
      <button class="kn-btn kn-go" data-act="submit" type="button" disabled>Submit</button>
    </div>
    <div class="kn-ctrl" data-ref="after" hidden>
      <button class="kn-btn kn-go" data-act="result" type="button">See the loop</button>
      <button class="kn-btn" data-act="again" type="button">Play again</button>
      <button class="kn-btn" data-act="next" type="button">Next knot</button>
    </div>
    </div>
  </div>

  <dialog class="kn-dialog" data-ref="how" aria-labelledby="kn-howT">
    <div class="kn-sheet">
      <button class="kn-x" data-act="close" type="button" aria-label="Close">${ICON('close', '×')}</button>
      <h2 id="kn-howT">How to play</h2>
      <p>Twelve cards hide four groups of four, linked in a loop. Each group shares one card with the next. Those shared cards are the knots, and each one belongs to two groups.</p>
      <ul>
        <li>Tap four cards, then press <b>Submit</b>.</li>
        <li>When you find a group, its knots stay on the board with a thick border until you find their second group.</li>
        <li>Four mistakes and the knot stays tied. <b>One away</b> means three of your four belong together.</li>
      </ul>
      <p>In this example, FIRE is a ___ball and an element, WATER is an element and a ___mark, and so on round the loop.</p>
      ${EXAMPLE}
      <p class="kn-small">The colours just tell the groups apart. There are ${P.length} knots. Your progress is saved ${site.native ? site.native.here : 'in this browser'}${window.Corkboard && window.Corkboard.cloud ? ', and in your account if you sign in' : ''}.</p>
    </div>
  </dialog>

  <dialog class="kn-dialog" data-ref="result" aria-labelledby="kn-rT">
    <div class="kn-sheet">
      <button class="kn-x" data-act="close" type="button" aria-label="Close">${ICON('close', '×')}</button>
      <h2 id="kn-rT" data-ref="rTitle">Untied</h2>
      <p data-ref="rText"></p>
      <div data-ref="ring"></div>
      <div class="kn-rows" data-ref="rows" role="img" aria-label="Your guesses, one row per guess; an outlined square is a knot"></div>
      <div class="kn-ctrl">
        <button class="kn-btn kn-go" data-act="copy" type="button">Copy result</button>
        <button class="kn-btn" data-act="next-close" type="button">Next knot</button>
      </div>
      <textarea class="kn-copybox" data-ref="copyBox" rows="6" readonly hidden aria-label="Result to copy"></textarea>
      <p class="kn-again"><button class="kn-link" data-act="again-close" type="button">Play this knot again</button></p>
    </div>
  </dialog>

  <dialog class="kn-dialog" data-ref="files" aria-labelledby="kn-fT">
    <div class="kn-sheet">
      <button class="kn-x" data-act="close" type="button" aria-label="Close">${ICON('close', '×')}</button>
      <h2 id="kn-fT">Knot files</h2>
      <p data-ref="tally"></p>
      <div class="kn-files" data-ref="fileGrid"></div>
      <p class="kn-key"><span><i class="won"></i>untied</span><span><i class="lost"></i>not solved</span><span><i class="prog"></i>started</span></p>
    </div>
  </dialog>
</div>`;

function mount(root, opts = {}) {
  // opts.daily, when set, plays a daily knot checked on the server: {number, load(), guess(words), lede(state), note(state), boardHref, saveKey}
  const daily = opts.daily || null;
  root.innerHTML = template();
  const ref = n => root.querySelector(`[data-ref="${n}"]`), act = n => root.querySelector(`[data-act="${n}"]`);
  const board = ref('board'), toastEl = ref('toast'), pins = [...root.querySelectorAll('.kn-pins i')];
  const stage = root.querySelector('.kn-stage'), stampEl = ref('stamp');
  const howD = ref('how'), resD = ref('result'), filesD = ref('files');
  // Whether the player has untied a knot yet, here or in a daily. Until then today's daily shows the rule too.
  const TIP = 'corkboard-knot-tip';
  let knows = false;
  function learnt() {
    if (knows) return true;
    try { if (localStorage.getItem(TIP) === 'done') return (knows = true); } catch (e) {}
    return (knows = Object.values((store || readStore()).games).some(x => x && x.status === 'won'));
  }
  const ctx = document.createElement('canvas').getContext('2d');
  const wait = ms => new Promise(r => setTimeout(r, reduced() ? 0 : ms));
  let store = daily ? null : readStore(opts.saved), cur = 0, g = null, sel = [], busy = false, alive = true, tt = 0, raf = 0, party = null;
  const F = (window.Corkboard || {}).feel || null;   // springy movements, when Motion loaded
  let armT = 0;
  const cue = (kind, o) => { const c = (window.Corkboard || {}).cue; if (c) c(kind, o); };   // the buzz and the sound for a moment (site/press.js)
  let pinsShown = null;   // mistakes left on show; null after a new knot starts, so its dots appear without falling
  let D = null;        // the groups: P[cur] in practice; in a daily knot, each group arrives from the server once it is found
  let tiedNow = [];    // daily knot in play: cards the server says are knots waiting for their second group
  // Today's daily is "Knot of the day"; an older one keeps its number.
  const dayName = daily ? (daily.name || (daily.today ? 'Knot of the day' : `Daily No. ${daily.number}`)) : '';
  const label = () => daily ? dayName : `Knot ${cur + 1}`;
  const stampSay = () => `${label()}, ${g.mistakes ? `${g.mistakes} mistake${g.mistakes > 1 ? 's' : ''}` : 'no mistakes'}`;
  const complete = () => !!D && D.every(Boolean);
  const tOf = () => { const t = {}; D.forEach(x => { if (x) x[1].forEach(w => { t[w] = (t[w] || 0) + 1; }); }); return t; };
  const isKnot = w => complete() ? tOf()[w] === 2 : tiedNow.includes(w) || D.filter(x => x && x[1].includes(w)).length === 2;
  if (daily) {
    root.querySelector('.kn-nav').outerHTML = `<nav class="kn-nav" aria-label="Daily knot"><a class="kn-chip kn-daychip" href="#daily">${dayName}</a></nav>`;
    ref('after').innerHTML = `<button class="kn-btn kn-go" data-act="result" type="button">See the loop</button><a class="kn-btn" href="${daily.boardHref}">Leaderboard</a><a class="kn-btn" href="#daily">All dailies</a>`;
    act('next-close').outerHTML = `<a class="kn-btn" href="${daily.boardHref}">Leaderboard</a>`;
    root.querySelector('.kn-again').hidden = true;
    ref('lede').hidden = true;   // until the knot arrives: an older daily gets a line, today's gets none
    howD.querySelector('.kn-small:not(.kn-ring)').textContent = 'The colours just tell the groups apart. There’s a new daily knot every day at midnight.';
    ref('rText').insertAdjacentHTML('afterend', '<p class="kn-note" data-ref="rNote" hidden></p>');
  }

  function game(i) {
    let x = store.games[i + 1];
    if (!valid(x, i)) x = store.games[i + 1] = fresh(i);
    if (x.status === 'lost' && x.found.length < 4) { x.found.push(...[0, 1, 2, 3].filter(k => !x.found.includes(k))); x.order = []; }
    return x;
  }
  function dailySaves() { try { const s = JSON.parse(localStorage.getItem('corkboard-daily-v1')); return s && typeof s === 'object' ? s : {}; } catch (e) { return {}; } }
  function save() {
    if (!daily) {
      try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
      if (opts.onSave) opts.onSave(store);
      return;
    }
    if (!g) return;
    const all = dailySaves();
    delete all[daily.saveKey];
    all[daily.saveKey] = {order: g.order};
    const keys = Object.keys(all);
    keys.slice(0, Math.max(0, keys.length - 14)).forEach(k => delete all[k]);
    try { localStorage.setItem('corkboard-daily-v1', JSON.stringify(all)); } catch (e) {}
  }
  const usedCount = w => g.found.filter(k => D[k] && D[k][1].includes(w)).length;

  function fit() {
    const cards = board.querySelectorAll('.kn-card');
    if (!cards.length) return;
    const cs = getComputedStyle(cards[0]), base = parseFloat(cs.fontSize), room = cards[0].clientWidth - 10;
    if (!(room > 0)) return;
    ctx.font = `400 ${base}px ${cs.fontFamily}`;
    cards.forEach(c => {
      const s = c.firstElementChild, t = s.textContent;
      const w = ctx.measureText(t).width + t.length * base * 0.01;
      s.style.fontSize = w > room ? Math.max(10, Math.floor(base * room / w * 10) / 10) + 'px' : '';
    });
  }
  function bandHTML(k, isNew) {
    const [name, words] = D[k];
    const list = words.map(w => isKnot(w) ? `<em>${w}</em>` : w).join(', ');
    return `<div class="kn-band kn-l${k + 1}${isNew ? ' kn-fresh' : ''}" role="group" aria-label="${name}: ${words.join(', ')}"><b>${name}</b><span>${list}</span></div>`;
  }
  function render(newBand = -1, newlyTied = []) {
    if (!g) return;
    const t = complete() ? tOf() : null;
    board.innerHTML = g.found.map(k => bandHTML(k, k === newBand)).join('') +
      g.order.map(w => {
        const tied = t ? t[w] === 2 && usedCount(w) === 1 : tiedNow.includes(w);
        const cls = 'kn-card' + (tied ? ' kn-tied' : '') + (newlyTied.includes(w) ? ' kn-new' : '');
        return `<button type="button" class="${cls}" data-w="${w}" aria-pressed="${sel.includes(w)}" aria-label="${w}${tied ? ', knot, belongs to one more group' : ''}"><span>${w}</span>${tied ? BADGE : ''}</button>`;
      }).join('');
    if (newBand > -1 && F) F.land(board.querySelector('.kn-fresh'), stage);
    fit();
    meta();
  }
  function meta() {
    const done = !!g && g.status !== 'play', left = 4 - (g ? g.mistakes : 0);
    if (g && g.status === 'won' && !knows) { knows = true; try { localStorage.setItem(TIP, 'done'); } catch (e) {} }
    if (daily && done && ref('lede').textContent === RULE) ref('lede').hidden = true;
    if (!party && g) {
      stampEl.hidden = g.status !== 'won';
      stampEl.classList.toggle('kn-set', g.status === 'won');
      ref('stampNo').textContent = stampSay();
    }
    const was = pinsShown;
    pinsShown = left;
    pins.forEach((p, k) => {
      if (k >= left && was !== null && k < was && F && !p.dataset.falling) {
        p.dataset.falling = '1';
        F.drop(p, () => { delete p.dataset.falling; p.classList.toggle('kn-gone', k >= pinsShown); });
      } else if (!p.dataset.falling) p.classList.toggle('kn-gone', k >= left);
    });
    ref('mleft').textContent = String(left);
    const names = (window.Corkboard || {}).names;
    if (names && g) names.show(root.querySelector('h1'), 'knot', {found: g.found.length, mistakes: g.mistakes, status: g.status});
    ref('play').hidden = done;
    ref('after').hidden = !done;
    act('submit').disabled = !g || busy || sel.length !== 4;
    act('deselect').disabled = !g || busy || !sel.length;
    act('shuffle').disabled = !g || busy;
    const f = act('files');
    if (!f) return;
    f.innerHTML = `No. ${cur + 1} ${ICON('down', '▾')}`;
    f.setAttribute('aria-label', `Knot ${cur + 1} of ${P.length}, choose a knot`);
  }
  function flip(change, how) {
    const before = new Map();
    board.querySelectorAll('.kn-card').forEach(el => before.set(el.dataset.w, el.getBoundingClientRect()));
    change();
    if (reduced()) return;
    if (F && F.glide(before, board.querySelectorAll('.kn-card'), el => el.dataset.w, how)) return;
    board.querySelectorAll('.kn-card').forEach(el => {
      const b = before.get(el.dataset.w);
      if (!b) return;
      const a = el.getBoundingClientRect(), dx = b.left - a.left, dy = b.top - a.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      el.style.transition = 'none';
      el.style.transform = `translate(${dx}px,${dy}px)`;
      el.getBoundingClientRect();
      el.style.transition = 'transform .42s cubic-bezier(.25,.8,.25,1),background-color .15s,color .15s';
      el.style.transform = '';
      setTimeout(() => { el.style.transition = ''; }, 460);
    });
  }
  function toast(m, ms = 1500) {
    toastEl.textContent = m;
    toastEl.classList.add('kn-show');
    clearTimeout(tt);
    tt = setTimeout(() => toastEl.classList.remove('kn-show'), ms);
  }

  async function solve(k, s) {
    const words = D[k][1];
    let leaving, newlyTied;
    if (complete()) {
      const gs = D.map(x => x[1]), t = tOf(), after = g.found.concat(k);
      leaving = words.filter(w => after.filter(j => gs[j].includes(w)).length >= t[w]);
      newlyTied = words.filter(w => t[w] === 2 && !leaving.includes(w));
    } else {   // a daily knot in play: the server's board says which cards stay
      leaving = words.filter(w => !s.board.includes(w));
      newlyTied = s.tied.filter(w => !tiedNow.includes(w));
      tiedNow = s.tied.slice();
    }
    board.querySelectorAll('.kn-card').forEach(el => { if (leaving.includes(el.dataset.w)) el.classList.add('kn-out'); });
    await wait(240);
    if (!alive) return;
    g.found.push(k);
    g.order = g.order.filter(w => !leaving.includes(w));
    sel = sel.filter(w => !words.includes(w));
    flip(() => render(k, newlyTied));
    cue(g.status === 'lost' ? 'reveal' : 'solve', {n: g.found.length});
    save();
  }
  // Daily knots: the server holds the answers, checks each guess and hands back the board afterwards.
  let lastS = null;   // the last state the server sent, for a result card opened later
  function known(s) {
    lastS = s;
    s.solved.forEach(x => { D[x.i] = [x.name, x.words]; });
    if (s.groups) s.groups.forEach((x, k) => { D[k] = [x.name, x.words]; });
  }
  function wait4(msg, retry) {
    board.innerHTML = `<div class="kn-wait"><p>${String(msg).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)}</p>${retry ? '<button class="kn-btn" data-act="retry" type="button">Try again</button>' : ''}</div>`;
  }
  async function loadDaily() {
    pinsShown = null;
    g = null;
    sel = [];
    D = [null, null, null, null];
    tiedNow = [];
    meta();
    wait4('Fetching the knot…');
    let s;
    try { s = await daily.load(); } catch (e) { if (alive) wait4(e.message, true); return; }
    if (!alive) return;
    if (!s) { wait4('There’s no daily knot for this day.'); return; }
    known(s);
    tiedNow = s.tied.slice();
    const mine = (dailySaves()[daily.saveKey] || {}).order;
    const order = Array.isArray(mine) && mine.length === s.board.length && s.board.every(w => mine.includes(w)) ? mine.slice() : s.board.slice();
    g = {order, found: s.solved.map(x => x.i), mistakes: s.mistakes, guesses: s.grid || [], wrong: s.wrong.slice(), status: s.status};
    if (g.status === 'lost' && complete()) { g.found.push(...[0, 1, 2, 3].filter(k => !g.found.includes(k))); g.order = []; }
    const lede = daily.lede(s) || (s.status === 'play' && !learnt() ? RULE : '');
    ref('lede').textContent = lede;
    ref('lede').hidden = !lede;
    render();
  }
  async function submitDaily() {
    if (busy || !g || sel.length !== 4 || g.status !== 'play') return;
    const key = sel.slice().sort().join('|');
    if (g.wrong.includes(key)) { toast('Already guessed!'); return; }
    busy = true;
    meta();
    let settled = false;
    const req = daily.guess(sel.slice()).then(s => ({s}), e => ({e}));
    req.then(() => { settled = true; });
    const els = [...board.querySelectorAll('.kn-card')].filter(el => sel.includes(el.dataset.w));
    els.forEach((el, k) => setTimeout(() => el.classList.add('kn-hop'), reduced() ? 0 : k * 90));
    await wait(els.length * 90 + 300);
    if (!alive) return;   // left in the middle of a guess; the server has it
    const sub = act('submit');
    if (!settled && alive) { sub.classList.add('kn-checking'); sub.textContent = 'Checking…'; }
    const {s, e} = await req;
    sub.classList.remove('kn-checking');
    sub.textContent = 'Submit';
    if (!alive) return;
    els.forEach(el => el.classList.remove('kn-hop'));
    if (e || !s) { toast(e ? e.message : 'Something went wrong. Try again.', 3200); busy = false; meta(); return; }
    if (s.result === 'already') { g.wrong.push(key); toast('Already guessed!'); busy = false; meta(); return; }
    known(s);
    if (s.result === 'correct') {
      const first = g.found.length === 0;
      await solve(s.solved[s.solved.length - 1].i, s);
      if (!alive) return;
      if (s.status === 'won') {
        g.status = 'won';
        g.guesses = s.grid || [];
        save();
        await wait(F && F.live() ? 520 : 250);
        if (!alive) return;
        await celebrate();
        if (!alive) return;
        busy = false;
        meta();
        openResult(s, true);
        return;
      }
      if (first) toast('Knots stay for their second group', 2400);
    } else {
      g.wrong = s.wrong.slice();
      g.mistakes = s.mistakes;
      els.forEach(el => el.classList.add('kn-shake'));
      cue('wrong');
      if (s.result === 'one_away') toast('One away…');
      await wait(400);
      if (!alive) return;
      els.forEach(el => el.classList.remove('kn-shake'));
      if (s.status === 'lost') {
        g.status = 'lost';
        g.guesses = s.grid || [];
        sel = [];
        save();
        board.querySelectorAll('.kn-card').forEach(c => c.setAttribute('aria-pressed', 'false'));
        meta();
        await wait(600);
        for (const k of [0, 1, 2, 3].filter(k => !g.found.includes(k) && D[k])) {
          if (!alive) return;
          await solve(k);
          await wait(420);
        }
        if (!alive) return;
        await wait(300);
        if (!alive) return;
        busy = false;
        meta();
        openResult(s);
        return;
      }
    }
    busy = false;
    save();
    meta();
  }

  async function submit() {
    if (daily) return submitDaily();
    if (busy || sel.length !== 4 || g.status !== 'play') return;
    const key = sel.slice().sort().join('|');
    if (g.wrong.includes(key)) { toast('Already guessed!'); return; }
    busy = true;
    meta();
    const els = [...board.querySelectorAll('.kn-card')].filter(el => sel.includes(el.dataset.w));
    els.forEach((el, k) => setTimeout(() => el.classList.add('kn-hop'), reduced() ? 0 : k * 90));
    await wait(els.length * 90 + 300);
    if (!alive) return;
    els.forEach(el => el.classList.remove('kn-hop'));
    g.guesses.push(sel.slice());
    const gs = D.map(x => x[1]), open = [0, 1, 2, 3].filter(k => !g.found.includes(k));
    const hit = open.find(k => gs[k].every(w => sel.includes(w)));
    if (hit !== undefined) {
      const first = g.found.length === 0;
      await solve(hit);
      if (!alive) return;
      if (g.found.length === 4) {
        g.status = 'won';
        save();
        await wait(F && F.live() ? 520 : 250);
        if (!alive) return;
        await celebrate();
        if (!alive) return;
        busy = false;
        meta();
        openResult(undefined, true);
        return;
      }
      if (first) toast('Knots stay for their second group', 2400);
    } else {
      const best = Math.max(...open.map(k => gs[k].filter(w => sel.includes(w)).length));
      g.wrong.push(key);
      g.mistakes++;
      els.forEach(el => el.classList.add('kn-shake'));
      cue('wrong');
      if (best === 3) toast('One away…');
      await wait(400);
      if (!alive) return;
      els.forEach(el => el.classList.remove('kn-shake'));
      if (g.mistakes >= 4) {
        g.status = 'lost';
        sel = [];
        save();
        board.querySelectorAll('.kn-card').forEach(c => c.setAttribute('aria-pressed', 'false'));
        meta();
        await wait(600);
        for (const k of [0, 1, 2, 3].filter(k => !g.found.includes(k))) {
          if (!alive) return;
          await solve(k);
          await wait(420);
        }
        if (!alive) return;
        await wait(300);
        if (!alive) return;
        busy = false;
        meta();
        openResult();
        return;
      }
    }
    busy = false;
    save();
    meta();
  }

  function show(d) { try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } }
  function ringHTML() {
    const gs = D.map(x => x[1]), t = tOf(), names = D.map(x => x[0]);
    const knot = (a, b) => gs[a].find(w => gs[b].includes(w));
    const cat = k => `<div class="kn-rc kn-l${k + 1}"><b>${names[k]}</b><span>${gs[k].filter(w => t[w] === 1).join(', ')}</span></div>`;
    const kc = w => `<div class="kn-rk">${w}</div>`;
    const said = names.map((n, k) => `${n}: ${gs[k].join(', ')}`).join('; ');
    return `<div class="kn-ring" role="img" aria-label="The loop. ${said}"><svg class="kn-loop" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="16.7" y="16.7" width="66.6" height="66.6"/></svg>${kc(knot(3, 0))}${cat(0)}${kc(knot(0, 1))}${cat(3)}<div class="kn-rmid" aria-hidden="true">${label()}</div>${cat(1)}${kc(knot(2, 3))}${cat(2)}${kc(knot(1, 2))}</div>`;
  }
  function rowCells(words) {
    if (daily) return words;   // a daily knot's guesses come from the server as share-grid cells already
    const t = tOf(), gs = D.map(x => x[1]);
    return words.map(w => t[w] === 2 ? 'k' : String(gs.findIndex(gr => gr.includes(w))));
  }
  // The win: the groups pulse in turn, the words land across the board and paper flies. A tap or a key skips to the end.
  function celebrate() {
    return new Promise(done => {
      const anims = [], timers = [];
      let bits = null;
      const eat = e => { e.stopPropagation(); e.preventDefault(); };
      const finish = skipped => {
        if (party !== finish) return;
        party = null;
        timers.forEach(clearTimeout);
        anims.forEach(a => { try { a.finish(); } catch (e) {} });
        if (skipped === true && bits) bits.remove();
        root.removeEventListener('pointerdown', skip, true);
        removeEventListener('keydown', skip, true);
        stampEl.classList.add('kn-set');
        if (skipped === true) {
          addEventListener('click', eat, {capture: true, once: true});
          setTimeout(() => removeEventListener('click', eat, true), 600);
        }
        done();
      };
      const skip = () => finish(true);
      party = finish;
      stampEl.classList.remove('kn-set');
      ref('stampNo').textContent = stampSay();
      stampEl.hidden = false;
      if (reduced()) {
        anims.push(stampEl.animate([{opacity: 0}, {opacity: 1}], {duration: 250, fill: 'backwards'}));
        cue('stamp');
        timers.push(setTimeout(finish, 900));
        return;
      }
      root.addEventListener('pointerdown', skip, true);
      addEventListener('keydown', skip, true);
      cue('roll');
      board.querySelectorAll('.kn-band').forEach((b, k) => {
        anims.push(b.animate([{transform: 'none'}, {transform: 'scale(1.025)', offset: .4}, {transform: 'none'}], {duration: 320, delay: k * 110, easing: 'ease-out'}));
      });
      const at = 560, land = at + 200, flat = 'translate(-50%,-50%) rotate(-3deg)';
      anims.push(stampEl.animate([
        {opacity: 0, transform: 'translate(-50%,-50%) rotate(-9deg) scale(2)', easing: 'cubic-bezier(.6,0,.95,.55)'},
        {opacity: 1, transform: 'translate(-50%,-50%) rotate(-2.5deg) scale(.95)', offset: .62, easing: 'ease-out'},
        {opacity: 1, transform: flat}], {duration: 320, delay: at, fill: 'backwards'}));
      timers.push(setTimeout(() => {
        anims.push(stage.animate([{transform: 'none'}, {transform: 'translateY(6px)'}, {transform: 'translateY(-1px)'}, {transform: 'none'}], {duration: 240, easing: 'ease-out'}));
        if (F && F.burst) {
          const r = stampEl.getBoundingClientRect();
          bits = F.burst(r.left + r.width / 2, r.top + r.height / 2, {n: g.mistakes ? 50 : 72, w: r.width * .8, h: r.height * .5});
        }
        cue('stamp');
      }, land));
      timers.push(setTimeout(finish, land + 1150));
    });
  }
  // fresh: straight after a win, so the card fills in with a little ceremony
  function openResult(s, fresh) {
    const won = g.status === 'won', m = g.mistakes, name = daily ? (daily.name || (daily.today ? 'Knot of the day' : `Daily knot No. ${daily.number}`)) : `Knot ${cur + 1}`;
    ref('rTitle').textContent = won ? ['Perfect!', 'Nice one!', 'Got there!', 'Phew!'][m] : 'Still tied';
    ref('rText').textContent = won
      ? (m ? `${name} untied with ${m} mistake${m > 1 ? 's' : ''}.` : `${name} untied without a single mistake.`)
      : `${name} held this time. Here’s how the loop fits together.`;
    if (daily) {
      const note = ref('rNote'), html = daily.note(s || lastS);
      note.innerHTML = html || '';
      note.hidden = !html;
    }
    ref('ring').innerHTML = ringHTML();
    ref('rows').innerHTML = g.guesses.map(r => `<div>${rowCells(r).map(c => c === 'k' ? '<i class="kn-kt"></i>' : `<i class="kn-l${+c + 1}"></i>`).join('')}</div>`).join('');
    act('copy').textContent = site.native ? 'Share result' : 'Copy result';
    ref('copyBox').hidden = true;
    show(resD);
    if (fresh && won) {
      cue('tally', {n: g.guesses.length});
      if (F && F.tally) F.tally(ref('rTitle'), [...ref('rows').children]);
    }
  }
  function openFiles() {
    let solved = 0;
    ref('fileGrid').innerHTML = P.map((p, i) => {
      const x = store.games[i + 1];
      const st = !x ? 'new' : x.status === 'won' ? 'won' : x.status === 'lost' ? 'lost' : Array.isArray(x.guesses) && x.guesses.length ? 'prog' : 'new';
      if (st === 'won') solved++;
      const label = {won: 'untied', lost: 'unsolved', prog: 'in progress', new: 'not started'}[st];
      return `<button type="button" class="kn-file ${st}${i === cur ? ' cur' : ''}" data-i="${i}" aria-label="Knot ${i + 1}, ${label}"><span>${i + 1}</span></button>`;
    }).join('');
    ref('tally').textContent = `${solved} of ${P.length} knots untied.`;
    show(filesD);
  }
  function go(i, first) {
    if (busy || daily) return;
    pinsShown = null;
    cur = (i + P.length) % P.length;
    store.current = cur;
    D = P[cur];
    g = game(cur);
    sel = [];
    render();
    save();
    if (opts.onCase) opts.onCase(cur + 1, !!first);
  }
  function replay() {
    if (busy || daily) return;
    pinsShown = null;
    store.games[cur + 1] = fresh(cur, true);
    g = store.games[cur + 1];
    sel = [];
    render();
    save();
  }
  function pick(c) {
    if (busy || !g || g.status !== 'play') return;
    const w = c.dataset.w, k = sel.indexOf(w);
    if (k > -1) sel.splice(k, 1);
    else if (sel.length < 4) sel.push(w);
    else return;
    c.setAttribute('aria-pressed', String(k < 0));
    meta();
    cue(k < 0 ? 'pick' : 'unpick', {n: sel.length});
    if (k < 0 && sel.length === 4) arm();
  }
  function arm() {
    const b = act('submit');
    if (!b || b.disabled) return;
    b.classList.remove('kn-armed');
    void b.offsetWidth;
    b.classList.add('kn-armed');
    clearTimeout(armT);
    armT = setTimeout(() => b.classList.remove('kn-armed'), 800);
  }
  async function copy(btn) {
    const text = `Knot${daily ? `, daily No. ${daily.number}` : ` No. ${cur + 1}`}\n` + g.guesses.map(r => rowCells(r).map(c => c === 'k' ? KNOT : EMO[+c]).join('')).join('\n');
    if (site.native) { site.native.share({text}); return; }
    const box = ref('copyBox');
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {}
    if (!ok) {
      box.value = text;
      box.hidden = false;
      box.select();
      try { ok = document.execCommand('copy'); } catch (e) {}
      if (ok) box.hidden = true;
    }
    btn.innerHTML = ok ? `Copied` : 'Copy it from the box';
  }

  function onClick(e) {
    const t = e.target, dlg = t.closest('dialog');
    if (dlg && t === dlg) { dlg.close(); return; }
    const card = t.closest('.kn-card');
    if (card) { pick(card); return; }
    const file = t.closest('.kn-file');
    if (file) { filesD.close(); go(+file.dataset.i); return; }
    const a = t.closest('[data-act]');
    if (!a) return;
    switch (a.dataset.act) {
      case 'prev': go(cur - 1); break;
      case 'next': go(cur + 1); break;
      case 'files': openFiles(); break;
      case 'help': show(howD); break;
      case 'submit': submit(); break;
      case 'retry': loadDaily(); break;
      case 'shuffle':
        if (!busy && g && g.status === 'play') { flip(() => { shuffle(g.order); render(); }, {tilt: true, stagger: .014}); save(); cue('shuffle'); }
        break;
      case 'deselect':
        if (!busy && g) { if (sel.length) cue('clear', {n: sel.length}); sel = []; board.querySelectorAll('.kn-card').forEach(c => c.setAttribute('aria-pressed', 'false')); meta(); }
        break;
      case 'result': if (!busy && g) openResult(); break;
      case 'again': replay(); break;
      case 'copy': copy(a); break;
      case 'next-close': resD.close(); go(cur + 1); break;
      case 'again-close': resD.close(); replay(); break;
      case 'close': a.closest('dialog').close(); break;
    }
  }
  root.addEventListener('click', onClick);
  const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); });
  ro.observe(board);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (alive) fit(); });

  if (daily) loadDaily();
  else {
    let first = Number.isInteger(opts.caseIndex) ? opts.caseIndex : store.current;
    if (!(first >= 0 && first < P.length)) first = 0;
    go(first, true);
  }

  return {
    go(n) { if (!daily && Number.isInteger(n) && n >= 1 && n <= P.length && n - 1 !== cur) go(n - 1); },
    state: () => store,
    destroy() {
      alive = false;
      if (party) party(true);
      ro.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(tt);
      root.removeEventListener('click', onClick);
      root.querySelectorAll('dialog').forEach(d => { if (d.open) d.close(); });
      root.innerHTML = '';
    }
  };
}

const site = window.Corkboard = window.Corkboard || {};
site.games = site.games || {};
site.games.knot = {title: 'Knot', cases: P.length, key: KEY, mount};
})();

;
// games/kit.js
/* The kit the newer games are built on: Thread the Needle and Running Stitch so far.
   It draws what every game has (the title, the puzzle picker, How to play, the mistakes, the buttons, the result card,
   the puzzle list and the win) and runs saving, moving between puzzles, mistakes, the win and the loss.
   Each game brings its own board: Corkboard.kit.make(def) returns the {title, cases, key, mount} the site registers.

   def: {id, title, key, count, unit ('thread'), units ('threads'), cls ('tn'), ofDay ('Thread of the day'), lede, how (HTML),
         stamp ('Threaded'), done ('threaded'), lost ('The thread snapped'), lostText(name), see ('See the thread'),
         controls: [[act, label, go]], fresh(i, random), valid(x, i), settle(x, i), board(api)}
   def.board(api) returns the game's controller:
     {enter(), draw(info), pick(el), act(name, el), canSubmit(), selected(), submit(), reveal(), picture(), rows(), cells(row)}
   and may add parade(), resized(), destroy(), part(), how far along the game is from 0 to 1, for its name to show, and
   controls(live), which sets the state of the game's own buttons.

   A daily puzzle (opts.daily from the site: {number, today, saveKey, boardHref, load(), guess(words), lede(s), note(s)}, and name
   for a puzzle that isn't a daily but works like one)
   is checked on the server, which keeps the answers. The controller then also needs fromServer(s, mine), which turns
   the server's state into the game's own (mine is the order the player last left the loose cards in), and keep(),
   the loose cards' order to remember. Its moves go through api.send(words), and the server's mistake count comes back
   through api.mistakeTo(n, els); api.win(s) and api.lose(s) take the server's final state. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICON = (name, alt = '') => (site.icon && site.icon(name)) || alt;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const rng = seed => { let s = seed % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const shuffle = (a, r = Math.random) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MAX = 4;   // mistakes before a puzzle is lost
const TITLES = ['Perfect!', 'Nice one!', 'Got there!', 'Phew!'];

function make(def) {
  const N = def.count, KEY = def.key, unit = def.unit, Unit = cap(def.unit);
  function readStore(saved) {
    let s = saved && typeof saved === 'object' && saved.games ? saved : null;
    if (!s) { try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; } }
    if (!s || typeof s !== 'object' || !s.games || typeof s.games !== 'object') return {current: 0, games: {}};
    return {current: Number.isInteger(s.current) ? s.current : 0, games: s.games};
  }
  const buttons = def.controls.map(([a, label, go]) =>
    `<button class="gk-btn${go ? ' gk-go' : ''}" data-act="${a}" type="button"${a === 'shuffle' ? '' : ' disabled'}>${label}</button>`).join('');
  const template = () => `
<div class="gk ${def.cls}">
  <div class="gk-wrap">
    <header class="gk-top">
      <div class="gk-title"><h1>${site.names ? site.names.title(def.id) : def.title}</h1></div>
      <nav class="gk-nav" aria-label="${cap(def.units)}">
        <button class="gk-chip" data-act="prev" type="button" aria-label="Previous ${unit}">${ICON('prev', '‹')}</button>
        <button class="gk-chip" data-act="files" type="button">No. 1 ${ICON('down', '▾')}</button>
        <button class="gk-chip" data-act="next" type="button" aria-label="Next ${unit}">${ICON('next', '›')}</button>
      </nav>
      <button class="gk-chip gk-help" data-act="help" type="button">Rules</button>
    </header>
    <p class="gk-lede" data-ref="lede">${def.lede}</p>
    <div class="gk-stage">
      <div class="gk-toast" data-ref="toast" role="status" aria-live="polite"></div>
      <div class="gk-board ${def.cls}-board" data-ref="board" role="group" aria-label="Puzzle board"></div>
      <div class="gk-stamp" data-ref="stamp" aria-hidden="true" hidden><div><b>${def.stamp}</b><small data-ref="stampNo">No. 1</small></div></div>
    </div>
    <div class="gk-deck">
    <div class="gk-mist">Mistakes left <span class="gk-sr" data-ref="mleft">${MAX}</span><span class="gk-pins" aria-hidden="true">${'<i></i>'.repeat(MAX)}</span></div>
    <div class="gk-ctrl" data-ref="play">${buttons}</div>
    <div class="gk-ctrl" data-ref="after" hidden>
      <button class="gk-btn gk-go" data-act="result" type="button">${def.see}</button>
      <button class="gk-btn" data-act="again" type="button">Play again</button>
      <button class="gk-btn" data-act="next" type="button">Next ${unit}</button>
    </div>
    </div>
  </div>

  <dialog class="gk-dialog" data-ref="how" aria-labelledby="gk-howT">
    <div class="gk-sheet">
      <button class="gk-x" data-act="close" type="button" aria-label="Close">${ICON('close', '×')}</button>
      <h2 id="gk-howT">How to play</h2>
      ${def.how}
      <p class="gk-small">There are ${N} ${def.units}. Your progress is saved ${site.native ? site.native.here : 'in this browser'}${site.cloud ? ', and in your account if you sign in' : ''}.</p>
    </div>
  </dialog>

  <dialog class="gk-dialog" data-ref="result" aria-labelledby="gk-rT">
    <div class="gk-sheet">
      <button class="gk-x" data-act="close" type="button" aria-label="Close">${ICON('close', '×')}</button>
      <h2 id="gk-rT" data-ref="rTitle"></h2>
      <p data-ref="rText"></p>
      <div data-ref="picture"></div>
      <div class="gk-rows" data-ref="rows" role="img"></div>
      <div class="gk-ctrl">
        <button class="gk-btn gk-go" data-act="copy" type="button">Copy result</button>
        <button class="gk-btn" data-act="next-close" type="button">Next ${unit}</button>
      </div>
      <textarea class="gk-copybox" data-ref="copyBox" rows="6" readonly hidden aria-label="Result to copy"></textarea>
      <p class="gk-again"><button class="gk-link" data-act="again-close" type="button">Play this ${unit} again</button></p>
    </div>
  </dialog>

  <dialog class="gk-dialog" data-ref="files" aria-labelledby="gk-fT">
    <div class="gk-sheet">
      <button class="gk-x" data-act="close" type="button" aria-label="Close">${ICON('close', '×')}</button>
      <h2 id="gk-fT">All ${def.units}</h2>
      <p data-ref="tally"></p>
      <div class="gk-files" data-ref="fileGrid"></div>
      <p class="gk-key"><span><i class="won"></i>${def.done}</span><span><i class="lost"></i>not solved</span><span><i class="prog"></i>started</span></p>
    </div>
  </dialog>
</div>`;

  function mount(root, opts = {}) {
    const daily = opts.daily || null;
    root.innerHTML = template();
    const ref = n => root.querySelector(`[data-ref="${n}"]`), act = n => root.querySelector(`[data-act="${n}"]`);
    const board = ref('board'), toastEl = ref('toast'), stage = root.querySelector('.gk-stage'), stampEl = ref('stamp');
    const pins = [...root.querySelectorAll('.gk-pins i')];
    const howD = ref('how'), resD = ref('result'), filesD = ref('files');
    const F = site.feel || null;
    const ctx = document.createElement('canvas').getContext('2d');
    const store = daily ? null : readStore(opts.saved);
    let cur = 0, g = null, busy = false, alive = true, tt = 0, raf = 0, armT = 0, party = null, pinsShown = null, ctl = null, lastS = null;
    const wait = ms => new Promise(r => setTimeout(r, reduced() ? 0 : ms));
    const cue = (kind, o) => { if (site.cue) site.cue(kind, o); };
    // Today's daily goes by the game's "of the day" name; an older one keeps its number.
    const dayName = daily ? (daily.name || (daily.today ? def.ofDay : `Daily No. ${daily.number}`)) : '';
    const label = () => daily ? dayName : `${Unit} ${cur + 1}`;
    const stampSay = () => `${label()}, ${g.mistakes ? `${g.mistakes} mistake${g.mistakes > 1 ? 's' : ''}` : 'no mistakes'}`;
    if (daily) {
      root.querySelector('.gk-nav').outerHTML = `<nav class="gk-nav" aria-label="Daily ${unit}"><a class="gk-chip gk-daychip" href="#daily">${dayName}</a></nav>`;
      ref('after').innerHTML = `<button class="gk-btn gk-go" data-act="result" type="button">See result</button><a class="gk-btn" href="${daily.boardHref}">Leaderboard</a><a class="gk-btn" href="#daily">All dailies</a>`;
      act('next-close').outerHTML = `<a class="gk-btn" href="${daily.boardHref}">Leaderboard</a>`;
      root.querySelector('.gk-again').hidden = true;
      ref('lede').hidden = true;   // until the puzzle arrives: an older daily gets a line, today's gets none
      howD.querySelector('.gk-small').textContent = `There’s a new daily ${unit} every day at midnight.`;
      ref('rText').insertAdjacentHTML('afterend', '<p class="gk-note" data-ref="rNote" hidden></p>');
    }

    function game(i) {
      let x = store.games[i + 1];
      if (!def.valid(x, i)) x = store.games[i + 1] = def.fresh(i);
      if (def.settle) def.settle(x, i);
      return x;
    }
    // A daily remembers only the order the player left the loose cards in; the server keeps the rest.
    // It shares Hoodwink's and Knot's store, which keeps the last 14 dailies.
    function dailySaves() { try { const s = JSON.parse(localStorage.getItem('corkboard-daily-v1')); return s && typeof s === 'object' ? s : {}; } catch (e) { return {}; } }
    function save() {
      if (daily) {
        if (!g || !ctl.keep) return;
        const all = dailySaves();
        delete all[daily.saveKey];
        all[daily.saveKey] = {order: ctl.keep()};
        const keys = Object.keys(all);
        keys.slice(0, Math.max(0, keys.length - 14)).forEach(k => delete all[k]);
        try { localStorage.setItem('corkboard-daily-v1', JSON.stringify(all)); } catch (e) {}
        return;
      }
      try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
      if (opts.onSave) opts.onSave(store);
    }
    function toast(m, ms = 1500) {
      toastEl.textContent = m;
      toastEl.classList.add('gk-show');
      clearTimeout(tt);
      tt = setTimeout(() => toastEl.classList.remove('gk-show'), ms);
    }
    // Long words shrink until they fit their card.
    function fit(cards = board.querySelectorAll('.gk-card')) {
      if (!cards.length) return;
      const cs = getComputedStyle(cards[0]), base = parseFloat(cs.fontSize), room = cards[0].clientWidth - 10;
      if (!(room > 0)) return;
      ctx.font = `400 ${base}px ${cs.fontFamily}`;
      cards.forEach(c => {
        const s = c.querySelector('span');
        if (!s) return;
        const t = s.textContent, w = ctx.measureText(t).width + t.length * base * 0.01;
        s.style.fontSize = w > room ? Math.max(10, Math.floor(base * room / w * 10) / 10) + 'px' : '';
      });
    }
    // Cards slide from where they were to where they are after change(), keyed by data-w.
    function flip(change, how) {
      const before = new Map();
      board.querySelectorAll('.gk-card').forEach(el => before.set(el.dataset.w, el.getBoundingClientRect()));
      change();
      if (reduced()) return;
      if (F && F.glide(before, board.querySelectorAll('.gk-card'), el => el.dataset.w, how)) return;
      board.querySelectorAll('.gk-card').forEach(el => {
        const b = before.get(el.dataset.w);
        if (!b) return;
        const a = el.getBoundingClientRect(), dx = b.left - a.left, dy = b.top - a.top;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        el.animate([{transform: `translate(${dx}px,${dy}px)`}, {transform: 'none'}], {duration: 420, easing: 'cubic-bezier(.25,.8,.25,1)'});
      });
    }
    function meta() {
      const done = !!g && g.status !== 'play', left = MAX - (g ? g.mistakes : 0);
      if (!party && g) {
        stampEl.hidden = g.status !== 'won';
        stampEl.classList.toggle('gk-set', g.status === 'won');
        ref('stampNo').textContent = stampSay();
      }
      const was = pinsShown;
      pinsShown = left;
      pins.forEach((p, k) => {
        if (k >= left && was !== null && k < was && F && !p.dataset.falling) {
          p.dataset.falling = '1';
          F.drop(p, () => { delete p.dataset.falling; p.classList.toggle('gk-gone', k >= pinsShown); });
        } else if (!p.dataset.falling) p.classList.toggle('gk-gone', k >= left);
      });
      ref('mleft').textContent = String(left);
      if (site.names && g) site.names.show(root.querySelector('h1'), def.id, {part: ctl.part ? ctl.part() : 0, found: g.found ? g.found.length : 0, mistakes: g.mistakes, status: g.status});
      ref('play').hidden = done;
      ref('after').hidden = !done;
      const live = !!g && !busy && !done;
      if (act('submit')) act('submit').disabled = !live || !ctl.canSubmit();
      if (act('deselect')) act('deselect').disabled = !live || !ctl.selected();
      if (act('shuffle')) act('shuffle').disabled = !live;
      if (ctl && ctl.controls) ctl.controls(live);   // the game's own buttons
      const f = act('files');
      if (f) {
        f.innerHTML = `No. ${cur + 1} ${ICON('down', '▾')}`;
        f.setAttribute('aria-label', `${Unit} ${cur + 1} of ${N}, choose a ${unit}`);
      }
    }
    function render(info) {
      if (!g) return;
      ctl.draw(info || {});
      fit();
      meta();
    }
    function show(d) { try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } }
    // A button wakes up when it's the one to press (Submit when a guess is ready): it springs up and fills in.
    function arm(n = 'submit') {
      const b = act(n);
      if (!b || b.disabled) return;
      b.classList.remove('gk-armed');
      void b.offsetWidth;
      b.classList.add('gk-armed');
      clearTimeout(armT);
      armT = setTimeout(() => b.classList.remove('gk-armed'), 800);
    }
    // A wrong guess: the cards shake and one of the dots falls. True when that was the last one.
    async function mistake(els = []) {
      g.mistakes++;
      els.forEach(el => el.classList.add('gk-shake'));
      cue('wrong');
      meta();
      await wait(400);
      els.forEach(el => el.classList.remove('gk-shake'));
      return g.mistakes >= MAX;
    }
    // A daily's mistake: the server says how many there are now.
    async function mistakeTo(n, els = []) {
      g.mistakes = n;
      els.forEach(el => el.classList.add('gk-shake'));
      cue('wrong');
      meta();
      await wait(400);
      els.forEach(el => el.classList.remove('gk-shake'));
      return g.mistakes >= MAX;
    }
    // A daily's move goes to the server. If the answer is slow, the button says it's checking.
    // Resolves to the server's state, or null after showing what went wrong.
    async function send(words, button = 'submit') {
      let settled = false;
      const req = daily.guess(words).then(s => ({s}), e => ({e}));
      const b = act(button), was = b ? b.innerHTML : '';
      const slow = setTimeout(() => { if (!settled && alive && b) { b.classList.add('gk-checking'); b.textContent = 'Checking…'; } }, 450);
      const {s, e} = await req;
      settled = true;
      clearTimeout(slow);
      if (b && b.classList.contains('gk-checking')) { b.classList.remove('gk-checking'); b.innerHTML = was; }
      if (!alive) return null;
      if (e || !s) { toast(e ? e.message : 'Something went wrong. Try again.', 3200); return null; }
      lastS = s;
      return s;
    }
    // The win: the game's pieces pulse in turn, the words land across the board and paper flies. A tap or a key skips to the end.
    function celebrate() {
      return new Promise(done => {
        const anims = [], timers = [];
        let bits = null;
        const eat = e => { e.stopPropagation(); e.preventDefault(); };
        const finish = skipped => {
          if (party !== finish) return;
          party = null;
          timers.forEach(clearTimeout);
          anims.forEach(a => { try { a.finish(); } catch (e) {} });
          if (skipped === true && bits) bits.remove();
          root.removeEventListener('pointerdown', skip, true);
          removeEventListener('keydown', skip, true);
          stampEl.classList.add('gk-set');
          if (skipped === true) {
            addEventListener('click', eat, {capture: true, once: true});
            setTimeout(() => removeEventListener('click', eat, true), 600);
          }
          done();
        };
        const skip = () => finish(true);
        party = finish;
        stampEl.classList.remove('gk-set');
        ref('stampNo').textContent = stampSay();
        stampEl.hidden = false;
        if (reduced()) {
          anims.push(stampEl.animate([{opacity: 0}, {opacity: 1}], {duration: 250, fill: 'backwards'}));
          cue('stamp');
          timers.push(setTimeout(finish, 900));
          return;
        }
        root.addEventListener('pointerdown', skip, true);
        addEventListener('keydown', skip, true);
        cue('roll');
        const parts = ctl.parade ? ctl.parade() : [...board.querySelectorAll('.gk-band')], step = 440 / Math.max(4, parts.length);
        parts.forEach((b, k) => {
          anims.push(b.animate([{transform: 'none'}, {transform: 'scale(1.025)', offset: .4}, {transform: 'none'}], {duration: 320, delay: k * step, easing: 'ease-out'}));
        });
        const at = 560, land = at + 200, flat = 'translate(-50%,-50%) rotate(-3deg)';
        anims.push(stampEl.animate([
          {opacity: 0, transform: 'translate(-50%,-50%) rotate(-9deg) scale(2)', easing: 'cubic-bezier(.6,0,.95,.55)'},
          {opacity: 1, transform: 'translate(-50%,-50%) rotate(-2.5deg) scale(.95)', offset: .62, easing: 'ease-out'},
          {opacity: 1, transform: flat}], {duration: 320, delay: at, fill: 'backwards'}));
        timers.push(setTimeout(() => {
          anims.push(stage.animate([{transform: 'none'}, {transform: 'translateY(6px)'}, {transform: 'translateY(-1px)'}, {transform: 'none'}], {duration: 240, easing: 'ease-out'}));
          if (F && F.burst) {
            const r = stampEl.getBoundingClientRect();
            bits = F.burst(r.left + r.width / 2, r.top + r.height / 2, {n: g.mistakes ? 50 : 72, w: r.width * .8, h: r.height * .5});
          }
          cue('stamp');
        }, land));
        timers.push(setTimeout(finish, land + 1150));
      });
    }
    async function win(s) {
      if (s) lastS = s;
      g.status = 'won';
      save();
      await wait(F && F.live() ? 520 : 250);
      if (!alive) return;
      await celebrate();
      if (!alive) return;
      busy = false;
      meta();
      openResult(true);
    }
    async function lose(s) {
      if (s) lastS = s;
      g.status = 'lost';
      save();
      meta();
      await wait(600);
      if (!alive) return;
      await ctl.reveal();
      if (!alive) return;
      save();
      await wait(300);
      if (!alive) return;
      busy = false;
      render();
      openResult();
    }
    function openResult(fresh) {
      const won = g.status === 'won', m = g.mistakes;
      const name = daily ? (daily.name || (daily.today ? def.ofDay : `Daily ${unit} No. ${daily.number}`)) : `${Unit} ${cur + 1}`;
      ref('rTitle').textContent = won ? TITLES[m] : def.lost;
      ref('rText').textContent = won
        ? (m ? `${name} ${def.done} with ${m} mistake${m > 1 ? 's' : ''}.` : `${name} ${def.done} without a single mistake.`)
        : def.lostText(name);
      if (daily) {
        const note = ref('rNote'), html = daily.note(lastS);
        note.innerHTML = html || '';
        note.hidden = !html;
      }
      ref('picture').innerHTML = ctl.picture();
      const rows = ctl.rows();
      ref('rows').innerHTML = rows.map(r => `<div>${ctl.cells(r).map(c => `<i class="${c}"></i>`).join('')}</div>`).join('');
      ref('rows').setAttribute('aria-label', def.rowsLabel);
      act('copy').textContent = site.native ? 'Share result' : 'Copy result';
      ref('copyBox').hidden = true;
      show(resD);
      if (fresh && won) {
        cue('tally', {n: rows.length});
        if (F && F.tally) F.tally(ref('rTitle'), [...ref('rows').children]);
      }
    }
    async function copy(btn) {
      const text = `${def.title}${daily ? `, daily No. ${daily.number}` : ` No. ${cur + 1}`}\n` + ctl.rows().map(r => ctl.cells(r).map(def.emoji).join('')).join('\n');
      if (site.native) { site.native.share({text}); return; }
      const box = ref('copyBox');
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {}
      if (!ok) {
        box.value = text;
        box.hidden = false;
        box.select();
        try { ok = document.execCommand('copy'); } catch (e) {}
        if (ok) box.hidden = true;
      }
      btn.innerHTML = ok ? `Copied` : 'Copy it from the box';
    }
    function openFiles() {
      if (daily) return;
      let solved = 0;
      ref('fileGrid').innerHTML = Array.from({length: N}, (_, i) => {
        const x = store.games[i + 1];
        const st = !x ? 'new' : x.status === 'won' ? 'won' : x.status === 'lost' ? 'lost' : Array.isArray(x.guesses) && x.guesses.length ? 'prog' : 'new';
        if (st === 'won') solved++;
        const said = {won: def.done, lost: 'unsolved', prog: 'in progress', new: 'not started'}[st];
        return `<button type="button" class="gk-file ${st}${i === cur ? ' cur' : ''}" data-i="${i}" aria-label="${Unit} ${i + 1}, ${said}"><span>${i + 1}</span></button>`;
      }).join('');
      ref('tally').textContent = `${solved} of ${N} ${def.units} ${def.done}.`;
      show(filesD);
    }
    function go(i, first) {
      if (busy || daily) return;
      pinsShown = null;
      cur = (i + N) % N;
      store.current = cur;
      g = game(cur);
      ctl.enter();
      render({fresh: true});
      save();
      if (opts.onCase) opts.onCase(cur + 1, !!first);
    }
    function replay() {
      if (busy || daily) return;
      pinsShown = null;
      store.games[cur + 1] = def.fresh(cur, true);
      g = store.games[cur + 1];
      ctl.enter();
      render({fresh: true});
      save();
    }

    function wait4(msg, retry) {
      board.innerHTML = `<div class="gk-wait"><p>${esc(msg)}</p>${retry ? '<button class="gk-btn" data-act="retry" type="button">Try again</button>' : ''}</div>`;
    }
    async function loadDaily() {
      pinsShown = null;
      g = null;
      meta();
      wait4(`Fetching the ${unit}…`);
      let s;
      try { s = await daily.load(); } catch (e) { if (alive) wait4(e.message, true); return; }
      if (!alive) return;
      if (!s) { wait4(`There’s no daily ${unit} for this day.`); return; }
      lastS = s;
      const mine = (dailySaves()[daily.saveKey] || {}).order;
      g = ctl.fromServer(s, Array.isArray(mine) ? mine : null);
      const lede = daily.lede(s);
      ref('lede').textContent = lede;
      ref('lede').hidden = !lede;
      ctl.enter();
      render({fresh: true});
    }

    const api = {
      root, board, stage, ref, act, F, MAX, cue, wait, toast, flip, fit, save, meta, render, arm, mistake, mistakeTo, send, win, lose, shuffle, esc, cap, daily,
      get g() { return g; }, get cur() { return cur; }, get busy() { return busy; }, set busy(v) { busy = v; meta(); },
      alive: () => alive, reduced
    };
    ctl = def.board(api);

    function onClick(e) {
      const t = e.target, dlg = t.closest('dialog');
      if (dlg && t === dlg) { dlg.close(); return; }
      const card = t.closest('.gk-card');
      if (card && board.contains(card)) { if (!busy && g && g.status === 'play') ctl.pick(card); return; }
      const file = t.closest('.gk-file');
      if (file) { filesD.close(); go(+file.dataset.i); return; }
      const a = t.closest('[data-act]');
      if (!a) return;
      switch (a.dataset.act) {
        case 'prev': go(cur - 1); break;
        case 'next': go(cur + 1); break;
        case 'files': openFiles(); break;
        case 'help': show(howD); break;
        case 'submit': if (!busy && g && g.status === 'play' && ctl.canSubmit()) ctl.submit(); break;
        case 'result': if (!busy && g) openResult(); break;
        case 'again': replay(); break;
        case 'copy': copy(a); break;
        case 'next-close': resD.close(); go(cur + 1); break;
        case 'again-close': resD.close(); replay(); break;
        case 'close': a.closest('dialog').close(); break;
        case 'retry': if (daily) loadDaily(); break;
        default: if (!busy && g && g.status === 'play') ctl.act(a.dataset.act, a);
      }
    }
    root.addEventListener('click', onClick);
    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { fit(); if (ctl.resized) ctl.resized(); }); });
    ro.observe(board);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (alive) { fit(); if (ctl.resized) ctl.resized(); } });

    if (daily) loadDaily();
    else {
      let first = Number.isInteger(opts.caseIndex) ? opts.caseIndex : store.current;
      if (!(first >= 0 && first < N)) first = 0;
      go(first, true);
    }

    return {
      go(n) { if (!daily && Number.isInteger(n) && n >= 1 && n <= N && n - 1 !== cur) go(n - 1); },
      state: () => (daily ? null : store),
      destroy() {
        alive = false;
        if (party) party(true);
        ro.disconnect();
        cancelAnimationFrame(raf);
        clearTimeout(tt);
        clearTimeout(armT);
        if (ctl.destroy) ctl.destroy();
        root.removeEventListener('click', onClick);
        root.querySelectorAll('dialog').forEach(d => { if (d.open) d.close(); });
        root.innerHTML = '';
      }
    };
  }
  return {title: def.title, cases: N, key: KEY, mount};
}

site.kit = {make, rng, shuffle, esc, cap, reduced, ICON, MAX};
})();

;
// games/thread-the-needle.js
/* Thread the Needle: nine cards make one thread, and each pair of neighbours makes one word (flag, pole, star: flagpole,
   polestar). The first card is threaded already; the player adds the rest one at a time. Built on games/kit.js.
   Any card that makes a word with the end of the thread goes on, even when it leads nowhere, and only one order uses all
   nine cards. A card that makes no word is a mistake, and so is each card taken back off with Unpick.
   Each puzzle lists the words in thread order, then every other pair among its nine cards that makes a word: the wrong
   turns the game has to accept. tools/thread_check.py checks there is one thread and no wrong turn runs too deep. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};
const K = site.kit;
const P = [
  ['FLAG POLE STAR RED HEAD LOCK STEP MOTHER SHIP', 'FLAG SHIP|HEAD SHIP|STAR SHIP'],
  ['DAY DREAM BOAT HOUSE WORK SHOP FRONT LINE MAN', 'BOAT MAN|FRONT MAN|HOUSE BOAT|HOUSE MAN|WORK DAY|WORK HOUSE|WORK MAN'],
  ['HOT KEY NOTE BOOK END EAR RING WORM HOLE', 'BOOK WORM|EAR WORM|END NOTE|KEY HOLE|KEY RING'],
  ['SEA SIDE KICK BACK DROP OUT POST CARD BOARD', 'BACK BOARD|BACK SIDE|DROP KICK|OUT BACK|OUT BOARD|OUT SIDE|SEA BOARD|SIDE BOARD'],
  ['WORK HORSE HAIR PIN HEAD LAMP POST MAN HOLE', 'HEAD MAN|HORSE MAN|PIN HOLE|WORK MAN'],
  ['ROSE WOOD CUT BACK HAND STAND OFF ICE HOUSE', 'BACK HOUSE|CUT OFF|HAND OFF|OFF HAND|WOOD HOUSE'],
  ['SIDE SHOW DOWN TURN OVER NIGHT LIFE TIME LINE', 'DOWN SIDE|DOWN TIME|LIFE LINE|NIGHT TIME|OVER TIME|OVER TURN|SHOW TIME|SIDE LINE|TURN DOWN'],
  ['LIFT OFF HAND GUN PLAY BACK FIRE BALL ROOM', 'BACK HAND|BACK ROOM|GUN FIRE|HAND BALL|HAND OFF|PLAY OFF|PLAY ROOM'],
  ['OVER SAW MILL STONE WALL PAPER WORK HOUSE MATE', 'HOUSE WORK|MILL WORK|OVER WORK|STONE WORK|WORK MATE'],
  ['BACK STOP OVER LOOK OUT BREAK UP LAND MARK', 'BACK UP|BREAK OUT|LOOK UP|MARK UP|OUT BACK|OUT LAND|OUT LOOK|OVER LAND']
].map(([w, more]) => {
  const words = w.split(' '), joins = new Set(words.slice(1).map((b, n) => `${words[n]}>${b}`));
  more.split('|').forEach(p => joins.add(p.replace(' ', '>')));
  return {words, joins};
});

const KEY = 'thread-the-needle-v2';
const said = (a, b) => (a + b).toLowerCase();   // every join is a closed compound, so the word is the two run together

function fresh(i, random) {
  const ws = P[i].words, r = random ? Math.random : K.rng(6151 * (i + 1));
  let rest, n = 0;
  // Never deal the next card straight after the last one in reading order: that would give the first step away.
  do { rest = K.shuffle(ws.slice(1), r); n++; } while (n < 30 && rest[0] === ws[1]);
  return {order: [ws[0], ...rest], k: 1, mistakes: 0, guesses: [], wrong: [], status: 'play'};
}
// Any thread the rules allow is a fair save: it starts on the first card and every neighbour makes a word.
function valid(x, i) {
  const {words: ws, joins} = P[i];
  if (!x || !Array.isArray(x.order) || !Array.isArray(x.guesses) || !Array.isArray(x.wrong)) return false;
  if (!Number.isInteger(x.mistakes) || x.mistakes < 0 || x.mistakes > K.MAX) return false;
  if (!Number.isInteger(x.k) || x.k < 1 || x.k > ws.length || !['play', 'won', 'lost'].includes(x.status)) return false;
  if (x.order.slice().sort().join('|') !== ws.slice().sort().join('|') || x.order[0] !== ws[0]) return false;
  if (!x.guesses.every(q => Array.isArray(q) && typeof q[0] === 'string' && [0, 1, 2].includes(q[1]))) return false;
  if (x.status === 'won' && x.k < ws.length) return false;
  return x.order.slice(1, x.k).every((w, n) => joins.has(`${x.order[n]}>${w}`));
}
function settle(x, i) {
  if (x.status === 'lost') { x.order = P[i].words.slice(); x.k = x.order.length; }
}

function board(api) {
  // In a daily the server holds the thread and its joins: it says after each move whether the thread is stuck,
  // and shows the real thread (known) once the daily is over.
  let sel = null, grow = -1, svg = null, known = null;
  const daily = api.daily;
  const truth = () => (daily ? known : P[api.cur].words);
  const end = () => api.g.order[api.g.k - 1];
  const joins = (a, b) => P[api.cur].joins.has(`${a}>${b}`);
  // Stuck: cards are left, but none of them makes a word with the end of the thread.
  const stuck = () => {
    const g = api.g;
    if (daily) return !!g.stuck && g.k < g.order.length;
    return g.k < g.order.length && !g.order.slice(g.k).some(w => joins(end(), w));
  };
  const stuckSay = () => `Nothing left joins on after ${end()}. Unpick to go back.`;
  function draw() {
    const g = api.g, last = g.k - 1, limp = g.status === 'play' && stuck();
    api.board.classList.toggle('tn-stuck', limp);
    api.board.innerHTML = g.order.map((w, s) => {
      const on = s < g.k, cls = 'gk-card tn-card' + (on ? ' tn-on' : '') + (s === last ? ' tn-end' : '');
      const tell = on ? `, ${s === 0 ? 'start of the thread' : `threaded, number ${s + 1}`}` : '';
      return `<button type="button" class="${cls}" data-w="${w}" aria-pressed="${sel === w}"${on ? ' aria-disabled="true"' : ''} aria-label="${w}${tell}">${on ? `<b class="tn-no" aria-hidden="true">${s + 1}</b>` : ''}<span>${w}</span></button>`;
    }).join('') + '<svg class="tn-line" aria-hidden="true"></svg>';
    svg = api.board.querySelector('.tn-line');
    thread(limp);
  }
  // The thread runs along the top of each threaded card, dips across the gap to the next, and at the end of a row loops
  // round the edge and back along the gap below to start the next row. The needle sits where the next card will go,
  // and droops when nothing left can follow.
  function thread(limp = api.board.classList.contains('tn-stuck')) {
    if (!svg) return;
    const g = api.g, B = api.board.getBoundingClientRect(), cards = [...api.board.querySelectorAll('.tn-card')];
    if (!cards.length || !(B.width > 0)) return;
    const box = cards.map(c => ({l: c.offsetLeft, r: c.offsetLeft + c.offsetWidth, t: c.offsetTop, b: c.offsetTop + c.offsetHeight}));   // where each card belongs, even while it's still on its way there
    svg.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`);
    svg.setAttribute('width', B.width);
    svg.setAttribute('height', B.height);
    const y = s => box[s].t + 15, segs = [];
    for (let s = 0; s < g.k; s++) {
      const a = box[s], first = s === 0;
      segs.push(`M${(a.l + (first ? 12 : 0)).toFixed(1)} ${y(s).toFixed(1)}H${a.r.toFixed(1)}`);   // across the card
      if (s + 1 >= g.k) break;
      const b = box[s + 1];
      if (Math.abs(b.t - a.t) < 4) {
        const mx = (a.r + b.l) / 2;
        segs.push(`M${a.r.toFixed(1)} ${y(s).toFixed(1)}Q${mx.toFixed(1)} ${(y(s) + 6).toFixed(1)} ${b.l.toFixed(1)} ${y(s + 1).toFixed(1)}`);
      } else {
        const gap = (a.b + b.t) / 2, R = B.width + 7, L = -7;
        segs.push(`M${a.r.toFixed(1)} ${y(s).toFixed(1)}C${(R + 3).toFixed(1)} ${y(s).toFixed(1)} ${R.toFixed(1)} ${gap.toFixed(1)} ${(B.width - 12).toFixed(1)} ${gap.toFixed(1)}` +
          `H12C${L.toFixed(1)} ${gap.toFixed(1)} ${(L - 3).toFixed(1)} ${y(s + 1).toFixed(1)} ${b.l.toFixed(1)} ${y(s + 1).toFixed(1)}`);
      }
    }
    const e = box[g.k - 1], more = g.k < cards.length, wrapNext = more && box[g.k] && Math.abs(box[g.k].t - e.t) > 4;
    const nx = e.r + (wrapNext && !limp ? 2 : 3), ny = y(g.k - 1), turn = limp ? 38 : wrapNext ? 90 : 0;
    svg.innerHTML = segs.map((d, n) => `<path class="tn-s${n >= grow && grow > -1 ? ' tn-grow' : ''}" d="${d}"/>`).join('') +
      `<circle class="tn-knot" cx="${(box[0].l + 12).toFixed(1)}" cy="${y(0).toFixed(1)}" r="5"/>` +
      (more ? `<g class="tn-needle" transform="translate(${nx.toFixed(1)} ${ny.toFixed(1)}) rotate(${turn})"><path d="M-3 0C-3-3-1-3.4 3-3.3C18-2.9 33-1.5 46 0 33 1.5 18 2.9 3 3.3-1 3.4-3 3-3 0Z"/><ellipse cx="4.6" cy="0" rx="4" ry="1.2"/></g>` : '');
    if (grow > -1 && !api.reduced()) svg.querySelectorAll('.tn-grow').forEach((p, n) => {
      const len = p.getTotalLength();
      p.animate([{strokeDasharray: `${len} ${len}`, strokeDashoffset: len}, {strokeDasharray: `${len} ${len}`, strokeDashoffset: 0}], {duration: 380, delay: n * 120, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'backwards'});
    });
    grow = -1;
  }
  async function add(w, how = 'solve') {
    const g = api.g, at = g.order.indexOf(w);
    [g.order[g.k], g.order[at]] = [g.order[at], g.order[g.k]];
    g.k++;
    sel = null;
    grow = 2 * g.k - 3;   // the gap into the new card and the line across it
    api.flip(() => api.render(), {bounce: .25});
    api.cue(how, {n: Math.min(4, 1 + Math.floor((g.k - 2) / 2))});
    api.save();
  }
  // The last card comes off: its stretch of thread winds back first. The card stays where it is, first of the loose ones.
  async function drop() {
    const g = api.g, paths = svg ? [...svg.querySelectorAll('.tn-s')].slice(-2).reverse() : [];
    if (!api.reduced()) {
      const runs = paths.map((p, n) => {
        const len = p.getTotalLength();
        return p.animate([{strokeDasharray: `${len} ${len}`, strokeDashoffset: 0}, {strokeDasharray: `${len} ${len}`, strokeDashoffset: -len}], {duration: 200, delay: n * 150, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards'}).finished.catch(() => {});
      });
      await Promise.all(runs);
    }
    if (!api.alive()) return;
    g.k--;
    api.render();
  }
  // A daily's move or unpick that the server has answered: the board follows its state.
  function follow(s) {
    const g = api.g;
    g.wrong = s.wrong.slice();
    g.stuck = s.stuck;
    if (s.groups) known = s.groups.thread;
    if (s.grid) g.guesses = s.grid;
  }
  return {
    fromServer(s, mine) {
      known = s.groups ? s.groups.thread : null;
      const loose = mine && mine.length === s.board.length && s.board.every(w => mine.includes(w)) ? mine.slice() : s.board.slice();
      const g = {order: s.thread.concat(loose), k: s.thread.length, mistakes: s.mistakes, guesses: s.grid || [], wrong: s.wrong.slice(), status: s.status, stuck: s.stuck};
      if (g.status === 'lost' && known) { g.order = known.slice(); g.k = known.length; g.stuck = false; }
      return g;
    },
    keep: () => api.g.order.slice(api.g.k),
    enter() {
      sel = null; grow = -1;
      if (api.g.status === 'play' && stuck()) setTimeout(() => { if (api.alive() && api.g.status === 'play' && stuck()) api.toast(stuckSay(), 2600); }, 50);
    },
    draw,
    resized: () => thread(),
    controls(live) {
      const b = api.act('unpick');
      if (b) b.disabled = !live || api.g.k < 2;
    },
    pick(el) {
      const w = el.dataset.w, g = api.g;
      if (g.order.indexOf(w) < g.k) { api.toast(w === g.order[0] ? 'The thread starts here' : 'That one’s on the thread'); return; }
      if (stuck()) { api.toast(stuckSay(), 2600); api.arm('unpick'); return; }
      const was = sel;
      sel = sel === w ? null : w;
      api.board.querySelectorAll('.tn-card').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.w === sel)));
      api.meta();
      api.cue(sel ? 'pick' : 'unpick', {n: 1});
      if (sel && !was) api.arm();
    },
    async act(name) {
      const g = api.g;
      if (name === 'shuffle') {
        api.flip(() => { g.order = g.order.slice(0, g.k).concat(api.shuffle(g.order.slice(g.k))); api.render(); }, {tilt: true, stagger: .014});
        api.save();
        api.cue('shuffle');
        return;
      }
      if (name !== 'unpick') return;
      if (g.k < 2) { api.toast('The first card stays on'); return; }
      const w = end();
      api.busy = true;
      sel = null;
      if (daily) {
        const s = await api.send(['-'], 'unpick');
        if (!api.alive()) return;
        if (!s) { api.busy = false; return; }
        api.cue('unpick', {n: 1});
        follow(s);
        await drop();
        if (!api.alive()) return;
        await api.mistakeTo(s.mistakes, []);
        if (!api.alive()) return;
        api.save();
        if (s.status === 'lost') { await api.lose(s); return; }
        api.toast(`${w} is off the thread`);
        api.busy = false;
        return;
      }
      for (let n = g.guesses.length - 1; n >= 0; n--) if (g.guesses[n][0] === w && g.guesses[n][1] === 1) { g.guesses[n][1] = 2; break; }
      api.cue('unpick', {n: 1});
      await drop();
      if (!api.alive()) return;
      const out = await api.mistake([]);
      if (!api.alive()) return;
      api.save();
      if (out) { await api.lose(); return; }
      api.toast(`${w} is off the thread`);
      api.busy = false;
    },
    canSubmit: () => !!sel && !stuck(),
    selected: () => (sel ? 1 : 0),
    async submit() {
      const g = api.g, from = end(), key = `${from}>${sel}`;
      if (g.wrong.includes(key)) { api.toast('Already tried'); return; }
      api.busy = true;
      const el = api.board.querySelector(`.tn-card[data-w="${sel}"]`), w = sel;
      const req = daily ? api.send([w]) : null;
      el.classList.add('gk-hop');
      await api.wait(330);
      if (!api.alive()) return;
      if (daily) {
        const s = await req;
        if (!api.alive()) return;
        el.classList.remove('gk-hop');
        if (!s) { api.busy = false; return; }
        follow(s);
        if (s.result === 'already') { api.toast('Already tried'); api.busy = false; return; }
        if (s.result === 'threaded') {
          await add(w);
          if (!api.alive()) return;
          if (s.status === 'won') { api.toast(api.cap(said(from, w)), 1300); await api.win(s); return; }
          if (stuck()) {
            api.toast(`${api.cap(said(from, w))}, but nothing left joins on after ${w}`, 2800);
            api.busy = false;
            api.arm('unpick');
            return;
          }
          api.toast(api.cap(said(from, w)), 1300);
          api.busy = false;
          return;
        }
        api.toast(`${from} and ${w} don’t make one word`, 2200);
        await api.mistakeTo(s.mistakes, [el]);
        sel = null;
        if (!api.alive()) return;
        if (s.status === 'lost') { await api.lose(s); return; }
        el.setAttribute('aria-pressed', 'false');
        api.busy = false;
        return;
      }
      el.classList.remove('gk-hop');
      if (joins(from, sel)) {
        const w = sel;
        g.guesses.push([w, 1]);
        await add(w);
        if (!api.alive()) return;
        if (g.k === g.order.length) { api.toast(api.cap(said(from, w)), 1300); await api.win(); return; }
        if (stuck()) {
          api.toast(`${api.cap(said(from, w))}, but nothing left joins on after ${w}`, 2800);
          api.busy = false;
          api.arm('unpick');
          return;
        }
        api.toast(api.cap(said(from, w)), 1300);
      } else {
        g.guesses.push([sel, 0]);
        g.wrong.push(key);
        api.toast(`${from} and ${sel} don’t make one word`, 2200);
        const out = await api.mistake([el]);
        sel = null;
        if (out) { await api.lose(); return; }
        if (!api.alive()) return;
        el.setAttribute('aria-pressed', 'false');
      }
      api.busy = false;
      api.save();
    },
    // After the fourth mistake: any wrong turn comes off, then the true thread runs out to the end.
    async reveal() {
      const g = api.g, ws = truth();
      if (!ws) return;
      sel = null;
      while (g.k > 1 && g.order.slice(0, g.k).some((w, n) => w !== ws[n]) && api.alive()) { await drop(); await api.wait(120); }
      while (g.k < ws.length && api.alive()) { await add(ws[g.k], 'reveal'); await api.wait(360); }
    },
    parade: () => [...api.board.querySelectorAll('.tn-card')],
    part: () => api.g.k / api.g.order.length,   // how far the needle in the name has got
    picture() {
      const ws = truth() || api.g.order.slice(0, api.g.k);
      return `<ol class="tn-chain" aria-label="The thread">${ws.map((w, n) => `<li><b>${w}</b>${n + 1 < ws.length ? `<small>${said(w, ws[n + 1])}</small>` : ''}</li>`).join('')}</ol>`;
    },
    // Four picks to a row: yellow for a card that stayed on, orange for one that came back off, an outline for a card that made no word.
    rows() { const out = [], gs = api.g.guesses; for (let n = 0; n < gs.length; n += 4) out.push(gs.slice(n, n + 4)); return out; },
    cells: row => row.map(([, s]) => (s === 1 ? 'gk-l1' : s === 2 ? 'gk-l3' : 'gk-miss'))
  };
}

site.games = site.games || {};
site.games['thread-the-needle'] = K.make({
  id: 'thread-the-needle', title: 'Thread the Needle', key: KEY, count: P.length, unit: 'thread', units: 'threads', cls: 'tn', ofDay: 'Thread of the day',
  lede: 'Add the cards one at a time. Each one has to make a word with the card before it.',
  how: `<p>Nine cards make one long thread. Read along it and every pair of neighbours makes one word, so DOG then HOUSE then HOLD gives doghouse and household.</p>
      <ul>
        <li>The first card is threaded already. Tap the card you think comes next, then press <b>Thread</b>.</li>
        <li>If it makes a word with the end of the thread, it goes on, right or wrong. Only one order uses all nine cards, so a wrong turn leaves you with cards that won’t join.</li>
        <li>A card that doesn’t make a word is a mistake. <b>Unpick</b> takes the last card off again, and that counts as a mistake too.</li>
        <li>Four mistakes and the thread snaps.</li>
      </ul>
      <ol class="tn-chain tn-eg" aria-hidden="true"><li><b>Dog</b><small>doghouse</small></li><li><b>House</b><small>household</small></li><li><b>Hold</b></li></ol>`,
  stamp: 'Threaded', done: 'threaded', see: 'See the thread', lost: 'The thread snapped',
  lostText: name => `${name} snapped this time. Here’s how the thread runs.`,
  rowsLabel: 'Your picks in order, four to a row: yellow for a card that stayed on the thread, orange for one you unpicked, an outline for a card that made no word',
  emoji: c => (c === 'gk-l1' ? '🟨' : c === 'gk-l3' ? '🟧' : '⬜'),
  controls: [['shuffle', 'Shuffle'], ['unpick', 'Unpick'], ['submit', 'Thread', true]],
  fresh, valid, settle, board
});
})();

;
// games/running-stitch.js
/* Running Stitch: sixteen cards make four groups of four, and each group has an order (planets out from the Sun, a word
   ladder). A group only counts when its four cards are picked in order, first to last or last to first. Built on games/kit.js.
   Each puzzle lists its groups, each with the rule for its order and its words in that order. Every puzzle has one group
   ordered by the words themselves, and at least one card that would fit a second group if that group were a card short.
   tools/running_stitch_check.py checks the sixteen cards split only one way. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};
const K = site.kit;
const P = [
  [['Change one letter at a time', 'COLD CORD CARD WARD'], ['Temperatures, coldest first', 'FREEZING COOL HOT BOILING'], ['Bridge suits, lowest first', 'CLUBS DIAMONDS HEARTS SPADES'], ['Times of day, from dawn', 'DAWN NOON DUSK MIDNIGHT']],
  [['Sound like numbers, smallest first', 'WON TOO FOR ATE'], ['Playing cards, lowest first', 'TEN JACK QUEEN KING'], ['Musical notes, shortest first', 'QUAVER CROTCHET MINIM SEMIBREVE'], ['Ages of history, earliest first', 'STONE COPPER BRONZE IRON']],
  [['One more letter each time', 'EAR HEAR HEART HEARTH'], ['Body parts, top to bottom', 'HEAD SHOULDER HIP KNEE'], ['Imperial measures, smallest first', 'GILL PINT QUART GALLON'], ['Months, in order', 'JANUARY APRIL JULY OCTOBER']],
  [['The vowel moves on, from A to O', 'TAN TEN TIN TON'], ['Wedding anniversaries, earliest first', 'PAPER COTTON LEATHER WOOD'], ['Chinese zodiac, in order', 'RAT OX TIGER RABBIT'], ['Baseball bases, in running order', 'FIRST SECOND THIRD HOME']],
  [['Hidden numbers, smallest first', 'MONEY NETWORK WEIGHT OFTEN'], ['Imperial weights, lightest first', 'OUNCE POUND STONE TON'], ['Planets, out from the Sun', 'VENUS MARS SATURN URANUS'], ['Seasons, from spring', 'SPRING SUMMER AUTUMN WINTER']],
  [['Rhyme with one, two, three and four', 'SUN SHOE TREE DOOR'], ['An oak’s life, from the start', 'ACORN SEEDLING SAPLING OAK'], ['Army units, smallest first', 'SQUAD PLATOON COMPANY BATTALION'], ['Greek letters, in order', 'ALPHA DELTA SIGMA OMEGA']],
  [['Sound like letters, A to Z', 'SEA EYE TEA WHY'], ['Bodies of water, smallest first', 'PUDDLE POND LAKE OCEAN'], ['Meals, earliest first', 'BREAKFAST BRUNCH LUNCH SUPPER'], ['Snooker balls, lowest value first', 'YELLOW GREEN BROWN PINK']],
  [['One more letter each time', 'RAN RAIN TRAIN STRAIN'], ['Wet weather, lightest first', 'MIST DRIZZLE SHOWER DOWNPOUR'], ['Getting about, slowest first', 'WALK BIKE CAR PLANE'], ['Navy ranks, lowest first', 'ENSIGN LIEUTENANT COMMANDER ADMIRAL']],
  [['Each makes a word with the next', 'FOOT BALL ROOM MATE'], ['Imperial lengths, shortest first', 'INCH YARD FURLONG MILE'], ['American school years, first to last', 'FRESHMAN SOPHOMORE JUNIOR SENIOR'], ['Loudness in music, quietest first', 'PIANISSIMO PIANO FORTE FORTISSIMO']],
  [['Hide a run of three letters, earliest first', 'DEFT HIJACK CANOPY STUDY'], ['Best to worst', 'BEST BETTER WORSE WORST'], ['Waves, longest first', 'RADIO MICROWAVE INFRARED ULTRAVIOLET'], ['NATO alphabet, in order', 'BRAVO ECHO HOTEL LIMA']]
].map(p => p.map(([n, w]) => [n, w.split(' ')]));

const KEY = 'running-stitch-v2';
const groupsOf = i => P[i].map(g => g[1]);
const same = (a, b) => a.length === b.length && a.every((w, n) => w === b[n]);
const inOrder = (pick, g) => same(pick, g) || same(pick, g.slice().reverse());
const keyOf = pick => { const a = pick.join('|'), b = pick.slice().reverse().join('|'); return a < b ? a : b; };

function fresh(i, random) {
  const gs = groupsOf(i), words = gs.flat();
  let order, n = 0;
  do { order = K.shuffle(words.slice(), random ? Math.random : K.rng(92821 * (i + 1) + n)); n++; }
  while (n < 40 && [0, 1, 2, 3].some(r => gs.some(g => g.every(w => order.slice(r * 4, r * 4 + 4).includes(w)))));
  return {order, found: [], mistakes: 0, guesses: [], wrong: [], status: 'play'};
}
function valid(x, i) {
  if (!x || !Array.isArray(x.order) || !Array.isArray(x.found) || !Array.isArray(x.guesses) || !Array.isArray(x.wrong)) return false;
  if (!Number.isInteger(x.mistakes) || !['play', 'won', 'lost'].includes(x.status)) return false;
  if (x.found.some(k => !(k >= 0 && k < 4)) || new Set(x.found).size !== x.found.length) return false;
  const gs = groupsOf(i), left = gs.filter((g, k) => !x.found.includes(k)).flat();
  return x.order.slice().sort().join('|') === left.sort().join('|');
}
function settle(x) {
  if (x.status === 'lost' && x.found.length < 4) { x.found.push(...[0, 1, 2, 3].filter(k => !x.found.includes(k))); x.order = []; }
}

function board(api) {
  let sel = [], fresh = -1;
  // In a daily the server keeps the groups: each one arrives once it's found, and the rest when the daily is over.
  const daily = api.daily;
  let D = null;
  const group = k => (daily ? D[k] : P[api.cur][k]);
  function band(k) {
    const [name, words] = group(k);
    return `<div class="gk-band gk-l${k + 1}${k === fresh ? ' gk-fresh' : ''}" role="group" aria-label="${api.esc(name)}: ${words.join(', ')}"><b>${api.esc(name)}</b><span>${words.join(' <i class="rs-dash" aria-hidden="true"></i> ')}</span></div>`;
  }
  function draw() {
    const g = api.g;
    api.board.innerHTML = g.found.map(band).join('') + g.order.map(w => {
      const n = sel.indexOf(w);
      return `<button type="button" class="gk-card rs-card" data-w="${w}" aria-pressed="${n > -1}"${n > -1 ? ` data-n="${n + 1}"` : ''} aria-label="${w}${n > -1 ? `, picked ${n + 1}` : ''}"><span>${w}</span></button>`;
    }).join('');
    if (fresh > -1 && api.F) api.F.land(api.board.querySelector('.gk-fresh'), api.stage);
    fresh = -1;
  }
  // A picked card shows its place in the order.
  function number() {
    api.board.querySelectorAll('.rs-card').forEach(c => {
      const n = sel.indexOf(c.dataset.w);
      c.setAttribute('aria-pressed', String(n > -1));
      if (n > -1) { c.dataset.n = n + 1; c.setAttribute('aria-label', `${c.dataset.w}, picked ${n + 1}`); }
      else { delete c.dataset.n; c.setAttribute('aria-label', c.dataset.w); }
    });
  }
  async function solve(k, how = 'solve') {
    const g = api.g, words = group(k)[1];
    api.board.querySelectorAll('.rs-card').forEach(el => { if (words.includes(el.dataset.w)) el.classList.add('gk-out'); });
    await api.wait(240);
    if (!api.alive()) return;
    g.found.push(k);
    g.order = g.order.filter(w => !words.includes(w));
    sel = sel.filter(w => !words.includes(w));
    fresh = k;
    api.flip(() => api.render());
    api.cue(how, {n: g.found.length});
    api.save();
  }
  const learn = s => {
    s.solved.forEach(x => { D[x.i] = [x.name, x.words]; });
    if (s.groups) s.groups.forEach((x, k) => { D[k] = [x.name, x.words]; });
  };
  return {
    fromServer(s, mine) {
      D = [null, null, null, null];
      learn(s);
      const loose = mine && mine.length === s.board.length && s.board.every(w => mine.includes(w)) ? mine.slice() : s.board.slice();
      const g = {order: loose, found: s.solved.map(x => x.i), mistakes: s.mistakes, guesses: s.grid || [], wrong: s.wrong.slice(), status: s.status};
      if (g.status === 'lost' && D.every(Boolean)) { g.found.push(...[0, 1, 2, 3].filter(k => !g.found.includes(k))); g.order = []; }
      return g;
    },
    keep: () => api.g.order.slice(),
    enter() { sel = []; fresh = -1; },
    draw,
    pick(el) {
      const w = el.dataset.w, k = sel.indexOf(w);
      if (k > -1) sel.splice(k, 1);
      else if (sel.length < 4) sel.push(w);
      else return;
      number();
      api.meta();
      api.cue(k < 0 ? 'pick' : 'unpick', {n: sel.length});
      if (k < 0 && sel.length === 4) api.arm();
    },
    act(name) {
      if (name === 'shuffle') { api.flip(() => { api.shuffle(api.g.order); api.render(); }, {tilt: true, stagger: .014}); api.save(); api.cue('shuffle'); }
      if (name === 'deselect' && sel.length) { api.cue('clear', {n: sel.length}); sel = []; number(); api.meta(); }
    },
    canSubmit: () => sel.length === 4,
    selected: () => sel.length,
    async submit() {
      if (daily) return this.submitDaily();
      const g = api.g, key = keyOf(sel), gs = groupsOf(api.cur);
      if (g.wrong.includes(key)) { api.toast('Already guessed!'); return; }
      api.busy = true;
      const els = sel.map(w => api.board.querySelector(`.rs-card[data-w="${w}"]`));
      els.forEach((el, n) => setTimeout(() => el.classList.add('gk-hop'), api.reduced() ? 0 : n * 110));
      await api.wait(els.length * 110 + 300);
      if (!api.alive()) return;
      els.forEach(el => el.classList.remove('gk-hop'));
      g.guesses.push(sel.slice());
      const open = [0, 1, 2, 3].filter(k => !g.found.includes(k));
      const hit = open.find(k => inOrder(sel, gs[k])), four = open.find(k => gs[k].every(w => sel.includes(w)));
      if (hit !== undefined) {
        await solve(hit);
        if (!api.alive()) return;
        if (g.found.length === 4) { await api.win(); return; }
        if (g.found.length === 3) api.toast('The last four still need putting in order', 2200);
      } else {
        g.wrong.push(key);
        const best = Math.max(...open.map(k => gs[k].filter(w => sel.includes(w)).length));
        if (four !== undefined) api.toast('Right four, wrong order', 2200);
        else if (best === 3) api.toast('One away…');
        if (await api.mistake(els)) { sel = []; number(); await api.lose(); return; }
        if (!api.alive()) return;
      }
      api.busy = false;
      api.save();
    },
    // A daily's guess goes to the server, which keys a wrong guess by its four cards, or by their order
    // (either way round) when they are a group picked out of order.
    async submitDaily() {
      const g = api.g, picked = sel.slice(), a = picked.join('|'), b = picked.slice().reverse().join('|');
      if (g.wrong.includes(picked.slice().sort().join('|')) || g.wrong.includes('order:' + (a < b ? a : b))) { api.toast('Already guessed!'); return; }
      api.busy = true;
      const req = api.send(picked);
      const els = picked.map(w => api.board.querySelector(`.rs-card[data-w="${w}"]`));
      els.forEach((el, n) => setTimeout(() => el.classList.add('gk-hop'), api.reduced() ? 0 : n * 110));
      await api.wait(els.length * 110 + 300);
      if (!api.alive()) return;
      const s = await req;
      if (!api.alive()) return;
      els.forEach(el => el.classList.remove('gk-hop'));
      if (!s) { api.busy = false; return; }
      g.wrong = s.wrong.slice();
      learn(s);
      if (s.grid) g.guesses = s.grid;
      if (s.result === 'already') { api.toast('Already guessed!'); api.busy = false; return; }
      if (s.result === 'correct') {
        await solve(s.solved[s.solved.length - 1].i);
        if (!api.alive()) return;
        if (s.status === 'won') { await api.win(s); return; }
        if (g.found.length === 3) api.toast('The last four still need putting in order', 2200);
        api.busy = false;
        return;
      }
      if (s.result === 'order') api.toast('Right four, wrong order', 2200);
      else if (s.result === 'one_away') api.toast('One away…');
      await api.mistakeTo(s.mistakes, els);
      if (!api.alive()) return;
      if (s.status === 'lost') { sel = []; number(); await api.lose(s); return; }
      api.busy = false;
      api.save();
    },
    async reveal() {
      sel = [];
      number();
      for (const k of [0, 1, 2, 3].filter(k => !api.g.found.includes(k))) {
        if (!api.alive()) return;
        await solve(k, 'reveal');
        await api.wait(420);
      }
    },
    picture() {
      return `<div class="rs-sum">${(daily ? D : P[api.cur]).filter(Boolean).map(([name, words], k) => `<div class="gk-band gk-l${k + 1}"><b>${api.esc(name)}</b><span>${words.join(' <i class="rs-dash" aria-hidden="true"></i> ')}</span></div>`).join('')}</div>`;
    },
    rows: () => api.g.guesses,
    // One square per card, in the colour of its group; a guess with the right four in the wrong order gets a mark after it.
    // A daily's rows come from the server already as groups (0 to 3), with s for that mark.
    cells(guess) {
      if (daily) return guess.map(c => (c === 's' ? 'rs-swap' : `gk-l${c + 1}`));
      const gs = groupsOf(api.cur), k = gs.findIndex(g => g.every(w => guess.includes(w)));
      const sq = guess.map(w => `gk-l${gs.findIndex(g => g.includes(w)) + 1}`);
      return k > -1 && !inOrder(guess, gs[k]) ? sq.concat('rs-swap') : sq;
    }
  };
}

site.games = site.games || {};
site.games['running-stitch'] = K.make({
  id: 'running-stitch', title: 'Running Stitch', key: KEY, count: P.length, unit: 'puzzle', units: 'puzzles', cls: 'rs', ofDay: 'Running Stitch of the day',
  lede: 'Find the four groups, and pick each one in order. Either end can go first.',
  how: `<p>Sixteen cards make four groups of four, and each group has its own order, such as smallest to biggest or first to last. In one group the order comes from the words themselves, like a word ladder that changes one letter at a time.</p>
      <ul>
        <li>Tap the four cards of a group in order, then press <b>Submit</b>. The numbers show the order you picked.</li>
        <li>Either direction counts, so smallest first and biggest first are both right.</li>
        <li>Some cards look as if they could go in two groups. Each one belongs to just one.</li>
        <li>Four mistakes and it comes apart. <b>One away</b> means three of your four belong together, and <b>Right four, wrong order</b> means you have the group but not its order.</li>
      </ul>
      <p>For example, SECOND, MINUTE, HOUR and DAY are lengths of time, shortest first.</p>
      <div class="gk-band gk-l2 rs-eg" aria-hidden="true"><b>Lengths of time, shortest first</b><span>Second <i class="rs-dash"></i> Minute <i class="rs-dash"></i> Hour <i class="rs-dash"></i> Day</span></div>`,
  stamp: 'Sewn up', done: 'sewn up', see: 'See the groups', lost: 'Came apart at the seams',
  lostText: name => `${name} came apart this time. Here are the four groups in order.`,
  rowsLabel: 'Your guesses, one row per guess, coloured by group; a guess with the right four in the wrong order is marked',
  emoji: c => ({'gk-l1': '🟨', 'gk-l2': '🟦', 'gk-l3': '🟧', 'gk-l4': '🟪', 'rs-swap': '🔀'}[c] || '⬜'),
  controls: [['shuffle', 'Shuffle'], ['deselect', 'Deselect all'], ['submit', 'Submit', true]],
  fresh, valid, settle, board
});
})();

;
// site/cloud.js
/* Corkboard cloud: sign-in, daily puzzles, leaderboards and progress sync, through Supabase.
   The Supabase library loads only when something needs it: a daily puzzle, the leaderboard,
   the account page, or a visitor who is already signed in. Exposes window.Corkboard.cloud. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};

const CONFIG = {
  url: 'https://jeyvkqwwvushwuhtwcqo.supabase.co',
  // The publishable key is meant to be in the page; row-level security in the database does the guarding.
  key: 'sb_publishable_1ho81wpLf0CipQ_xv74fsA_sm1wvRib',
  lib: 'site/vendor/supabase-2.120.1.js',
  launch: '2026-12-17',   // the day daily puzzle No. 1 went out; keep in step with private.settings in the database
  // Games whose dailies began after the launch, and the day each one's daily No. 1 went out: the first day
  // loaded for it in private.daily_puzzles. Hoodwink and Knot count from the launch.
  starts: {'thread-the-needle': '2026-12-27', 'running-stitch': '2026-12-27'},
  google: !site.native    // Google sign-in: set up in Google Cloud (project corkboard-518015) and Supabase. Google won't show its page inside an app
};
const AUTH_KEY = 'sb-jeyvkqwwvushwuhtwcqo-auth-token';
const NEXT_KEY = 'corkboard-after-sign-in';
const LINK_KEY = 'corkboard-linking-google';   // this tab just sent a guest off to add Google
const GAMES = ['red-herring', 'knot', 'thread-the-needle', 'running-stitch'];   // the games public.saves takes

let client = null, loading = null, pushTimer = 0;
const pending = {};
const listeners = new Set();
const state = {ready: false, user: null, name: null, owner: false, callback: null};   // owner: may see the site's traffic

// Dates ----------------------------------------------------------------------------------------
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => iso(new Date());
const dateOf = day => new Date(day + 'T12:00:00');
const shift = (day, n) => { const d = dateOf(day); d.setDate(d.getDate() + n); return iso(d); };
const start = game => (game && CONFIG.starts[game]) || CONFIG.launch;
const number = (day, game) => Math.round((dateOf(day) - dateOf(start(game))) / 864e5) + 1;
const dayOf = (n, game) => shift(start(game), n - 1);
const pretty = (day, long) => dateOf(day).toLocaleDateString('en-GB', long ? {weekday: 'long', day: 'numeric', month: 'long'} : {day: 'numeric', month: 'short'});
function untilTomorrow() {
  const now = new Date(), next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const m = Math.max(1, Math.round((next - now) / 6e4));
  return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`;
}

// Loading and session --------------------------------------------------------------------------
const hasStoredSession = () => { try { return !!localStorage.getItem(AUTH_KEY); } catch (e) { return false; } };
// A session that has run out is renewed on the spot. Without a connection the library would go on trying for 25 seconds, so look first.
const spent = () => { try { return JSON.parse(localStorage.getItem(AUTH_KEY)).expires_at * 1000 < Date.now() + 9e4; } catch (e) { return false; } };
async function renewable() {
  if (!spent()) return;
  try { await Promise.race([fetch(`${CONFIG.url}/auth/v1/health?apikey=${CONFIG.key}`, {mode: 'no-cors', cache: 'no-store'}), new Promise((ok, no) => setTimeout(no, 8000))]); }
  catch (e) { throw new Error(friendly()); }
}
const isCallback = () => /(^|[#&])(access_token|error_description|error_code)=/.test(location.hash);

function emit() { listeners.forEach(fn => { try { fn(state); } catch (e) { console.error(e); } }); }
function on(fn) { listeners.add(fn); return () => listeners.delete(fn); }

function script(src) {
  return new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = ok;
    s.onerror = () => fail(new Error(friendly()));
    document.head.appendChild(s);
  });
}

function setUser(session) {
  const u = session && session.user;
  const was = state.user && state.user.id;
  state.user = u ? {id: u.id, email: u.email || u.new_email || '', guest: !!u.is_anonymous} : null;
  if (!u || u.id !== was) { state.name = null; state.owner = false; }
}

// Whoever is signed in here, guests too. A session that couldn't be renewed stays in the browser for when there's a connection again,
// so that's an error and not “nobody”: for nobody the next step is a new guest, who would take its place.
async function whoever() {
  await renewable();
  client.auth.lastRefreshFailure = null;   // the library waits a minute after a failure, but somebody has just asked
  const {data} = await client.auth.getSession();
  if (!data.session && hasStoredSession()) throw new Error(friendly());
  return data.session;
}

function load() {
  if (loading) return loading;
  let linking = false;
  try { linking = sessionStorage.getItem(LINK_KEY) === '1'; sessionStorage.removeItem(LINK_KEY); } catch (e) {}
  if (isCallback()) {
    const p = new URLSearchParams(location.hash.slice(1));
    state.callback = p.get('error_description') ? {error: p.get('error_description').replace(/\+/g, ' '), code: p.get('error_code') || ''} : {ok: true};
  }
  loading = (async () => {
    await renewable();
    if (!window.supabase) await script(CONFIG.lib);
    client = client || window.supabase.createClient(CONFIG.url, CONFIG.key, {
      auth: {persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit'}
    });
    // A guest tried to add a Google account that already has a Corkboard account of its own:
    // sign in to that account instead, as the email form does for an email that is taken.
    const cb = state.callback;
    if (linking && cb && cb.error && /already|exist/i.test(cb.code + ' ' + cb.error)) {
      state.callback = null;
      const {error} = await client.auth.signInWithOAuth({provider: 'google', options: {redirectTo: location.origin + location.pathname}});
      if (!error) return new Promise(() => {});   // on the way to Google
      state.callback = {error: friendly(error), code: ''};
    }
    const session = await whoever();
    setUser(session);
    if (state.callback && state.callback.ok && !session) state.callback = {error: 'That sign-in link didn’t work. Send yourself a new one.'};
    state.ready = true;
    client.auth.onAuthStateChange((event, session) => {
      const before = state.user && state.user.id + state.user.guest;
      setUser(session);
      if ((state.user && state.user.id + state.user.guest) !== before) {
        emit();
        if (state.user && !state.user.guest) setTimeout(() => { profile().catch(() => {}); syncPractice(); }, 0);
      }
    });
    if (state.user && !state.user.guest) { await profile().catch(() => {}); await syncPractice(); }
    emit();
    return client;
  })();
  loading.catch(() => { loading = null; });
  return loading;
}
addEventListener('online', () => { if (!state.ready && hasStoredSession()) load().catch(() => {}); });

// Where to go after a sign-in link brings the player back.
function afterSignIn() {
  let h = '';
  try { h = localStorage.getItem(NEXT_KEY) || ''; localStorage.removeItem(NEXT_KEY); } catch (e) {}
  return /^[a-z0-9-]+$/.test(h) ? h : 'account';
}

function friendly(err) {
  const m = (err && (err.message || err.error_description)) || '';
  if (!m || /fetch|network|offline|load failed/i.test(m)) return 'Couldn’t reach Corkboard. Check your connection and try again.';
  if (/rate limit|too many/i.test(m)) return 'Too many tries just now. Wait a few minutes and try again.';
  if (/not authorized|email address not authorized/i.test(m)) return 'Email sign-in isn’t open to everyone yet. You can still play as a guest.';
  return m;
}

async function guest() {
  await load();
  if (state.user) return state.user;
  let session = await whoever();
  if (!session) {
    const {data, error} = await client.auth.signInAnonymously();
    if (error) throw new Error(friendly(error));
    session = data.session;
  }
  setUser(session);
  emit();
  return state.user;
}

// call() needs the client already made; rpc() loads it first (and so must not be used inside load()).
async function call(fn, args = {}) {
  if (state.user) await whoever();   // or the library would ask as nobody
  const {data, error} = await client.rpc(fn, args);
  if (error) throw new Error(friendly(error));
  return data;
}
async function rpc(fn, args = {}, needUser = true) {
  await load();
  if (needUser) await guest();
  return call(fn, args);
}

async function profile() {
  if (!client || !state.user) return null;
  const p = await call('my_profile');
  state.name = p && !p.guest ? p.name : null;
  state.owner = !!(p && p.owner);
  emit();
  return p;
}

async function setName(name) {
  const p = await rpc('set_display_name', {p_name: name});
  state.name = p.name;
  emit();
  return p;
}

// Email link: a guest keeps their results by adding an email; anyone else gets a sign-in link. The email also has a code in it,
// for whoever reads it on another device, or plays in the app.
async function sendLink(email, next) {
  await load();
  try { localStorage.setItem(NEXT_KEY, next || 'account'); } catch (e) {}
  const emailRedirectTo = site.native ? 'https://corkboard.games/' : location.origin + location.pathname;
  if (state.user && state.user.guest) {
    const {error} = await client.auth.updateUser({email}, {emailRedirectTo});
    if (!error) return {kept: true};
    if (error.code !== 'email_exists' && !/already/i.test(error.message || '')) throw new Error(friendly(error));
  }
  const {error} = await client.auth.signInWithOtp({email, options: {emailRedirectTo, shouldCreateUser: true}});
  if (error) throw new Error(friendly(error));
  return {kept: false};
}

// kept: what sendLink answered. A guest's code confirms the new address, and any other signs in.
async function useCode(email, token, kept) {
  await load();
  const {data, error} = await client.auth.verifyOtp({email, token, type: kept ? 'email_change' : 'email'});
  if (error) throw new Error(/expired|invalid/i.test(error.message || '') ? 'That code isn’t right, or it has run out. Check the email, or send yourself a new one.' : friendly(error));
  try { localStorage.removeItem(NEXT_KEY); } catch (e) {}
  setUser(data.session);
  emit();
}

// Google: a guest adds it to their own account, so their results come along; anyone else signs in.
async function google(next) {
  await load();
  try { localStorage.setItem(NEXT_KEY, next || 'account'); } catch (e) {}
  const opts = {redirectTo: location.origin + location.pathname};
  const linking = !!(state.user && state.user.guest);
  if (linking) try { sessionStorage.setItem(LINK_KEY, '1'); } catch (e) {}
  const {error} = linking
    ? await client.auth.linkIdentity({provider: 'google', options: opts})
    : await client.auth.signInWithOAuth({provider: 'google', options: opts});
  if (error) {
    try { sessionStorage.removeItem(LINK_KEY); } catch (e) {}
    throw new Error(friendly(error));
  }
}

function noBell() { try { const b = JSON.parse(localStorage.getItem('mp-bell')); localStorage.removeItem('mp-bell'); return b && b.token; } catch (e) { return ''; } }
async function signOut() {
  await load();
  await flush();
  // This browser's notifications (mp/bell.js) were for the player who is leaving
  const bell = noBell();
  if (bell) await call('drop_device', {p_token: bell}).catch(() => {});
  await client.auth.signOut({scope: 'local'});
  setUser(null);
  emit();
}

async function deleteAccount() {
  await rpc('delete_my_account');
  noBell();
  await client.auth.signOut({scope: 'local'}).catch(() => {});
  setUser(null);
  emit();
}

async function myData() {
  const data = await rpc('my_data');
  return Object.assign({exported: new Date().toISOString(), email: state.user ? state.user.email : ''}, data);
}

// Practice progress follows a signed-in player ----------------------------------------------
const keyOf = id => site.games && site.games[id] && site.games[id].key;
function readLocal(id) { try { const s = JSON.parse(localStorage.getItem(keyOf(id))); return s && typeof s === 'object' ? s : null; } catch (e) { return null; } }
function score(x) {
  if (!x || typeof x !== 'object') return -1;
  if (x.status === 'won') return 1001;
  if (x.status === 'lost') return 1000;
  return Array.isArray(x.guesses) ? x.guesses.length : 0;
}
function merge(local, remote) {
  const a = local && local.games && typeof local.games === 'object' ? local.games : {};
  const b = remote && remote.games && typeof remote.games === 'object' ? remote.games : {};
  const games = {};
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(n => { games[n] = score(b[n]) > score(a[n]) ? b[n] : a[n]; });
  const current = local && Number.isInteger(local.current) ? local.current : remote && Number.isInteger(remote.current) ? remote.current : 0;
  return {current, games};
}
const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);

async function syncPractice() {
  if (!client || !state.user || state.user.guest) return [];
  const {data, error} = await client.from('saves').select('game,data');
  if (error) return [];
  const changed = [];
  for (const id of GAMES) {
    if (!keyOf(id)) continue;
    const local = readLocal(id), row = (data || []).find(r => r.game === id), remote = row ? row.data : null;
    if (!local && !remote) continue;
    const merged = merge(local, remote);
    if (!same(merged, local)) {
      try { localStorage.setItem(keyOf(id), JSON.stringify(merged)); changed.push(id); } catch (e) {}
    }
    if (!same(merged, remote)) pending[id] = merged;
  }
  await flush();
  if (changed.length && site.onSynced) site.onSynced(changed);
  return changed;
}

// Called by the site whenever a game saves; uploads a moment later, or straight away when the page is hidden.
// Only games the database takes are sent (public.saves checks the ID), so a game still being tried out never
// spoils the upload of the others.
function queueSave(id, data) {
  if (!state.user || state.user.guest || !data || !GAMES.includes(id)) return;
  pending[id] = data;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(flush, 2500);
}
async function flush() {
  clearTimeout(pushTimer);
  const ids = Object.keys(pending);
  if (!ids.length || !client || !state.user || state.user.guest) return;
  const {data} = await client.auth.getSession();
  const token = data.session && data.session.access_token;
  if (!token) return;
  const rows = ids.map(id => ({user_id: state.user.id, game: id, data: pending[id], updated_at: new Date().toISOString()}));
  ids.forEach(id => delete pending[id]);
  try {
    const r = await fetch(`${CONFIG.url}/rest/v1/saves?on_conflict=user_id,game`, {
      method: 'POST',
      keepalive: JSON.stringify(rows).length < 60000,
      headers: {apikey: CONFIG.key, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal'},
      body: JSON.stringify(rows)
    });
    if (!r.ok) throw new Error(String(r.status));
  } catch (e) {
    rows.forEach(r => { if (!pending[r.game]) pending[r.game] = r.data; });
  }
}
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

// How each daily was played -------------------------------------------------------------------
// After every guess: how long it had taken, how far the player had got and how many mistakes they'd made. It's kept in this browser,
// and goes nowhere unless they join a game of Beat My Daily, where their friends race it. The clock stops while the page is closed or
// out of sight. Nothing here can get in the way of the puzzle itself.
const runs = (() => {
  const KEY = 'corkboard-runs-v1', KEEP = 28, safe = fn => (...a) => { try { return fn(...a); } catch (e) { return null; } };
  let on = null;   // the daily whose clock is ticking on this page: {key, from}
  const read = () => { const x = JSON.parse(localStorage.getItem(KEY) || '{}'); return x && typeof x === 'object' ? x : {}; };
  const write = all => { const keys = Object.keys(all).sort(); keys.slice(0, Math.max(0, keys.length - KEEP)).forEach(k => delete all[k]); localStorage.setItem(KEY, JSON.stringify(all)); };
  const mine = (all, key) => (all[key] && state.user && all[key].u === state.user.id ? all[key] : null);
  const far = s => (s.game === 'thread-the-needle' ? s.thread.length - 1 : s.solved.length);
  // The time so far goes into the record, and the clock starts again from now, or stops
  const tick = (all, run, go) => { if (on && on.from) run.ms += Date.now() - on.from; if (on) on.from = go ? Date.now() : 0; };
  const opened = safe((game, day, s) => {
    const key = `${day}/${game}`, all = read();
    if (on && mine(all, on.key)) { tick(all, all[on.key], false); write(all); }
    on = null;
    if (!s || s.status !== 'play') return;
    const last = (mine(all, key) || {log: []}).log.slice(-1)[0] || [0, 0, 0], same = last[1] === far(s) && last[2] === s.mistakes;
    if (!mine(all, key) && same) all[key] = {u: state.user.id, ms: 0, log: []};
    else if (!same) delete all[key];   // some of it was played on another device, so there's no knowing how long that took
    write(all);
    if (all[key]) on = {key, from: document.visibilityState === 'hidden' ? 0 : Date.now()};
  });
  const guessed = safe((game, day, s) => {
    const key = `${day}/${game}`, all = read(), run = mine(all, key);
    if (!on || on.key !== key || !run || s.result === 'already') return;
    tick(all, run, true);
    run.log.push([run.ms, far(s), s.mistakes, s.status]);
    write(all);
    if (s.status !== 'play') on = null;
  });
  const pause = safe(go => { if (!on) return; const all = read(), run = mine(all, on.key); if (!run) return; if (go) { if (!on.from) on.from = Date.now(); } else { tick(all, run, false); write(all); } });
  addEventListener('visibilitychange', () => pause(document.visibilityState !== 'hidden'));
  addEventListener('pagehide', () => pause(false));
  return {
    opened, guessed,
    // {log: [[ms, how far, mistakes, status]], ms: the time so far}, or null if this browser hasn't seen all of it
    get: safe((game, day) => { const key = `${day}/${game}`, run = mine(read(), key); return run ? {log: run.log, ms: run.ms + (on && on.key === key && on.from ? Date.now() - on.from : 0)} : null; })
  };
})();

// Daily puzzles -------------------------------------------------------------------------------
const daily = {
  get: (game, day) => rpc('get_daily', {p_game: game, p_day: day}).then(s => { runs.opened(game, day, s); return s; }),
  guess: (game, day, words) => rpc('submit_guess', {p_game: game, p_day: day, p_words: words}).then(s => { runs.guessed(game, day, s); return s; }),
  days: game => rpc('daily_days', {p_game: game}),
  board: (game, day) => rpc('leaderboard', {p_game: game, p_day: day}, false),
  allTime: game => rpc('leaderboard_all', {p_game: game}, false),
  week: (game, day) => rpc('leaderboard_week', {p_game: game, p_day: day}, false),
  stats: () => rpc('my_stats')
};

site.cloud = {
  CONFIG, state, on, load, whoever, guest, rpc, client: () => client, profile, setName, sendLink, useCode, google, signOut, deleteAccount, myData,
  queueSave, flush, syncPractice, daily, runs, afterSignIn, hasStoredSession, isCallback, friendly,
  dates: {today, shift, number, dayOf, start, pretty, untilTomorrow, launch: CONFIG.launch}
};
})();

;
// site/count.js
/* Counts visits, for the site's owner (traffic.html). It sets no cookies and keeps nothing in the browser. Each page view
   sends the page's name, the site the visitor came from (never which page there) and whether this is a phone, a tablet or a
   computer. Starting, solving or losing an older puzzle and copying a result are sent the same way; how the dailies go is
   known from their results. What happens to it is in supabase/schema.sql, under Traffic.
   Not counted: a browser that asks not to be tracked, the owner's own browsers, and anywhere but corkboard.games.
   A link such as corkboard.games/?from=newsletter shows up under its own name. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {}, cloud = site.cloud;
const OWN = 'corkboard-not-counted';   // set by traffic.html
const own = () => { try { return localStorage.getItem(OWN) === '1'; } catch (e) { return false; } };
const asked = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
const counting = !!cloud && !asked && (location.hostname === 'corkboard.games' || !!site.countHere);
const device = !matchMedia('(pointer:coarse)').matches ? 'computer' : Math.min(screen.width, screen.height) < 600 ? 'phone' : 'tablet';

// Where this visit came from. Reloading, going back, or coming back from signing in doesn't begin a new one.
function arrival() {
  const q = new URLSearchParams(location.search), tag = q.get('from') || q.get('utm_source');
  if (tag) {   // read it, then take it off the address, so it isn't passed on when someone shares the page
    try { history.replaceState(history.state, '', location.pathname + location.hash); } catch (e) {}
    return tag.toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^[-.]+/, '').slice(0, 40);
  }
  const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if ((nav && nav.type !== 'navigate') || (cloud && cloud.isCallback())) return '';
  if (!document.referrer) return 'direct';
  try { const h = new URL(document.referrer).hostname; return h === location.hostname ? '' : h; } catch (e) { return ''; }
}

let from = counting ? arrival() : '', last = null, queue = [];
function post(args) {
  if (own()) return;
  fetch(`${cloud.CONFIG.url}/rest/v1/rpc/hit`, {
    method: 'POST', keepalive: true,
    headers: {apikey: cloud.CONFIG.key, 'Content-Type': 'application/json'},
    body: JSON.stringify(args)
  }).catch(() => {});
}
// A tab opened in the background counts once someone looks at it.
const looking = () => document.visibilityState === 'visible' && !document.prerendering;
function drain() { if (looking()) { const q = queue; queue = []; q.forEach(post); } }
document.addEventListener('visibilitychange', drain);
document.addEventListener('prerenderingchange', drain);
function send(page, did) {
  if (!counting) return;
  queue.push({p_page: page, p_did: did || '', p_from: did ? '' : from, p_device: device});
  if (!did) from = '';
  drain();
}

// How far each older puzzle has got, to notice the first guess and the end.
let stages = {};
const stage = x => !x || typeof x !== 'object' ? '' : x.status === 'won' ? 'solve' : x.status === 'lost' ? 'lose'
  : Array.isArray(x.guesses) && x.guesses.length ? 'start' : '';

site.count = {
  page(name) { if (name !== last) { last = name; send(name); } },
  opened(data) { stages = {}; const g = data && data.games; if (g && typeof g === 'object') Object.keys(g).forEach(n => { stages[n] = stage(g[n]); }); },
  saved(name, data) {
    if (!data || !data.games || !Number.isInteger(data.current)) return;
    const n = data.current + 1, now = stage(data.games[n]);
    if (now && now !== stages[n]) send(name, now);
    stages[n] = now;
  }
};
document.addEventListener('click', e => { if (last && e.target.closest('[data-act="copy"]')) send(last, 'share'); }, true);
})();

;
// site/pages.js
/* Corkboard pages: today's puzzles, the leaderboard and the account page.
   Each page registers on window.Corkboard.pages and mounts like a game: mount(root, opts) returns {destroy}. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};
const pages = site.pages = site.pages || {};
const GAMES = ['red-herring', 'knot', 'thread-the-needle', 'running-stitch'];
const NAME = {'red-herring': 'Hoodwink', knot: 'Knot', 'thread-the-needle': 'Thread the Needle', 'running-stitch': 'Running Stitch'};
const UNIT = {'red-herring': 'case', knot: 'knot', 'thread-the-needle': 'thread', 'running-stitch': 'puzzle'};
const LOST = {'red-herring': 'Got away', knot: 'Still tied', 'thread-the-needle': 'Snapped', 'running-stitch': 'Came apart'};
// The games with a daily out by the given day: the newer games' dailies began after the launch.
const dailyGames = day => GAMES.filter(g => cloud().dates.start(g) <= day);
const slug = id => (site.slug ? site.slug(id) : id);   // a game's name in links, from the router in index.html
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const cloud = () => site.cloud;
const mistakes = m => m ? `${m} mistake${m > 1 ? 's' : ''}` : 'Perfect';
const solves = n => `${n} solved`;
const mistakesLower = m => m ? mistakes(m) : 'no mistakes';
const mondayOf = (day, shift) => shift(day, -((new Date(day + 'T12:00:00').getDay() + 6) % 7));
const ordinal = n => { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
const here = () => (site.native ? site.native.here : 'in this browser');   // the app says 'on this phone'
const signedIn = () => { const c = cloud(); return !!(c && c.state.user && !c.state.user.guest); };

function frame(title, body, extra = '') {
  return `<div class="pg${extra}"><h1 class="pg-title">${title}</h1>${body}</div>`;
}
const icon = name => (site.icon ? site.icon(name) : '');
function offline(root) {
  root.innerHTML = frame('Daily', `<p>The daily puzzles and leaderboards are on the website.</p><p><a class="btn go" href="https://corkboard.games/#daily">Open Corkboard online</a></p>`);
  return {destroy() { root.innerHTML = ''; }};
}

// Status words for a daily puzzle row from daily_days.
function statusText(game, x) {
  if (!x || x.status === 'new') return 'Not played yet';
  if (x.status === 'play') return 'In progress';
  if (x.status === 'won') return x.mistakes ? `Solved with ${mistakes(x.mistakes)}` : 'Solved without a mistake';
  return LOST[game];
}

// How today's puzzles are going, kept up to date: calls draw(status by game, or null while it isn't known) now, when the
// player's results arrive and when a new day starts. Returns a cleanup function.
function follow(draw, tick) {
  const c = cloud(), {today} = c.dates;
  let alive = true, day = today();
  async function refresh() {
    draw(null);
    if (!(c.state.user || c.hasStoredSession())) return;
    try {
      await c.load();
      if (!c.state.user) return;
      const out = {};
      await Promise.all(dailyGames(day).map(async game => { out[game] = await c.daily.days(game); }));
      if (alive) draw(out);
    } catch (e) {}
  }
  refresh();
  const timer = setInterval(() => {
    if (today() !== day) { day = today(); refresh(); } else if (tick) tick();
  }, 30000);
  return () => { alive = false; clearInterval(timer); };
}
const of = (status, game, day) => (status && status[game] ? status[game].find(x => x.day === day) || null : null);

// The home page's four blocks: the day's number, and how you did once you've played.
pages.today = home => {
  const {today, number, pretty, untilTomorrow} = cloud().dates;
  const when = home.querySelector('[data-when]');
  const tick = () => { if (when) when.textContent = `${site.native ? '' : pretty(today(), true) + '. '}New puzzles in ${untilTomorrow()}.`; };
  return follow(status => {
    const day = today(), live = dailyGames(day);
    home.querySelectorAll('.block').forEach(b => {
      const game = b.dataset.game, st = of(status, game, day), said = b.querySelector('[data-st]');
      b.hidden = !live.includes(game);
      b.classList.toggle('done', !!st && (st.status === 'won' || st.status === 'lost'));
      said.innerHTML = `<b>No. ${number(day, game)}</b>${st && st.status !== 'new' ? esc(statusText(game, st)) : ''}`;
    });
    tick();
  }, tick);
};

// The lede over a daily board, and the note in its result.
pages.lede = (game, day, s) => {
  const {today, pretty} = cloud().dates;
  if (!s.ranked) return `This ${UNIT[game]} is from ${pretty(day, true)}. If you play it now, it won’t count on the leaderboard.`;
  // Today's puzzle has no lede: the chip above the board already names it.
  if (day === today()) return '';
  return `This ${UNIT[game]} is from ${pretty(day, true)}.`;
};
let placeAsked = 0;
pages.note = (game, day, s) => {
  const c = cloud(), href = `#leaderboard-${slug(game)}-${day}`;
  if (s && s.flag === 'too_fast') return 'That was quicker than anyone could read the cards, so it isn’t on the leaderboard.';
  if (s && s.flag === 'removed') return 'This result has been taken off the leaderboard.';
  if (s && !s.ranked) return 'You played this after its day, so it isn’t on the leaderboard.';
  if (c.state.user && c.state.user.guest) return `You played as a guest, so your result isn’t on the leaderboard. <a href="#account">Sign in</a> and it will be.`;
  if (!c.state.name) return `<a href="${href}">See the leaderboard</a>`;
  if (s && s.status === 'lost') return `Only people who solve it go on <a href="${href}">the leaderboard</a>.`;
  // Your place and streak come from the server a moment after the card opens, and replace this line.
  const id = `place-${++placeAsked}`;
  Promise.all([c.daily.board(game, day), s && s.status === 'won' ? c.daily.stats().catch(() => null) : null]).then(([d, st]) => {
    const line = document.getElementById(id), run = st && st[game] ? st[game].streak : 0;
    const said = [];
    if (d && d.me) said.push(d.solved > 1 ? `You’re ${ordinal(d.me.place)} of the ${d.solved} people who’ve solved it so far.` : 'You’re the first to solve it.');
    if (run > 1) said.push(`That’s ${run} days in a row.`);
    if (!line || !said.length) return;
    line.innerHTML = `${said.join(' ')} <a href="${href}">See the leaderboard</a>`;
  }).catch(() => {});
  return `<span id="${id}">You’re on <a href="${href}">the leaderboard</a> as ${esc(c.state.name)}.</span>`;
};

// Daily page -----------------------------------------------------------------------------------
pages.daily = {
  mount(root) {
    const c = cloud();
    if (!c) return offline(root);
    const {today, number, dayOf, pretty, untilTomorrow} = c.dates;
    root.innerHTML = frame('Daily', `
      <p class="pg-lede">There’s a new puzzle for each game every day at midnight. Finish one on the day it comes out and it counts on the <a href="#leaderboard">leaderboard</a>.</p>
      <div class="d-bands" data-ref="bands"></div>
      <p class="d-end"><span data-ref="when"></span> <span data-ref="who"></span></p>`);
    const ref = n => root.querySelector(`[data-ref="${n}"]`);
    const label = (game, st) => st && (st.status === 'won' || st.status === 'lost') ? 'See your result' : st && st.status === 'play' ? `Finish today’s ${UNIT[game]}` : `Play today’s ${UNIT[game]}`;
    const tick = () => { ref('when').textContent = `The next ones come out in ${untilTomorrow()}.`; };
    function draw(status) {
      const day = today();
      ref('bands').innerHTML = dailyGames(day).map(game => {
        const st = of(status, game, day), n = number(day, game);
        let cells = '';
        for (let k = n - 1; k >= 1; k--) {
          const d = dayOf(k, game), x = of(status, game, d);
          cells += `<a class="pd ${x ? x.status : 'new'}" href="#${slug(game)}-daily-${d}" aria-label="${NAME[game]} daily No. ${k}, ${esc(pretty(d))}, ${esc(statusText(game, x))}">${k}</a>`;
        }
        return `<section class="d-band" data-game="${game}" aria-label="${NAME[game]}">
          <a class="d-now" href="#${slug(game)}-daily"><span class="t-game">${NAME[game]}</span>
            <span class="t-row"><span class="btn go">${label(game, st)}</span><span class="t-st">${st && st.status !== 'new' ? esc(statusText(game, st)) : `No. ${n}`}</span></span></a>
          <div class="d-past">${cells ? `<p>Earlier days</p><div class="pds">${cells}</div>` : '<p>This is the first one.</p>'}</div>
        </section>`;
      }).join('') || `<p>The first daily puzzles come out on ${esc(pretty(c.dates.launch, true))}.</p>`;
      tick();
    }
    function who() {
      const s = c.state;
      ref('who').innerHTML = !s.user ? 'You can play without an account, but you need to <a href="#account">sign in</a> to have your name on the leaderboard.'
        : s.user.guest ? 'You’re playing as a guest. <a href="#account">Sign in</a> if you want your name on the leaderboard.'
        : s.name ? `You’re playing as ${esc(s.name)}.` : '';
    }
    const stop = follow(draw, tick), off = c.on(who);
    who();
    return {destroy() { stop(); off(); root.innerHTML = ''; }};
  }
};

// Leaderboard ----------------------------------------------------------------------------------
pages.leaderboard = {
  mount(root, opts = {}) {
    const c = cloud();
    if (!c) return offline(root);
    const {today, number, shift, pretty} = c.dates;
    const live = dailyGames(today());   // only games whose dailies have started get a tab
    const game = live.includes(opts.game) ? opts.game : 'red-herring';
    const first = c.dates.start(game);   // the game's daily No. 1
    let day = opts.day && opts.day >= first && opts.day <= shift(today(), 1) ? opts.day : today();
    if (day < first) day = first;
    root.innerHTML = frame('Leaderboard', `
      <nav class="lb-tabs" aria-label="Game">${live.map(g => `<a href="#leaderboard-${slug(g)}${opts.day ? '-' + day : ''}" ${g === game ? 'aria-current="page"' : ''}>${NAME[g]}</a>`).join('')}</nav>
      <div class="lb-cols">
      <section aria-labelledby="lbDayT">
        <div class="lb-head">
          <h2 id="lbDayT" data-ref="dayT"></h2>
          <div class="lb-steps"><a class="lb-step" data-ref="prev" aria-label="Day before">${icon('prev') || '‹'}</a><a class="lb-step" data-ref="next" aria-label="Day after">${icon('next') || '›'}</a></div>
        </div>
        <div data-ref="day"><p>Loading…</p></div>
      </section>
      <section aria-labelledby="lbWeekT">
        <div class="lb-head"><h2 id="lbWeekT" data-ref="weekT"></h2></div>
        <div data-ref="week"><p>Loading…</p></div>
      </section>
      <section aria-labelledby="lbAllT">
        <div class="lb-head"><h2 id="lbAllT">All time</h2></div>
        <div data-ref="all"><p>Loading…</p></div>
      </section>
      </div>
      <p class="lb-end">The day goes to whoever made the fewest mistakes, and ties share a place. A week runs Monday to Sunday and counts how many dailies you solved, then your mistakes. All time counts perfect solves first. A daily only counts on the day it comes out.</p>`);
    const ref = n => root.querySelector(`[data-ref="${n}"]`);
    let alive = true;
    ref('dayT').textContent = day === today() ? 'Today' : pretty(day).replace(' ', '\u00a0');
    const mon = mondayOf(day, shift), thisWeek = mon === mondayOf(today(), shift);
    ref('weekT').textContent = thisWeek ? 'This week' : `Week of ${pretty(mon).replace(' ', '\u00a0')}`;
    const step = (el, d, ok) => {
      if (ok) el.href = `#leaderboard-${slug(game)}-${d}`;
      else { el.removeAttribute('href'); el.setAttribute('aria-disabled', 'true'); }
    };
    step(ref('prev'), shift(day, -1), day > first);
    step(ref('next'), shift(day, 1), day < today());
    const meName = () => c.state.name;
    function rows(list, cell) {
      return `<ol class="lb-list">${list.map(r => `<li class="${r.name === meName() ? 'me' : ''}"><span class="lb-place">${r.place}</span><span class="lb-name">${esc(r.name)}</span>${cell(r)}</li>`).join('')}</ol>`;
    }
    async function draw() {
      if (c.hasStoredSession()) { try { await c.load(); } catch (e) {} }
      const [d, w, a] = await Promise.all([c.daily.board(game, day).catch(e => ({error: e.message})),
        c.daily.week(game, day).catch(e => ({error: e.message})), c.daily.allTime(game).catch(e => ({error: e.message}))]);
      if (!alive) return;
      if (w.error) ref('week').innerHTML = `<p>${esc(w.error)}</p>`;
      else {
        const me = w.me ? `<p class="lb-me">You’re ${ordinal(w.me.place)} ${thisWeek ? 'this week' : 'that week'}, with ${solves(w.me.solved)} and ${mistakesLower(w.me.mistakes).toLowerCase()}.</p>` : '';
        ref('week').innerHTML = me + (w.top.length ? rows(w.top, r => `<span class="lb-score">${solves(r.solved)}, ${mistakesLower(r.mistakes).toLowerCase()}</span>`)
          : `<p>${thisWeek ? 'No one has solved a daily this week yet.' : 'No one solved a daily that week.'}</p>`);
      }
      if (d.error) ref('day').innerHTML = `<p>${esc(d.error)}</p>`;
      else {
        const playLink = day === today() ? ` <a href="#${slug(game)}-daily">Play today’s ${UNIT[game]}</a>` : '';
        const me = d.me ? `<p class="lb-me">You placed ${ordinal(d.me.place)}${d.me.mistakes ? ` with ${mistakes(d.me.mistakes).toLowerCase()}` : ', without a mistake'}.</p>`
          : c.state.user && c.state.user.guest ? '<p class="lb-me">Guest results aren’t listed. <a href="#account">Sign in</a> to put your name here.</p>' : '';
        const no = `No.\u00a0${number(day, game)}`;
        const sum = d.players === 1 ? `1 person has finished ${no}${d.solved ? ' and solved it' : ''}.` : `${d.players} people have finished ${no}, and ${d.solved} solved it.`;
        ref('day').innerHTML = me + (d.top.length ? rows(d.top, r => `<span class="lb-score">${mistakes(r.mistakes)}</span>`) : `<p>No one has solved ${no} yet.${playLink}</p>`) +
          (d.players ? `<p class="lb-sum">${sum}</p>` : '');
      }
      if (a.error) ref('all').innerHTML = `<p>${esc(a.error)}</p>`;
      else {
        ref('all').innerHTML = (a.me ? `<p class="lb-me">You’re ${ordinal(a.me.place)} of ${a.players}.</p>` : '') +
          (a.top.length ? rows(a.top, r => `<span class="lb-score">${r.solved} solved, ${r.perfect} perfect</span>`) : '<p>No solves yet.</p>');
      }
    }
    draw();
    return {destroy() { alive = false; root.innerHTML = ''; }};
  }
};

// Account --------------------------------------------------------------------------------------
pages.account = {
  mount(root) {
    const c = cloud();
    if (!c) return offline(root);
    root.innerHTML = frame('Account', '<div data-ref="body"><p>Loading…</p></div>', ' pg-narrow');
    const body = root.querySelector('[data-ref="body"]');
    let alive = true, sent = null, flash = null, busy = false;
    const inApp = !!site.native;   // the app signs you in with the code from the email, as the link would open in the browser
    function takeCallback() {   // just back from a sign-in link
      const cb = c.state.callback;
      if (!cb) return;
      c.state.callback = null;
      if (cb.error) flash = {bad: true, text: /expired|invalid/i.test(cb.error + cb.code) ? 'That sign-in link has expired or was already used. Send yourself a new one.' : cb.error};
      else if (c.state.user && !c.state.user.guest) flash = {text: 'You’re signed in.'};
    }
    const signInForm = guest => `
      <form class="pg-form" data-form="email">
        <label for="acEmail">Email</label>
        <div class="pg-row"><input id="acEmail" name="email" type="email" autocomplete="email" required placeholder="you@example.com"><button class="btn go" type="submit">${guest ? 'Add my email' : inApp ? 'Email me a code' : 'Email me a link'}</button></div>
        <p class="pg-err" data-ref="err" role="alert" hidden></p>
      </form>
      ${c.CONFIG.google ? `<p class="pg-or">or</p><button class="btn pg-google" type="button" data-act="google">Continue with Google</button>` : ''}`;
    const confirmDialog = guest => `
        <dialog class="pg-dialog" data-ref="confirm" aria-labelledby="acDelT">
          <h2 id="acDelT">${guest ? 'Delete your guest data?' : 'Delete your account?'}</h2>
          <p>${guest ? 'Your daily results as a guest will be gone for good, and you’ll start again as a new guest.' : 'Your name, daily results and saved progress will be gone for good.'} This can’t be undone.</p>
          <div class="pg-actions"><button class="btn go" type="button" data-act="really">Delete it</button><button class="btn" type="button" data-act="keep">${guest ? 'Keep it' : 'Keep my account'}</button></div>
        </dialog>`;
    function draw() {
      if (!alive) return;
      const s = c.state;
      if (s.ready && flash && flash.stuck) flash = null;
      const f = flash ? `<p class="pg-flash${flash.bad ? ' bad' : ''}" role="status">${esc(flash.text)}</p>` : '';
      if (!s.ready) { body.innerHTML = f ? `${f}<p><button class="btn go" type="button" data-act="retry">Try again</button></p>` : '<p>Loading…</p>'; return; }
      if (sent) {
        const code = label => `<form class="pg-form" data-form="code">
            <label for="acCode">${label}</label>
            <div class="pg-row pg-code"><input id="acCode" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="12" required placeholder="12345678"><button class="btn${inApp ? ' go' : ''}" type="submit">${sent.kept ? 'Confirm' : 'Sign in'}</button></div>
            <p class="pg-err" data-ref="err" role="alert" hidden></p>
          </form>`;
        body.innerHTML = `<div class="pg-block"><h2>Check your email</h2>${inApp ? `
          <p>We sent a code to <b>${esc(sent.email)}</b>.${sent.kept ? ' Type it here and your guest results come with you.' : ''}</p>
          ${code('Code')}
          <p class="pg-small pg-after">It can take a minute to arrive, so check your spam folder too.</p>` : `
          <p>We sent a link to <b>${esc(sent.email)}</b>. Open it to ${sent.kept ? 'confirm your email. Your guest results come with you.' : 'sign in.'}</p>
          <p class="pg-small">It can take a minute to arrive, so check your spam folder too. The link only works once.</p>
          ${code('Reading it on another device? Type the code from the email.')}`}
          <p><button class="pg-link" type="button" data-act="again">Use a different email</button></p></div>`;
        const box = body.querySelector('#acCode');
        if (inApp && box) box.focus();
        return;
      }
      if (!s.user) {
        body.innerHTML = `${f}<div class="pg-block"><h2>Sign in</h2>
          <p>Sign in to keep your progress on all your devices and get your name on the leaderboards. We’ll email you a ${inApp ? 'code' : 'link'}, so there’s no password to remember.</p>
          ${signInForm(false)}</div>
          <p>You don’t need an account to play. Without one, you play the dailies as a guest and your progress stays ${here()}. <a href="privacy.html">How we use your data</a></p>`;
        return;
      }
      if (s.user.guest) {
        body.innerHTML = `${f}<div class="pg-block"><h2>You’re playing as a guest</h2>
          <p>Your daily results are only saved ${here()}, and they don’t go on the leaderboard. Add your email and they’ll move to your account, so you can play on any device and see your name on the leaderboard.</p>
          ${signInForm(true)}</div>
        <p class="pg-links"><button class="pg-link" type="button" data-act="data">Download guest data</button><button class="pg-link" type="button" data-act="delete">Delete guest data</button><a href="privacy.html">Privacy</a></p>
        ${confirmDialog(true)}`;
        return;
      }
      body.innerHTML = `${f}<div class="pg-block"><h2>Your account</h2>
          <p>Signed in as <b>${esc(s.user.email)}</b>. Your practice progress is saved to your account.</p>
          <form class="pg-form" data-form="name">
            <label for="acName">Your name on the leaderboard</label>
            <div class="pg-row"><input id="acName" name="name" maxlength="24" autocomplete="nickname" value="${esc(s.name || '')}" required><button class="btn" type="submit">Save</button></div>
            <p class="pg-hint">3 to 24 letters or numbers. Spaces, dots, dashes and underscores are fine.</p>
            <p class="pg-err" data-ref="err" role="alert" hidden></p>
          </form>
          <div class="pg-actions">${s.owner ? '<a class="btn" href="traffic.html">See the site’s traffic</a>' : ''}<button class="btn" type="button" data-act="data">Download my data</button><button class="btn" type="button" data-act="out">Sign out</button></div>
          <p class="pg-small"><a href="privacy.html">How we use your data</a></p>
        </div>
        <div class="pg-block" data-ref="stats"><h2>Your stats</h2><p class="pg-small">Loading…</p></div>
        <div class="pg-block"><h2>Delete account</h2>
          <p>This removes your name, your daily results and your saved progress from Corkboard. Progress ${here()} stays.</p>
          <button class="btn" type="button" data-act="delete">Delete my account</button>
        </div>
        ${confirmDialog(false)}`;
      fillStats();
    }
    // Stats for a signed-in player, asked for once per visit to the page.
    let stats = null, statsAsked = false;
    function statsCard(s) {
      const game = g => {
        const t = s[g], most = Math.max(1, ...t.by_mistakes, t.lost);
        const bar = (label, n, k) => `<li><span>${label}</span><span class="st-bar st-${k}" style="--w:${(n / most).toFixed(3)}">${n}</span></li>`;
        return `<section class="st-game" data-game="${g}" aria-label="${NAME[g]}"><h3>${NAME[g]}</h3>
          <dl class="st-nums">
            <div><dt>Played</dt><dd>${t.played}</dd></div>
            <div><dt>Solved</dt><dd>${t.played ? Math.round(100 * t.solved / t.played) : 0}%</dd></div>
            <div><dt>Streak</dt><dd>${t.streak}</dd></div>
            <div><dt>Best streak</dt><dd>${t.best}</dd></div>
          </dl>
          ${t.played ? `<ul class="st-bars">${bar('Perfect', t.by_mistakes[0], 0)}${bar('1 mistake', t.by_mistakes[1], 1)}${bar('2 mistakes', t.by_mistakes[2], 2)}${bar('3 mistakes', t.by_mistakes[3], 3)}${bar('Not solved', t.lost, 'x')}</ul>`
                      : `<p class="pg-small">No ${UNIT[g]}s finished yet.</p>`}
        </section>`;
      };
      const shown = dailyGames(cloud().dates.today()).filter(g => s[g]);
      return '<h2>Your stats</h2>' + (shown.some(g => s[g].played)
        ? `<div class="st-games">${shown.map(game).join('')}</div><p class="pg-small">These count the dailies you finished on their own day. A streak is the days in a row you solved, and it keeps going until you miss one.</p>`
        : '<p>Your stats start with your first daily puzzle.</p>');
    }
    function fillStats() {
      const el = body.querySelector('[data-ref="stats"]');
      if (!el) return;
      if (stats) { el.innerHTML = statsCard(stats); return; }
      if (statsAsked) return;
      statsAsked = true;
      c.daily.stats().then(s => { stats = s; if (alive) fillStats(); })
        .catch(x => { const e = body.querySelector('[data-ref="stats"]'); if (e) e.innerHTML = `<h2>Your stats</h2><p>${esc(x.message)}</p>`; });
    }
    const err = (msg) => { const e = body.querySelector('[data-ref="err"]'); if (e) { e.textContent = msg; e.hidden = !msg; } };
    async function lock(btn, fn) {
      if (busy) return;
      busy = true;
      const old = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'One moment…'; }
      try { await fn(); } finally { busy = false; if (btn && btn.isConnected) { btn.disabled = false; btn.textContent = old; } }
    }
    async function onSubmit(e) {
      const form = e.target.closest('form[data-form]');
      if (!form) return;
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      if (form.dataset.form === 'email') {
        const email = form.email.value.trim();
        await lock(btn, async () => {
          try { const r = await c.sendLink(email, 'account'); sent = {email, kept: r.kept}; flash = null; draw(); }
          catch (x) { err(x.message); }
        });
      } else if (form.dataset.form === 'code') {
        await lock(btn, async () => {
          try {
            await c.useCode(sent.email, form.code.value.replace(/\s+/g, ''), sent.kept);
            flash = {text: sent.kept ? 'You’re signed in, and your guest results came with you.' : 'You’re signed in.'};
            sent = null;
            if (!c.state.name) await c.profile().catch(() => {});
            draw();
          } catch (x) { err(x.message); }
        });
      } else if (form.dataset.form === 'name') {
        await lock(btn, async () => {
          try { await c.setName(form.name.value); flash = {text: 'Name saved.'}; draw(); }
          catch (x) { err(x.message); }
        });
      }
    }
    async function onClick(e) {
      const a = e.target.closest('[data-act]');
      if (!a) return;
      const dlg = body.querySelector('[data-ref="confirm"]');
      switch (a.dataset.act) {
        case 'again': sent = null; draw(); break;
        case 'retry': flash = null; start(); break;
        case 'google': await lock(a, async () => { try { await c.google('account'); } catch (x) { flash = {bad: true, text: x.message}; draw(); } }); break;
        case 'out': await lock(a, async () => { await c.signOut(); flash = {text: `Signed out. Your progress ${here()} is still here.`}; draw(); }); break;
        case 'data':
          await lock(a, async () => {
            try {
              const data = await c.myData();
              if (site.native) { await site.native.save('corkboard-my-data.json', JSON.stringify(data, null, 2)); return; }
              const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'}));
              const link = Object.assign(document.createElement('a'), {href: url, download: 'corkboard-my-data.json'});
              document.body.appendChild(link);
              link.click();
              link.remove();
              setTimeout(() => URL.revokeObjectURL(url), 4000);
            } catch (x) { flash = {bad: true, text: x.message}; draw(); }
          });
          break;
        case 'delete': try { dlg.showModal(); } catch (x) { dlg.setAttribute('open', ''); } break;
        case 'keep': dlg.close(); break;
        case 'really':
          await lock(a, async () => {
            const wasGuest = c.state.user && c.state.user.guest;
            try { await c.deleteAccount(); flash = {text: wasGuest ? 'Your guest data is deleted.' : 'Your account is deleted.'}; }
            catch (x) { flash = {bad: true, text: x.message}; }
            if (dlg.open) dlg.close();
            draw();
          });
          break;
      }
    }
    root.addEventListener('submit', onSubmit);
    root.addEventListener('click', onClick);
    const off = c.on(() => { if (!busy) draw(); });
    const start = () => { draw(); c.load().then(() => { takeCallback(); if (c.state.user && !c.state.user.guest && !c.state.name) return c.profile(); }).catch(x => { flash = {bad: true, text: x.message, stuck: !c.state.ready}; }).then(draw); };
    start();
    return {destroy() {
      alive = false;
      off();
      root.removeEventListener('submit', onSubmit);
      root.removeEventListener('click', onClick);
      const dlg = root.querySelector('dialog');
      if (dlg && dlg.open) dlg.close();
      root.innerHTML = '';
    }};
  }
};
})();

