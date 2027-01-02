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
// mp/wire.js
/* One match, shared between devices.
   A match has a head (which game, the round) and a seat for each player. Players write only to their own seat, so nobody can
   overwrite anybody else, and what a game shows is worked out from all the seats together. A match against Corkboard stays
   in this browser. How a match reaches the other players is in another file, which sets mp.create and mp.open. */
(() => {
'use strict';
const mp = window.mp = window.mp || {};
const spare = {};   // when the browser won't keep anything
const keep = mp.keep = {
  get(k) { try { const v = localStorage.getItem(k); return v == null ? null : JSON.parse(v); } catch (e) { return k in spare ? spare[k] : null; } },
  set(k, v) { spare[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  drop(k) { delete spare[k]; try { localStorage.removeItem(k); } catch (e) {} }
};
const tab = {   // this tab only, so two tabs can sit in two seats
  get(k) { try { return sessionStorage.getItem(k); } catch (e) { return spare['t:' + k] || null; } },
  set(k, v) { spare['t:' + k] = v; try { sessionStorage.setItem(k, v); } catch (e) {} }
};
const rnd = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
const copy = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
const TAB = Math.random().toString(36).slice(2, 10);   // tells two tabs of one browser apart when both reach for the same thing
const later = (p, ms, other) => Promise.race([p, new Promise(r => setTimeout(r, ms, other))]);
mp.rnd = rnd;
mp.copy = copy;
// The same numbers from the same seed on every device
mp.dice = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
mp.shuffle = (list, roll = Math.random) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(roll() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// A match is named by two words that are easy to read out.
const FIRST = 'amber bouncy brave bright brisk bumpy busy calm cheeky chilly clever cloudy cosy crisp curly daring dizzy dusty eager early fancy fluffy foggy frosty fuzzy gentle giant glossy golden graceful happy hidden humble icy jazzy jolly keen kind lazy little lively lucky mellow merry mighty minty misty muddy neat nimble noisy orange peachy playful plucky polite proud purple quick quiet rainy rapid rosy rusty salty sandy scarlet shiny silent silver sleepy sly smooth snowy sparkly speedy spicy spotty starry stripy sunny swift tidy tiny velvet warm wavy wild windy witty wobbly yellow zesty zippy'.split(' ');
const SECOND = 'acorn anchor apron badger bagel balloon bamboo banjo basket beacon beaver biscuit blanket bucket button cactus camel candle canoe canyon carrot castle cherry clover cobweb comet compass cookie cricket crumpet cushion daisy dolphin donkey doughnut dragon falcon feather fiddle flamingo garden giraffe goose guitar hammock hamster harbour hedgehog helmet igloo island jacket kettle kitten koala ladder lantern lemon llama lobster magnet mango marble meadow mitten monkey muffin noodle octopus olive otter paddle pancake panda parrot pebble pelican pencil penguin pepper piano pickle pigeon pirate pocket potato pretzel pudding pumpkin puzzle rabbit raccoon radish ribbon robin rocket saddle sailor sandal scarf scooter seagull shadow skittle spanner sparrow squid sunset teapot thimble tiger toffee tomato tractor trumpet tulip turnip turtle umbrella violin waffle walnut walrus whistle willow window yogurt zebra zipper'.split(' ');
mp.newCode = () => FIRST[rnd(FIRST.length)] + '-' + SECOND[rnd(SECOND.length)];
mp.isCode = c => { const [a, b, x] = String(c).split('-'); return !x && FIRST.includes(a) && SECOND.includes(b); };
mp.sayCode = c => String(c).replace('-', ' ');

const LATELY = 25000;   // how long something a player did counts as them being here, when the live channel hasn't said so

class Match {
  constructor(code, local) {
    this.code = code; this.local = local; this.head = {}; this.seats = {}; this.live = {}; this.me = null; this.fns = new Set(); this.ears = new Set(); this.off = []; this.gone = false; this.claims = {}; this.tried = {}; this.signs = {};
  }
  on(fn) { this.fns.add(fn); return () => this.fns.delete(fn); }
  hear(fn) { this.ears.add(fn); return () => this.ears.delete(fn); }
  tell() { if (!this.gone) [...this.fns].forEach(f => f(this)); }
  get mine() { return this.seats[this.me] || null; }
  others() { return Object.keys(this.seats).filter(s => s !== this.me).sort().map(s => ({id: s, ...this.seats[s]})); }
  put(patch) { this.putAs(this.me, patch); }
  drop(seat) { delete this.seats[seat]; this.erase(seat); this.tell(); }
  // Where this page stands among the people here: the first one in line does the shared chores, and the others step in if it doesn't.
  rank() { const s = Object.keys(this.seats).filter(x => !this.seats[x].bot && (x === this.me || this.here(x))).sort(); return Math.max(0, s.indexOf(this.me)); }
  putAs(seat, patch) { this.seats[seat] = {...(this.seats[seat] || {}), ...copy(patch)}; this.write(seat); this.tell(); }
  setHead(patch) { this.head = {...this.head, ...copy(patch)}; this.writeHead(patch); this.tell(); }
  // For what only one player should do, such as dealing the next round. If two of them press at the same moment, the first one's
  // goes ahead. If whoever that was has vanished without doing it, trying again a few seconds later goes ahead too.
  async once(id, fn) {
    if (this.local) { fn(); return; }
    const key = 'do-' + id, before = this.tried[key];
    if (before === true) return;   // already asking
    this.tried[key] = true;
    const mine = await this.claim(key, this.me, {});
    this.tried[key] = before || Date.now();
    if (!this.gone && (mine || (before && Date.now() - before > 4000))) fn();
  }
  say(patch) { this.sayAs(this.me, patch); }
  sayAs(seat, patch) { this.live[seat] = {...(this.live[seat] || {}), ...patch}; [...this.ears].forEach(f => f(seat, this.live[seat])); }
  here(seat) { return this.local || !this.sighted || !!(this.live[seat] && this.live[seat].here) || Date.now() - (this.signs[seat] || 0) < LATELY; }
  near(seat) { return false; }   // on the live channel together, so what they do shows up straight away
  get sighted() { return true; }
  close() { this.gone = true; this.off.forEach(f => { try { f(); } catch (e) {} }); this.off = []; this.fns.clear(); this.ears.clear(); }
}

// A match against Corkboard: everything stays here, and is kept so a reload carries on where it was.
class Solo extends Match {
  constructor(game, state) { super('solo', true); this.key = 'mp-solo-' + game; this.head = state.head; this.seats = state.seats; this.claims = state.claims || {}; this.me = 'a'; }
  write() { keep.set(this.key, {head: this.head, seats: this.seats, claims: this.claims}); }
  writeHead() { this.write(); }
  erase() { this.write(); }
  race() {}
  async claim(id, by, data) { if (this.claims[id]) return false; this.claims = {...this.claims, [id]: {by, at: Date.now(), ...data}}; this.write(); this.tell(); return true; }
}
mp.solo = (game, names, fresh) => {
  const was = keep.get('mp-solo-' + game);
  if (was && was.head && was.seats && !fresh) return new Solo(game, was);
  const seats = {a: {who: me(), name: mp.name() || 'You', at: Date.now()}};
  names.forEach((n, i) => { seats['bcdefgh'[i]] = {who: 'bot' + i, name: n, bot: true, at: Date.now()}; });
  const m = new Solo(game, {head: {game, seed: rnd(1e9), at: Date.now()}, seats});
  m.write();
  return m;
};
mp.hasSolo = game => { const s = keep.get('mp-solo-' + game); return !!(s && s.head); };
mp.endSolo = game => keep.drop('mp-solo-' + game);

function me() { let id = keep.get('mp-me'); if (!id) { id = Array.from({length: 12}, () => 'abcdefghijkmnpqrstuvwxyz23456789'[rnd(32)]).join(''); keep.set('mp-me', id); } return id; }
mp.name = n => { if (n !== undefined) keep.set('mp-name', n); return keep.get('mp-name') || ''; };
mp.games = () => keep.get('mp-games') || [];
const note = (code, game, seat) => keep.set('mp-games', [{code, game, seat, at: Date.now()}, ...mp.games().filter(g => g.code !== code)].slice(0, 12));
mp.forget = code => keep.set('mp-games', mp.games().filter(g => g.code !== code));
Object.assign(mp, {Match, LATELY, SEATS: 'abcdefgh'.split(''), TAB, me, tab, note, later});
})();

;
// mp/board.js
/* Shared pieces of the multiplayer games: building elements, and a board of sixteen words to sort into four groups.
   The board can be played, watched while somebody else plays it, or play back a game that's over. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {}, mp = window.mp = window.mp || {};
// Everything a player typed or another device sent goes in as text, never as HTML.
const el = mp.el = (tag, props, ...kids) => {
  const n = document.createElement(tag);
  Object.entries(props || {}).forEach(([k, v]) => {
    if (v == null || v === false) return;
    if (k.startsWith('--')) n.style.setProperty(k, v);
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  });
  n.append(...kids.flat(3).filter(x => x != null && x !== false).map(x => x instanceof Node ? x : String(x)));
  return n;
};
// Add things to the page, leaving out the ones that turned out to be nothing
mp.add = (host, ...kids) => { host.append(...kids.flat(3).filter(x => x != null && x !== false)); return host; };
const F = () => site.feel || null, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Somebody else's move can set these off before you've touched the page, and browsers only allow them after.
const cue = mp.cue = (k, o) => { if (site.cue && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) site.cue(k, o); };
const wait = mp.wait = ms => new Promise(r => setTimeout(r, calm() ? Math.min(ms, 60) : ms));
mp.calm = calm;
mp.many = (n, one, more) => `${n} ${n === 1 ? one : more || one + 's'}`;
mp.list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
// The two eyes from Hoodwink's name mark the bait.
const EYES = '<svg class="mp-eyes" viewBox="0 0 34 18" aria-hidden="true"><ellipse cx="9" cy="9" rx="7.5" ry="8" /><ellipse cx="25" cy="9" rx="7.5" ry="8" /><circle cx="11" cy="10" r="3.6"/><circle cx="27" cy="10" r="3.6"/></svg>';
mp.eyes = () => { const t = document.createElement('template'); t.innerHTML = EYES; return t.content.firstChild; };

const pen = document.createElement('canvas').getContext('2d');
// Long words get smaller letters, so they stay inside their tile.
mp.fit = (cards, gap = 10) => {
  if (!cards.length) return;
  cards[0].firstElementChild.style.fontSize = '';
  const cs = getComputedStyle(cards[0].firstElementChild), base = parseFloat(cs.fontSize), room = cards[0].clientWidth - gap;
  if (!(room > 0)) return;
  pen.font = `400 ${base}px ${cs.fontFamily}`;
  cards.forEach(c => { const s = c.firstElementChild, t = s.textContent, w = pen.measureText(t).width + t.length * base * .01; s.style.fontSize = w > room ? Math.max(10, Math.floor(base * room / w * 10) / 10) + 'px' : ''; });
};
mp.glide = (board, change, how) => {
  const cards = () => board.querySelectorAll('.rh-card'), before = new Map();
  cards().forEach(c => before.set(c.dataset.w, c.getBoundingClientRect()));
  change();
  if (F()) F().glide(before, cards(), c => c.dataset.w, how);
};

// A player's mark: their first letter in their own colour. Two players whose names start the same get a second letter, the first one that differs.
const letters = n => Array.from(String(n || '').trim().toUpperCase());
function mark(seat, name) {
  const n = letters(name), m = mp.current && mp.current(), twins = m ? Object.keys(m.seats).filter(s => s !== seat).map(s => letters(m.seats[s].name)).filter(t => t[0] === n[0]) : [];
  const i = twins.length ? n.findIndex((c, k) => k && c !== ' ' && twins.every(t => t[k] !== c)) : -1;
  return n.length ? n[0] + (i > 0 ? n[i].toLowerCase() : '') : '?';
}
mp.face = (seat, name, big) => { const x = mark(seat, name); return el('i', {class: `mp-face mp-c-${seat}${big ? ' mp-face-big' : ''}${x.length > 1 ? ' mp-face-two' : ''}`}, x); };

/* Getting everybody in: the code to join with, who is here, and a button to start.
   o.min, o.max   how many can play
   o.bots         names for computer players, if the game can use them
   o.auto         starts by itself as soon as enough people are here, all of them on the page
   o.late         what to say about somebody who isn't here when there are enough to start without them
   o.start(seats) called on the device of whoever presses Start */
mp.lobby = (host, m, ctx, o) => {
  const list = el('ul', {class: 'mp-people'}), row = el('div', {class: 'mp-row'}), note = el('p', {class: 'mp-small', role: 'status', 'aria-live': 'polite'});
  host.append(el('div', {class: 'mp-sides'}, el('section', {class: 'mp-side'}, el('h2', null, o.title || 'Get everybody in'), el('p', null, o.say || 'Send them the link, or read out the code.'), ctx.invite()),
    el('section', {class: 'mp-side'}, el('h2', null, 'Who’s in'), list, note, row)));
  if (m.me === 'a') host.append(mp.bell('somebody joins'));   // only whoever began the game hears about that
  let was = '', off = false;
  function draw() {
    const seats = Object.keys(m.seats).sort(), people = seats.filter(s => !m.seats[s].bot), lead = people.filter(s => s === m.me || m.here(s))[0] === m.me, n = seats.length;
    const away = () => people.filter(s => s !== m.me && !m.here(s)), ready = () => seats.filter(s => !away().includes(s)), gone = () => `${mp.list(away().map(s => m.seats[s].name))} ${away().length > 1 ? 'aren’t' : 'isn’t'} here right now`;
    const id = JSON.stringify([seats.map(s => [s, m.seats[s].name, m.here(s)]), lead]);
    if (id === was) return;
    was = id;
    list.replaceChildren(...seats.map(s => el('li', null, mp.face(s, m.seats[s].name), el('span', null, m.seats[s].name), el('small', null, s === m.me ? 'you' : m.seats[s].bot ? 'computer' : m.here(s) ? '' : 'away'),
      lead && m.seats[s].bot ? el('button', {class: 'mp-link', type: 'button', onclick: () => m.drop(s)}, 'Remove') : null)));
    const boss = people.filter(s => s === m.me || m.here(s))[0];
    if (o.auto) {
      // Whoever sent the link is often still in the app they sent it with when the other one gets here, so it waits for both
      note.textContent = n < o.min ? 'It starts as soon as they’re in.' : away().length ? `${gone()}. It starts as soon as they’re back.` : '';
      note.hidden = !note.textContent;
      if (lead && n >= o.min && !away().length && !off) { off = true; const go = () => { if (!list.isConnected || m.gone) return; if (!away().length) o.start(seats); setTimeout(go, 5000); }; setTimeout(go, 600); }
      return;
    }
    const few = ready().length < o.min;   // it takes that many who are here
    note.textContent = n < o.min ? `You need at least ${o.min}${o.bots ? '. Computer players can fill in' : ''}.` : !lead ? `${m.seats[boss] ? m.seats[boss].name : 'The host'} can start it.`
      : !away().length ? '' : few ? `${gone()}, and you need at least ${o.min}.` : `${gone()}. ${o.late}`;
    note.hidden = !note.textContent;
    const free = 'abcdefgh'.slice(0, o.max).split('').find(s => !m.seats[s]), names = (o.bots || []).filter(x => !seats.some(s => m.seats[s].name === x));
    row.replaceChildren(...(lead ? [el('button', {class: 'btn go', type: 'button', disabled: few, onclick: () => { if (ready().length < o.min) { draw(); return; } cue('stamp'); o.start(ready()); }}, 'Start'),
      o.bots && free && names.length ? el('button', {class: 'btn', type: 'button', onclick: () => m.putAs(free, {who: 'bot', bot: true, name: names[mp.rnd(names.length)], at: Date.now()})}, 'Add a computer player') : null] : []).filter(Boolean));
  }
  draw();
  return {draw};
};
// Time left on a shared clock, in ms. The device that started it can have its own idea of what time it is, so a turn that begins while
// this page is open gets its whole span from now; only a page that has just loaded goes by the end time.
mp.clock = () => {
  let id = '', from = 0, all = 0;
  return (key, end, span) => {
    if (!end) return null;
    if (key !== id) { from = Date.now(); all = id ? span : Math.min(span, Math.max(4000, end - from)); id = key; }
    return Math.max(0, all - (Date.now() - from));
  };
};
mp.since = ms => { const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), two = n => String(n).padStart(2, '0'); return h ? `${h}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}` : `${Math.floor(s / 60)}:${two(s % 60)}`; };   // counting up
mp.mmss = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

// A board with a line about it and whatever comes after: side by side on a computer, one above the other on a phone.
mp.stage = (host, text) => {
  const say = el('p', {class: 'mp-lede'}, text || ''), spot = el('div', {class: 'mp-spot'}), after = el('div', {class: 'mp-after'});
  host.append(el('div', {class: 'mp-play'}, say, spot, after));
  return {say, spot, after};
};

/* o.groups   [{name, words}], the answer
   o.order    the sixteen words as they lie on the board
   o.play     true when this person is playing; otherwise the board is moved from outside with select() and guess()
   o.guesses  guesses already made, [{w: [four words], ok, near}]
   o.peek     show which group each word belongs to (for the one who set the board)
   o.bait     the word to mark with the eyes
   o.say      where to write what was wrong with a guess, when watching
   o.lives    how many mistakes the board allows, 4 unless given
   o.auto     put the last group in by itself once the other three are found
   o.tap(w)   for a board several people work on: called when this person taps a word. What it looks like comes from paint().
   o.onSelect(words), o.onGuess(guess), o.onEnd('won' or 'lost') */
mp.sorter = (host, o) => {
  const lives = o.lives || 4;
  let order = o.order.slice(), solved = [], sel = [], mistakes = 0, look = {}, status = 'play', busy = false, alive = true, tt = 0;
  const tried = new Set(), home = {};
  o.groups.forEach((g, i) => g.words.forEach(w => { home[w] = i; }));
  const board = el('div', {class: 'rh-board'}), toastEl = el('div', {class: 'rh-toast', role: 'status', 'aria-live': 'polite'});
  const stage = el('div', {class: 'rh-stage'}, toastEl, board), pins = el('span', {class: 'rh-pins', 'aria-hidden': 'true'}, Array.from({length: lives}, () => el('i'))), left = el('span', {class: 'sr'});
  const say = o.say || el('p', {class: 'mp-callout', role: 'status', 'aria-live': 'polite'});
  const bShuffle = el('button', {class: 'btn', type: 'button', onclick: () => { if (!busy) { cue('shuffle'); mp.glide(board, () => { order = mp.shuffle(order); draw(); }, {tilt: true}); } }}, 'Shuffle');
  const bClear = el('button', {class: 'btn', type: 'button', onclick: () => { select([]); tell(); }}, 'Clear');
  const bGo = el('button', {class: 'btn go', type: 'button', onclick: () => submit()}, 'Submit');
  const ctrl = o.play ? el('div', {class: 'rh-ctrl'}, bShuffle, bClear, bGo) : null;
  const deck = el('div', {class: 'rh-deck'}, el('div', {class: 'rh-mist'}, el('span', {'aria-hidden': 'true'}, 'Mistakes left'), pins, left), ctrl);
  const root = el('div', {class: 'rh mp-sorter' + (o.tap ? ' mp-shared' : '') + (o.peek ? ' mp-peeking' : '')}, stage, deck, o.play || o.say ? null : say);
  host.append(root);

  const band = (k, fresh) => el('div', {class: `rh-band rh-l${k + 1}${fresh ? ' rh-fresh' : ''}`, role: 'group', 'aria-label': `${o.groups[k].name}: ${o.groups[k].words.join(', ')}`}, el('b', null, o.groups[k].name), el('span', null, o.groups[k].words.join(', ')));
  function draw(fresh = -1) {
    const focus = document.activeElement && board.contains(document.activeElement) ? document.activeElement.dataset.w : null;
    board.replaceChildren(...solved.map(k => band(k, k === fresh)), ...order.map(w => {
      const b = o.play || o.tap, c = el(b ? 'button' : 'div', {type: b && 'button', class: `rh-card${w === o.bait ? ' mp-bait' : ''}${o.peek ? ` rh-l${home[w] + 1} mp-peek` : ''}`, 'data-w': w, 'aria-pressed': o.play ? String(sel.includes(w)) : null, onclick: o.play ? () => tap(w) : o.tap ? () => { if (!busy && status === 'play') o.tap(w); } : null}, el('span', null, w));
      if (!o.play && sel.includes(w)) c.classList.add('mp-on');
      if (w === o.bait) c.append(mp.eyes());
      return c;
    }));
    if (o.tap) paint();
    if (fresh > -1 && F()) F().land(board.querySelector('.rh-fresh'), stage);
    mp.fit([...board.querySelectorAll('.rh-card')]);
    if (focus) { const c = board.querySelector(`[data-w="${focus}"]`); if (c) c.focus({preventScroll: true}); }
    meta();
  }
  // on: the words going in. mine: the words this person backs. marks: {word: [seats backing it]}
  function paint(x) {
    if (x) look = x;
    if (busy) return;
    const {on = [], mine = [], marks = {}} = look;
    board.querySelectorAll('.rh-card').forEach(c => {
      const w = c.dataset.w, m = marks[w] || [], had = c.querySelector('.mp-dots');
      c.classList.toggle('mp-on', on.includes(w));
      c.classList.toggle('mp-mine', mine.includes(w) && !on.includes(w));
      c.setAttribute('aria-pressed', String(mine.includes(w)));
      c.setAttribute('aria-label', w + (m.length ? `, backed by ${mp.list(m.map(x => x.name))}` : ''));
      const id = m.map(x => x.seat).join('');
      if ((had ? had.dataset.id : '') === id) return;
      if (had) had.remove();
      if (m.length) c.append(el('span', {class: 'mp-dots', 'data-id': id, 'aria-hidden': 'true', '--pull': m.length > 4 ? `-${((m.length * 17 - 74) / (m.length - 1)).toFixed(1)}px` : null}, m.map(x => mp.face(x.seat, x.name))));
    });
  }
  function meta() {
    [...pins.children].forEach((p, k) => { if (!p.dataset.falling) p.classList.toggle('rh-gone', k >= lives - mistakes); });
    left.textContent = mp.many(lives - mistakes, 'mistake') + ' left';
    bGo.disabled = busy || status !== 'play' || sel.length !== 4;
    bClear.disabled = busy || !sel.length;
    bShuffle.disabled = busy || status !== 'play';
    if (ctrl) ctrl.hidden = status !== 'play';
  }
  const tell = () => { if (o.onSelect) o.onSelect(sel.slice()); };
  function select(words) {
    sel = words.filter(w => order.includes(w));
    board.querySelectorAll('.rh-card').forEach(c => { const on = sel.includes(c.dataset.w); if (o.play) c.setAttribute('aria-pressed', String(on)); else c.classList.toggle('mp-on', on); });
    meta();
  }
  function tap(w) {
    if (busy || status !== 'play') return;
    if (sel.includes(w)) { cue('unpick'); select(sel.filter(x => x !== w)); }
    else if (sel.length < 4) { cue('pick', {n: sel.length + 1}); select([...sel, w]); }
    else { toast('Four at a time. Tap one to put it back.'); return; }
    tell();
  }
  function toast(m, ms = 1700) { toastEl.textContent = m; toastEl.classList.add('rh-show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('rh-show'), ms); }
  const judge = words => { const c = [0, 0, 0, 0]; words.forEach(w => c[home[w]]++); const k = c.indexOf(4); return {ok: k > -1, k, near: c.includes(3)}; };
  // Which words of a wrong guess were in the wrong place, and where they belonged
  const astray = words => { const c = [0, 0, 0, 0]; words.forEach(w => c[home[w]]++); const most = c.indexOf(Math.max(...c)); return {most, words: words.filter(w => home[w] !== most)}; };

  async function land(k) {
    const words = o.groups[k].words;
    mp.glide(board, () => { order = [...order.filter(w => words.includes(w)), ...order.filter(w => !words.includes(w))]; draw(); });
    await wait(430);
    if (!alive) return;
    order = order.filter(w => !words.includes(w));
    sel = sel.filter(w => !words.includes(w));
    solved.push(k);
    draw(k);
    cue(status === 'lost' ? 'reveal' : 'solve', {n: solved.length});
  }
  async function show(words, r) {   // a guess, right or wrong, with everything that moves
    const cards = [...board.querySelectorAll('.rh-card')].filter(c => words.includes(c.dataset.w));
    cards.forEach((c, k) => setTimeout(() => c.classList.add('rh-hop'), calm() ? 0 : k * 90));
    await wait(cards.length * 90 + 300);
    if (!alive) return;
    cards.forEach(c => c.classList.remove('rh-hop'));
    if (r.ok) {
      await land(r.k);
      if (!alive) return;
      if (solved.length === 4) status = 'won';
      else if (o.auto && solved.length === 3) { await wait(500); if (!alive) return; status = 'won'; await land([0, 1, 2, 3].find(k => !solved.includes(k))); if (!alive) return; }
    } else {
      cards.forEach(c => c.classList.add('rh-shake'));
      cue('wrong');
      mistakes++;
      const pin = pins.children[lives - mistakes];
      if (pin && F()) { pin.dataset.falling = '1'; F().drop(pin, () => { delete pin.dataset.falling; meta(); }); }
      if (o.play) toast(r.near ? 'One away' : 'Not quite');
      await wait(420);
      if (!alive) return;
      cards.forEach(c => c.classList.remove('rh-shake'));
      if (mistakes >= lives) status = 'lost';
    }
    meta();
  }
  async function reveal() {
    for (let k = 0; k < 4; k++) if (!solved.includes(k)) { await wait(420); if (!alive) return; await land(k); if (!alive) return; }
  }
  async function submit() {
    if (busy || status !== 'play' || sel.length !== 4) return;
    const words = sel.slice(), key = words.slice().sort().join('|');
    if (tried.has(key)) { toast('Already guessed'); return; }
    tried.add(key);
    busy = true;
    meta();
    const r = judge(words), over = r.ok ? solved.length === 3 : mistakes === lives - 1;
    if (o.onGuess) o.onGuess({w: words, ok: r.ok, near: r.near}, over ? (r.ok ? 'won' : 'lost') : null);
    await show(words, r);
    if (!alive) return;
    if (status === 'lost') { await wait(350); await reveal(); if (!alive) return; }
    busy = false;
    if (r.ok || status !== 'play') { sel = []; draw(); }
    meta();
    if (status !== 'play' && o.onEnd) o.onEnd(status);
  }
  // Somebody else's guess, seen from outside
  async function guess(words, quick) {
    if (status !== 'play') return;
    busy = true;
    if (o.tap) { look = {}; board.querySelectorAll('.mp-dots').forEach(d => d.remove()); board.querySelectorAll('.mp-mine').forEach(c => c.classList.remove('mp-mine')); }
    select(words);
    say.textContent = '';
    await wait(quick ? 260 : 120);
    if (!alive) return;
    const r = judge(words);
    await show(words, r);
    if (!alive) return;
    if (!r.ok) { const a = astray(words); const [x, y] = a.words, to = w => o.groups[home[w]].name; say.textContent = a.words.length > 2 ? 'That one was a long way off.' : !y || home[x] === home[y] ? `${mp.list(a.words)} belonged in “${to(x)}”, not “${o.groups[a.most].name}”.` : `${x} belonged in “${to(x)}” and ${y} in “${to(y)}”, not “${o.groups[a.most].name}”.`; }
    select([]);
    if (status === 'lost') { await wait(500); await reveal(); }
    busy = false;
    if (alive && o.tap) paint();
  }
  (o.guesses || []).forEach(g => { const r = judge(g.w); tried.add(g.w.slice().sort().join('|')); if (r.ok) { solved.push(r.k); order = order.filter(w => home[w] !== r.k); } else mistakes++; });
  if (o.auto && solved.length === 3) { solved.push([0, 1, 2, 3].find(k => !solved.includes(k))); order = []; }
  if (solved.length === 4) status = 'won'; else if (mistakes >= lives) { status = 'lost'; [0, 1, 2, 3].forEach(k => { if (!solved.includes(k)) solved.push(k); }); order = []; }
  draw();
  const re = () => mp.fit([...board.querySelectorAll('.rh-card')]);
  addEventListener('resize', re);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (alive) re(); });
  return {root, select, guess, astray, paint, get busy() { return busy; }, say: t => { say.textContent = t; }, get status() { return status; }, get mistakes() { return mistakes; }, get solved() { return solved.length; }, get order() { return order.slice(); },
    destroy() { alive = false; clearTimeout(tt); removeEventListener('resize', re); root.remove(); }};
};
})();

;
// mp/online.js
/* The other players on corkboard.games. Every change to a match is saved with play_match in the database (see "Playing with
   friends" in supabase/schema.sql), which answers with whatever else is new. It then goes out over a live channel, so the
   others have it straight away. A page that missed something, or can't use the channel, asks the database again. */
(() => {
'use strict';
const mp = window.mp, cloud = window.Corkboard.cloud, {Match, LATELY, SEATS, TAB, tab, note, copy} = mp;
// In the app too, a link goes to the website, where anybody can open it
const HOME = location.hostname === 'corkboard.games' || window.Corkboard.native ? 'https://corkboard.games/multiplayer' : location.origin + location.pathname;
window.MP_HOME = HOME;
mp.words = {
  intro: ['Seven games to play with other people. They’re new, so if something breaks or doesn’t seem fair, write to ', mp.el('a', {href: 'mailto:hello@corkboard.games'}, 'hello@corkboard.games'), ' and tell us.'],
  share: true,
  invite: `Anyone with the link can join. They can also go to ${HOME.replace(/^https?:\/\//, '')} and type the two words above.`,
  sit: 'That didn’t work. Try again in a moment.',
  lost: 'Lost the connection. Trying again…'
};
const wait = ms => new Promise(r => setTimeout(r, ms));
// Anybody with the two words can speak on the channel, so look at what they say before believing it.
const obj = x => !!x && typeof x === 'object' && !Array.isArray(x), all = (x, ok) => x === undefined || (obj(x) && Object.values(x).every(ok));
const fair = n => obj(n) && Number.isInteger(n.v) && Number.isInteger(n.since) && (n.head === undefined || obj(n.head)) && all(n.seats, x => x === null || obj(x)) && all(n.claims, obj);
let client = null, pass = {};
async function ready() { await cloud.guest(); client = cloud.client(); }
// Phones lose their connection for a second or two all the time, so getting into a game doesn't give up at the first try.
const keenly = async fn => { for (let t = 0; ; t++) { try { return await fn(); } catch (e) { if (e.no || e.message === 'missing' || t > 3 || navigator.onLine === false) throw e; await wait(300 * 2 ** t); } } };
// The player's token, kept until a minute before it runs out
async function token() {
  if (!(pass.until > Date.now())) { const s = await cloud.whoever().catch(() => { throw new Error('offline'); }); pass = s ? {key: s.access_token, until: s.expires_at * 1000 - 60000} : {}; }
  return pass.key || cloud.CONFIG.key;
}

// One call to the database. It finishes even if the page is being closed. nobody: without an account, for a page that's only looking.
async function ask(fn, args, nobody) {
  const key = nobody ? '' : await token(), body = JSON.stringify(args);
  const r = await fetch(`${cloud.CONFIG.url}/rest/v1/rpc/${fn}`, {method: 'POST', keepalive: body.length < 60000, body,
    headers: {apikey: cloud.CONFIG.key, ...(key ? {Authorization: `Bearer ${key}`} : {}), 'Content-Type': 'application/json'}});
  const out = await r.json().catch(() => null);
  if (r.ok) return out;
  if (r.status === 401) pass = {};
  // The database's own refusals are written for people to read. Asking again won't change them, unless it was only too much at once.
  const says = out && out.code === 'P0001' ? out.message : '';
  throw Object.assign(new Error(says || 'offline'), {no: !!says && !/at once/.test(says)});
}

class Online extends Match {
  constructor(code) {
    super(code, false);
    this.v = 0; this.base = {head: {}, seats: {}, claims: {}}; this.yours = [];
    this.queue = []; this.flying = []; this.tries = 0; this.trouble = null; this.linked = false; this.told = {}; this.seen = {}; this.due = {}; this.asked = this.moved = Date.now();
  }
  // ---------- what the database knows ----------
  // Take in everything that changed between n.since and n.v. False if this page missed something before that.
  take(n) {
    if (n.yours) this.yours = n.yours;
    if (n.v <= this.v) return true;
    if (n.since > this.v) return false;
    const b = this.base;
    if (n.head) b.head = n.head;
    SEATS.forEach(s => {
      if (!n.seats || !(s in n.seats)) return;
      const now = n.seats[s], was = b.seats[s] || {};
      // Nobody else writes in a player's seat, so if it changed, they're here. Once the channel has shown them, it knows better, unless they say they've lost it.
      if (now && this.v && s !== this.me && !now.bot && (!this.seen[s] || now.on !== was.on)) this.sign(s);
      if (now) b.seats[s] = now; else { delete b.seats[s]; this.seen[s] = false; }
    });
    Object.assign(b.claims, n.claims || {});
    this.v = n.v;
    this.moved = Date.now();
    return true;
  }
  // The channel takes a moment to say that somebody has sat down, and on some networks it never does. What they do says it too, for a while.
  sign(s) {
    this.signs[s] = Date.now();
    clearTimeout(this.due[s]);
    this.due[s] = setTimeout(() => { if (this.gone || this.here(s)) return; [...this.ears].forEach(f => f(s, {})); this.tell(); }, LATELY + 50);
  }
  // What this page shows: that, with our own changes that are still on their way laid on top
  lay() {
    const b = this.base, head = {...b.head}, seats = {...b.seats};
    [...this.flying, ...this.queue].forEach(o => { if (o.do === 'head') Object.assign(head, o.data); else if (o.do === 'seat') seats[o.id] = o.data; else if (o.do === 'leave') delete seats[o.id]; });
    this.head = head; this.seats = seats; this.claims = {...b.claims};
    this.tell();
  }
  async play(todo) {
    this.asked = Date.now();
    const since = this.v, n = await ask('play_match', {p_code: this.code, p_since: since, p_do: todo});
    if (n.missing) throw Object.assign(new Error('missing'), {no: true});
    if (n.v < since) {   // this page was told about changes that never happened, so start again from what's really there
      const all = await ask('play_match', {p_code: this.code, p_since: 0, p_do: []});
      if (!all.missing) { this.v = 0; this.base = {head: {}, seats: {}, claims: {}}; this.take(all); }
      return n;
    }
    this.take(n);
    if (todo.length && n.v > since) this.shout('news', {v: n.v, since, head: n.head, seats: n.seats, claims: n.claims});
    return n;
  }
  // Is there anything new?
  async look() {
    if (this.looking) { this.again = true; return; }
    this.looking = true;
    try { do { this.again = false; await this.play([]); } while (this.again); if (!this.gone) this.lay(); } catch (e) { if (e.message === 'missing') this.missing = true; throw e; } finally { this.looking = false; }
  }
  // ---------- our own changes ----------
  write(seat) { this.push({do: 'seat', id: seat, data: this.seats[seat]}); }
  writeHead(patch) { this.push({do: 'head', data: copy(patch)}); }
  erase(seat) { this.push({do: 'leave', id: seat}); }
  // Only the newest version of a seat needs sending, so changes that pile up while one is on its way go together.
  push(o) {
    const i = this.queue.findIndex(q => q.do === 'head' ? o.do === 'head' : q.id === o.id);
    if (i < 0) this.queue.push(o); else this.queue[i] = o.do === 'head' ? {do: 'head', data: {...this.queue[i].data, ...o.data}} : o;
    Promise.resolve().then(() => this.send());
  }
  async send() {
    if (this.busy) return;
    this.busy = true;
    while (this.queue.length) {
      this.flying = this.queue.splice(0, 40);
      try { await this.play(this.flying); this.flying = []; this.tries = 0; this.trouble = null; }
      catch (e) {
        const mine = this.flying;
        this.flying = [];
        if (e.no) { console.error(e.message); this.look().catch(() => {}); }   // refused: go back to what the database has
        else {
          const later = this.queue;
          this.queue = mine;
          later.forEach(o => this.push(o));
          if (++this.tries > 2) this.trouble = 'lost';
          if (this.gone && this.tries > 3) break;
          this.tell();
          await wait(Math.min(8000, 500 * 2 ** this.tries) + Math.random() * 400);
        }
      }
      if (!this.gone) this.lay();
    }
    this.busy = false;
  }
  race() {}   // who has what comes with the rest of the news
  // First come, first served. If the answer got lost on the way, the claim's own mark says whether it was ours.
  async claim(id, by, data) {
    const mark = TAB + mp.rnd(1e6);
    for (let t = 0; t < 4 && !this.gone; t++) {
      if (this.claims[id]) return this.claims[id].mark === mark;
      try { const n = await this.play([{do: 'claim', id, data: {...copy(data || {}), by, at: Date.now(), mark}}]); this.lay(); return n.did[0] || (this.claims[id] || {}).mark === mark; }
      catch (e) { if (e.no) return false; await wait(400 * (t + 1)); }
    }
    return false;
  }
  async sit(name, max) {
    const n = await this.play([{do: 'sit', data: {name, at: Date.now()}, max}]), seat = n.did[0];
    if (seat) { this.lay(); this.settle(seat); }
    return seat;
  }
  settle(seat) {
    this.me = seat;
    tab.set('mp-seat-' + this.code, seat);
    note(this.code, this.head.game, seat);
    if (this.linked) this.ch.track({seat}).catch(() => {});
    this.tell();
  }
  // ---------- the live channel: news as it happens, who has the page open, and what they are tapping ----------
  listen() {
    const ch = this.ch = client.channel('match:' + this.code, {config: {broadcast: {self: false}, presence: {key: TAB}}});
    ch.on('broadcast', {event: 'news'}, ({payload: n}) => { if (!fair(n)) return; if (this.take({v: n.v, since: n.since, head: n.head, seats: n.seats, claims: n.claims})) this.lay(); else this.look().catch(() => {}); });
    ch.on('broadcast', {event: 'tap'}, ({payload: x}) => { if (obj(x) && SEATS.includes(x.seat) && x.seat !== this.me && obj(x.live)) this.tapped(x.seat, {...x.live, here: true}); });
    ch.on('presence', {event: 'sync'}, () => this.who());
    ch.on('presence', {event: 'join'}, () => Object.keys(this.told).forEach(s => this.shout('tap', {seat: s, live: this.live[s]})));   // tell whoever just arrived
    ch.subscribe(status => {
      const was = this.linked;
      this.linked = status === 'SUBSCRIBED';
      if (this.linked) { if (this.me) ch.track({seat: this.me}).catch(() => {}); this.look().catch(() => {}).then(() => this.shout('news', {v: this.v, since: this.v})); }   // whatever was saved before the channel was there, such as taking a seat, the others hear about now
      else if (was) { this.met = false; this.tell(); }
    });
    // The channel can lose a message, so ask now and then, and more often when one of us isn't on it. Less when nothing happens.
    const apart = () => !this.linked || SEATS.some(s => s !== this.me && !this.near(s) && this.here(s));
    const every = () => (apart() ? 2500 : 8000) * (Date.now() - this.moved > 600000 ? 4 : 1);
    let up = Date.now(), said = 0;
    const tick = setInterval(() => {
      if (this.linked) up = Date.now();
      if (document.visibilityState === 'hidden' || this.busy || this.looking) return;
      // Without the channel the others can't see that this page is open, so it leaves a note in its own seat now and then
      if (this.me && Date.now() - up > 5000 && Date.now() - said > 9000) { said = Date.now(); this.put({on: said}); return; }
      if (Date.now() - this.asked < every()) return;
      this.look().then(() => { if (this.trouble && !this.queue.length) { this.trouble = null; this.tell(); } }, () => {});
    }, 500);
    const back = () => { if (document.visibilityState !== 'hidden') this.look().catch(() => {}); };
    document.addEventListener('visibilitychange', back);
    addEventListener('online', back);
    this.off.push(() => {
      clearInterval(tick);
      document.removeEventListener('visibilitychange', back);
      removeEventListener('online', back);
      ch.untrack().catch(() => {});
      // Changes that are still on their way get told to the others before the line goes dead
      const end = t => { if (t && (this.busy || this.queue.length)) setTimeout(end, 200, t - 1); else { this.linked = false; client.removeChannel(ch); } };
      end(20);
    });
  }
  shout(event, payload) { if (this.linked && this.ch) this.ch.send({type: 'broadcast', event, payload}).catch(() => {}); }
  tapped(seat, x) { this.live[seat] = x; [...this.ears].forEach(f => f(seat, x)); }
  who() {
    const on = new Set(Object.values(this.ch.presenceState()).flat().map(p => p.seat));
    let news = !this.met;
    this.met = true;
    SEATS.forEach(s => {
      if (on.has(s)) this.seen[s] = true;
      if (s === this.me || !!(this.live[s] && this.live[s].here) === on.has(s)) return;
      news = true;
      if (on.has(s)) this.tapped(s, {...this.live[s], here: true}); else { delete this.live[s]; this.signs[s] = 0; [...this.ears].forEach(f => f(s, {})); }
    });
    if (news) this.tell();
  }
  near(seat) { return this.linked && !!(this.live[seat] && this.live[seat].here); }
  get sighted() { return this.linked && !!this.met; }   // can this page see who else is here?
  // What somebody is tapping changes quickly, so it goes out at most ten times a second.
  sayAs(seat, patch) {
    super.sayAs(seat, patch);
    const t = this.told[seat] = this.told[seat] || {};
    if (t.timer) { t.more = true; return; }
    this.shout('tap', {seat, live: this.live[seat]});
    t.timer = setTimeout(() => { t.timer = 0; if (t.more && !this.gone) { t.more = false; this.sayAs(seat, {}); } }, 100);
  }
}

// For the games that ask the database for more than a match. mp.ask makes a guest account first if there's no account yet; mp.peek doesn't.
mp.ask = async (fn, args = {}) => { await keenly(ready); return keenly(() => ask(fn, args)); };
mp.peek = async (fn, args = {}) => {
  if (cloud.hasStoredSession()) { await keenly(() => cloud.load()); client = cloud.client(); if (cloud.state.user) return keenly(() => ask(fn, args)); }
  return keenly(() => ask(fn, args, true));
};

mp.create = async (game, name, data) => {
  try { await keenly(ready); } catch (e) { throw new Error('offline'); }
  for (let t = 0; t < 12; t++) {
    const code = mp.newCode();
    let n;
    try { n = await keenly(() => ask('start_match', {p_code: code, p_head: {game, seed: mp.rnd(1e9), at: Date.now(), ...(data || {})}, p_seat: {name, at: Date.now()}})); }
    catch (e) { throw Object.assign(new Error('offline'), {say: e.no ? e.message : ''}); }
    if (!n) continue;   // those two words are taken
    const m = new Online(code);
    m.take(n);
    m.lay();
    m.listen();
    m.settle('a');
    return m;
  }
  throw new Error('busy');
};
mp.open = async code => {
  try { await keenly(ready); } catch (e) { throw new Error('offline'); }
  const m = new Online(code);
  try { await keenly(() => m.look()); } catch (e) { m.close(); throw new Error(e.message === 'missing' ? 'missing' : 'offline'); }
  m.listen();
  const here = tab.get('mp-seat-' + code);
  if (here && m.yours.includes(here)) m.settle(here);
  else if (m.yours.length) m.maybe = m.yours[0];   // this player already has a seat; the page asks which one this tab is
  return m;
};
})();

;
// mp/bell.js
/* Telling you it's your turn when you aren't on the page: a notification on this device, an email, or both. The database writes down
   what you're waiting for ("Telling people it's their turn" in supabase/schema.sql), and supabase/functions/notify sends it. Nothing is
   set up, and the browser asks for nothing, until you press a button here. */
(() => {
'use strict';
const mp = window.mp, {el, cue, keep} = mp, cloud = window.Corkboard.cloud, FLAG = 'mp-bell';   // FLAG: this browser gets notifications: {token, uid}
const able = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && window.isSecureContext;
const coarse = matchMedia('(pointer: coarse)').matches, THIS = !coarse ? 'computer' : Math.min(screen.width, screen.height) < 600 ? 'phone' : 'tablet';
const SW = `sw.js?url=${encodeURIComponent(cloud.CONFIG.url)}&key=${encodeURIComponent(cloud.CONFIG.key)}`;
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const bells = new Set(), no = say => Object.assign(new Error(say), {no: true});   // .no: something to tell the player, as when the database refuses
let know = null, asking = null;   // what the database says this player has asked for: {key, mail, device, email: {to, ok}}

const mine = async () => { if (!able) return null; const r = await navigator.serviceWorker.getRegistration(); return r && r.pushManager ? r.pushManager.getSubscription() : null; };
function learn(x) { know = x; bells.forEach(b => (b.isConnected ? paint(b) : bells.delete(b))); return x; }
// Ask once, the first time something on the page needs to know
function find(again) {
  if (!asking || again) asking = mine().catch(() => null).then(s => mp.peek('my_messages', s ? {p_token: s.endpoint} : {})).then(learn);
  asking.catch(() => { asking = null; });
  return asking;
}
const can = () => !!know && ((able && !!know.key) || know.mail), on = () => !!know && (know.device || !!(know.email && know.email.ok));

/* A button for one of the games: "Tell me when it's my turn". ask and said: what it says before and after, such as 'it’s my turn' and
   'it’s your turn'. It stays out of sight in a browser that neither can do this nor gets offered emails. */
mp.bell = (ask, said = ask) => {
  const b = el('p', {class: 'mp-tellrow', hidden: true});
  b.words = [ask, said];
  bells.add(b);
  if (know) paint(b); else find().catch(() => {});
  return b;
};
function paint(b) {
  const was = b.dataset.on, now = !can() ? 'no' : on() ? 'yes' : 'ask';
  if (was === now) return;
  b.dataset.on = now;
  b.hidden = now === 'no';
  b.replaceChildren(...(now === 'yes' ? [`We’ll tell you when ${b.words[1]}. `, el('button', {class: 'mp-link', type: 'button', onclick: open}, 'Change')] : [el('button', {class: 'btn', type: 'button', onclick: open}, `Tell me when ${b.words[0]}`)]));
}

// ---------- on this device ----------
async function add() {
  // Asking has to come first: some browsers only show the question straight after a press
  const said = await Notification.requestPermission();
  if (said === 'denied') return;   // the card says what to do about that
  if (said !== 'granted') throw no('You closed the question your browser asked. Press the button again and choose Allow.');
  const r = await navigator.serviceWorker.register(SW);
  await navigator.serviceWorker.ready;
  let s = await r.pushManager.getSubscription();
  const want = bytes(know.key), has = s && s.options && s.options.applicationServerKey;
  if (s && has && String(new Uint8Array(has)) !== String(want)) { await s.unsubscribe(); s = null; }
  try { s = s || await r.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: want}); }
  catch (e) { throw no('This browser wouldn’t set that up. It may be a private window, or its notifications may be switched off.'); }
  await save(s);
  // One to begin with, so you know what they look like, and that this device lets them through
  await r.showNotification('Corkboard', {body: 'This is how we’ll tell you it’s your turn.', tag: 'corkboard', icon: 'icon-192.png', badge: 'badge.png', data: {url: `multiplayer${location.hash}`}});
}
async function save(s) {
  const j = s.toJSON(), x = await mp.ask('add_device', {p_kind: 'web', p_token: j.endpoint, p_keys: j.keys});
  keep.set(FLAG, {token: j.endpoint, uid: cloud.state.user && cloud.state.user.id});
  learn(x);
}
async function drop() {
  const s = await mine().catch(() => null), was = s ? s.endpoint : (keep.get(FLAG) || {}).token;
  keep.drop(FLAG);
  if (s) await s.unsubscribe().catch(() => {});
  if (was) learn(await mp.ask('drop_device', {p_token: was})); else learn({...know, device: false});
}
// Notifications are on in this browser, but it's another player now, or the browser has a new address: say so to the database
async function mend() {
  const f = keep.get(FLAG);
  if (!f || !able || !cloud.hasStoredSession()) return;
  const x = await find(), s = await mine();
  if (Notification.permission !== 'granted') { keep.drop(FLAG); if (x.device) learn(await mp.ask('drop_device', {p_token: f.token})); return; }
  if (s && !x.device && cloud.state.user) await save(s);
}

// ---------- the card where you choose ----------
function open() {
  const said = el('p', {class: 'mp-callout', role: 'status', 'aria-live': 'polite'}), dev = el('section'), mail = el('section'), done = el('button', {class: 'btn', type: 'button', onclick: () => d.close()});
  const d = el('dialog', {class: 'mp-card mp-tell', 'aria-labelledby': 'tell-t'}, el('h2', {id: 'tell-t'}, 'When it’s your turn'), el('p', null, 'We can tell you when a friend has moved and you’re not on the page.'), dev, mail, said, done);
  let other = false;   // typing in another address
  const say = t => { said.textContent = t; };
  const push = (label, fn, cls) => el('button', {class: cls === undefined ? 'btn' : cls, type: 'button', onclick: async e => {
    const b = e.currentTarget;
    b.disabled = true;
    say('');
    try { await fn(); cue('pick'); } catch (x) { say(x.no ? x.message : 'That didn’t get through. Check your connection and try again.'); }
    if (b.isConnected) b.disabled = false;
    draw();
  }}, label);
  function draw() {
    const blocked = able && Notification.permission === 'denied', to = know.email;
    done.textContent = on() || to ? 'Done' : 'Not now';
    done.classList.toggle('go', on() || !!to);
    dev.replaceChildren(...(!able ? [el('p', null, window.Corkboard.native ? 'The app can’t show notifications yet, but we can email you.' : 'This browser can’t show notifications, but we can email you.')]
      : !know.key ? []
      : know.device ? [el('p', null, `This ${THIS} gets a notification. `, push('Turn it off', drop, 'mp-link'))]
      : blocked ? [el('p', null, 'Your browser is blocking notifications from Corkboard. You can allow them in its settings.')]
      : [push(`Notify me on this ${THIS}`, add, 'btn go')]));
    if (!know.mail && !to) { mail.replaceChildren(); return; }
    if (to && !other) {
      mail.replaceChildren(el('p', null, to.ok ? `Emails go to ${to.to}. ` : `We’ve sent a link to ${to.to}. Press it and you’re set. `, push(to.ok ? 'Stop them' : 'Use another address', to.ok ? async () => { learn(await mp.ask('set_email', {p_email: null})); } : async () => { other = true; }, 'mp-link')));
      return;
    }
    const label = !able || !know.key ? 'Your email address' : know.device ? 'By email too' : 'Or by email';
    if (mail.querySelector('input')) { mail.querySelector('label').textContent = label; return; }   // don't take away what's being typed
    const i = el('input', {id: 'tell-m', type: 'email', autocomplete: 'email', required: true, placeholder: 'you@example.com', value: cloud.state.user && !cloud.state.user.guest ? cloud.state.user.email : ''});
    const send = push('Email me', async () => { if (!i.reportValidity()) return; learn(await mp.ask('set_email', {p_email: i.value.trim()})); other = false; mail.replaceChildren(); });
    mail.replaceChildren(el('form', {onsubmit: e => { e.preventDefault(); send.click(); }}, el('label', {for: 'tell-m'}, label), el('div', {class: 'mp-row'}, i, send)));
  }
  const live = setInterval(() => { if (know.email && !know.email.ok && document.visibilityState !== 'hidden') find(true).then(() => { if (know.email && know.email.ok) draw(); }).catch(() => {}); }, 8000);   // they may be pressing the link in their email right now
  d.addEventListener('close', () => { clearInterval(live); d.remove(); });
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  document.body.append(d);
  draw();
  d.showModal();
}

/* The links in our emails: #yes-key says that emails may come here, #stop-key ends them. Stopping takes a press, because some mail
   programs open every link in an email to look at it. */
mp.answer = (main, what, key) => {
  const h = el('h1'), p = el('p', {class: 'mp-say'}), row = el('div', {class: 'mp-row'}), back = () => el('a', {class: 'btn', href: '#home'}, 'Go to Multiplayer');
  main.append(el('div', {class: 'mp-front'}, h, p, row));
  const show = (title, text, ...x) => { h.textContent = title; p.textContent = text; row.replaceChildren(...x); };
  const go = async yes => {
    show('One moment', '');
    try {
      const r = await mp.peek('answer_email', {p_key: key, p_yes: yes});
      if (yes) show(r.found ? 'You’re set' : 'That link has run out', r.found ? `We’ll email ${r.to} when it’s your turn.` : 'You can ask for a new one from any of your games.', back());
      else show('We’ve stopped the emails', 'And we’ve deleted your address.', back());
    } catch (e) { show('That didn’t get through', 'Check your connection and try again.', el('button', {class: 'btn go', type: 'button', onclick: () => go(yes)}, 'Try again')); }
  };
  if (what === 'yes') go(true); else show('Stop the emails?', 'We won’t email you about your games any more, and we’ll delete your address.', el('button', {class: 'btn go', type: 'button', onclick: () => go(false)}, 'Stop them'));
};
if (able) navigator.serviceWorker.addEventListener('message', e => { if (e.data && typeof e.data.go === 'string') location.hash = e.data.go; });
setTimeout(() => mend().catch(() => {}), 1500);
})();

;
mp.modes = [];
;
// mp/kits.js
/* Set the Trap: the word kits. Each kit has four groups of eight words, and you choose four from every group.
   also: words that could pass for another group in the same kit, by group number. These are the decoys, and the
         picker says what each one could pass for.
   may:  weaker cases that aren't pointed out, but still count when the page checks that a board has one right answer.
   Everything here was gone through word by word against all four groups of its kit. */
(() => {
'use strict';
const mp = window.mp = window.mp || {};
const K = [
  {g: [['Fruit', 'a fruit', 'ORANGE LIME PEACH PLUM KIWI MANGO PEAR APPLE'],
       ['Colours', 'a colour', 'OLIVE SALMON SAGE TEAL NAVY MAROON BEIGE INDIGO'],
       ['Fish', 'a fish', 'SOLE PERCH TROUT TUNA COD HADDOCK CARP PIKE'],
       ['Herbs', 'a herb', 'MINT BASIL DILL THYME PARSLEY ROSEMARY OREGANO CHIVES']],
   also: {ORANGE: [1], LIME: [1], PEACH: [1], PLUM: [1], OLIVE: [0], SALMON: [2], SAGE: [3], MINT: [1]}},
  {g: [['Gemstones', 'a gemstone', 'RUBY PEARL JADE AMBER EMERALD DIAMOND TOPAZ GARNET'],
       ['Girls’ names', 'a girl’s name', 'ROSE DAISY VIOLET GRACE ALICE EMMA CHLOE SARAH'],
       ['Flowers', 'a flower', 'POPPY LILY IRIS TULIP DAFFODIL ORCHID PEONY SUNFLOWER'],
       ['Colours', 'a colour', 'TURQUOISE LILAC LAVENDER CRIMSON TEAL BEIGE MAGENTA NAVY']],
   also: {RUBY: [1, 3], PEARL: [1], JADE: [1, 3], AMBER: [1, 3], EMERALD: [3], ROSE: [2, 3], DAISY: [2], VIOLET: [2, 3], POPPY: [1], LILY: [1], IRIS: [1],
     TURQUOISE: [0], LILAC: [2], LAVENDER: [2]}, may: {PEARL: [3], EMERALD: [1], GARNET: [1, 3], TOPAZ: [1, 3], DIAMOND: [1], PEONY: [1, 3], ORCHID: [3], POPPY: [3], IRIS: [3], TULIP: [1], LILAC: [1], LAVENDER: [1]}},
  {g: [['Parts of a shoe', 'part of a shoe', 'HEEL TONGUE SOLE TOE LACE BUCKLE EYELET STRAP'],
       ['Parts of the body', 'part of the body', 'PALM CALF KNEE ELBOW CHIN SHOULDER WRIST NECK'],
       ['Trees', 'a tree', 'ASH ELM OAK PINE BEECH MAPLE WILLOW CEDAR'],
       ['Baby animals', 'a baby animal', 'CUB FOAL LAMB PUPPY KITTEN CHICK JOEY PIGLET']],
   also: {HEEL: [1], TONGUE: [1], SOLE: [1], TOE: [1], PALM: [2], CALF: [3]}},
  {g: [['Dances', 'a dance', 'TANGO FOXTROT SALSA WALTZ RUMBA POLKA SAMBA JIVE'],
       ['The NATO alphabet', 'a NATO letter', 'WHISKEY BRAVO DELTA ECHO HOTEL KILO ZULU SIERRA'],
       ['Dips and sauces', 'a dip', 'HUMMUS KETCHUP MAYO PESTO GRAVY MUSTARD AIOLI TZATZIKI'],
       ['Strong drinks', 'a strong drink', 'VODKA GIN RUM BRANDY TEQUILA COGNAC SCHNAPPS ABSINTHE']],
   also: {TANGO: [1], FOXTROT: [1], SALSA: [2], WHISKEY: [3]}},
  {g: [['Birds', 'a bird', 'DUCK CRANE EAGLE ALBATROSS ROBIN PARROT PIGEON FALCON'],
       ['Golf', 'in golf', 'BIRDIE BOGEY CADDIE FAIRWAY PUTTER TEE BUNKER PAR'],
       ['On a building site', 'on a building site', 'DIGGER LADDER CEMENT HAMMER DRILL BRICKS SHOVEL SCAFFOLD'],
       ['Avoid', 'a way to avoid', 'SKIP DODGE EVADE SHUN DITCH ESCAPE SWERVE SIDESTEP']],
   also: {DUCK: [3], CRANE: [2], EAGLE: [1], ALBATROSS: [1], SKIP: [2]}, may: {DITCH: [2], BIRDIE: [0]}},
  {g: [['Trees', 'a tree', 'HAZEL CHERRY OLIVE ASH OAK BIRCH WILLOW MAPLE'],
       ['Nuts', 'a nut', 'CHESTNUT WALNUT ALMOND PECAN CASHEW PEANUT PISTACHIO MACADAMIA'],
       ['Fruit', 'a fruit', 'FIG BANANA GRAPE MELON PAPAYA RAISIN GUAVA LYCHEE'],
       ['Hair colours', 'a hair colour', 'GINGER BLONDE AUBURN BROWN BLACK GREY SILVER BRUNETTE']],
   also: {HAZEL: [1], CHERRY: [2], OLIVE: [2], CHESTNUT: [0, 3], WALNUT: [0], ALMOND: [0], PECAN: [0], FIG: [0]},
   may: {CASHEW: [0], PISTACHIO: [0], MACADAMIA: [0], PAPAYA: [0], GUAVA: [0], LYCHEE: [0], ASH: [3], HAZEL: [1, 3], CHERRY: [2, 3], WALNUT: [0, 3], BANANA: [0]}},
  {g: [['Computers', 'a computer word', 'MOUSE RAM CHIP COOKIE TABLET SCREEN LAPTOP SERVER'],
       ['Animals', 'an animal', 'PYTHON GOAT TIGER HORSE RABBIT BEAR WOLF OTTER'],
       ['Snacks', 'a snack', 'APPLE CRISPS POPCORN PRETZEL BISCUIT CRACKER DOUGHNUT RAISINS'],
       ['In a medicine cabinet', 'a medicine', 'PILL PLASTER SYRUP BANDAGE CREAM DROPS LOTION ASPIRIN']],
   also: {MOUSE: [1], RAM: [1], CHIP: [2], COOKIE: [2], TABLET: [3], PYTHON: [0], APPLE: [0]}},
  {g: [['Slang for money', 'slang for money', 'BREAD DOUGH CHEDDAR CABBAGE LETTUCE BUCKS QUID MOOLAH'],
       ['At the bakery', 'at the bakery', 'BAGEL BUN SCONE MUFFIN CROISSANT TART ROLL PIE'],
       ['Cheeses', 'a cheese', 'BRIE GOUDA FETA EDAM HALLOUMI PARMESAN RICOTTA STILTON'],
       ['Vegetables', 'a vegetable', 'CARROT LEEK ONION TURNIP SPINACH PEAS CELERY BROCCOLI']],
   also: {BREAD: [1], DOUGH: [1], CHEDDAR: [2], CABBAGE: [3], LETTUCE: [3]}, may: {ROLL: [0]}},
  {g: [['Weather', 'weather', 'HAIL LIGHTNING SNOW FOG SLEET THUNDER DRIZZLE GALE'],
       ['Ways to say hello', 'a way to say hello', 'WAVE GREET NOD SALUTE BOW WELCOME HUG HANDSHAKE'],
       ['In the sea', 'in the sea', 'CURRENT TIDE SURF REEF CORAL FOAM BUOY SEAWEED'],
       ['Electricity', 'something electric', 'VOLT SOCKET PLUG FUSE SWITCH WIRE BATTERY CABLE']],
   also: {HAIL: [1], LIGHTNING: [3], WAVE: [2], CURRENT: [3]}},
  {g: [['Keys on a keyboard', 'on a keyboard', 'ESCAPE HOME CONTROL SHIFT DELETE ENTER SPACE TAB'],
       ['Ways to leave', 'a way to leave', 'EXIT FLEE DEPART RUN VANISH SCRAM RETREAT GO'],
       ['Places to live', 'a place to live', 'HOUSE FLAT CABIN COTTAGE VILLA IGLOO STUDIO MANSION'],
       ['Be in charge', 'being in charge', 'COMMAND RULE MANAGE GOVERN LEAD DIRECT REIGN OVERSEE']],
   also: {ESCAPE: [1], HOME: [2], CONTROL: [3], COMMAND: [0], RUN: [3]}, may: {RETREAT: [2], SHIFT: [1]}},
  {g: [['Punctuation', 'punctuation', 'COLON DASH BRACKET COMMA HYPHEN SLASH PERIOD QUOTE'],
       ['Go fast', 'a way to go fast', 'BOLT SPRINT RACE HURRY RUSH GALLOP SPEED ZOOM'],
       ['Inside the body', 'inside the body', 'LIVER KIDNEY HEART LUNG BRAIN STOMACH BLADDER SPLEEN'],
       ['In a toolbox', 'in a toolbox', 'SCREW NAIL HINGE WASHER RIVET HOOK SPANNER PLIERS']],
   also: {COLON: [2], DASH: [1], BRACKET: [3], BOLT: [3]}},
  {g: [['Planets', 'a planet', 'MERCURY VENUS MARS SATURN JUPITER NEPTUNE EARTH URANUS'],
       ['Roman gods', 'a Roman god', 'APOLLO JUNO CUPID VULCAN BACCHUS MINERVA DIANA JANUS'],
       ['Metals', 'a metal', 'GOLD SILVER IRON COPPER TIN ZINC LEAD NICKEL'],
       ['Space missions', 'a space mission', 'VOYAGER SPUTNIK GEMINI CASSINI SOYUZ HUBBLE ROSETTA SKYLAB']],
   also: {MERCURY: [1, 2, 3], VENUS: [1], MARS: [1], SATURN: [1], JUPITER: [1], NEPTUNE: [1], APOLLO: [3], JUNO: [3]}, may: {URANUS: [1]}},
  {g: [['Hit', 'a way to hit', 'PUNCH SOCK BELT SLAP SMACK WHACK THUMP WALLOP'],
       ['Clothes', 'clothing', 'SHIRT SKIRT JACKET SCARF COAT VEST GLOVE TROUSERS'],
       ['Drinks at a party', 'a drink', 'COCKTAIL BEER WINE CIDER LEMONADE COLA CHAMPAGNE JUICE'],
       ['Things that fly', 'a flying thing', 'BAT WASP MOTH BEE OWL KITE ROCKET GLIDER']],
   also: {PUNCH: [2], SOCK: [1], BELT: [1], BAT: [0]}},
  {g: [['___ball', 'before “ball”', 'FOOT HAND EYE SNOW BASKET BASE MEAT CANNON'],
       ['Parts of the body', 'part of the body', 'CHEST ARM LEG NOSE EAR KNEE SHOULDER THUMB'],
       ['Weather', 'weather', 'THUNDER RAIN FOG HAIL WIND STORM SLEET DRIZZLE'],
       ['Things to keep stuff in', 'a container', 'BOX CRATE DRAWER BUCKET SACK BARREL JAR TIN']],
   also: {FOOT: [1], HAND: [1], EYE: [1], SNOW: [2], BASKET: [3], CHEST: [3], THUNDER: [0]}}
];
mp.kits = K.map((k, n) => {
  const groups = k.g.map(([name, as, words]) => ({name, as, words: words.split(' ')})), home = {}, fits = {};
  groups.forEach((g, i) => g.words.forEach(w => { home[w] = i; }));
  Object.keys(home).forEach(w => { fits[w] = [...new Set([home[w], ...((k.also || {})[w] || []), ...((k.may || {})[w] || [])])]; });
  return {n, groups, home, fits, also: k.also || {}};
});
// Two groups can swap words when a chosen word of each could go in the other, or round a longer loop. Such a board has
// more than one right answer. Returns the words of one such loop, or null when the board is fair.
mp.loop = (kit, picks) => {
  const via = [0, 1, 2, 3].map(() => ({}));
  picks.forEach((ws, i) => ws.forEach(w => kit.fits[w].forEach(j => { if (j !== i && !via[i][j]) via[i][j] = w; })));
  const seen = [0, 0, 0, 0], path = [];
  const visit = i => {
    seen[i] = 1;
    path.push(i);
    for (const j of Object.keys(via[i]).map(Number)) {
      if (seen[j] === 1) return path.slice(path.indexOf(j)).map((a, k, c) => via[a][c[(k + 1) % c.length]]);
      if (!seen[j]) { const r = visit(j); if (r) return r; }
    }
    path.pop();
    seen[i] = 2;
    return null;
  };
  for (let i = 0; i < 4; i++) if (!seen[i]) { const r = visit(i); if (r) return r; }
  return null;
};
})();

;
// mp/trap.js
/* Set the Trap. Two players each build a Hoodwink board for the other out of a kit of words, choosing which decoys go in,
   and name the one word they think will do it. Every mistake the other makes on your board is a point.
   Each seat keeps a list of rounds: {picks, order, bait, set, plan, guesses, st, t0}. picks is that player's own board;
   guesses and st say how they did on the other player's. */
(() => {
'use strict';
const mp = window.mp, {el, wait, many, cue} = mp;
const blank = () => ({picks: [[], [], [], []], order: null, bait: null, set: 0, plan: 0, guesses: [], st: '', t0: 0});
const seatNo = s => 'abcdefgh'.indexOf(s);
// Both players see the same kits in the same order, and nobody gets one twice until they run out.
function kitFor(m, seat, round) { const all = mp.shuffle(mp.kits.map(k => k.n), mp.dice(m.head.seed || 1)); return mp.kits[all[(2 * round + seatNo(seat)) % all.length]]; }
const roundOf = (seat, n) => (seat && seat.rounds && seat.rounds[n]) || null;
const answer = (kit, r) => kit.groups.map((g, i) => ({name: g.name, words: r.picks[i]}));
// What a board earned the person who set it: a point a mistake, one more if it beat the other player, one more for the bait
function score(owner, solver) {
  if (!owner || !owner.set || !solver || !['won', 'lost'].includes(solver.st)) return null;
  const miss = solver.guesses.filter(g => !g.ok), bit = miss.some(g => g.w.includes(owner.bait));
  return {miss: miss.length, lost: solver.st === 'lost', bit, points: miss.length + (solver.st === 'lost' ? 1 : 0) + (bit ? 1 : 0)};
}

/* Making a board: four words from each of a kit's groups, and then the bait. Tourist Trap uses this too.
   pick: o.kit, o.picks [[words] x 4], o.lede, o.save(picks) as they change, o.next(picks), o.more: other buttons. Answers with what to do when it closes.
   bait: o.kit, o.picks, o.order and o.bait from last time, o.lede, o.tell, o.done(order, bait), o.back() */
const push = (label, fn, main) => el('button', {class: `btn${main ? ' go' : ''}`, type: 'button', onclick: fn}, label);
mp.maker = {
  pick(body, o) {
    const k = o.kit, picks = o.picks.map(x => x.slice()), foot = el('div', {class: 'mp-foot'}), said = el('p', {role: 'status', 'aria-live': 'polite'}), next = push('Next', () => { cue('pick'); clearTimeout(timer); open = false; o.next(picks); }, true), count = [], tiles = [];
    let timer = 0, open = true;
    const groups = k.groups.map((g, i) => {
      const c = count[i] = el('span', {class: 'mp-count'});
      return el('section', {class: 'mp-group'}, el('header', null, el('h2', null, g.name), c), el('div', {class: 'rh-board'}, g.words.map(w => {
        const t = el('button', {class: 'rh-card mp-pick', type: 'button', 'data-w': w, 'aria-pressed': 'false', onclick: () => tap(i, w)}, el('span', null, w),
          k.also[w] ? el('small', null, 'or ' + k.also[w].map(j => k.groups[j].as).slice(0, 2).join(', ')) : null);
        tiles.push([t, i, w]);
        return t;
      })));
    });
    function tap(i, w) {
      if (picks[i].includes(w)) { picks[i] = picks[i].filter(x => x !== w); cue('unpick'); }
      else if (picks[i].length < 4) { picks[i].push(w); cue('pick', {n: picks[i].length}); }
      else { said.textContent = `That’s four from ${k.groups[i].name} already. Take one out first.`; foot.classList.remove('mp-nudge'); void foot.offsetWidth; foot.classList.add('mp-nudge'); return; }
      draw();
      clearTimeout(timer);
      timer = setTimeout(() => o.save(picks), 500);
    }
    function draw() {
      const all = picks.flat(), loop = mp.loop(k, picks), decoys = all.filter(w => k.also[w]).length;
      tiles.forEach(([t, i, w]) => { t.setAttribute('aria-pressed', String(picks[i].includes(w))); t.classList.toggle('mp-clash', !!loop && loop.includes(w)); });
      count.forEach((c, i) => { c.textContent = `${picks[i].length} of 4`; c.classList.toggle('mp-full', picks[i].length === 4); });
      said.textContent = loop ? `${mp.list(loop)} could swap places, so there’d be two right answers. Change one of them.` : `${all.length} of 16 words, ${many(decoys, 'decoy')}`;
      next.disabled = all.length !== 16 || !!loop;
    }
    foot.append(said, el('div', {class: 'mp-row'}, o.more || null, push('Pick for me', () => { best(k).forEach((ws, i) => { picks[i] = ws; }); cue('shuffle'); draw(); clearTimeout(timer); o.save(picks); }), next));
    body.append(el('p', {class: 'mp-lede'}, o.lede), el('div', {class: 'mp-groups'}, groups), foot);
    mp.fit(tiles.map(t => t[0]));
    draw();
    return () => { clearTimeout(timer); if (open) o.save(picks); };
  },
  bait(body, o) {
    const k = o.kit, words = o.picks.flat();
    let order = o.order && o.order.length === 16 && words.every(w => o.order.includes(w)) ? o.order : mp.shuffle(words), pick = words.includes(o.bait) ? o.bait : null;
    const board = el('div', {class: 'rh-board rh'}), set = push('Set the trap', () => { cue('stamp'); o.done(order, pick, set); }, true), said = el('p', {class: 'mp-callout', role: 'status', 'aria-live': 'polite'}), st = mp.stage(body, o.lede);
    const draw = () => {
      board.replaceChildren(...order.map(w => { const c = el('button', {class: `rh-card${w === pick ? ' mp-bait' : ''}`, type: 'button', 'data-w': w, 'aria-pressed': String(w === pick), onclick: () => { pick = w; cue('pick'); draw(); }}, el('span', null, w)); if (w === pick) c.append(mp.eyes()); return c; }));
      mp.fit([...board.children]);
      said.textContent = pick ? (k.also[pick] ? `${pick} could pass for ${k.also[pick].map(j => k.groups[j].as).join(' or ')}.` : `${pick} only fits in one place. A decoy might work better.`) : 'Tap one word.';
      set.disabled = !pick;
    };
    st.spot.append(board);
    st.after.append(el('p', null, o.tell), said, el('div', {class: 'mp-row'}, set, push('Shuffle', () => { cue('shuffle'); mp.glide(board, () => { order = mp.shuffle(order); draw(); }, {tilt: true}); }), push('Back', o.back)));
    draw();
  }
};

function mount(root, m, ctx) {
  let at = m.head.round || 0;   // the round on this screen. If the other player starts the next one, you still get to read how this one went.
  const me = m.me, other = () => m.others()[0] || null, round = () => at, ahead = () => (m.head.round || 0) > at;
  let view = '', part = null, stop = [], alive = true, bot = null;
  const name = () => (other() ? other().name : 'your friend'), Name = () => (other() ? other().name : 'Your friend');
  const mine = (n = round()) => roundOf(m.seats[me], n) || blank(), theirs = (n = round()) => (other() ? roundOf(m.seats[other().id], n) || blank() : blank());
  const save = patch => { const rounds = (m.mine.rounds || []).slice(); for (let i = 0; i <= round(); i++) if (!rounds[i]) rounds[i] = blank(); rounds[round()] = {...rounds[round()], ...patch}; m.put({rounds}); };
  const kit = seat => kitFor(m, seat, round());
  const head = el('div', {class: 'mp-head'}), body = el('div', {class: 'mp-body'});
  root.append(head, body);

  function totals() {
    let a = 0, b = 0;
    for (let n = 0; n <= round(); n++) { const x = score(mine(n), theirs(n)), y = score(theirs(n), mine(n)); if (x) a += x.points; if (y) b += y.points; }
    return [a, b];
  }
  function drawHead() {
    const [a, b] = totals(), o = other();
    head.replaceChildren(el('a', {class: 'mp-title', href: '#trap'}, 'Set the Trap'),
      el('p', {class: 'mp-score'}, el('span', null, m.mine.name), el('b', null, a), el('i', {'aria-hidden': 'true'}, ':'), el('b', null, b), el('span', null, o ? o.name : '…')));
  }
  function go(v, ...args) {
    stop.forEach(f => f()); stop = []; part = null;
    view = v;
    body.replaceChildren();
    ({table, build, bait, solve, watch, replay})[v](...args);
    if (v !== 'table' || args[0] !== 'quiet') scrollTo(0, 0);
  }

  // ---------- the table: your board on one side, theirs on the other ----------
  let tableKey = '';
  function table() {
    const a = el('section', {class: 'mp-side'}), b = el('section', {class: 'mp-side'}), top = el('div', {class: 'mp-news'});
    mp.add(body, top, el('div', {class: 'mp-sides'}, a, b), m.local ? null : mp.bell('it’s my turn', 'it’s your turn'));
    const draw = () => {
      const o = other(), y = mine(), t = theirs(), s1 = score(y, t), s2 = score(t, y), l = o && m.live[o.id] || {};
      const key = JSON.stringify([o && o.name, y.set, y.plan, y.st, y.t0, y.guesses.length, t.set, t.plan, t.st, t.t0, t.guesses.length, o && m.here(o.id), at, m.head.round, m.trouble]);
      if (key === tableKey && a.childNodes.length) return;
      tableKey = key;
      top.replaceChildren(...news(o, y, t, s1, s2));
      a.replaceChildren(el('h2', null, 'Your trap'), ...yours(o, y, t, s1).filter(Boolean));
      b.replaceChildren(el('h2', null, o ? `${o.name}’s trap` : 'Their trap'), ...theirSide(o, y, t, s2));
    };
    tableKey = '';
    draw();
    part = draw;
  }
  function news(o, y, t, s1, s2) {
    if (s1 && s2) {
      const won = s1.points > s2.points, tie = s1.points === s2.points;
      return [el('p', {class: 'mp-big'}, tie ? `${s1.points} each. Nobody fooled anybody more.` : won ? `You hoodwinked ${o.name}, ${s1.points} to ${s2.points}` : `${o.name} hoodwinked you, ${s2.points} to ${s1.points}`),
        el('div', {class: 'mp-row'}, b(ahead() ? 'Go to the next round' : 'Another round', () => { if (ahead()) at = m.head.round; else m.setHead({round: ++at}); drawHead(); go('build'); }, true),
          ahead() ? el('span', null, `${o.name} has started one.`) : null)];
    }
    return [];
  }
  const p = (...x) => el('p', null, ...x), b = (label, fn, main) => el('button', {class: `btn${main ? ' go' : ''}`, type: 'button', onclick: fn}, label);
  function yours(o, y, t, s) {
    if (!y.set) return [p(y.plan ? `You’ve picked ${y.plan} of 16 words.` : 'Pick sixteen words and hide some decoys among them.'), b(y.plan ? 'Carry on' : 'Set your trap', () => go('build'), true)];
    if (!o) return [p('It’s ready. Send this to someone and they can start on it straight away.'), ctx.invite()];
    if (s) return [p(...verdict(o, y, s)), el('p', {class: 'mp-points'}, `+${s.points}`), b('Watch the replay', () => go('replay', 'mine'), true)];
    if (t.t0) return [p(`${o.name} is on it now. ${t.guesses.length ? `${many(t.guesses.filter(g => g.ok).length, 'group')} found, ${many(t.guesses.filter(g => !g.ok).length, 'mistake')}.` : 'No guesses yet.'}`), b('Watch', () => go('watch'), true)];
    return [p(m.here(o.id) ? `It’s ready. ${o.name} hasn’t started on it yet.` : `It’s ready. ${o.name} isn’t here right now, but can play it any time.`), m.local ? null : ctx.invite(true)];
  }
  function verdict(o, y, s) {
    const out = [s.lost ? `${o.name} ran out of guesses. ` : s.miss ? `${o.name} made ${many(s.miss, 'mistake')}. ` : `${o.name} didn’t put a foot wrong. `];
    if (s.miss) out.push(s.bit ? `${y.bait} worked.` : `${y.bait} didn’t fool them.`);
    return out;
  }
  function theirSide(o, y, t, s) {
    if (!o) return [p('Whoever joins sets one for you too.')];
    if (!t.set) return [p(t.plan ? `${o.name} is choosing words, ${t.plan} of 16 so far.` : `${o.name} hasn’t set one for you yet.`)];
    if (s) return [p(s.lost ? 'You ran out of guesses. ' : s.miss ? `You made ${many(s.miss, 'mistake')}. ` : 'You saw through all of it. ', s.miss ? (s.bit ? `The bait was ${t.bait}, and you took it.` : `The bait was ${t.bait}, and you left it alone.`) : `The bait was ${t.bait}.`), el('p', {class: 'mp-points'}, `+${s.points}`, el('small', null, `for ${o.name}`)), b('See it again', () => go('replay', 'theirs'))];
    return [p(y.t0 ? 'You’ve started on this one.' : `${o.name} has set a trap for you.`), b(y.t0 ? 'Carry on' : 'Play it', () => go('solve'), true)];
  }

  // ---------- building a board ----------
  // The other player may get here while you're at it, and from then on it's for them by name
  function forThem(say) { const x = el('span', null, say()); part = () => { if (x.textContent !== say()) x.textContent = say(); }; return x; }
  function build() {
    const was = mine();
    stop.push(mp.maker.pick(body, {kit: kit(me), picks: was.picks, save: picks => { if (view === 'build') save({picks, plan: picks.flat().length}); }, next: picks => { save({picks, plan: 16}); go('bait'); },
      lede: [forThem(() => `Pick four words from each group for ${name()} to sort out. Words with a second meaning make the best decoys.`),
        theirs().set && !was.st ? [' ', el('button', {class: 'mp-link', type: 'button', onclick: () => go('table')}, `Play ${name()}’s first`)] : null]}));
  }
  function bait() {
    const r = mine();
    mp.maker.bait(body, {kit: kit(me), picks: r.picks, order: r.order, bait: r.bait, lede: forThem(() => `This is what ${name()} will see. Which word will fool them?`), tell: 'If your bait turns up in one of their wrong guesses, you get an extra point.',
      done: (order, pick) => { save({order, bait: pick, set: Date.now()}); go('table'); }, back: () => go('build')});
  }
  // ---------- playing their board ----------
  function solve() {
    const t = theirs(), k = kit(other().id), y = mine(), st = mp.stage(body, `${Name()} hid some decoys in here. Find the four groups.`);
    if (!y.t0) save({t0: Date.now()});
    const s = mp.sorter(st.spot, {groups: answer(k, t), order: t.order, play: true, guesses: y.guesses,
      onSelect: words => m.say({sel: words}),
      onGuess: (g, over) => { save({guesses: [...mine().guesses, {...g, t: Date.now() - mine().t0}], ...(over ? {st: over} : {})}); m.say({sel: []}); },
      onEnd: end});
    stop.push(() => { m.say({sel: []}); s.destroy(); });
    function end(how) {
      const sc = score(theirs(), mine()), next = mine().set ? null : b('Now set one for ' + name(), () => go('build'), true);
      st.say.textContent = how === 'lost' ? 'You’ve been hoodwinked!' : sc.miss ? 'You got out of it.' : 'You saw through all of it.';
      st.say.classList.add('mp-end');
      st.after.replaceChildren(el('p', null, `The bait was ${t.bait}${sc.bit ? ', and you took it' : sc.miss ? ', and you left it alone' : ''}. ${sc.points ? `That’s ${many(sc.points, 'point')} for ${name()}.` : `No points for ${name()}.`}`),
        el('div', {class: 'mp-row'}, next, b('Back to the table', () => go('table'), !next)));
      if (how === 'won') { cue('stamp'); if (window.Corkboard.feel) { const q = st.spot.getBoundingClientRect(); window.Corkboard.feel.burst(q.left + q.width / 2, Math.max(120, Math.min(innerHeight * .5, q.top + 200)), {n: 56, w: q.width * .6, h: 60}); } }
      if (innerWidth < 1000) st.say.scrollIntoView({block: 'nearest', behavior: mp.calm() ? 'auto' : 'smooth'});
    }
    if (s.status !== 'play') end(s.status);
  }
  // Which colour is which group, for whoever set the board
  const key = k => el('ul', {class: 'mp-key'}, k.groups.map((g, i) => el('li', {class: `rh-l${i + 1}`}, g.name)));
  // ---------- watching them on yours ----------
  function watch() {
    const y = mine(), o = other(), k = kit(me), st = mp.stage(body), said = el('p', {class: 'mp-callout', role: 'status', 'aria-live': 'polite'}), row = el('div', {class: 'mp-row'}, b('Back to the table', () => go('table')));
    let seen = theirs().guesses.length, playing = false, last = '';
    st.after.append(said, key(k), row);
    const s = mp.sorter(st.spot, {groups: answer(k, y), order: y.order, guesses: theirs().guesses, peek: true, bait: y.bait, say: said});
    stop.push(() => s.destroy());
    const sel = () => ((m.live[o.id] || {}).sel || []).filter(w => typeof w === 'string');
    const talk = () => { const l = sel(), t = theirs(); st.say.textContent = t.st ? (t.st === 'lost' ? `${o.name} ran out of guesses.` : t.guesses.some(g => !g.ok) ? `${o.name} got there in the end.` : `${o.name} saw through all of it.`) : !m.here(o.id) ? `${o.name} has left for now.` : l.length ? `${o.name} is thinking about ${mp.list(l)}.` : `${o.name} is looking at your board.`; };
    const choose = () => { if (playing) return; const l = sel(), id = l.join(); if (id !== last) { last = id; s.select(l); } };
    const step = async () => {
      if (playing) return;
      playing = true;
      while (alive && view === 'watch' && seen < theirs().guesses.length) { const g = theirs().guesses[seen++]; last = ''; await s.guess(g.w, true); }
      playing = false;
      if (!alive || view !== 'watch') return;
      talk();
      if (s.status !== 'play') { st.say.classList.add('mp-end'); row.replaceChildren(b('Back to the table', () => go('table'), true)); } else choose();
    };
    stop.push(m.hear(seat => { if (seat === o.id) { choose(); if (!playing) talk(); } }));
    part = step;
    talk();
    choose();
    step();
  }
  // ---------- playing a finished board back ----------
  function replay(which) {
    const yours_ = which === 'mine', owner = yours_ ? mine() : theirs(), solver = yours_ ? theirs() : mine(), k = kit(yours_ ? me : other().id);
    const st = mp.stage(body, yours_ ? `This is how ${name()} got on with your board.` : `This is how you got on with ${name()}’s board.`), said = el('p', {class: 'mp-callout', role: 'status', 'aria-live': 'polite'}), row = el('div', {class: 'mp-row'});
    st.after.append(said, key(k), row);
    let s = null, run = 0;
    const play = async () => {
      const r = ++run, on = () => r === run && alive;
      if (s) s.destroy();
      said.textContent = '';
      row.replaceChildren(b('Back to the table', () => go('table')));
      s = mp.sorter(st.spot, {groups: answer(k, owner), order: owner.order, peek: true, bait: owner.bait, say: said});
      await wait(900);
      for (const g of solver.guesses) {
        for (let i = 1; i <= 3; i++) { if (!on()) return; s.select(g.w.slice(0, i)); await wait(300); }
        if (!on()) return;
        await s.guess(g.w);
        await wait(g.ok ? 500 : 1700);
      }
      if (on()) row.replaceChildren(b('Play it again', play), b('Back to the table', () => go('table'), true));
    };
    stop.push(() => { run++; if (s) s.destroy(); });
    play();
  }

  // ---------- Corkboard as the other player ----------
  if (m.local) bot = robot(m, round, kitFor);
  const off = m.on(() => { drawHead(); if (part) part(); });
  drawHead();
  const y = mine(), t = theirs();
  if (!y.set && !(t.set && !y.st)) go('build'); else go('table');
  return {destroy() { alive = false; stop.forEach(f => f()); off(); if (bot) bot(); }};
}

// A fair board with as many decoys as it can hold. While two words could swap places, one of them makes way for another.
function best(k) {
  let top = null, most = -1;
  for (let t = 0; t < 400 || !top; t++) {
    const x = k.groups.map(g => mp.shuffle(g.words).slice(0, 4));
    let l = mp.loop(k, x);
    for (let n = 0; l && n < 40; n++) {
      const w = l[mp.rnd(l.length)], ws = x.find(y => y.includes(w)), rest = k.groups[x.indexOf(ws)].words.filter(y => !ws.includes(y));
      ws[ws.indexOf(w)] = rest[mp.rnd(rest.length)];
      l = mp.loop(k, x);
    }
    if (l) continue;
    const d = x.flat().filter(w => k.also[w]).length + Math.random() * .8;
    if (d > most) { most = d; top = x; }
  }
  return top;
}
/* How Corkboard solves a board, much as a person might. A word that could go in two groups makes it think of one of them first,
   right or wrong. It goes for a group it believes it has four words for, and after "one away" it swaps one of them.
   s: {k, left, found, tried, near, mind} */
function think(s) {
  const key = w => w.slice().sort().join('|'), {k, left} = s, open = [0, 1, 2, 3].filter(i => !s.found.includes(i)), fits = w => k.fits[w].filter(i => open.includes(i)), one = a => a[Math.floor(Math.random() * a.length)];
  const mind = s.mind = s.mind || {}, fresh = g => !s.tried.includes(key(g));
  left.forEach(w => { if (!fits(w).includes(mind[w])) mind[w] = one(fits(w)); });
  if (s.near && Math.random() < .8) {
    const {w, i} = s.near, out = mp.shuffle(w).sort((a, b) => fits(b).length - fits(a).length), pool = mp.shuffle(left.filter(x => !w.includes(x) && fits(x).includes(i))).sort((a, b) => fits(a).length - fits(b).length);
    for (const o of out) for (const n of pool) { const g = [...w.filter(x => x !== o), n]; if (fresh(g)) { const other = fits(o).filter(x => x !== i); if (other.length) mind[o] = one(other); mind[n] = i; return {w: g, i}; } }
  }
  const look = open.map(i => { const c = left.filter(w => mind[w] === i); return {i, c, at: (c.length < 4 ? 3 : c.length - 4) + Math.random() * 2}; }).sort((a, b) => a.at - b.at);
  for (let t = 0; t < 40; t++) for (const x of look) {
    const more = left.filter(w => mind[w] !== x.i && fits(w).includes(x.i)), g = [...mp.shuffle(x.c), ...mp.shuffle(more)].slice(0, 4);
    if (g.length === 4 && fresh(g)) return {w: g, i: x.i};
    if (t > 8) left.forEach(w => { mind[w] = one(fits(w)); });   // stuck, so it looks at everything again
  }
  return {w: mp.shuffle(left).slice(0, 4), i: open[0]};
}
/* Corkboard as the other player. It sets a board with plenty of decoys, then plays yours. */
function robot(m, round, kitFor) {
  let alive = true;
  const seat = 'b', sleep = ms => new Promise(r => setTimeout(r, ms * (window.MP_FAST || 1))), r = n => roundOf(m.seats[seat], n) || blank();
  const save = (n, patch) => { const rounds = (m.seats[seat].rounds || []).slice(); for (let i = 0; i <= n; i++) if (!rounds[i]) rounds[i] = blank(); rounds[n] = {...rounds[n], ...patch}; m.putAs(seat, {rounds}); };
  async function trap(n) {
    const k = kitFor(m, seat, n);
    for (let w = r(n).plan || 0; w < 16; w += 1 + mp.rnd(3)) { save(n, {plan: Math.min(15, w)}); await sleep(700 + mp.rnd(900)); if (!alive) return; }
    const picks = best(k), words = picks.flat(), bait = words.filter(w => k.also[w]).sort((a, b) => k.also[b].length - k.also[a].length || Math.random() - .5)[0] || words[0];
    save(n, {picks, order: mp.shuffle(words), bait, plan: 16, set: Date.now()});
  }
  async function solve(n) {
    const owner = m.seats[m.me].rounds[n], k = kitFor(m, m.me, n), home = {};
    owner.picks.forEach((ws, i) => ws.forEach(w => { home[w] = i; }));
    if (!r(n).t0) { await sleep(2500); if (!alive) return; save(n, {t0: Date.now()}); }
    const done = r(n).guesses, s = {k, left: owner.order.filter(w => !done.some(g => g.ok && g.w.includes(w))), found: done.filter(g => g.ok).map(g => home[g.w[0]]), tried: done.map(g => g.w.slice().sort().join('|')), near: null};
    let miss = done.filter(g => !g.ok).length;
    while (alive && s.found.length < 4 && miss < 4) {
      const g = think(s), sel = [];
      await sleep(1500 + mp.rnd(2200));
      for (const w of g.w) {
        if (!alive) return;
        const x = Math.random() < .16 && s.left.filter(q => !g.w.includes(q))[0];   // changes its mind now and then
        if (x) { m.sayAs(seat, {sel: [...sel, x]}); await sleep(900); if (!alive) return; m.sayAs(seat, {sel: sel.slice()}); await sleep(400); }
        sel.push(w);
        m.sayAs(seat, {sel: sel.slice()});
        await sleep(450 + mp.rnd(700));
      }
      await sleep(900);
      if (!alive) return;
      const c = [0, 0, 0, 0];
      g.w.forEach(w => c[home[w]]++);
      const ok = c.includes(4), near = c.includes(3);
      s.tried.push(g.w.slice().sort().join('|'));
      if (ok) { s.found.push(home[g.w[0]]); s.left = s.left.filter(w => !g.w.includes(w)); s.near = null; } else { miss++; s.near = near ? g : null; if (!near) g.w.forEach(w => { delete s.mind[w]; }); }
      const over = s.found.length === 4 ? 'won' : miss >= 4 ? 'lost' : '';
      save(n, {guesses: [...r(n).guesses, {w: g.w, ok, near, t: Date.now() - r(n).t0}], ...(over ? {st: over} : {})});
      m.sayAs(seat, {sel: []});
      await sleep(ok ? 1200 : 1900);
    }
  }
  let doing = '';
  const tick = () => {
    const n = round(), you = roundOf(m.seats[m.me], n);
    if (!r(n).set) { if (doing !== 'trap' + n) { doing = 'trap' + n; trap(n).then(tick); } return; }
    if (you && you.set && !r(n).st && doing !== 'solve' + n) { doing = 'solve' + n; solve(n); }
  };
  const off = m.on(tick);
  setTimeout(tick, 600);
  return () => { alive = false; off(); };
}

mp.trap = {score, best, kitFor, think};
mp.modes.push({id: 'trap', game: 'red-herring', name: 'Set the Trap', players: '2 players', max: 2, bots: ['Corkboard'],
  say: 'You and a friend each build a Hoodwink board for the other, and choose the decoys.',
  how: ['You get four groups of words and choose four from each. Some words could pass for another group, and those are your decoys.',
    'Then you name your bait, the one word you think will fool them.',
    'You play each other’s boards. Every mistake your friend makes is a point for you. You get one more if they run out of guesses, and one more if your bait was in a wrong guess.',
    'You don’t have to be online at the same time. If you are, you can watch them play.'],
  // Where a game has got to, in a few words, and whether it's this player's move
  gist(m) {
    const o = m.others()[0], n = m.head.round || 0, at = (s, k) => roundOf(s, k) || blank(), y = at(m.mine, n), t = at(o, n);
    if (t.set && !y.st) return {say: `${o.name}’s trap is waiting for you`, turn: true};
    if (!y.set) return {say: o ? `Set a trap for ${o.name}` : 'Your trap isn’t set yet', turn: true};
    if (!o) return {say: 'Your trap is set, and nobody has joined yet'};
    if (!t.set || !t.st) return {say: `Waiting for ${o.name} to ${t.st ? 'set one for you' : t.set ? 'play yours' : 'set one and play yours'}`};
    let a = 0, b = 0;
    for (let k = 0; k <= n; k++) { a += (score(at(m.mine, k), at(o, k)) || {points: 0}).points; b += (score(at(o, k), at(m.mine, k)) || {points: 0}).points; }
    return {say: a === b ? `You and ${o.name} are level, ${a} each` : a > b ? `You’re ahead of ${o.name}, ${a} to ${b}` : `${o.name} is ahead, ${b} to ${a}`, turn: true};
  },
  joins: host => `${host} has set a trap for you.`, mount});
})();

;
// mp/boards.js
/* The Hoodwinker: the boards a team solves together. They're hard on purpose, and most groups have more than four words that
   could go in them.
   also: words that could pass for another group on the same board, by group number. The Hoodwinker's computer players use these,
         and so does the check that every board has one right answer. */
(() => {
'use strict';
const mp = window.mp = window.mp || {};
const B = [
  {g: [['Has a crust', 'EARTH BREAD PIE PIZZA'], ['Planets', 'VENUS SATURN NEPTUNE URANUS'], ['Metals', 'MERCURY TIN LEAD IRON'], ['For walking the dog', 'COLLAR WHISTLE BALL TREAT']],
   also: {EARTH: [1], MERCURY: [1], LEAD: [3]}},
  {g: [['Shades of pink', 'SALMON CORAL ROSE BLUSH'], ['Fish', 'PIKE PERCH BREAM HAKE'], ['Went up', 'CLIMBED SOARED MOUNTED SCALED'], ['Go red', 'FLUSH REDDEN COLOUR GLOW']],
   also: {SALMON: [1], ROSE: [2], BLUSH: [3]}},
  {g: [['Hiding a body part', 'CHIPS FARM MACHINE EARTH'], ['At a casino', 'CARDS DICE ROULETTE SLOTS'], ['Pub food', 'PIE BURGER SCAMPI STEAK'], ['Planets', 'MARS VENUS JUPITER SATURN']],
   also: {CHIPS: [1, 2], MACHINE: [1], EARTH: [3]}},
  {g: [['Sound like letters', 'TEA SEA BEE EYE'], ['Drinks', 'COFFEE MILK SQUASH JUICE'], ['Insects', 'ANT WASP MOTH FLY'], ['On your face', 'NOSE LIPS CHIN CHEEK']],
   also: {TEA: [1], BEE: [2], EYE: [3]}},
  {g: [['___cake', 'CHEESE CUP PAN CARROT'], ['On a kitchen shelf', 'PLATE BOWL GLASS JUG'], ['Vegetables', 'LEEK SWEDE RADISH PARSNIP'], ['In the bathroom', 'SPONGE SOAP TOWEL FLANNEL']],
   also: {CUP: [1], PAN: [1], CARROT: [2], SPONGE: [0]}},
  {g: [['Names', 'DREW GRANT PAT FRANK'], ['Steal', 'ROB NICK PINCH SWIPE'], ['Throw', 'CHUCK TOSS LOB SLING'], ['Honest', 'OPEN DIRECT BLUNT PLAIN']],
   also: {FRANK: [3], ROB: [0], NICK: [0], CHUCK: [0]}},
  {g: [['___fish', 'CLOWN JELLY CAT SWORD'], ['In a circus act', 'ACROBAT JUGGLER TRAPEZE TIGHTROPE'], ['At a birthday party', 'CAKE BALLOONS CANDLES PRESENTS'], ['Pets', 'HAMSTER GERBIL BUDGIE TORTOISE']],
   also: {CLOWN: [1, 2], JELLY: [2], CAT: [3]}},
  {g: [['Has wings', 'PLANE ANGEL THEATRE HOSPITAL'], ['At the airport', 'RUNWAY GATE PILOT LUGGAGE'], ['On a Christmas tree', 'BAUBLE TINSEL LIGHTS STAR'], ['Buildings in town', 'MUSEUM SCHOOL CHURCH STATION']],
   also: {PLANE: [1], ANGEL: [2], THEATRE: [3], HOSPITAL: [3]}},
  {g: [['Make a new word backwards', 'STRESSED DRAW STAR PARTS'], ['Not relaxed', 'TENSE ANXIOUS NERVOUS UPTIGHT'], ['No winner', 'TIE DEADLOCK SQUARE EVEN'], ['In the night sky', 'MOON COMET METEOR PLANET']],
   also: {STRESSED: [1], DRAW: [2], STAR: [3]}},
  {g: [['Card games', 'BRIDGE SNAP POKER WHIST'], ['Ways across water', 'FORD FERRY TUNNEL CAUSEWAY'], ['Car makers', 'SEAT FIAT HONDA JAGUAR'], ['Places to sit', 'STOOL BENCH SOFA PEW']],
   also: {BRIDGE: [1], FORD: [2], SEAT: [3]}},
  {g: [['Units of measurement', 'FOOT YARD STONE POUND'], ['In the garden', 'LAWN PATIO SHED DECKING'], ['Parts of a fruit', 'PIP PEEL CORE FLESH'], ['Hit again and again', 'THUMP HAMMER BATTER BASH']],
   also: {YARD: [1], STONE: [2], POUND: [3]}},
  {g: [['Hats', 'BOWLER COWBOY PANAMA HARD'], ['In cricket', 'WICKET STUMPS UMPIRE INNINGS'], ['In a western', 'SHERIFF SALOON OUTLAW BANDIT'], ['Countries', 'CANADA MEXICO BRAZIL PERU']],
   also: {BOWLER: [1], COWBOY: [2], PANAMA: [3]}},
  {g: [['Nuts', 'ALMOND HAZELNUT PISTACHIO MACADAMIA'], ['Countries', 'BRAZIL TURKEY CHILE NORWAY'], ['On a Christmas dinner', 'SPROUTS GRAVY STUFFING HAM'], ['Horse colours', 'CHESTNUT BAY ROAN DUN']],
   also: {BRAZIL: [0], TURKEY: [2], CHESTNUT: [0, 2]}},
  {g: [['Dogs', 'POODLE PUG SETTER BEAGLE'], ['How you sound with a cold', 'HUSKY HOARSE CROAKY GRUFF'], ['Olympic athletes', 'BOXER SPRINTER ROWER FENCER'], ['On a computer screen', 'POINTER WINDOW ICON CURSOR']],
   also: {HUSKY: [0], BOXER: [0], POINTER: [0]}},
  {g: [['Greens', 'OLIVE LIME FOREST MOSS'], ['Herbs', 'MINT SAGE BASIL DILL'], ['Gemstones', 'EMERALD JADE OPAL RUBY'], ['On a pizza', 'CHEESE TOMATO HAM MUSHROOM']],
   also: {OLIVE: [3], MINT: [0], SAGE: [0], EMERALD: [0], JADE: [0], BASIL: [3]}},
  {g: [['Has keys', 'PIANO MAP COMPUTER CARETAKER'], ['Instruments', 'CELLO TRUMPET HARP DRUM'], ['In a classroom', 'GLOBE DESK CHALK RULER'], ['Works at a school', 'TEACHER HEAD COOK NURSE']],
   also: {PIANO: [1], MAP: [2], COMPUTER: [2], CARETAKER: [3]}},
  {g: [['Has teeth', 'COMB SAW ZIP SHARK'], ['Tools', 'CHISEL DRILL PLIERS WRENCH'], ['On a coat', 'BUTTON POCKET HOOD LINING'], ['In the sea', 'SQUID LOBSTER CORAL KELP']],
   also: {SAW: [1], ZIP: [2], SHARK: [3]}},
  {g: [['Black___', 'BOARD BIRD MAIL BERRY'], ['In the post', 'PARCEL STAMP LETTER POSTCARD'], ['For going surfing', 'WAVE WETSUIT BEACH WAX'], ['In the sky', 'CLOUD KITE PLANE SUN']],
   also: {BOARD: [2], BIRD: [3], MAIL: [1]}}
];
mp.boards = B.map((b, n) => {
  const groups = b.g.map(([name, words]) => ({name, words: words.split(' ')})), home = {}, fits = {};
  groups.forEach((g, i) => g.words.forEach(w => { home[w] = i; fits[w] = [i, ...(b.also[w] || [])]; }));
  return {n, groups, also: b.also, home, fits};
});
})();

;
// mp/hood-brain.js
/* The Hoodwinker: the rules that need no screen (whose words go in, who gets the blame), and how the computer players think. */
(() => {
'use strict';
const mp = window.mp = window.mp || {};
const one = a => a[Math.floor(Math.random() * a.length)], key = w => w.slice().sort().join('|');
/* The team's guess: the four words with the most backers. A tie goes to whoever has the last word this time.
   picks: {seat: [words]} */
function tally(picks, order, cap) {
  const by = {};
  Object.entries(picks).forEach(([s, ws]) => ws.forEach(w => { (by[w] = by[w] || []).push(s); }));
  const rank = w => by[w].length * 100 + (by[w].includes(cap) ? 50 : 0) - order.indexOf(w);
  const words = Object.keys(by).filter(w => order.includes(w)).sort((a, b) => rank(b) - rank(a)).slice(0, 4);
  return {words, by: Object.fromEntries(words.map(w => [w, by[w]]))};
}
function judge(b, words) { const c = [0, 0, 0, 0]; words.forEach(w => c[b.home[w]]++); return {ok: c.includes(4), near: c.includes(3), most: c.indexOf(Math.max(...c))}; }
// Words in a wrong guess that didn't belong with the rest of it
const astray = (b, words) => { const {most, ok} = judge(b, words); return ok ? [] : words.filter(w => b.home[w] !== most); };
// How bad it looks for somebody: making a wrong guess is worst, then backing a word that was wrong. Staying out of one looks good.
// Whoever had a word switched on them can't be the Hoodwinker.
function blame(b, log, seat) {
  return log.reduce((sum, g) => {
    if (g.sw) return sum - (g.cap === seat ? 9 : 0);
    if (g.ok) return sum;
    if (g.cap === seat) return sum + 1.25;
    const bad = astray(b, g.w), on = bad.filter(w => (g.by[w] || []).includes(seat)).length;
    return sum + (on ? .8 * on / bad.length : -.4);
  }, 0);
}
// The Hoodwinker's trick: one word of a right guess is changed for one that isn't
function trick(b, words, left) {
  const i = b.home[words[0]], pool = mp.shuffle(left.filter(w => !words.includes(w))).sort((x, y) => b.fits[y].includes(i) - b.fits[x].includes(i)), out = one(words);
  return {w: words.map(w => w === out ? pool[0] : w), out, put: pool[0]};
}
/* A computer player's four words. s: {b: board, left: words still out, log, picks: what the others have down, me: seat, wink: is this
   the Hoodwinker, mind: its own idea of where each word goes, kept between calls} */
function pick(s) {
  const {b, left, log, mind} = s, open = [0, 1, 2, 3].filter(i => left.some(w => b.home[w] === i)), fits = w => b.fits[w].filter(i => open.includes(i)), tried = log.map(g => key(g.w)), fresh = w => !tried.includes(key(w));
  const pins = w => Object.entries(s.picks).filter(([p, ws]) => p !== s.me && ws.includes(w)).length;
  // A decoy looks like the plain group first, and like its own only on a second look.
  left.forEach(w => { const f = fits(w), other = f.filter(i => i !== b.home[w]); if (!f.includes(mind[w])) mind[w] = other.length && Math.random() < .62 ? one(other) : b.home[w]; });
  // Somebody backing a word next to others makes you look at it again.
  const lean = open.map(i => left.reduce((n, w) => n + (fits(w).includes(i) ? pins(w) : 0), 0));
  left.forEach(w => { if (pins(w) && fits(w).length > 1) { const i = fits(w).slice().sort((x, y) => lean[y] - lean[x])[0]; if (Math.random() < .3 * pins(w)) mind[w] = i; } });
  const last = log[log.length - 1];
  let i, w;
  if (s.wink) {
    i = open.slice().sort((x, y) => (lean[y] - lean[x]) || (left.filter(q => fits(q).includes(y)).length - left.filter(q => fits(q).includes(x)).length) || Math.random() - .5)[0];
    const right = mp.shuffle(left.filter(q => b.home[q] === i)), sure = !s.cap && right.every(q => pins(q) >= 2);
    const bait = mp.shuffle(left.filter(q => b.home[q] !== i && (s.cap || fits(q).includes(i) || pins(q) > 0))).sort((x, y) => fits(y).includes(i) - fits(x).includes(i) || pins(y) - pins(x))[0];
    if (bait && !sure && Math.random() < (s.cap ? .8 : .7)) for (const out of right) { w = [...right.filter(q => q !== out), bait]; if (fresh(w)) return w; }
    return right;
  }
  if (last && !last.ok && last.near && Math.random() < .75) {   // three were right, so somebody has to come out
    const most = judge(b, last.w).most, seem = open.slice().sort((x, y) => last.w.filter(q => fits(q).includes(y)).length - last.w.filter(q => fits(q).includes(x)).length)[0];
    i = open.includes(seem) ? seem : most;
    const pool = left.filter(q => !last.w.includes(q) && fits(q).includes(i)).sort((x, y) => pins(y) - pins(x) || Math.random() - .5), outs = mp.shuffle(last.w).sort((x, y) => fits(y).length - fits(x).length || pins(x) - pins(y));
    for (const o of outs) for (const n of pool) { w = [...last.w.filter(q => q !== o), n]; if (fresh(w)) return w; }
  }
  const rate = open.map(j => { const c = left.filter(q => mind[q] === j); return {j, c, at: lean[j] * .35 + (c.length === 4 ? 1.6 : c.length > 4 ? .9 : -.6) + Math.random() * 1.7}; }).sort((x, y) => y.at - x.at);
  for (const r of rate) {
    const more = left.filter(q => mind[q] !== r.j && fits(q).includes(r.j)), pool = [...r.c.slice().sort((x, y) => pins(y) - pins(x) || Math.random() - .5), ...mp.shuffle(more)];
    for (let t = 0; t < 12 && pool.length >= 4; t++) { w = t ? mp.shuffle(pool).slice(0, 4) : pool.slice(0, 4); if (fresh(w)) return w; }
  }
  return mp.shuffle(left).slice(0, 4);
}
// Who a computer player points at
function point(b, log, table, me, wink) {
  return table.filter(s => s !== me).map(s => ({s, at: blame(b, log, s) + (Math.random() - .5) * (wink ? .3 : 1.3)})).sort((x, y) => y.at - x.at)[0].s;
}
// Whoever most people point at. A tie means they get away with it.
function named(votes) {
  const c = {};
  Object.values(votes).forEach(s => { c[s] = (c[s] || 0) + 1; });
  const r = Object.entries(c).sort((x, y) => y[1] - x[1]);
  return r.length && (r.length < 2 || r[0][1] > r[1][1]) ? r[0][0] : null;
}
mp.hood = {tally, judge, astray, blame, trick, pick, point, named};
})();

;
// mp/hood.js
/* The Hoodwinker. A team solves one board, taking turns to guess. One of them can see the answers and wants the rest to run out
   of guesses. If the board is lost, everybody points at somebody, and naming the right person still wins it.
   head: {phase: 'lobby' | 'play' | 'vote' | 'end', n: round, board, order, table: seats in this round, cap: who guesses, k: which guess,
   end and span: the clock, log: [{w, ok, near, cap, by, sw}], st, votes, named, score}
   seat: p {n, k, w, go} the words they back, v {n, for} who they point at, sw: the round in which their switch is ready */
(() => {
'use strict';
const mp = window.mp, {el, wait, cue, list} = mp, T = mp.hood;
const LIVES = 3, LONG = 75000, VOTE = 75000, SEE = 4500, NAMES = ['Dot', 'Moss', 'Rex', 'Juno', 'Otto', 'Fern', 'Pip'];
// Nobody writes down who the Hoodwinker is: every device works it out from the same dice.
const wink = h => h.table[Math.floor(mp.dice(((h.seed || 1) ^ Math.imul(h.n + 1, 0x9E3779B1)) >>> 0)() * h.table.length)];

T.wink = wink;
function mount(root, m, ctx) {
  const me = m.me, H = () => m.head, nap = ms => new Promise(r => setTimeout(r, ms * (window.MP_FAST || 1)));
  let view = '', shownRound = -1, part = null, stop = [], alive = true;
  const nameOf = s => (m.seats[s] ? m.seats[s].name : 'Someone'), isBot = s => !!(m.seats[s] && m.seats[s].bot), At = s => (s === me ? 'You' : nameOf(s));
  const plays = () => (H().table || []).includes(me), board = () => mp.boards[H().board], amWink = () => plays() && wink(H()) === me;
  const people = () => H().table.filter(s => !isBot(s)), timed = () => people().length > 1;
  const btn = (label, fn, go) => el('button', {class: `btn${go ? ' go' : ''}`, type: 'button', onclick: fn}, label);
  const head = el('div', {class: 'mp-head'}), body = el('div', {class: 'mp-body'}), card = el('dialog', {class: 'mp-card', 'aria-label': 'Your card'});
  root.append(head, body, card);
  const picksOf = s => { const p = m.seats[s] && m.seats[s].p, h = H(); return p && p.n === h.n && p.k === h.k ? p.w.filter(w => typeof w === 'string') : []; };
  const found = log => log.filter(g => g.ok).length, missed = log => log.filter(g => !g.ok).length;
  const leftOf = h => { const b = mp.boards[h.board], done = h.log.filter(g => g.ok).map(g => b.home[g.w[0]]); return h.order.filter(w => !done.includes(b.home[w])); };

  function drawHead() {
    const h = H();
    head.replaceChildren(el('a', {class: 'mp-title', href: '#hoodwinker'}, 'The Hoodwinker'), h.phase === 'play' && plays() ? btn('Your card', () => openCard()) : el('span'));
  }
  function go(v) {
    stop.forEach(f => f()); stop = []; part = null; view = v;
    body.replaceChildren();
    ({lobby, play, vote, end})[v]();
    drawHead();
    scrollTo(0, 0);
  }
  function follow() {   // the screen goes with what's happening, but lets the one on show finish first
    const h = H(), ph = h.phase || 'lobby';
    if (view === 'play' && shownRound === h.n && ph !== 'lobby') { part(); return; }
    if (view === 'vote' && shownRound === h.n && ph !== 'lobby') { part(); return; }
    if (ph !== view || shownRound !== h.n) { shownRound = h.n; go(ph); if (ph === 'play' && plays() && !h.log.length) openCard(true); } else if (part) part();
  }

  // ---------- starting ----------
  const next = () => (H().phase ? (H().n || 0) + 1 : 0), begin = seats => { const n = next(); m.once(n, () => { if (next() === n) deal(seats, n); }); };
  function deal(seats, n) {
    const h = H(), all = mp.shuffle(mp.boards.map(b => b.n), mp.dice(h.seed || 1)), b = mp.boards[all[n % all.length]], first = mp.rnd(seats.length), clock = seats.filter(s => !isBot(s)).length > 1;
    m.setHead({phase: 'play', n, board: b.n, order: mp.shuffle(b.groups.flatMap(g => g.words)), table: seats, cap: seats[first], k: 0, log: [], st: '', votes: null, named: null, span: LONG + 20000, end: clock ? Date.now() + LONG + 20000 : 0});
  }
  function lobby() {
    body.append(el('p', {class: 'mp-lede'}, 'Four to eight players, on a call or in the same room. It’s best if you can talk.'));
    const l = mp.lobby(body, m, ctx, {min: 4, max: 8, bots: NAMES, late: 'If you start now, they’re in from the next round.', start: begin});
    part = l.draw;
  }

  // ---------- your card: which side you're on ----------
  function openCard(first) {
    const h = H(), b = board(), used = h.log.some(g => g.sw);
    const close = btn(first ? 'Got it' : 'Close', () => card.close(), true);
    if (amWink()) {
      const flip = btn('', () => { m.put({sw: m.mine.sw === h.n ? -1 : h.n}); cue('pick'); label(); }), said = el('p', null);
      const label = () => { const on = m.mine.sw === h.n; flip.textContent = used ? 'Switch used' : on ? 'Switch is on' : 'Switch a word'; flip.disabled = used; flip.setAttribute('aria-pressed', String(on));
        said.textContent = used ? 'You’ve used your switch for this round.' : on ? 'The next right guess that isn’t yours will have one word swapped for a wrong one.' : 'Once a round you can swap a word in somebody else’s guess, right as it goes in.'; };
      label();
      card.replaceChildren(el('h2', null, 'You’re the Hoodwinker'), el('p', null, 'Make them run out of guesses, and don’t get caught. These are the answers.'),
        el('div', {class: 'mp-answers'}, b.groups.map((g, i) => el('p', {class: `rh-l${i + 1}`}, el('b', null, g.name), el('span', null, g.words.join(', '))))), said, el('div', {class: 'mp-row'}, close, flip));
    } else {
      card.replaceChildren(el('h2', null, 'You’re on the team'), el('p', null, 'One of the others is the Hoodwinker. They can see the answers, and they want you to run out of guesses.'),
        el('p', null, 'Once a round they can swap a word in somebody’s guess, so watch who it happens to. It wasn’t them.'), el('div', {class: 'mp-row'}, close));
    }
    if (!card.open) card.showModal();
    close.focus();
  }

  // ---------- the guesses so far, and who was behind them ----------
  const small = host => mp.fit([...host.querySelectorAll('.mp-four > span')], 6);
  function record(log, told) {
    const b = board();
    return el('ol', {class: 'mp-log'}, log.map(g => {
      const bad = told ? T.astray(b, g.w) : [];
      return el('li', null, el('p', null, mp.face(g.cap, nameOf(g.cap)), el('span', null, `${At(g.cap)}: ${g.ok ? `found “${b.groups[b.home[g.w[0]]].name}”` : g.sw ? `the Hoodwinker swapped ${g.sw.out} for ${g.sw.put}` : g.near ? 'one away' : 'not close'}`)),
        g.ok ? null : el('div', {class: 'mp-four'}, g.w.map(w => el('span', {class: bad.includes(w) ? 'mp-bad' : ''}, el('b', null, w), el('span', {class: 'mp-dots'}, (g.by[w] || []).map(s => mp.face(s, nameOf(s))))))),
        bad.length && !g.sw ? el('small', null, bad.map(w => `${w} belonged in “${b.groups[b.home[w]].name}”.`).join(' ')) : null);
    }));
  }

  // ---------- playing ----------
  function play() {
    const h0 = H(), n = h0.n, b = board(), st = mp.stage(body), line = el('span', {role: 'status', 'aria-live': 'polite'}), clock = el('b', {class: 'mp-clock', hidden: true}), left = mp.clock();
    st.say.append(line, clock);
    let seen = h0.log.length, moving = false, sent = '';
    const s = mp.sorter(st.spot, {groups: b.groups, order: h0.order, lives: LIVES, auto: true, guesses: h0.log.map(g => ({w: g.w})), tap: plays() ? tap : null, say: el('p')});
    const said = el('p', {class: 'mp-callout', role: 'status', 'aria-live': 'polite'}), row = el('div', {class: 'mp-row'}), who = el('ul', {class: 'mp-people'}), past = el('div');
    const submit = btn('Submit', () => { const w = picksOf(me); if (w.length === 4 && !moving) { sent = `${H().n}-${H().k}`; m.put({p: {n: H().n, k: H().k, w, go: Date.now()}}); draw(); } }, true), clear = btn('Clear', () => { put([]); cue('clear'); });
    row.append(submit, clear);
    st.after.append(row, said, who, past);
    stop.push(() => s.destroy());
    const put = w => { m.put({p: {n: H().n, k: H().k, w}}); draw(); };
    function tap(w) {
      const h = H();
      if (moving || h.phase !== 'play' || h.log.length !== seen || sent === `${h.n}-${h.k}`) return;
      const now = picksOf(me);
      if (now.includes(w)) { cue('unpick'); put(now.filter(x => x !== w)); } else if (now.length < 4) { cue('pick', {n: now.length + 1}); put([...now, w]); } else said.textContent = 'Four at a time. Tap one to put it back.';
    }
    function draw() {
      const h = H(), mine = h.cap === me;
      if (moving || h.phase !== 'play') return;
      const marks = {};
      h.table.forEach(x => picksOf(x).forEach(w => { (marks[w] = marks[w] || []).push({seat: x, name: nameOf(x)}); }));
      s.paint({on: picksOf(h.cap), mine: picksOf(me), marks});
      line.textContent = !plays() ? `${nameOf(h.cap)} is guessing. You’re in from the next round.` : mine ? (h.table.length > 1 ? 'Your guess. Pick four.' : 'Pick four.') : `${nameOf(h.cap)} is guessing. Tap the words you’d pick.`;
      submit.hidden = !mine;
      submit.disabled = picksOf(me).length !== 4 || sent === `${h.n}-${h.k}`;
      clear.hidden = !plays();
      clear.disabled = !picksOf(me).length || sent === `${h.n}-${h.k}`;
      who.replaceChildren(...h.table.map(x => el('li', {class: x === h.cap ? 'mp-now' : ''}, mp.face(x, nameOf(x)), el('span', null, At(x)), el('small', null, x === h.cap ? 'guessing' : !isBot(x) && x !== me && !m.here(x) ? 'away' : ''))));
      past.replaceChildren(...(h.log.length ? [el('h2', {class: 'mp-sub'}, 'So far'), record(h.log.slice().reverse())] : []));
      small(past);
    }
    async function step() {
      if (moving) return;
      while (alive && view === 'play' && H().n === n && seen < H().log.length) {
        moving = true;
        if (card.open) card.close();
        const g = H().log[seen], was = g.sw ? g.w.map(w => (w === g.sw.put ? g.sw.out : w)) : g.w;
        row.hidden = true;
        line.textContent = g.late ? 'Time’s up, so the most backed words go in.' : g.cap === me ? 'Your guess goes in.' : `${nameOf(g.cap)}’s guess goes in.`;
        clock.hidden = true;
        s.select(was);
        await wait(g.sw ? 900 : 500);
        if (!alive || view !== 'play') return;
        if (g.sw) { line.textContent = `The Hoodwinker swapped ${g.sw.out} for ${g.sw.put}!`; s.select(was.filter(w => w !== g.sw.out)); cue('unpick'); await wait(700); s.select(g.w); cue('pick', {n: 4}); await wait(900); }
        await s.guess(g.w, true);
        if (!alive || view !== 'play') return;
        seen++;
        said.textContent = g.sw ? `${At(g.cap)} had it right, but the Hoodwinker swapped ${g.sw.out} for ${g.sw.put}.` : g.ok ? `${At(g.cap)} found “${b.groups[b.home[g.w[0]]].name}”.` : g.near ? `${g.cap === me ? 'Your' : nameOf(g.cap) + '’s'} guess was one away.` : `${g.cap === me ? 'Your' : nameOf(g.cap) + '’s'} guess wasn’t close.`;
        await wait(g.ok ? 700 : 1100);
      }
      moving = false;
      row.hidden = false;
      if (!alive || view !== 'play') return;
      const h = H();
      if (h.n !== n || h.phase !== 'play') { await wait(1200); if (alive && view === 'play') { shownRound = h.n; go(H().phase); } return; }
      draw();
    }
    part = step;
    const tick = setInterval(() => { const h = H(), ms = h.phase === 'play' && !moving ? left(`${h.n}-${h.k}-${h.end}`, h.end, h.span) : null; clock.hidden = ms == null; if (ms != null) { clock.textContent = mp.mmss(ms); clock.classList.toggle('mp-hurry', ms < 11000); } }, 250);
    stop.push(() => clearInterval(tick));
    draw();
    step();
  }

  // ---------- pointing at somebody ----------
  function vote() {
    const h = H(), n = h.n, st = mp.stage(body), clock = el('b', {class: 'mp-clock', hidden: true}), left = mp.clock(), line = el('span', {role: 'status', 'aria-live': 'polite'});
    st.say.append(line, clock);
    const grid = el('div', {class: 'mp-suspects'}), said = el('p', {class: 'mp-callout', role: 'status', 'aria-live': 'polite'});
    st.spot.append(grid);
    st.after.append(said, el('h2', {class: 'mp-sub'}, 'What happened'), record(h.log, true));
    small(st.after);
    let going = false;
    const forWho = s => { const v = m.seats[s] && m.seats[s].v; return v && v.n === n ? v.for : null; };
    function draw() {
      if (going) return;
      const to = forWho(me), rest = H().table.filter(s => !forWho(s) && (isBot(s) || s === me || m.here(s)));
      line.textContent = 'You’re out of guesses. Who’s the Hoodwinker?';
      grid.replaceChildren(...H().table.filter(s => s !== me).map(s => el('button', {class: 'rh-card mp-suspect', type: 'button', 'aria-pressed': String(to === s), disabled: !plays(), onclick: () => { cue('pick', {n: 2}); m.put({v: {n, for: s}}); draw(); }}, mp.face(s, nameOf(s), true), el('span', null, nameOf(s)))));
      said.textContent = !plays() ? 'They’re deciding.' : !to ? 'Point at somebody. If most of you pick the right person, you still win.' : rest.length ? `Waiting for ${list(rest.map(nameOf))}. You can still change your mind.` : 'Everybody’s in.';
    }
    part = async () => {
      if (H().phase !== 'end' || going) { draw(); return; }
      going = true;
      clock.hidden = true;
      grid.querySelectorAll('button').forEach(x => { x.disabled = true; });
      line.textContent = H().named ? `Most of you said ${H().named === me ? 'you' : nameOf(H().named)}.` : 'You couldn’t agree on anybody.';
      cue('roll');
      await wait(2100);
      if (alive && view === 'vote') go('end');
    };
    const tick = setInterval(() => { const x = H(), ms = x.phase === 'vote' ? left(`v${x.n}-${x.end}`, x.end, x.span) : null; clock.hidden = ms == null; if (ms != null) clock.textContent = mp.mmss(ms); }, 250);
    stop.push(() => clearInterval(tick));
    draw();
  }

  // ---------- how it ended ----------
  function end() {
    const h = H(), b = board(), wk = wink(h), mine = wk === me, team = h.st === 'won' || h.named === wk, won = plays() && (mine ? !team : team), st = mp.stage(body);
    st.say.classList.add('mp-end');
    st.say.textContent = mine ? (h.st === 'won' ? 'They solved it' : team ? 'They caught you' : 'You got away with it') : h.st === 'won' ? 'You solved it' : team ? 'You caught them' : 'You’ve been hoodwinked!';
    st.spot.append(el('div', {class: 'mp-culprit'}, mp.face(wk, nameOf(wk), true), el('b', null, mine ? 'You were the Hoodwinker' : `${nameOf(wk)} was the Hoodwinker`)),
      el('div', {class: 'rh-board rh'}, b.groups.map((g, i) => el('div', {class: `rh-band rh-l${i + 1}`}, el('b', null, g.name), el('span', null, g.words.join(', '))))));
    const pts = h.table.map(s => ({s, p: (h.score || {})[s] || 0})).sort((x, y) => y.p - x.p), votes = h.votes || {};
    const row = el('div', {class: 'mp-row'});
    mp.add(st.after, el('p', null, team ? 'A point each for the team.' : `Two points for ${mine ? 'you' : nameOf(wk)}.`), row,
      Object.keys(votes).length ? el('ul', {class: 'mp-people mp-votes'}, Object.entries(votes).map(([s, t]) => el('li', null, mp.face(s, nameOf(s)), el('span', null, `${At(s)} said ${t === me ? 'you' : nameOf(t)}`)))) : null,
      el('h2', {class: 'mp-sub'}, 'Points'), el('ul', {class: 'mp-people'}, pts.map(x => el('li', null, mp.face(x.s, nameOf(x.s)), el('span', null, At(x.s)), el('b', null, x.p)))),
      el('h2', {class: 'mp-sub'}, 'What happened'), record(h.log, true));
    small(st.after);
    part = () => {
      const seats = Object.keys(m.seats).sort().filter(s => isBot(s) || s === me || m.here(s));
      row.replaceChildren(btn('Another round', () => { cue('stamp'); begin(seats); }, true), m.local ? '' : btn('Change who’s playing', () => m.setHead({phase: 'lobby'})));
      row.firstChild.disabled = seats.length < 4;
    };
    part();
    if (won) { cue('stamp'); const F = window.Corkboard.feel, q = st.spot.getBoundingClientRect(); if (F) F.burst(q.left + q.width / 2, Math.max(120, Math.min(innerHeight * .5, q.top + 200)), {n: 56, w: q.width * .6, h: 60}); } else cue('reveal');
  }

  // ---------- the shared chores: one device puts guesses in and counts votes; the next in line steps in if it goes quiet ----------
  const mind = {}, clocks = mp.clock();
  let was = '', since = 0;
  const nextCap = (h, from) => { const t = h.table, i = t.indexOf(from); for (let d = 1; d <= t.length; d++) { const s = t[(i + d) % t.length]; if (isBot(s) || s === me || m.here(s)) return s; } return from; };
  function chores() {
    const h = H();
    if (!alive || !h.table || (h.phase !== 'play' && h.phase !== 'vote')) return;
    const now = Date.now(), over = h.end && clocks(`${h.phase}${h.n}-${h.k}-${h.end}`, h.end, h.span) <= 0;
    let need = '';
    if (h.phase === 'play') { const p = m.seats[h.cap] && m.seats[h.cap].p; need = p && p.n === h.n && p.k === h.k && p.go && p.w.length === 4 ? 'go' : over ? 'time' : !isBot(h.cap) && h.cap !== me && !m.here(h.cap) ? 'gone' : ''; }
    else need = h.table.every(s => (m.seats[s] && m.seats[s].v && m.seats[s].v.n === h.n) || !(isBot(s) || s === me || m.here(s))) && h.table.some(s => m.seats[s] && m.seats[s].v && m.seats[s].v.n === h.n) ? 'votes' : over ? 'time' : '';
    const id = need && `${h.phase}${h.n}-${h.k}-${h.end}-${need}`;
    if (id !== was) { was = id; since = now; }
    if (!need || now - since < m.rank() * 2500 + (need === 'gone' ? 8000 : 0)) return;
    if (h.phase === 'vote') count(h); else if (need === 'gone') m.setHead({cap: nextCap(h, h.cap), span: LONG, end: h.end ? now + LONG : 0}); else resolve(h, need);
  }
  function resolve(h, how) {
    const b = mp.boards[h.board], left = leftOf(h), picks = {};
    h.table.forEach(s => { picks[s] = picksOf(s).filter(w => left.includes(w)); });
    let w = how === 'go' ? picks[h.cap] : T.tally(picks, left, h.cap).words, sw = null;
    if (w.length !== 4) { m.setHead({span: 20000, end: Date.now() + 20000}); return; }   // nobody has picked enough yet
    const by = Object.fromEntries(w.map(x => [x, h.table.filter(s => picks[s].includes(x))])), wk = wink(h);
    let r = T.judge(b, w);
    if (r.ok && left.length > 4 && h.cap !== wk && m.seats[wk] && m.seats[wk].sw === h.n && !h.log.some(g => g.sw)) { const t = T.trick(b, w, left); w = t.w; sw = {out: t.out, put: t.put}; r = T.judge(b, w); }
    const log = [...h.log, {w, ok: r.ok, near: r.near, cap: h.cap, by, ...(sw ? {sw} : {}), ...(how === 'time' ? {late: true} : {})}], span = LONG + SEE, end = h.end ? Date.now() + span : 0;
    if (!r.near && !r.ok) Object.values(mind).forEach(x => w.forEach(q => { delete x[q]; }));
    if (found(log) >= 3) m.setHead({log, phase: 'end', st: 'won', score: scored(h, true), k: h.k + 1});
    else if (missed(log) >= LIVES) m.setHead({log, phase: 'vote', st: 'lost', k: h.k + 1, span: VOTE + SEE, end: h.end ? Date.now() + VOTE + SEE : 0});
    else m.setHead({log, k: h.k + 1, cap: nextCap(h, h.cap), span, end});
  }
  function scored(h, team) { const s = {...(h.score || {})}, wk = wink(h); h.table.forEach(x => { s[x] = (s[x] || 0) + (team ? (x === wk ? 0 : 1) : x === wk ? 2 : 0); }); return s; }
  function count(h) {
    const votes = {};
    h.table.forEach(s => { const v = m.seats[s] && m.seats[s].v; if (v && v.n === h.n && h.table.includes(v.for) && v.for !== s) votes[s] = v.for; });
    const who = T.named(votes);
    m.setHead({votes, named: who, phase: 'end', score: scored(h, who === wink(h))});
  }

  // ---------- computer players, run by whichever device does the chores ----------
  let doing = '';
  async function bots() {
    const h = H(), id = `${h.phase}-${h.n}-${h.k}`;
    if (!h.table || !h.table.some(isBot) || m.rank() !== 0 || id === doing) return;
    doing = id;
    const on = () => alive && `${H().phase}-${H().n}-${H().k}` === id && m.rank() === 0, wk = wink(h), b = mp.boards[h.board];
    if (h.phase === 'vote') {
      await nap(SEE);
      mp.shuffle(h.table.filter(isBot)).forEach(async s => { await nap(1500 + mp.rnd(6000)); if (on()) m.putAs(s, {v: {n: h.n, for: T.point(b, h.log, h.table, s, s === wk)}}); });
      return;
    }
    if (h.phase !== 'play') return;
    if (!h.k) Object.keys(mind).forEach(s => delete mind[s]);
    await nap(h.k ? SEE : 1500);
    if (!on()) return;
    const left = leftOf(h), think = (s, cap) => T.pick({b, left, log: h.log, picks: Object.fromEntries(h.table.map(x => [x, picksOf(x)])), me: s, wink: s === wk, mind: mind[s] = mind[s] || {}, cap});
    async function lay(s, words) {
      const had = picksOf(s);
      let w = had.filter(x => words.includes(x));
      if (w.length !== had.length) { m.putAs(s, {p: {n: h.n, k: h.k, w}}); await nap(400); }
      for (const x of words) { if (w.includes(x)) continue; if (!on()) return false; w = [...w, x]; m.putAs(s, {p: {n: h.n, k: h.k, w}}); await nap(450 + mp.rnd(700)); }
      return on();
    }
    if (isBot(wk) && h.cap !== wk && !h.log.some(g => g.sw) && (missed(h.log) === LIVES - 1 || Math.random() < .3)) m.putAs(wk, {sw: h.n});
    h.table.filter(s => isBot(s) && s !== h.cap).forEach(async s => {
      await nap(1200 + mp.rnd(6500));
      if (!on() || !await lay(s, think(s))) return;
      if (Math.random() < .35) { await nap(3500 + mp.rnd(5000)); if (on()) await lay(s, think(s)); }
    });
    if (isBot(h.cap)) {   // it hears the others out first, and gives the people at the table time to say what they think
      const from = Date.now(), wise = () => people().every(s => picksOf(s).length === 4 || (s !== me && !m.here(s)));
      const span = (13000 + mp.rnd(8000)) * (window.MP_FAST || 1), least = 6000 * (window.MP_FAST || 1);
      while (on() && Date.now() - from < span && !(Date.now() - from > least && wise())) await nap(500);
      await nap(900);
      if (!on()) return;
      const w = think(h.cap, true);
      if (!await lay(h.cap, w)) return;
      await nap(1300);
      if (on()) m.putAs(h.cap, {p: {n: h.n, k: h.k, w, go: Date.now()}});
    }
  }

  const off = m.on(() => { if (!alive) return; follow(); chores(); bots(); }), beat = setInterval(chores, 400);
  if (m.local && !H().phase) begin(Object.keys(m.seats).sort());
  follow();
  bots();
  return {destroy() { alive = false; stop.forEach(f => f()); clearInterval(beat); off(); if (card.open) card.close(); }};
}

mp.modes.push({id: 'hoodwinker', game: 'red-herring', name: 'The Hoodwinker', players: '4 to 8 players', max: 8, bots: NAMES.slice(0, 4), solo: 'Try it with computer players', friends: 'Play with friends',
  say: 'Solve a Hoodwink board as a team, while one of you secretly works against it.',
  how: ['You take turns to guess. Everybody can back the words they’d pick, but whoever’s turn it is decides.',
    'One of you is the Hoodwinker. They can see the answers, and they want the team to make three mistakes.',
    'Once a round the Hoodwinker can swap a word in somebody else’s guess.',
    'If the board is lost, you all point at somebody. Pick out the Hoodwinker and the team still wins.'],
  gist(m, live) {
    const h = m.head, who = s => (m.seats[s] ? m.seats[s].name : 'Somebody'), n = h.phase ? (h.n || 0) + (h.phase === 'end' ? 1 : 0) : 0;
    if (!live) return {say: m.others().length ? `With ${list(m.others().map(o => o.name))}${n ? `, ${mp.many(n, 'round')} so far` : ''}` : 'Nobody has joined yet'};
    if (h.phase === 'play' && (h.table || []).includes(m.me)) return h.cap === m.me ? {say: `It’s your guess (${h.k + 1})`, turn: true} : {say: `${who(h.cap)} is guessing`, turn: h.k === 0};
    return h.phase === 'vote' ? {say: 'Who’s the Hoodwinker?', turn: true} : {say: h.phase || 'lobby'};
  },
  joins: host => `${host} wants you on the team.`, mount});
})();

;
// mp/ties.js
/* Tongue-Tied: the knots. Four groups in a loop, so each group shares a word with the next, as in Knot.
   Every word has a clue. Playing on your own, you see clues in place of your partner's words. A word in two groups gets a clue
   for some other meaning where it has one, so working out both groups is still up to you. */
(() => {
'use strict';
const mp = window.mp = window.mp || {};
const T = [
  [['Pirates', 'HOOK RUM PARROT TREASURE'], ['At the bar', 'RUM MIXER GIN VODKA'], ['Kitchen machines', 'MIXER WASHER KETTLE TOASTER'], ['Fixings', 'WASHER HOOK NUT BOLT'],
    {HOOK: 'You hang your coat on it.', RUM: 'It goes in a mojito.', PARROT: 'A bird that repeats what you say.', TREASURE: 'X marks the spot where it’s buried.', MIXER: 'Somebody who gets on with everyone is a good one.', GIN: 'It goes with tonic.', VODKA: 'A clear Russian drink.', WASHER: 'A flat metal ring.', KETTLE: 'It clicks when the water’s ready.', TOASTER: 'Bread goes down, and pops back up.', NUT: 'A squirrel buries it.', BOLT: 'Lightning comes in one.'}],
  [['Metals', 'SILVER NICKEL ZINC IRON'], ['Colours', 'SILVER OLIVE PURPLE NAVY'], ['Girls’ names', 'OLIVE PENNY EMMA SUSAN'], ['American coins', 'PENNY NICKEL DIME QUARTER'],
    {SILVER: 'What you get for coming second.', NICKEL: 'Five cents.', ZINC: 'It keeps steel from rusting, and it’s in sun cream.', IRON: 'It takes the creases out of a shirt.', OLIVE: 'It goes in a martini.', PURPLE: 'Mix red and blue.', NAVY: 'Sailors join it.', PENNY: 'It’s the price of your thoughts.', EMMA: 'A Jane Austen heroine.', SUSAN: 'A lazy one spins round on the table.', DIME: 'Ten cents.', QUARTER: 'One of four equal parts.'}],
  [['Christmas', 'CAROL SPROUT TINSEL CRACKER'], ['Girls’ names', 'CAROL GINGER KATE SOPHIE'], ['Spices', 'GINGER PEPPER CUMIN CINNAMON'], ['Vegetables', 'PEPPER SPROUT CARROT ONION'],
    {CAROL: 'You sing it on a doorstep in December.', SPROUT: 'What an old potato starts to do.', TINSEL: 'Shiny stuff you drape on a tree.', CRACKER: 'It goes under the cheese.', GINGER: 'The colour of an orange cat.', KATE: 'She gets tamed in The Taming of the Shrew.', SOPHIE: 'A tiger came to tea at her house.', PEPPER: 'It makes you sneeze.', CUMIN: 'A brown seed that goes in curry.', CINNAMON: 'The brown swirl in a Swedish bun.', CARROT: 'A snowman’s nose.', ONION: 'It makes you cry.'}],
  [['Parts of a guitar', 'NECK FRET PICKUP STRAP'], ['Parts of the body', 'NECK LIVER ELBOW KNEE'], ['For dinner', 'LIVER STEW PIE CURRY'], ['Worry', 'STEW FRET FUSS SWEAT'],
    {NECK: 'A giraffe has a very long one.', FRET: 'It rhymes with wet.', PICKUP: 'A truck with an open back.', STRAP: 'It holds your bag on.', LIVER: 'It goes with onions, or with fava beans.', ELBOW: 'The funny bone’s in there.', KNEE: 'You go down on one to propose.', STEW: 'What tea does if you forget about it.', PIE: 'Little Jack Horner stuck his thumb in one.', CURRY: 'It could be a korma or a vindaloo.', FUSS: 'What you make of a puppy.', SWEAT: 'What you do in a sauna.'}],
  [['Cakes', 'ROLL LOG SPONGE MUFFIN'], ['In gymnastics', 'ROLL VAULT CARTWHEEL HANDSTAND'], ['At the bank', 'VAULT BRANCH CASHIER LOAN'], ['From a tree', 'BRANCH LOG ACORN LEAF'],
    {ROLL: 'What you do with dice.', LOG: 'You can sleep like one.', SPONGE: 'You wash the car with it.', MUFFIN: 'Its man lives on Drury Lane.', VAULT: 'An arched church ceiling.', CARTWHEEL: 'You go sideways, hands then feet.', HANDSTAND: 'You do it upside down against a wall.', BRANCH: 'One shop in a chain.', CASHIER: 'The person who takes your money.', LOAN: 'Money you have to give back.', ACORN: 'A big oak grew from it.', LEAF: 'It turns red and falls off.'}],
  [['For your nails', 'FILE POLISH CLIPPERS VARNISH'], ['Nationalities', 'POLISH DANISH GREEK IRISH'], ['At the bakery', 'DANISH COOKIE CROISSANT SCONE'], ['On a computer', 'COOKIE FILE FOLDER CURSOR'],
    {FILE: 'People walk one behind another in a single one.', POLISH: 'It goes on your best shoes.', CLIPPERS: 'They trim a hedge.', VARNISH: 'It makes wood shine.', DANISH: 'Hamlet was.', GREEK: 'If you don’t understand it, it’s all this to you.', IRISH: 'Coffee with whiskey in it.', COOKIE: 'A blue monster on Sesame Street lives on them.', CROISSANT: 'A French breakfast shaped like a moon.', SCONE: 'It comes with jam and cream.', FOLDER: 'You keep loose papers in it.', CURSOR: 'It blinks where you’re typing.'}],
  [['In tennis', 'RACKET NET UMPIRE SERVE'], ['A lot of noise', 'RACKET ROW DIN HUBBUB'], ['At the cinema', 'ROW REEL SCREEN POPCORN'], ['For going fishing', 'REEL NET BAIT MAGGOT'],
    {RACKET: 'A gangster runs one.', NET: 'You catch a butterfly in it.', UMPIRE: 'He sits in a high chair and calls the score.', SERVE: 'What a waiter does.', ROW: 'What you do with oars.', DIN: 'Three letters, very loud.', HUBBUB: 'What you hear in a crowded market.', REEL: 'A Scottish dance.', SCREEN: 'You’re looking at one.', POPCORN: 'It started small and exploded.', BAIT: 'The cheese in a mousetrap.', MAGGOT: 'A baby fly.'}],
  [['Footwear', 'BOOT PUMP TRAINER SLIPPER'], ['For cycling', 'PUMP HELMET SADDLE CHAIN'], ['On your head', 'HELMET BONNET BERET SOMBRERO'], ['Parts of a car', 'BONNET BOOT CLUTCH GEARBOX'],
    {BOOT: 'Puss wore a pair.', PUMP: 'It gets water up from a well.', TRAINER: 'A coach at the gym.', SLIPPER: 'Cinderella lost a glass one.', HELMET: 'A knight wears one.', SADDLE: 'You sit on it to ride.', CHAIN: 'A kind of reaction.', BONNET: 'You can have a bee in it.', BERET: 'A flat hat for a Frenchman in a cartoon.', SOMBRERO: 'A very wide Mexican hat.', CLUTCH: 'A small bag with no strap.', GEARBOX: 'It’s manual or automatic.'}],
  [['In court', 'BAR BENCH JUDGE LAWYER'], ['In a gym', 'BENCH MAT TREADMILL DUMBBELL'], ['In the bathroom', 'MAT TAP SHOWER TOILET'], ['In a pub', 'TAP BAR PINT LANDLORD'],
    {BAR: 'Chocolate comes in one.', BENCH: 'Substitutes sit on it.', JUDGE: 'Don’t do this to a book by its cover.', LAWYER: 'Somebody who argues for a living.', MAT: 'It’s by the front door and says welcome.', TREADMILL: 'You can run on it for an hour and get nowhere.', DUMBBELL: 'A short weight for one hand.', TAP: 'A dance in noisy shoes.', SHOWER: 'Rain that doesn’t last.', TOILET: 'You flush it.', PINT: 'A bit more than half a litre.', LANDLORD: 'You pay him rent.'}],
  [['At breakfast', 'TOAST JAM CEREAL PORRIDGE'], ['In music', 'JAM TRACK ALBUM ENCORE'], ['On the railway', 'TRACK TRAIN TICKET STATION'], ['At a wedding', 'TRAIN TOAST BRIDE CONFETTI'],
    {TOAST: 'If you’re in big trouble, you’re this.', JAM: 'Cars that can’t get anywhere.', CEREAL: 'Wheat, oats and rye.', PORRIDGE: 'Goldilocks ate the bears’.', TRACK: 'What a hunter does to a deer.', ALBUM: 'Family photos get stuck in it.', ENCORE: 'You get one if you clap for long enough.', TRAIN: 'What you do for months before a marathon.', TICKET: 'You get one for parking badly.', STATION: 'Police work out of one.', BRIDE: 'She’s the one in white.', CONFETTI: 'Little bits of paper that get everywhere.'}],
  [['At the dentist', 'CROWN DRILL FILLING BRACES'], ['Royalty', 'CROWN RULER THRONE PALACE'], ['On a desk', 'RULER TAPE STAPLER NOTEPAD'], ['In a toolbox', 'TAPE DRILL PLIERS SPANNER'],
    {CROWN: 'The top of your head.', DRILL: 'What soldiers do on parade.', FILLING: 'The inside of a pie.', BRACES: 'They hold your trousers up.', RULER: 'You draw straight lines with it.', THRONE: 'A very grand chair.', PALACE: 'Where Cinderella went dancing.', TAPE: 'People used to put songs on one for somebody they liked.', STAPLER: 'It goes click, and two sheets are one.', NOTEPAD: 'You jot things down on it.', PLIERS: 'They grip wire and bend it.', SPANNER: 'Somebody throws one in the works.'}]
];
mp.ties = T.map((t, n) => {
  const groups = t.slice(0, 4).map(([name, words]) => ({name, words: words.split(' ')})), clue = t[4], count = {};
  groups.forEach(g => g.words.forEach(w => { count[w] = (count[w] || 0) + 1; }));
  const tie = i => groups[i].words.find(w => groups[(i + 1) % 4].words.includes(w)), ties = [0, 1, 2, 3].map(tie);
  // Each group has two words tied to its neighbours and two of its own. Halved like this, every group is two and two.
  const half = [[ties[0], ties[2]], [ties[1], ties[3]]];
  groups.forEach(g => g.words.filter(w => !ties.includes(w)).forEach((w, i) => half[i].push(w)));
  return {n, groups, clue, count, ties, half, words: Object.keys(count)};
});
})();

;
// mp/tied.js
/* Tongue-Tied. A knot of twelve words, six for each player. Nobody sees the other's words, so you describe your own without saying
   them. Every group is two of yours and two of theirs.
   head: {phase: 'lobby' | 'play' | 'end', n: round, knot, flip: which half is whose, order: [mine first or theirs], log: [{w, ok, near, k}],
   st, from: when it started, took: ms, past: [{took, miss, st}]}
   seat: p {n, k, w: [two words]} */
(() => {
'use strict';
const mp = window.mp, {el, wait, many, cue, list} = mp, LIVES = 4, LETTERS = 'ABCDEF';

function mount(root, m, ctx) {
  const me = m.me, H = () => m.head, solo = m.local;
  let view = '', shown = -1, part = null, stop = [], alive = true;
  const other = () => m.others()[0] || null, name = () => (other() ? other().name : 'your friend'), btn = (label, fn, go) => el('button', {class: `btn${go ? ' go' : ''}`, type: 'button', onclick: fn}, label);
  const head = el('div', {class: 'mp-head'}), body = el('div', {class: 'mp-body'}), clock = el('b', {class: 'mp-clock'});
  root.append(head, body);
  const drawHead = () => head.replaceChildren(el('a', {class: 'mp-title', href: '#tongue-tied'}, 'Tongue-Tied'), H().phase === 'play' ? clock : el('span'));
  function go(v) { stop.forEach(f => f()); stop = []; part = null; view = v; body.replaceChildren(); ({lobby, play, end})[v](); drawHead(); scrollTo(0, 0); }
  function follow() {
    const h = H(), ph = h.phase || 'lobby';
    if (view === 'play' && shown === h.n && ph !== 'lobby') { part(); return; }
    if (ph !== view || shown !== h.n) { shown = h.n; go(ph); } else if (part) part();
  }
  const next = () => (H().phase ? (H().n || 0) + 1 : 0), begin = () => { const n = next(); m.once(n, () => { if (next() === n) deal(n); }); };
  function deal(n) {
    const h = H(), all = mp.shuffle(mp.ties.map(t => t.n), mp.dice(h.seed || 1)), k = all[n % all.length];
    m.setHead({phase: 'play', n, knot: k, flip: mp.rnd(2), log: [], st: '', from: Date.now(), took: 0});
  }
  function lobby() {
    body.append(el('p', {class: 'mp-lede'}, 'Two players, on a call or in the same room. Just don’t look at each other’s screen.'));
    part = mp.lobby(body, m, ctx, {min: 2, max: 2, auto: true, title: 'Get a friend in', start: begin}).draw;
  }
  // The six words a seat holds, in the order they lie in front of that player
  const handOf = (h, seat) => { const t = mp.ties[h.knot], i = ((seat === 'a' ? 0 : 1) + h.flip) % 2; return mp.shuffle(t.half[i], mp.dice((h.seed || 1) + h.n * 131 + i + 1)); };
  const foundIn = h => h.log.filter(g => g.ok).map(g => g.k), missed = h => h.log.filter(g => !g.ok).length;

  function play() {
    const h0 = H(), n = h0.n, t = mp.ties[h0.knot], them = me === 'a' ? 'b' : 'a', mineAll = handOf(h0, me), theirAll = handOf(h0, them);
    let seen = h0.log.length, moving = false;
    const st = mp.stage(body), line = el('span', {role: 'status', 'aria-live': 'polite'}), bands = el('div', {class: 'rh-board mp-bands'}), toast = el('p', {class: 'mp-callout', role: 'status', 'aria-live': 'polite'});
    st.say.append(line);
    const mine = el('div', {class: 'rh-board mp-hand'}), theirs = el('div', {class: `rh-board mp-hand mp-hidden${solo ? ' mp-clues' : ''}`});
    const pins = el('span', {class: 'rh-pins', 'aria-hidden': 'true'}, Array.from({length: LIVES}, () => el('i'))), left = el('span', {class: 'sr'});
    const submit = btn('Submit', send, true);
    st.spot.append(el('div', {class: 'rh mp-tied'}, bands, el('h2', {class: 'mp-sub'}, 'Your words'), mine, el('h2', {class: 'mp-sub'}, solo ? 'The other half, as clues' : `${name()}’s words`), theirs,
      el('div', {class: 'rh-deck'}, el('div', {class: 'rh-mist'}, el('span', {'aria-hidden': 'true'}, 'Mistakes left'), pins, left), el('div', {class: 'rh-ctrl'}, submit))));
    mp.add(st.after, toast, solo ? el('p', null, 'Each clue is for one word. Some of them mean two things, and that’s where the knots are.') : el('p', null, `Describe your words to ${name()} without saying them. No rhymes, no spelling them out.`),
      el('p', null, `Every group has two of yours and two of ${solo ? 'theirs' : name() + '’s'}. Four words are in two groups.`), solo ? null : el('p', null, 'Tap one of theirs to write down what you know about it.'));
    const notes = {};   // what this player wrote on the other's cards, kept in this tab
    try { Object.assign(notes, JSON.parse(sessionStorage.getItem(`mp-notes-${m.code}-${n}`) || '{}')); } catch (e) {}
    const picks = seat => { const p = m.seats[seat] && m.seats[seat].p, h = H(); return p && p.n === n && p.k === h.log.length ? p.w : []; };
    const live = (w, h = H()) => t.count[w] > foundIn(h).filter(k => t.groups[k].words.includes(w)).length;   // still needed for a group
    const known = (w, h = H()) => foundIn(h).some(k => t.groups[k].words.includes(w));                        // has been read out by a finished group
    function tap(seat, w) {
      if (moving || H().phase !== 'play') return;
      const now = picks(seat);
      let next;
      if (now.includes(w)) { next = now.filter(x => x !== w); cue('unpick'); }
      else if (now.length < 2) { next = [...now, w]; cue('pick', {n: next.length + (picks(seat === me ? them : me)).length}); }
      else { toast.textContent = seat === me ? 'Two of yours at a time. Tap one to put it back.' : 'Two of theirs at a time. Tap one to put it back.'; return; }
      toast.textContent = '';
      m.putAs(seat, {p: {n, k: H().log.length, w: next}});
      draw();
    }
    function write(c, i) {   // a note on one of their cards
      if (c.querySelector('input')) return;
      const box = el('input', {type: 'text', maxlength: 22, value: notes[i] || '', 'aria-label': `What you know about card ${LETTERS[i]}`, enterkeyhint: 'done', autocomplete: 'off'}), done = () => { notes[i] = box.value.trim(); try { sessionStorage.setItem(`mp-notes-${m.code}-${n}`, JSON.stringify(notes)); } catch (e) {} box.remove(); draw(); };
      c.querySelector('span').replaceChildren(box);
      box.addEventListener('blur', done);
      box.addEventListener('keydown', e => { if (e.key === 'Enter') box.blur(); });
      box.focus();
    }
    function draw() {
      if (moving) return;
      const h = H(), a = picks(me), b = picks(them), f = foundIn(h);
      bands.replaceChildren(...f.map((k, i) => band(k, i)));
      const ring = w => (f.length && known(w, h) ? el('small', {class: 'mp-again'}, 'one more group') : null);
      mine.replaceChildren(...mineAll.map((w, i) => (live(w, h) ? el('button', {class: 'rh-card', type: 'button', 'data-w': w, 'aria-pressed': String(a.includes(w)), onclick: () => tap(me, w)}, el('span', null, w), solo ? null : el('em', null, LETTERS[i]), ring(w)) : null)).filter(Boolean));
      if (theirs.querySelector('input')) { /* leave a note being written alone */ theirs.querySelectorAll('.rh-card').forEach(c => c.classList.toggle('mp-on', b.includes(c.dataset.w))); }
      else theirs.replaceChildren(...theirAll.map((w, i) => {
        if (!live(w, h)) return null;
        const open = known(w, h), on = b.includes(w);
        if (solo) return el('button', {class: `rh-card${open ? '' : ' mp-clue'}`, type: 'button', 'data-w': w, 'aria-pressed': String(on), onclick: () => tap(them, w)}, el('span', null, open ? w : t.clue[w]), ring(w));
        const c = el('button', {class: `rh-card mp-back${on ? ' mp-on' : ''}${open ? ' mp-open' : ''}`, type: 'button', 'data-w': w, 'aria-label': `${name()}’s card ${LETTERS[i]}${open ? ', ' + w : ''}${notes[i] ? ', ' + notes[i] : ''}${on ? ', picked' : ''}`, onclick: () => { if (!open) write(c, i); }}, el('span', null, open ? w : notes[i] || ''), el('em', null, LETTERS[i]), ring(w));
        return c;
      }).filter(Boolean));
      mp.fit([...mine.querySelectorAll('.rh-card')]);
      if (!solo) mp.fit([...theirs.querySelectorAll('.mp-open')]);
      [...pins.children].forEach((p, i) => { if (!p.dataset.falling) p.classList.toggle('rh-gone', i >= LIVES - missed(h)); });
      left.textContent = mp.many(LIVES - missed(h), 'mistake') + ' left';
      line.textContent = a.length === 2 && b.length === 2 ? 'Four words. Do they go together?' : solo ? 'Pick two of your words and two of the clues.' : a.length === 2 ? `Two from you. Waiting for ${name()}.` : b.length ? `${name()} has picked ${b.length === 1 ? 'one' : 'two'}. Pick two of yours to go with ${b.length === 1 ? 'it' : 'them'}.` : h.log.length || a.length ? 'Pick two words that belong together.' : `Tell ${name()} about your words. Every group is two of yours and two of theirs.`;
      submit.disabled = a.length !== 2 || b.length !== 2 || moving;
    }
    const band = (k, i, fresh) => el('div', {class: `rh-band rh-l${k + 1}${fresh ? ' rh-fresh' : ''}`}, el('b', null, t.groups[k].name), el('span', null, t.groups[k].words.join(', ')));
    function send() {
      const h = H(), w = [...picks(me), ...picks(them)];
      if (moving || h.phase !== 'play' || w.length !== 4) return;
      const c = t.groups.map(g => g.words.filter(x => w.includes(x)).length), k = c.indexOf(4), ok = k > -1 && !foundIn(h).includes(k), key = w.slice().sort().join('|');
      if (h.log.some(g => g.w.slice().sort().join('|') === key)) { toast.textContent = 'You’ve tried those four already.'; return; }
      const log = [...h.log, {w, ok, near: !ok && c.some((x, i) => x === 3 && !foundIn(h).includes(i)), k: ok ? k : -1, by: me}], f = log.filter(g => g.ok).length, miss = log.length - f, over = f >= 3 ? 'won' : miss >= LIVES ? 'lost' : '';
      m.setHead(over ? {log, st: over, phase: 'end', took: Date.now() - h.from, past: [...(h.past || []), {took: Date.now() - h.from, miss, st: over}].slice(-20)} : {log});
    }
    async function step() {
      if (moving) return;
      while (alive && view === 'play' && H().n === n && seen < H().log.length) {
        moving = true;
        const g = H().log[seen], cards = [...st.spot.querySelectorAll('.rh-card')].filter(c => g.w.includes(c.dataset.w));
        submit.disabled = true;
        line.textContent = g.by === me ? 'Your four go in.' : solo ? 'Those four go in.' : `${name()} sends those four in.`;
        cards.forEach(c => { if (c.classList.contains('mp-back')) c.classList.add('mp-on'); else c.setAttribute('aria-pressed', 'true'); });
        cards.forEach((c, i) => setTimeout(() => c.classList.add('rh-hop'), mp.calm() ? 0 : i * 90));
        await wait(680);
        if (!alive || view !== 'play') return;
        cards.forEach(c => c.classList.remove('rh-hop'));
        const F = window.Corkboard.feel;
        if (g.ok) {
          const b = band(g.k, 0, true);
          bands.append(b);
          if (F) F.land(b, st.spot.firstChild);
          cue('solve', {n: H().log.slice(0, seen + 1).filter(x => x.ok).length});
          toast.textContent = `“${t.groups[g.k].name}” it is.`;
          await wait(700);
        } else {
          cards.forEach(c => c.classList.add('rh-shake'));
          cue('wrong');
          const gone = H().log.slice(0, seen + 1).filter(x => !x.ok).length, pin = pins.children[LIVES - gone];
          if (pin && F) { pin.dataset.falling = '1'; F.drop(pin, () => { delete pin.dataset.falling; pin.classList.add('rh-gone'); }); }
          toast.textContent = g.near ? 'One away.' : 'Not quite.';
          await wait(500);
          cards.forEach(c => c.classList.remove('rh-shake'));
        }
        seen++;
      }
      moving = false;
      if (!alive || view !== 'play') return;
      if (H().n !== n || H().phase !== 'play') {
        const h = H();
        if (h.n === n && h.phase === 'end') { const f = foundIn(h); for (let k = 0; k < 4; k++) if (!f.includes(k)) { mine.replaceChildren(); theirs.replaceChildren(); await wait(500); if (!alive || view !== 'play') return; const b = band(k, 0, true); bands.append(b); cue(h.st === 'won' ? 'solve' : 'reveal', {n: 4}); } await wait(900); }
        if (alive && view === 'play') { shown = H().n; go(H().phase); }
        return;
      }
      draw();
    }
    part = step;
    const beat = () => { const h = H(); if (h.phase === 'play') clock.textContent = mp.mmss(Math.max(0, Date.now() - h.from)); }, tick = setInterval(beat, 500), re = () => draw();
    addEventListener('resize', re);
    stop.push(() => { clearInterval(tick); removeEventListener('resize', re); });
    beat();
    draw();
    step();
  }

  function end() {
    const h = H(), t = mp.ties[h.knot], st = mp.stage(body), miss = missed(h), won = h.st === 'won', past = h.past || [];
    st.say.classList.add('mp-end');
    st.say.textContent = won ? (miss ? 'Untied' : 'Untied, without a slip') : 'All tied up';
    st.spot.append(el('div', {class: 'rh-board rh'}, t.groups.map((g, i) => el('div', {class: `rh-band rh-l${i + 1}`}, el('b', null, g.name), el('span', null, g.words.map((w, j) => [j ? ', ' : '', t.ties.includes(w) ? el('u', null, w) : w]))))));
    const best = past.filter(p => p.st === 'won').map(p => p.took).sort((a, b) => a - b)[0];
    mp.add(st.after, el('p', null, won ? `It took you ${mp.mmss(h.took)}${miss ? ` and ${many(miss, 'mistake')}` : ''}.` : `You ran out of guesses after ${mp.mmss(h.took)}.`), el('p', null, `The four that tied it together were ${list(t.ties)}.`),
      el('div', {class: 'mp-row'}, btn('Another knot', () => { cue('stamp'); begin(); }, true)),
      past.length > 1 ? [el('h2', {class: 'mp-sub'}, 'So far'), el('p', null, `${past.filter(p => p.st === 'won').length} of ${past.length} untied${best ? `, the fastest in ${mp.mmss(best)}` : ''}.`)] : null);
    part = () => {};
    if (won) { cue('stamp'); const F = window.Corkboard.feel, q = st.spot.getBoundingClientRect(); if (F) F.burst(q.left + q.width / 2, Math.max(120, Math.min(innerHeight * .5, q.top + 200)), {n: 56, w: q.width * .6, h: 60}); }
  }

  const off = m.on(() => { if (alive) follow(); });
  if (solo && !H().phase) begin();
  follow();
  return {destroy() { alive = false; stop.forEach(f => f()); off(); }};
}

mp.modes.push({id: 'tongue-tied', game: 'knot', name: 'Tongue-Tied', players: '2 players, on a call', max: 2, bots: ['The other half'], solo: 'Try it on your own', carry: 'Carry on alone', 
  say: 'You each see half the words of a knot. Describe yours without saying them.',
  how: ['Twelve words make four groups of four. You get six each, and you can’t see your friend’s.',
    'Tell them about your words, but don’t say the words themselves.',
    'Every group has two of yours and two of theirs. When you’ve both picked your two, send them in.',
    'Four of the words belong to two groups each, so they’ll come up twice.',
    'On your own, you get clues in place of the other six words.'],
  gist(m, live) {
    const h = m.head, o = m.others()[0], past = h.past || [];
    if (!live) return {say: !o ? 'Nobody has joined yet' : `With ${o.name}${past.length ? `, ${past.filter(p => p.st === 'won').length} of ${past.length} untied` : ''}`};
    return h.phase === 'play' && o ? {say: h.log.length ? `${o.name} is on the knot with you (${h.log.length})` : `${o.name} is ready. You’ve each got half a knot`, turn: true} : {say: h.phase || 'lobby'};
  },
  joins: host => `${host} has half a knot. You’ve got the other half.`, mount});
})();

;
// mp/hanging.js
/* Hanging by a Thread. Take turns: each word has to join on to the one before, as one word (SUN FLOWER) or two (FLOWER BED). The
   thread burns down as you think, a little faster with every word. If it runs out, it snaps, and that's a point to the other player.
   head: {phase: 'lobby' | 'play' | 'end', n: which game, t: which thread, words: [{w, by}], turn, end, span: the clock, full: what the clock started
   with, snap: {by, could}, refused: a word the other player just said no to,
   ask: {w, by} a join we don't know, that the other player is asked about, pts: {a, b}, start: who began this thread, best: [longest thread]} */
(() => {
'use strict';
const mp = window.mp, {el, wait, cue, list} = mp, WIN = 3, FIRST = 26000, LEAST = 11000;
const spanFor = n => Math.max(LEAST, FIRST - (n - 1) * 1200);
const clean = s => s.toLowerCase().replace(/[^a-z]/g, '');
const up = s => s.toUpperCase();

function mount(root, m, ctx) {
  const L = mp.links;
  const me = m.me, H = () => m.head, solo = m.local, them = me === 'a' ? 'b' : 'a';
  let view = '', shown = '', part = null, stop = [], alive = true;
  const name = () => (m.seats[them] ? m.seats[them].name : 'Your friend'), At = s => (s === me ? 'You' : name()), btn = (label, fn, go) => el('button', {class: `btn${go ? ' go' : ''}`, type: 'button', onclick: fn}, label);
  const head = el('div', {class: 'mp-head'}), body = el('div', {class: 'mp-body'});
  root.append(head, body);
  const pts = () => ({a: 0, b: 0, ...(H().pts || {})});
  function drawHead() { const p = pts(); head.replaceChildren(el('a', {class: 'mp-title', href: '#hanging-by-a-thread'}, 'Hanging by a Thread'), el('p', {class: 'mp-score'}, el('span', null, m.mine ? m.mine.name : 'You'), el('b', null, p[me]), el('i', {'aria-hidden': 'true'}, ':'), el('b', null, p[them]), el('span', null, m.seats[them] ? m.seats[them].name : '…'))); }
  function go(v) { stop.forEach(f => f()); stop = []; part = null; view = v; body.replaceChildren(); ({lobby, play, end})[v](); scrollTo(0, 0); }
  function follow() {
    const h = H(), ph = h.phase || 'lobby', id = ph === 'play' ? `play${h.n}` : ph + h.n;
    drawHead();
    if (id !== shown) { if (view === 'play' && ph === 'end' && part) { part(); return; } shown = id; go(ph); } else if (part) part();
  }
  // ---------- the rules ----------
  const used = h => h.words.map(x => x.w), cur = h => h.words[h.words.length - 1].w, open = (w, h, plus) => L.after(w).filter(x => !used(h).includes(x) && x !== plus && x !== w);
  // What to do with a word somebody typed: {w} if it goes on, or {no: why not}, or {ask: word} if we can't tell
  function look(typed, h) {
    const c = cur(h);
    let w = clean(typed);
    if (w.length > c.length + 1 && w.startsWith(c) && !L.ok(c, w)) w = w.slice(c.length);   // typed the whole thing, BEDROOM for ROOM
    if (w.length < 2) return {no: 'Type a word that goes after it.'};
    if (!L.ok(c, w)) { const s = [w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ies$/, 'y')].find(x => x !== w && x.length > 1 && L.ok(c, x)); if (s) w = s; }
    if (used(h).includes(w)) return {no: `${up(w)} is on this thread already.`};
    if (!L.ok(c, w)) return {ask: w};
    if (open(w, h).length < 2) return {no: `${up(c)} ${up(w)} is right, but next to nothing goes after ${up(w)}. Try another.`};
    return {w};
  }
  const could = h => { const c = cur(h), good = (L.known.get(c) || []).filter(w => !used(h).includes(w) && open(w, h).length > 1), more = L.after(c).filter(w => !used(h).includes(w) && open(w, h).length > 1); return mp.shuffle(good.length ? good : more.slice(0, 12)).slice(0, 3); };
  function thread(h, start, extra) {
    const words = mp.shuffle(L.first).filter(w => (L.known.get(w) || []).length > 8), was = h.seenFirst || [], w = words.find(x => !was.includes(x)) || words[0];
    m.setHead({...extra, words: [{w, by: ''}], turn: start, start, snap: null, ask: null, refused: null, span: FIRST + 3000, full: FIRST + 3000, end: Date.now() + FIRST + 3000, seenFirst: [w, ...was].slice(0, 40)});
  }
  function add(w, by) { const h = H(), words = [...h.words, {w, by}], span = spanFor(words.length); m.setHead({words, turn: by === 'a' ? 'b' : 'a', ask: null, refused: null, span, full: span, end: Date.now() + span}); }
  function snap(by) {
    const h = H();
    if (h.snap || h.phase !== 'play') return;
    const p = pts(), to = by === 'a' ? 'b' : 'a', n = h.words.length, best = h.best && h.best.length >= n ? h.best : used(h);
    p[to]++;
    m.setHead({snap: {by, could: could(h)}, ask: null, end: 0, pts: p, best, ...(p[to] >= WIN ? {phase: 'end', won: to} : {})});
  }

  function lobby() {
    body.append(el('p', {class: 'mp-lede'}, 'Two players. You both need to be here, because the clock runs the whole time.'));
    part = mp.lobby(body, m, ctx, {min: 2, max: 2, auto: true, title: 'Get a friend in', start: () => m.once('0-0', () => { if (!H().phase) thread(H(), mp.rnd(2) ? 'a' : 'b', {phase: 'play', n: 0, t: 0, pts: {a: 0, b: 0}, best: []}); })}).draw;
  }

  function play() {
    const st = mp.stage(body), line = el('span', {role: 'status', 'aria-live': 'polite'});
    st.say.append(line);
    const now = el('div', {class: 'mp-word'}, el('span')), field = el('input', {type: 'text', maxlength: 22, autocomplete: 'off', autocapitalize: 'characters', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'go', 'aria-label': 'The next word'}), over = el('div', {class: 'mp-over'});
    const cord = el('div', {class: 'mp-cord', 'aria-hidden': 'true'}, el('i'), el('i')), said = el('p', {class: 'mp-callout', role: 'status', 'aria-live': 'polite'}), addB = el('button', {class: 'btn go', type: 'submit'}, 'Add it'), row = el('div', {class: 'mp-row'}, addB), past = el('ol', {class: 'mp-chain'});
    const form = el('form', {class: 'mp-link2', onsubmit: e => { e.preventDefault(); send(); }}, el('div', {class: 'mp-pair'}, now, el('div', {class: 'mp-next'}, field, over)), cord, row, said);
    form.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });   // you go on typing after any of its buttons
    st.spot.append(form);
    st.after.append(el('h2', {class: 'mp-sub'}, 'The thread so far'), past);
    let clock = mp.clock(), len = -1, thr = '', moving = false, freeze = 0;
    const mineNow = () => { const h = H(); return h.phase === 'play' && h.turn === me && !h.snap && !h.ask && !moving; };
    function send() {
      if (!mineNow()) return;
      const h = H(), r = look(field.value, h);
      if (r.w) { said.textContent = ''; field.value = ''; m.say({typed: 0}); cue('pick', {n: Math.min(4, h.words.length)}); add(r.w, me); return; }
      field.select();
      cue('unpick');
      now.parentNode.classList.remove('mp-nudge2'); void now.offsetWidth; now.parentNode.classList.add('mp-nudge2');
      if (r.no) { said.textContent = r.no; return; }
      said.replaceChildren(`We don’t know ${up(cur(h))} ${up(r.ask)}. `, el('button', {class: 'mp-link', type: 'button', onclick: () => {
        const x = H();
        if (!mineNow()) return;
        if (solo) { field.value = ''; said.textContent = ''; if (open(r.ask, x).length < 1) { said.textContent = `Fair enough, but we don’t know anything that goes after ${up(r.ask)}. Try another.`; return; } add(r.ask, me); return; }
        freeze = Math.max(4000, clock(`${x.n}-${x.t}-${x.words.length}-${x.end}`, x.end, x.span) || 0);
        m.setHead({ask: {w: r.ask, by: me, left: freeze}, end: 0});
      }}, solo ? 'It’s a thing, let me have it' : `Ask ${name()} if it counts`));
    }
    field.addEventListener('input', () => { if (!mineNow()) { field.value = ''; return; } m.say({typed: Math.min(14, clean(field.value).length)}); });
    const answer = yes => { const h = H(), a = h.ask; if (!a) return; if (yes) add(a.w, a.by); else m.setHead({ask: null, refused: a.w, span: a.left, end: Date.now() + a.left}); };
    function draw() {
      const h = H(), c = cur(h), mine = h.turn === me, l = m.live[them] || {}, t = Math.min(14, l.typed || 0);
      now.firstChild.textContent = up(c);
      now.style.setProperty('--n', Math.max(5, c.length));
      over.hidden = mine && !h.ask && !h.snap;
      field.tabIndex = over.hidden ? 0 : -1;
      if (h.ask) {
        over.replaceChildren(el('span', null, up(h.ask.w)));
        line.textContent = h.ask.by === me ? `Asking ${name()} about ${up(c)} ${up(h.ask.w)}.` : `Is ${up(c)} ${up(h.ask.w)} a thing?`;
        row.replaceChildren(...(h.ask.by === me ? [] : [btn('Yes, it counts', () => answer(true), true), btn('No', () => answer(false))]));
        if (h.ask.by === me) said.textContent = 'The clock has stopped.'; else said.textContent = `${name()} says it is.`;
      } else if (!h.snap) {
        over.replaceChildren(t ? el('span', {class: 'mp-typing'}, '•'.repeat(t)) : el('span', {class: 'mp-wait2'}, `${name()}’s turn`));
        line.textContent = mine ? `What goes after ${up(c)}?` : !m.here(them) ? `${name()} has left. The clock will wait.` : `${name()} needs a word to go after ${up(c)}.`;
        row.replaceChildren(addB);
        addB.disabled = !mine;
        if (mine && h.refused) { said.textContent = `${name()} says ${up(h.refused)} doesn’t count. Try another.`; }
      }
      past.replaceChildren(...h.words.map(x => el('li', null, x.by ? mp.face(x.by, m.seats[x.by] ? m.seats[x.by].name : '') : null, el('span', null, up(x.w)))));
      if (mine && !h.ask && !h.snap && document.activeElement !== field && (matchMedia('(hover:hover)').matches || !document.activeElement || document.activeElement === document.body)) field.focus({preventScroll: true});
    }
    async function joined(h) {   // the two words close up into one, and the second becomes the new end
      moving = true;
      const [x, y] = h.words.slice(-2).map(q => q.w);
      form.classList.add('mp-join');
      now.firstChild.textContent = up(x + (L.one(x, y) ? '' : ' ') + y);
      now.style.setProperty('--n', Math.max(5, (x + y).length));
      if (h.words[h.words.length - 1].by !== me) cue('pick', {n: Math.min(4, h.words.length)});
      await wait(760);
      form.classList.remove('mp-join');
      moving = false;
    }
    async function broke(h) {
      moving = true;
      const s = h.snap, c = up(cur(h));
      over.hidden = false;
      over.replaceChildren(el('span', {class: 'mp-wait2'}, 'Snapped'));
      line.textContent = s.by === me ? 'Your thread snapped.' : `${name()}’s thread snapped.`;
      said.textContent = s.could.length ? `${s.by === me ? 'You' : 'They'} could have had ${list(s.could.map(up)).replace(' and ', ' or ')} after ${c}.` : '';
      row.replaceChildren();
      cord.classList.add('mp-snapped');
      field.value = '';
      cue('wrong');
      const before = h.t, left = Date.now() + 2600;
      await wait(2600);
      moving = false;
      if (!alive || view !== 'play') return;
      if (H().phase === 'end') { shown = 'end' + H().n; go('end'); return; }
      if (H().t !== before) { step(); return; }
      row.replaceChildren(btn('Next thread', next, true));
      if (h.snap.by !== me && !solo) said.textContent += ` ${name()} starts the next one.`;
    }
    const next = () => { const h = H(); if (!h.snap || h.phase !== 'play') return; cue('stamp'); m.once(`${h.n}-${h.t + 1}`, () => { const x = H(); if (x.snap && x.phase === 'play' && x.n === h.n && x.t === h.t) thread(x, x.snap.by, {t: x.t + 1}); }); };
    async function step() {
      if (moving) return;
      const h = H(), id = `${h.n}-${h.t}`;
      if (id !== thr) { thr = id; len = h.words.length; cord.classList.remove('mp-snapped'); said.textContent = ''; }
      else if (h.words.length > len) { len = h.words.length; await joined(h); if (!alive || view !== 'play') return; said.textContent = ''; }
      if (H().snap) { if (!cord.classList.contains('mp-snapped')) await broke(H()); return; }
      if (H().phase !== 'play') return;
      draw();
    }
    part = step;
    stop.push(m.hear(seat => { if (seat === them && !moving && H().phase === 'play' && !H().snap && !H().ask && H().turn === them) { const t = Math.min(14, (m.live[them] || {}).typed || 0); over.replaceChildren(t ? el('span', {class: 'mp-typing'}, '•'.repeat(t)) : el('span', {class: 'mp-wait2'}, `${name()}’s turn`)); } }));
    // The clock. Whoever's turn it is runs out on their own device; the other one only steps in if that didn't happen.
    // If they close the page in the middle of their turn, the other one's page keeps the clock where it was and starts it again when
    // they're back. When both have been away, whoever's turn it is gets a new one.
    let away = null, late = 0, back = 0, ran = '';   // ran: the turn whose clock this page has seen running
    const tick = setInterval(() => {
      const h = H(), full = h.full || h.span;
      if (h.phase !== 'play' || h.snap || !h.end) { away = null; late = 0; if (h.ask) cord.style.setProperty('--left', Math.min(1, h.ask.left / full)); return; }
      if (back) { if (h.end !== back.end) back = 0; else { if (Date.now() - back.at > 2500) { const span = Math.max(LEAST, full); back = 0; m.setHead({span, full: span, end: Date.now() + span}); } return; } }
      const id = `${h.n}-${h.t}-${h.words.length}-${h.end}`;
      if (h.turn !== me && !m.here(them)) { if (!away || away.id !== id) away = {id, left: ran === id || h.end > Date.now() ? Math.max(4000, clock(id, h.end, h.span)) : Math.max(LEAST, full)}; return; }
      if (away) { const was = away; away = null; if (was.id === id && h.turn !== me) { m.setHead({span: was.left, end: Date.now() + was.left}); return; } }
      const ms = clock(id, h.end, h.span);
      ran = id;
      cord.style.setProperty('--left', Math.max(0, Math.min(1, ms / full)).toFixed(3));
      cord.classList.toggle('mp-low', ms < 5000);
      late = ms > 0 ? 0 : late || Date.now();
      if (late && h.turn === me) snap(me);
      else if (late && !solo && Date.now() - late > (m.near(them) ? 4000 : 9000)) snap(h.turn);   // a word from somebody who isn't on the live channel takes longer to get here
    }, 100);
    stop.push(() => { clearInterval(tick); m.say({typed: 0}); });
    { const h = H(); thr = `${h.n}-${h.t}`; len = h.words.length; if (h.turn === me && h.end && Date.now() > h.end && !h.snap) back = {end: h.end, at: solo ? 0 : Date.now()}; }
    draw();
    step();
  }

  function end() {
    const h = H(), won = h.won === me, st = mp.stage(body), best = h.best || [], p = pts();
    st.say.classList.add('mp-end');
    st.say.textContent = won ? `You win, ${p[me]} to ${p[them]}` : `${name()} wins, ${p[them]} to ${p[me]}`;
    st.spot.append(el('h2', {class: 'mp-sub'}, 'Your longest thread together'), el('ol', {class: 'mp-chain mp-chain-big'}, best.map(w => el('li', null, el('span', null, up(w))))));
    mp.add(st.after, h.snap && h.snap.could.length ? el('p', null, `The last one snapped at ${up(cur(h))}. ${list(h.snap.could.map(up)).replace(' and ', ' or ')} would have done.`) : null, el('div', {class: 'mp-row'}, btn('Play again', () => { cue('stamp'); m.once(`${h.n + 1}-0`, () => { if (H().phase === 'end' && H().n === h.n) thread(H(), h.won === 'a' ? 'b' : 'a', {phase: 'play', n: h.n + 1, t: 0, pts: {a: 0, b: 0}, best: [], won: null}); }); }, true)));
    part = () => {};
    if (won) { cue('stamp'); const F = window.Corkboard.feel, q = st.spot.getBoundingClientRect(); if (F) F.burst(q.left + q.width / 2, Math.max(120, Math.min(innerHeight * .5, q.top + 160)), {n: 56, w: q.width * .6, h: 60}); } else cue('reveal');
  }

  // ---------- the computer ----------
  let busy = '';
  async function bot() {
    const h = H(), id = `${h.n}-${h.t}-${h.words ? h.words.length : 0}`, nap = ms => new Promise(r => setTimeout(r, ms * (window.MP_FAST || 1)));
    if (h.phase !== 'play' || h.snap || h.turn !== them || busy === id) return;
    busy = id;
    const on = () => alive && `${H().n}-${H().t}-${H().words.length}` === id && !H().snap && H().phase === 'play', c = cur(h);
    const type = async w => { for (let i = 1; i <= w.length; i++) { if (!on()) return; m.sayAs(them, {typed: i}); await nap(90 + mp.rnd(130)); } };
    const back = async w => { for (let i = w.length; i >= 0; i--) { if (!on()) return; m.sayAs(them, {typed: i}); await nap(60); } };
    // It knows a lot of joins, but doesn't always think of them in time.
    const can = (list, chance) => list.filter(w => !used(h).includes(w) && open(w, h).length > 1 && Math.random() < chance), long = h.words.length;
    const hits = [...can(L.known.get(c) || [], .3).map(w => ({w, k: 1})), ...can(L.more.get(c) || [], .035).map(w => ({w, k: 0}))];
    const next = w => (L.known.get(w) || []).filter(x => !used(h).includes(x)).length;
    // At first it leaves you something easy; the longer the thread, the meaner it gets.
    hits.sort((x, y) => (y.k - x.k) || (long < 6 ? next(y.w) - next(x.w) : next(x.w) - next(y.w)) + (Math.random() - .5) * 8);
    await nap(1500 + mp.rnd(Math.min(6500, h.span * .35)));
    if (!on()) return;
    if (hits.length) { if (Math.random() < .18) { const f = 'x'.repeat(2 + mp.rnd(3)); await type(f); await nap(500); await back(f); await nap(600); } const w = hits[0].w; await type(w); await nap(350); if (on()) { m.sayAs(them, {typed: 0}); add(w, them); } return; }
    for (let t = 0; t < 2 && on(); t++) { const f = 'x'.repeat(2 + mp.rnd(4)); await type(f); await nap(700 + mp.rnd(900)); await back(f); await nap(900 + mp.rnd(1500)); }
    if (on()) { m.sayAs(them, {typed: 0}); snap(them); }
  }

  const off = m.on(() => { if (!alive) return; follow(); if (solo) bot(); });
  if (solo && !H().phase) thread(H(), 'a', {phase: 'play', n: 0, t: 0, pts: {a: 0, b: 0}, best: []});
  follow();
  if (solo) bot();
  return {destroy() { alive = false; stop.forEach(f => f()); off(); }};
}

mp.modes.push({id: 'hanging-by-a-thread', game: 'thread-the-needle', needs: 'mp/links.js', name: 'Hanging by a Thread', players: '2 players', max: 2, bots: ['Corkboard'],
  say: 'Take turns adding a word. Run out of thread and it snaps.',
  how: ['SUN, FLOWER, BED, ROOM. Each word joins on to the one before, as one word or as two.',
    'You take turns, and the thread burns down while you think. It goes a little faster with every word.',
    'If your thread runs out, it snaps, and that’s a point to the other player. First to three wins.',
    'If we don’t know a join you’re sure about, your friend decides whether it counts.'],
  gist(m, live) {
    const h = m.head, o = m.others()[0], p = h.pts || {}, a = p[m.me] || 0, b = o ? p[o.id] || 0 : 0;
    if (!live) return {say: !o ? 'Nobody has joined yet' : h.phase ? (a === b ? `You and ${o.name} are level, ${a} each` : a > b ? `You’re ahead of ${o.name}, ${a} to ${b}` : `${o.name} is ahead, ${b} to ${a}`) : `With ${o.name}`};
    return h.phase === 'play' && h.turn === m.me && !h.snap ? {say: `Your turn, after ${up(h.words[h.words.length - 1].w)}`, turn: true} : {say: `${h.phase || 'lobby'} ${h.turn}`};
  },
  joins: host => `${host} has the other end of the thread.`, mount});
})();

;
// mp/stitches.js
/* Stitch-Up: groups of four words with an order. A board is made of six to eight of them that don't get in each other's way: no two of
   the same kind, and none of the pairs in NOT, where a word from one could pass for the other. */
(() => {
'use strict';
const mp = window.mp = window.mp || {};
const S = `
space: Planets, out from the Sun: MERCURY MARS JUPITER URANUS
calendar: Days, from Monday: TUESDAY THURSDAY FRIDAY SUNDAY
calendar: Months, in order: JANUARY MAY JULY NOVEMBER
animal: Animals, smallest first: FLEA HAMSTER GOAT RHINO
animal: Animals, slowest first: SNAIL TORTOISE HORSE CHEETAH
animal: Fewest legs first: WORM PENGUIN ZEBRA SPIDER
animal: Birds, smallest first: ROBIN CROW SWAN EMU
life: Growing up, youngest first: INFANT SCHOOLBOY STUDENT PENSIONER
life: Falling in love, in order: DATE PROPOSAL WEDDING HONEYMOON
shape: Fewest sides first: CIRCLE TRIANGLE SQUARE HEXAGON
medal: How you did in the race, worst first: LAST BRONZE SILVER GOLD
time: Stretches of time, shortest first: SECOND HOUR WEEK DECADE
time: Through the day: SUNRISE NOON SUNSET MIDNIGHT
number: Numbers, lowest first: SEVEN TWELVE TWENTY FIFTY
number: How many times, fewest first: SINGLE DOUBLE TRIPLE QUADRUPLE
colour: The rainbow, from the top: ORANGE YELLOW BLUE INDIGO
body: Your face, top to bottom: FOREHEAD NOSE MOUTH CHIN
body: Fingers, from the thumb: THUMB INDEX MIDDLE PINKIE
clothes: What you’re wearing, top to bottom: HAT SCARF BELT SHOES
house: In a house, bottom to top: CELLAR KITCHEN BEDROOM ATTIC
high: Lowest to highest: SEABED BEACH HILLTOP CLOUD
steps: Making a cup of tea: BOIL POUR STIR SIP
steps: Washing your hair: WET LATHER RINSE BRUSH
steps: Sending a letter: WRITE SEAL STAMP POST
steps: Getting dinner on: SHOP CHOP FRY EAT
steps: Bedtime for the kids: BATH PYJAMAS STORY SLEEP
steps: When a crime goes wrong: ROBBERY ARREST TRIAL PRISON
steps: Writing a book: IDEA DRAFT EDIT PRINT
steps: Taking the train: TICKET PLATFORM JOURNEY ARRIVAL
burn: Making toast, and forgetting about it: BREAD TOAST CHARCOAL ASH
snow: The life of a snowman: SNOWFLAKE SNOWMAN SLUSH PUDDLE
meal: A big dinner: STARTER MAIN PUDDING COFFEE
plant: A flower, from the bottom up: ROOTS STEM LEAF PETAL
weather: How hot it is, coldest first: ICY CHILLY WARM SCORCHING
weather: Wind, gentlest first: PUFF BREEZE GALE TORNADO
voice: Quietest first: MURMUR CHATTER YELL ROAR
wheels: Fewest wheels first: UNICYCLE MOTORBIKE TRICYCLE LORRY
wordplay: One more letter each time: AT EAT HEAT WHEAT
wordplay: Change one letter at a time: CAT COT DOT DOG
wordplay: Rhyme with two, three, four and five: SHOE KNEE DOOR DIVE
wordplay: The vowel moves on, from A to O: TALL TELL TILL TOLL
wordplay: Sound like do, re, mi and fa: DOUGH RAY ME FAR
heavy: Lightest first: FEATHER PENCIL BRICK PIANO
soft: Softest first: BUTTER WOOD STEEL DIAMOND
place: Countries, smallest first: MONACO BELGIUM FRANCE CANADA
place: Countries, A to Z: ALBANIA ICELAND PERU ZAMBIA
place: Cities, north to south: OSLO PARIS ROME CAIRO
place: Cities, where the sun comes up first: TOKYO DELHI LONDON CHICAGO
boat: Boats, smallest first: KAYAK SPEEDBOAT TRAWLER LINER
size: Smallest to biggest: TINY SMALL LARGE ENORMOUS
often: Least often first: NEVER RARELY OFTEN ALWAYS
likely: Least likely first: IMPOSSIBLE UNLIKELY LIKELY CERTAIN
steak: How a steak is done: RAW RARE MEDIUM BURNT
some: Fewest first: NONE SOME MOST ALL
write: Smallest piece of writing first: LETTER WORD SENTENCE CHAPTER
rank: Nobles, lowest first: BARON EARL DUKE PRINCE
history: British history, earliest first: ROMANS VIKINGS TUDORS VICTORIANS
history: Invented earliest first: WHEEL TELESCOPE AEROPLANE INTERNET
history: Music, oldest first: JAZZ ROCK DISCO TECHNO
history: Ways to get in touch, oldest first: TELEGRAM PHONE EMAIL TEXT
made: From the field to your back: SHEEP WOOL YARN JUMPER
made: From the field to the bakery: SEED WHEAT FLOUR LOAF
leak: How bad the leak is: DRIP TRICKLE GUSH FLOOD
road: Narrowest first: PATH LANE ROAD MOTORWAY
money: Least money first: PENNY FIVER TENNER GRAND
sport: By the size of the ball, smallest first: GOLF TENNIS FOOTBALL BASKETBALL
alphabet: Greek letters, first to last: BETA GAMMA KAPPA OMEGA
fruit: Fruit, smallest first: GRAPE PLUM MANGO MELON
fruit: Fruit, from A to D: APPLE BANANA CHERRY DAMSON
name: Girls’ names, A to Z: ALICE HARRIET NANCY ZOE
mood: Saddest first: MISERABLE SAD HAPPY OVERJOYED
clean: Cleanest first: SPOTLESS CLEAN GRUBBY FILTHY
hungry: Least hungry first: STUFFED PECKISH HUNGRY STARVING
hair: Shortest hair first: BALD CREWCUT BOB PONYTAIL
holds: Holds the least first: THIMBLE MUG JUG BUCKET
hole: Holes, smallest first: KEYHOLE BURROW TUNNEL CANYON
exam: Exam results, worst first: FAIL PASS MERIT DISTINCTION
`.trim().split('\n').map((l, n) => { const [, kind, name, words] = l.match(/^(\w+): (.+): ([A-Z ]+)$/); return {n, kind, name, words: words.split(' ')}; });
// Words here could be argued into the other group, so these never share a board.
const NOT = [['TUESDAY', 'SECOND'], ['TUESDAY', 'SUNRISE'], ['SECOND', 'SUNRISE'], ['SEVEN', 'SINGLE'], ['BEACH', 'BURROW'], ['BEACH', 'PATH'], ['BEACH', 'SUNRISE'], ['BEACH', 'SNOWFLAKE'],
  ['CAT', 'FLEA'], ['CAT', 'SNAIL'], ['CAT', 'WORM'], ['CAT', 'ROBIN'], ['SHEEP', 'FLEA'], ['SHEEP', 'SNAIL'], ['SHEEP', 'WORM'], ['SHEEP', 'ROBIN'], ['TALL', 'TINY'], ['TILL', 'SHOP'],
  ['BRONZE', 'STEEL'], ['BRONZE', 'ROMANS'], ['BRONZE', 'FAIL'], ['BRONZE', 'PENNY'], ['WRITE', 'LETTER'], ['WRITE', 'DRAFT'], ['DRAFT', 'LETTER'], ['PRINT', 'EMAIL'], ['STAMP', 'EMAIL'], ['LETTER', 'EMAIL'], ['LETTER', 'BETA'], ['WORD', 'BETA'], ['BOIL', 'WHEAT'], ['BOIL', 'SHOP'], ['BOIL', 'BREAD'], ['BOIL', 'MUG'],
  ['BOIL', 'STARTER'], ['SHOP', 'STARTER'], ['SHOP', 'BREAD'], ['FRY', 'RAW'], ['EAT', 'PECKISH'], ['LOAF', 'BREAD'], ['LOAF', 'DOUGH'], ['BREAD', 'DOUGH'], ['BUTTER', 'BREAD'], ['BUTTER', 'LOAF'], ['BUTTER', 'STARTER'], ['BUTTER', 'GRAPE'], ['STARTER', 'GRAPE'], ['STARTER', 'APPLE'], ['STARTER', 'BREAD'], ['STARTER', 'LOAF'], ['BURNT', 'TOAST'],   ['BURNT', 'SCORCHING'], ['ORANGE', 'GRAPE'], ['ORANGE', 'APPLE'], ['ROBIN', 'ALICE'], ['PENNY', 'ALICE'], ['BOB', 'ALICE'], ['DATE', 'APPLE'], ['DATE', 'GRAPE'], ['DATE', 'TUESDAY'], ['DATE', 'TICKET'], ['FOREHEAD', 'THUMB'], ['FOREHEAD', 'BALD'], ['KNEE', 'FOREHEAD'], ['KNEE', 'THUMB'], ['SHOE', 'HAT'], ['DOOR', 'CELLAR'],
  ['JUMPER', 'HAT'], ['UNICYCLE', 'KAYAK'], ['UNICYCLE', 'WHEEL'], ['KAYAK', 'WHEEL'], ['FEATHER', 'ROBIN'], ['PENCIL', 'WRITE'], ['PENCIL', 'LETTER'], ['PENCIL', 'DRAFT'], ['ICY', 'SNOWFLAKE'], ['PUFF', 'SNOWFLAKE'], ['WET', 'SPOTLESS'], ['WET', 'BATH'], ['WET', 'DRIP'], ['BATH', 'BUCKET'], ['DRIP', 'SNOWFLAKE'], ['DRIP', 'POUR'], ['DRIP', 'BUCKET'],
  ['LAST', 'NEVER'], ['MOST', 'TINY'], ['MOST', 'LAST'], ['PATH', 'BURROW'], ['PATH', 'UNICYCLE'], ['STORY', 'LETTER'], ['STORY', 'DRAFT'], ['SEED', 'STEM'], ['WOOD', 'BRICK'], ['STEEL', 'BRICK'], ['ROCK', 'STEEL'], ['ROCK', 'BRICK'], ['JAZZ', 'PIANO'], ['FAIL', 'SCHOOLBOY'], ['HAPPY', 'HUNGRY'], ['MERCURY', 'BRONZE'], ['MERCURY', 'STEEL'], ['SUNRISE', 'STEM'], ['LATHER', 'YARN'], ['PASS', 'TICKET'], ['PATH', 'TICKET'], ['GOLF', 'BRONZE'], ['TWENTY', 'FIVER'], ['SEVEN', 'PENNY'], ['CLOUD', 'BREEZE'], ['CLOUD', 'SNOWFLAKE'], ['CLOUD', 'ICY']];
const by = w => S.find(g => g.words.includes(w)), bad = new Set(NOT.map(p => p.map(w => by(w).n).sort((a, b) => a - b).join('-')));
const fit = (a, b) => a.kind !== b.kind && !a.words.some(w => b.words.includes(w)) && !bad.has([a.n, b.n].sort((x, y) => x - y).join('-'));
mp.stitches = {all: S, fit,
  // A board of so many groups, leaving out the ones just played where possible
  deal(count, recent = []) {
    for (let t = 0; t < 400; t++) {
      const got = [];
      for (const g of [...mp.shuffle(S.filter(x => !recent.includes(x.n))), ...mp.shuffle(S.filter(x => recent.includes(x.n)))]) { if (got.every(x => fit(x, g))) got.push(g); if (got.length === count) return got.map(x => x.n); }
    }
    return mp.shuffle(S).slice(0, count).map(x => x.n);
  },
  right: (g, picks) => picks.every((w, i) => w === g.words[i]) || picks.every((w, i) => w === g.words[3 - i])};
})();

;
// mp/race.js
/* Stitch-Up. Everybody looks at the same board of ordered groups and races to pick four words in the right order. The first to get a
   group keeps it, and it's gone for the rest.
   head: {phase: 'lobby' | 'play' | 'end', n: which board, set: [groups], order: [words], at: when it starts, hints: [groups named out loud]}
   claims "n-group": {by: seat} */
(() => {
'use strict';
const mp = window.mp, {el, wait, cue, many, list} = mp, T = mp.stitches, G = n => T.all[n], NAMES = ['Dot', 'Moss', 'Rex', 'Juno', 'Otto', 'Fern', 'Pip'];
const READY = 4200, QUIET = 40000, SLIP = 3000, WRONG = 5000;

function mount(root, m, ctx) {
  const me = m.me, H = () => m.head, nap = ms => new Promise(r => setTimeout(r, ms * (window.MP_FAST || 1)));
  let view = '', shown = '', part = null, stop = [], alive = true;
  const nameOf = s => (m.seats[s] ? m.seats[s].name : 'Someone'), At = s => (s === me ? 'You' : nameOf(s)), isBot = s => !!(m.seats[s] && m.seats[s].bot), btn = (label, fn, go) => el('button', {class: `btn${go ? ' go' : ''}`, type: 'button', onclick: fn}, label);
  const head = el('div', {class: 'mp-head'}), body = el('div', {class: 'mp-body'});
  root.append(head, body);
  m.race();
  const id = (k, n = H().n) => `${n}-${k}`, owner = (k, n) => (m.claims[id(k, n)] || {}).by || '', got = (s, n = H().n, set = H().set) => (set || []).filter(k => owner(k, n) === s).length;
  const total = s => Object.entries(m.claims).filter(([i, c]) => c.by === s && +i.split('-')[0] <= H().n && +i.split('-')[0] >= (H().since || 0)).length;
  const words = k => { const w = G(k).words; return w.map((x, i) => [i ? el('i', {class: 'mp-dash', 'aria-hidden': 'true'}) : null, x, i < 3 ? el('span', {class: 'sr'}, ', ') : null]); };
  function drawHead() { head.replaceChildren(el('a', {class: 'mp-title', href: '#stitch-up'}, 'Stitch-Up'), H().phase && H().phase !== 'lobby' ? el('p', {class: 'mp-score'}, el('span', null, `Board ${H().n - (H().since || 0) + 1}`)) : el('span')); }
  function go(v) { stop.forEach(f => f()); stop = []; part = null; view = v; body.replaceChildren(); ({lobby, play, end})[v](); drawHead(); scrollTo(0, 0); }
  function follow() {
    const h = H(), ph = h.phase || 'lobby', i = ph + h.n;
    if (i !== shown) { if (view === 'play' && ph === 'end' && shown === 'play' + h.n) { shown = i; const v = view; wait(1500).then(() => { if (alive && view === v && H().phase === 'end') go('end'); }); if (part) part(); return; } shown = i; go(ph); } else if (part) part();
  }
  const next = () => (H().phase ? (H().n || 0) + 1 : 0), begin = seats => { const n = next(); m.once(n, () => { if (next() === n) deal(seats, n); }); };
  function deal(seats, n) {
    const h = H(), count = seats.length <= 3 ? 6 : seats.length <= 5 ? 7 : 8, set = T.deal(count, h.recent || []), fresh = !h.phase || h.phase === 'lobby';
    let order;
    do order = mp.shuffle(set.flatMap(k => G(k).words)); while (set.some(k => G(k).words.every((w, i) => order.indexOf(w) === order.indexOf(G(k).words[0]) + i)));
    m.setHead({phase: 'play', n, set, order, hints: [], since: fresh ? n : h.since || 0, span: READY, at: Date.now() + READY, recent: [...set, ...(h.recent || [])].slice(0, 40)});
  }
  function lobby() {
    body.append(el('p', {class: 'mp-lede'}, 'Two to eight players, all at the same time.'));
    part = mp.lobby(body, m, ctx, {min: 2, max: 8, bots: NAMES, late: 'You can start, and they can join in when they’re back.', start: begin}).draw;
  }

  function play() {
    const h0 = H(), n = h0.n, st = mp.stage(body), line = el('span', {role: 'status', 'aria-live': 'polite'});
    st.say.parentNode.classList.add('mp-wide');
    st.say.append(line);
    const board = el('div', {class: 'rh-board mp-race', '--cols': h0.order.length / 4}), veil = el('div', {class: 'mp-count', 'aria-hidden': 'true'}), said = el('p', {class: 'mp-callout', role: 'status', 'aria-live': 'polite'}), row = el('div', {class: 'mp-row'}), who = el('ul', {class: 'mp-people mp-racers'}), done = el('div', {class: 'mp-taken'});
    st.spot.append(el('div', {class: 'rh mp-racebox'}, board, veil), said, row);
    st.after.append(who, done);
    const home = {}, ready = mp.clock();
    h0.set.forEach(k => G(k).words.forEach(w => { home[w] = k; }));
    const clear = btn('Clear', () => { set([]); cue('clear'); });
    row.append(clear);
    let picks = [], locked = 0, busy = false, started = false, last = Date.now(), timer = 0, seen = new Set(h0.set.filter(k => owner(k)));
    const tiles = {};
    board.append(...h0.order.map(w => (tiles[w] = el('button', {class: 'rh-card', type: 'button', 'data-w': w, 'aria-pressed': 'false', onclick: () => tap(w)}, el('span', null, w), el('em', {'aria-hidden': 'true'})))));
    const left = () => h0.set.filter(k => !owner(k));
    function set(p) { picks = p; paint(); m.say({picked: p.length}); }
    function paint() {
      const off = !started || locked > Date.now();
      Object.entries(tiles).forEach(([w, c]) => {
        const i = picks.indexOf(w), o = owner(home[w]);
        c.setAttribute('aria-pressed', String(i > -1));
        c.lastElementChild.textContent = i > -1 ? i + 1 : '';
        c.disabled = off || !!o;
        c.setAttribute('aria-label', o ? `${w}, taken` : i > -1 ? `${w}, number ${i + 1}` : w);
      });
      clear.disabled = !picks.length || off;
      board.classList.toggle('mp-locked', started && locked > Date.now());
    }
    function tap(w) {
      if (!started || busy || locked > Date.now() || owner(home[w])) return;
      if (picks.includes(w)) { cue('unpick'); set(picks.filter(x => x !== w)); return; }
      cue('pick', {n: picks.length + 1});
      set([...picks, w]);
      if (picks.length === 4) check();
    }
    function lock(ms, why) {
      locked = Date.now() + ms;
      const beat = () => { const s = Math.ceil((locked - Date.now()) / 1000); if (!alive || view !== 'play') return; if (s > 0) { said.textContent = `${why} You’re tangled up for ${many(s, 'second')}.`; timer = setTimeout(beat, 200); } else { said.textContent = ''; paint(); } };
      beat();
      paint();
    }
    async function check() {
      const p = picks.slice(), c = {};
      p.forEach(w => { c[home[w]] = (c[home[w]] || 0) + 1; });
      const [k, most] = Object.entries(c).sort((x, y) => y[1] - x[1])[0];
      if (most === 4 && T.right(G(+k), p)) {
        busy = true;
        const ok = await m.claim(id(+k, n), me, {});
        if (!alive || view !== 'play') return;
        busy = false;
        set([]);
        if (ok) { cue('solve', {n: Math.min(4, got(me))}); said.textContent = `“${G(+k).name}” is yours.`; }
        else said.textContent = `Too slow. ${nameOf(owner(+k, n)) || 'Somebody'} got there first.`;
        return;
      }
      cue('wrong');
      p.forEach(w => { const t = tiles[w]; t.classList.add('rh-shake'); setTimeout(() => t.classList.remove('rh-shake'), 420); });
      set([]);
      if (most === 4) lock(SLIP, 'The right four, in the wrong order.'); else lock(WRONG, most === 3 ? 'One of those is from another group.' : 'Those four don’t go together.');
    }
    function draw() {
      const h = H();
      if (h.n !== n) return;
      h0.set.forEach(k => {
        const o = owner(k);
        if (!o || seen.has(k)) return;
        seen.add(k);
        last = Date.now();
        const lost = picks.filter(w => home[w] === k).length;
        G(k).words.forEach((w, i) => { const t = tiles[w]; t.classList.add('mp-claimed', `mp-c-${o}`); t.style.setProperty('--i', i); });
        if (o !== me) { if (lost) { set(picks.filter(w => home[w] !== k)); said.textContent = `Stitched up. ${nameOf(o)} took “${G(k).name}”.`; cue('unpick'); } else if (locked < Date.now()) said.textContent = `${nameOf(o)} took “${G(k).name}”.`; }
      });
      h0.set.filter(k => owner(k)).forEach(k => G(k).words.forEach(w => { const t = tiles[w]; if (!t.classList.contains('mp-claimed')) t.classList.add('mp-claimed', 'mp-old', `mp-c-${owner(k)}`); }));
      const rest = left().length, hint = (h.hints || []).filter(k => !owner(k))[0];
      line.textContent = !started ? 'Get ready.' : !rest ? 'That’s all of them.' : hint != null ? `Look for “${G(hint).name}”.` : rest === 1 ? 'One group left. What’s the order?' : `Pick four in order. ${many(rest, 'group')} left.`;
      const seats = Object.keys(m.seats).sort((a, b) => got(b) - got(a) || (a < b ? -1 : 1));
      who.replaceChildren(...seats.map(s => el('li', null, mp.face(s, nameOf(s)), el('span', null, At(s)), el('span', {class: 'mp-pips', 'aria-hidden': 'true'}, [1, 2, 3, 4].map(i => el('i', {class: i <= (s === me ? picks.length : (m.live[s] || {}).picked || 0) ? 'on' : ''}))), el('b', null, got(s)))));
      done.replaceChildren(...h0.set.filter(k => owner(k)).sort((a, b) => (m.claims[id(b)].at || 0) - (m.claims[id(a)].at || 0)).map(k => el('div', {class: 'mp-got'}, mp.face(owner(k), nameOf(owner(k))), el('p', null, el('b', null, G(k).name), el('span', null, words(k))))));
      paint();
    }
    part = draw;
    stop.push(m.hear(() => { if (view === 'play') draw(); }));
    const tick = setInterval(() => {
      const h = H();
      if (!started) {
        const ms = ready(`${n}`, h.at, h.span);
        veil.textContent = ms > 0 ? Math.min(3, Math.ceil(ms / 1000)) : '';
        if (ms <= 0 || h.phase === 'end') { started = true; veil.remove(); board.classList.remove('mp-hide'); mp.fit(Object.values(tiles)); last = Date.now(); cue('stamp'); draw(); }
        return;
      }
      if (h.phase !== 'play' || h.n !== n) return;
      if (locked && locked < Date.now()) { locked = 0; paint(); }
      // The shared chores: name a group if nobody has found one for a while, and finish when they're all gone.
      const late = m.rank() * 2500;
      if (!left().length) { if (Date.now() - last > 300 + late) m.setHead({phase: 'end'}); return; }
      if (Date.now() - last > QUIET + late && left().length > 1) { const k = left().find(x => !(h.hints || []).includes(x)); last = Date.now(); if (k != null) m.setHead({hints: [k, ...(h.hints || [])]}); }
    }, 120);
    const re = () => mp.fit(Object.values(tiles));
    addEventListener('resize', re);
    stop.push(() => { clearInterval(tick); clearTimeout(timer); removeEventListener('resize', re); m.say({picked: 0}); });
    if (Date.now() < h0.at + 400 && !h0.set.some(k => owner(k))) board.classList.add('mp-hide'); else { started = true; veil.remove(); }
    mp.fit(Object.values(tiles));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (alive && view === 'play') re(); });
    draw();
  }

  function end() {
    const h = H(), seats = Object.keys(m.seats).sort((a, b) => got(b) - got(a) || (a < b ? -1 : 1)), top = got(seats[0]), best = seats.filter(s => got(s) === top), won = best.includes(me), st = mp.stage(body);
    st.say.classList.add('mp-end');
    st.say.textContent = best.length > 1 ? (won ? `You tied with ${list(best.filter(s => s !== me).map(nameOf))}` : `${list(best.map(nameOf))} tied`) : won ? 'You win this one' : `${nameOf(best[0])} wins this one`;
    st.spot.append(el('div', {class: 'mp-taken mp-taken-big'}, h.set.slice().sort((a, b) => ((m.claims[id(a)] || {}).at || 0) - ((m.claims[id(b)] || {}).at || 0)).map(k => el('div', {class: 'mp-got'}, mp.face(owner(k), nameOf(owner(k)), true), el('p', null, el('b', null, G(k).name), el('span', null, words(k)))))));
    const row = el('div', {class: 'mp-row'}), sums = seats.map(s => ({s, now: got(s), all: total(s)})).sort((a, b) => b.all - a.all);
    st.after.append(row, el('h2', {class: 'mp-sub'}, h.n > (h.since || 0) ? 'Groups so far' : 'Groups'), el('ul', {class: 'mp-people mp-racers'}, sums.map(x => el('li', null, mp.face(x.s, nameOf(x.s)), el('span', null, At(x.s)), h.n > (h.since || 0) ? el('small', null, `${x.now} on this board`) : null, el('b', null, x.all)))));
    part = () => { const now = Object.keys(m.seats).sort().filter(s => isBot(s) || s === me || m.here(s)); row.replaceChildren(btn('Another board', () => { cue('stamp'); begin(now); }, true), m.local ? '' : btn('Change who’s playing', () => m.setHead({phase: 'lobby'}))); row.firstChild.disabled = now.length < 2; };
    part();
    if (won) { cue('stamp'); const F = window.Corkboard.feel, q = st.spot.getBoundingClientRect(); if (F) F.burst(q.left + q.width / 2, Math.max(120, Math.min(innerHeight * .5, q.top + 200)), {n: 56, w: q.width * .6, h: 60}); } else cue('reveal');
  }

  // ---------- computer players ----------
  let doing = '';
  const pace = {};
  async function bots() {
    const h = H(), key = `${h.phase}${h.n}`;
    if (h.phase !== 'play' || m.rank() !== 0 || key === doing) return;
    doing = key;
    const on = () => alive && `${H().phase}${H().n}` === key, rest = () => h.set.filter(k => !owner(k, h.n));
    await nap(Math.max(0, h.at - Date.now()) + 300);
    Object.keys(m.seats).filter(isBot).forEach(async s => {
      const base = pace[s] = pace[s] || 21000 + mp.rnd(17000);
      while (on() && rest().length) {
        await nap(base * (.3 + .7 * rest().length / h.set.length) * (.55 + Math.random() * .9));
        if (!on() || !rest().length) break;
        const k = mp.shuffle(rest())[0];
        for (let i = 1; i <= 4; i++) { if (!on() || owner(k, h.n)) break; m.sayAs(s, {picked: i}); if (!m.local) m.putAs(s, {picked: i}); await nap(600 + mp.rnd(700)); }
        if (on() && !owner(k, h.n)) { if (Math.random() < .12) await nap(WRONG); else await m.claim(id(k, h.n), s, {}); }
        m.sayAs(s, {picked: 0});
      }
    });
  }

  const off = m.on(() => { if (!alive) return; follow(); bots(); });
  if (m.local && !H().phase) begin(Object.keys(m.seats).sort());
  follow();
  bots();
  return {destroy() { alive = false; stop.forEach(f => f()); off(); }};
}

mp.modes.push({id: 'stitch-up', game: 'running-stitch', name: 'Stitch-Up', players: '2 to 8 players, live', max: 8, bots: ['Dot', 'Rex'], solo: 'Try it against the computer', friends: 'Play with friends',
  say: 'Everybody races on the same board. First to finish a group keeps it.',
  how: ['Every group is four words with an order, such as TINY, SMALL, LARGE, ENORMOUS.',
    'Tap four in order, from either end. If you’re first, the group is yours and it’s gone for everybody else.',
    'Get one wrong and you’re tangled up for a few seconds while the others carry on.',
    'Most groups at the end wins the board.'],
  gist(m, live) {
    const h = m.head, n = h.phase ? (h.n || 0) + (h.phase === 'end' ? 1 : 0) : 0;
    if (!live) return {say: m.others().length ? `With ${list(m.others().map(o => o.name))}${n ? `, ${many(n, 'board')} so far` : ''}` : 'Nobody has joined yet'};
    return h.phase === 'play' ? {say: `Board ${h.n - (h.since || 0) + 1} is starting`, turn: true} : {say: `${h.phase || 'lobby'} ${h.n || 0}`};
  },
  joins: host => `${host} is about to start a race.`, mount});
})();

;
// mp/desk.js
/* Beat My Daily: the puzzles, and a stand-in for the site's server. On corkboard.games a daily's answers stay on the server, which
   checks every guess. Here the page does that itself and answers in the same way, so the real games run on it unchanged.
   These puzzles are stand-ins, so nothing from the real dailies is given away. */
(() => {
'use strict';
const mp = window.mp = window.mp || {};
const THREADS = [
  ['CHILD BIRTH DAY TIME FRAME WORK HORSE POWER HOUSE', 'WORK DAY|WORK HOUSE|HOUSE WORK'],
  ['SHOW TIME OUT BACK STREET CAR POOL SIDE WAYS', 'OUT SIDE|BACK SIDE|SIDE SHOW|SIDE CAR'],
  ['EAR SHOT GUN FIRE FLY WHEEL BASE LINE MAN', 'GUN SHOT|GUN MAN|FIRE BASE|FIRE MAN|WHEEL MAN|BASE MAN'],
  ['BUTTER CUP BOARD WALK WAY SIDE LINE UP SET', 'WALK UP|SIDE BOARD|SIDE WALK|SIDE WAY|UP SIDE|SET UP'],
  ['BALL PARK LAND FALL OUT POST MASTER CLASS ROOM', 'BALL ROOM|OUT LAND|OUT FALL|OUT CLASS']
];
const spread = (words, groups, roll) => { let o, n = 0; do o = mp.shuffle(words, roll); while (++n < 60 && [0, 1, 2, 3].some(r => groups.some(g => { const row = o.slice(r * 4, r * 4 + 4); return row.length === 4 && row.every(w => g.words.includes(w)); }))); return o; };
// How many different puzzles there are of each kind, and one of them. The same number and seed give the same board everywhere.
mp.puzzles = {
  count: {'red-herring': () => mp.boards.length, knot: () => mp.ties.length, 'thread-the-needle': () => THREADS.length, 'running-stitch': () => 1e6},
  get(game, n, seed) {
    const roll = mp.dice(seed * 31 + n + 7);
    if (game === 'red-herring') { const b = mp.boards[n]; return {groups: b.groups, board: spread(b.groups.flatMap(g => g.words), b.groups, roll)}; }
    if (game === 'knot') { const t = mp.ties[n]; return {groups: t.groups, board: spread(t.words, t.groups, roll)}; }
    if (game === 'thread-the-needle') { const [w, more] = THREADS[n], thread = w.split(' '); return {thread, joins: new Set([...thread.slice(1).map((x, i) => `${thread[i]}>${x}`), ...more.split('|').map(p => p.replace(' ', '>'))]), board: mp.shuffle(thread, roll)}; }
    // Running Stitch: one group whose order is in the words themselves, and three others that keep out of its way
    const S = mp.stitches, all = S.all, tricks = all.filter(g => g.kind === 'wordplay'), got = [tricks[Math.floor(roll() * tricks.length)]];
    for (const g of mp.shuffle(all.filter(x => x.kind !== 'wordplay'), roll)) { if (got.length < 4 && got.every(x => S.fit(x, g))) got.push(g); }
    const groups = got.map(g => ({name: g.name, words: g.words}));
    return {groups, board: spread(groups.flatMap(g => g.words), groups, roll)};
  }
};
/* One player's go at a puzzle. guess() answers the way submit_guess does on the site. log: guesses made before, [{t, w}], played back
   in. on(event) is told about every guess that counted: {t, w, f: groups or words so far, m: mistakes, s: 'play', 'won' or 'lost'} */
mp.desk = (game, p, {log = [], clock, on}) => {
  const tn = game === 'thread-the-needle';
  let solved = [], wrong = [], grid = [], mistakes = 0, status = 'play', thread = tn ? [p.thread[0]] : null;
  const has = (k, w) => p.groups[k].words.includes(w), free = () => [0, 1, 2, 3].filter(k => !solved.includes(k)), loose = () => (tn ? p.board.filter(w => !thread.includes(w)) : p.board.filter(w => free().some(k => has(k, w))));
  function state(result) {
    const board = loose(), out = {game, status, mistakes, board, wrong: wrong.slice(), ...(result ? {result} : {})}, over = status !== 'play';
    if (tn) { const end = thread[thread.length - 1]; return {...out, thread: thread.slice(), stuck: board.length > 0 && !board.some(w => p.joins.has(`${end}>${w}`)), ...(over ? {groups: {thread: p.thread.slice()}, grid: grid.map(x => x.slice())} : {})}; }
    return {...out, tied: board.filter(w => solved.some(k => has(k, w))), solved: solved.map(k => ({i: k, name: p.groups[k].name, words: p.groups[k].words.slice()})), ...(over ? {groups: p.groups.map(g => ({name: g.name, words: g.words.slice()})), grid: grid.map(x => x.slice())} : {})};
  }
  function apply(words) {
    if (status !== 'play') throw new Error('This puzzle is already finished');
    if (tn) {
      let w = words[0];
      if (w === '-') {
        if (thread.length < 2) throw new Error('The first card stays on');
        w = thread.pop();
        for (let i = grid.length - 1; i >= 0; i--) if (grid[i][0] === w && grid[i][1] === 1) { grid[i][1] = 2; break; }
        if (++mistakes > 3) status = 'lost';
        return 'unpicked';
      }
      const key = `${thread[thread.length - 1]}>${w}`;
      if (wrong.includes(key)) return 'already';
      if (p.joins.has(key)) { thread.push(w); grid.push([w, 1]); if (thread.length === p.thread.length) status = 'won'; return 'threaded'; }
      wrong.push(key); grid.push([w, 0]);
      if (++mistakes > 3) status = 'lost';
      return 'wrong';
    }
    const open = free(), hit = open.find(k => words.every(w => has(k, w))), rs = game === 'running-stitch', g = hit === undefined ? null : p.groups[hit].words;
    const swapped = rs && g && !words.every((w, i) => w === g[i]) && !words.every((w, i) => w === g[3 - i]), a = words.join('|'), b = words.slice().reverse().join('|');
    const key = swapped ? 'order:' + (a < b ? a : b) : words.slice().sort().join('|');
    if (wrong.includes(key)) return 'already';
    const cells = words.map(w => { const in_ = [0, 1, 2, 3].filter(k => has(k, w)); return game === 'knot' && in_.length === 2 ? 'k' : in_[0]; });
    grid.push(swapped ? [...cells, 's'] : cells);
    if (g && !swapped) { solved.push(hit); if (solved.length === 4) status = 'won'; return 'correct'; }
    wrong.push(key);
    if (++mistakes > 3) status = 'lost';
    return swapped ? 'order' : Math.max(...open.map(k => words.filter(w => has(k, w)).length)) === 3 ? 'one_away' : 'wrong';
  }
  const far = () => (tn ? thread.length - 1 : solved.length);
  log.forEach(x => { try { apply(x.w); } catch (e) {} });
  return {
    steps: tn ? p.thread.length - 1 : 4,
    async load() { return state(); },
    async guess(words) { await new Promise(r => setTimeout(r, 40)); const r = apply(words); if (r !== 'already' && on) on({t: clock(), w: words.slice(), f: far(), m: mistakes, s: status}); return state(r); },
    get status() { return status; }, get far() { return far(); }, get mistakes() { return mistakes; }
  };
};
})();

;
// mp/beat.js
/* Beat My Daily. A standing game between friends on the site's own daily puzzles. Everybody plays the day's puzzles when it suits them,
   here or on the daily page, and whoever does best on one takes a point. The points start again every Monday.
   The site records how each daily was played (Corkboard.cloud.runs). Here that recording goes to your friends, and runs beside them
   while they play the same puzzle.
   head: from: the day this game began
   seat: runs {"2026-12-30/knot": {l: [[ms, how far, mistakes]], s: 'play', 'won' or 'lost'}}
   How everybody did comes from the database (match_dailies), so a puzzle played on the daily page counts as well.
   On your own it's one of the practice puzzles in desk.js, against a recording Corkboard has made up. */
(() => {
'use strict';
const mp = window.mp, {el, many, cue, list} = mp, site = window.Corkboard, cloud = site.cloud, D = cloud.dates;
const GAMES = ['red-herring', 'knot', 'thread-the-needle', 'running-stitch'], NAME = {'red-herring': 'Hoodwink', knot: 'Knot', 'thread-the-needle': 'Thread the Needle', 'running-stitch': 'Running Stitch'};
const SHORT = {...NAME, 'thread-the-needle': 'Thread', 'running-stitch': 'Stitch'};
const steps = game => (game === 'thread-the-needle' ? 8 : 4), secs = ms => Math.floor(ms / 1000);
const btn = (label, fn, go) => el('button', {class: `btn${go ? ' go' : ''}`, type: 'button', onclick: fn}, label);
/* How somebody did: {st: 'play', 'won' or 'lost', m: mistakes, f: how far they are, log: [{t, f, m}], took: ms}
   took is null when there's no recording of all of it, because they played it on another device. */
const over = r => !!r && r.st !== 'play';
const upTo = (r, t) => r.log.reduce((a, x) => (x.t <= t ? x : a), {t: 0, f: 0, m: 0});
// Fewest mistakes wins. If that's level the faster one does, to the second, as long as both were recorded.
const cost = r => (r.st === 'won' ? r.m : 9), beats = (a, b) => cost(a) < cost(b) || (cost(a) === cost(b) && cost(a) < 9 && a.took != null && b.took != null && secs(a.took) < secs(b.took));
const say = r => (r.st === 'won' ? `${r.m ? many(r.m, 'mistake') : 'no mistakes'}${r.took == null ? '' : ` in ${mp.since(r.took)}`}` : `ran out of guesses${r.took == null ? '' : ` after ${mp.since(r.took)}`}`);
const names = game => { const t = document.createElement('template'); t.innerHTML = (document.querySelector(`#home [data-game="${game}"] .nm`) || {}).outerHTML || ''; return t.content.firstElementChild || el('b', null, NAME[game]); };
const safe = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* One puzzle on the site's own board, with everybody else's recording running beside it.
   o.game, o.daily    what the board needs from its server: {number, today, name, saveKey, load, guess, lede}
   o.seats(), o.run(seat), o.clock()   who is on the board, how they're doing, and my own time so far
   o.after(host)      fills the space beside the board once I've finished; called again whenever somebody else gets somewhere */
function race(body, me, o) {
  const st = mp.stage(body), lanes = el('ul', {class: 'mp-lanes mp-lede'}), board = el('div', {class: `mp-real${o.practice ? ' mp-practice' : ''}`}), clock = o.clockFace, last = {}, At = s => (s === me ? 'You' : o.nameOf(s));
  st.say.replaceWith(lanes);
  st.spot.append(board);
  st.spot.parentNode.classList.add('mp-beating');
  document.documentElement.classList.add('play');
  let was = '', alive = true;
  // The line on the game's own result card
  const note = () => o.seats().filter(s => s !== me && over(o.run(s))).map(s => safe(`${o.nameOf(s)}: ${say(o.run(s))}.`)).join('<br>');
  const G = site.games[o.game].mount(board, {daily: {...o.daily, boardHref: '#beat', note}});
  board.addEventListener('click', e => { if (e.target.closest('a[href="#beat"],a[href="#daily"]')) { e.preventDefault(); e.stopPropagation(); } }, true);
  function lane(s, t, done) {
    const r = o.run(s), n = steps(o.game), b4 = last[s], known = s === me || r.log.length > 0 || r.st === 'play', x = s === me ? r : done || !known ? r.log[r.log.length - 1] || r : upTo(r, t);
    const end = over(r) && (s === me || done || x === r.log[r.log.length - 1]), sees = known || done;
    const what = end ? (r.st === 'lost' ? 'out' : r.took != null ? mp.since(r.took) : '') : s === me ? '' : over(r) ? (known ? '' : 'has played it') : o.here(s) ? 'playing now' : 'has started it';
    if (sees) last[s] = {f: x.f, m: x.m};
    return el('li', {class: s === me ? 'mp-lane-me' : '', 'aria-label': `${At(s)}: ${sees ? `${end && r.st === 'won' ? 'solved' : `${x.f} of ${n}`}, ${many(x.m, 'mistake')}` : ''}${what ? ` ${what}` : ''}`}, mp.face(s, o.nameOf(s)), el('span', null, At(s)), el('small', null, what),
      sees ? el('span', {class: 'mp-marks'}, el('span', {class: 'mp-blocks', 'aria-hidden': 'true'}, Array.from({length: n}, (_, i) => { const on = i < (end && r.st === 'won' ? n : x.f); return el('i', {class: on ? (b4 && i >= b4.f ? 'on fresh' : 'on') : ''}); })),
        el('span', {class: 'mp-slips', 'aria-hidden': 'true'}, Array.from({length: 4}, (_, i) => el('i', {class: i < x.m ? (b4 && i >= b4.m ? 'on fresh' : 'on') : ''})))) : null);
  }
  function draw() {
    if (!alive || !o.run(me)) return;
    const mine = o.run(me), done = over(mine), t = o.clock(), ss = o.seats().filter(s => o.run(s)).sort((a, b) => (a === me ? -1 : b === me ? 1 : a < b ? -1 : 1));
    if (clock) { const ms = done ? mine.took : t; clock.textContent = ms == null ? '' : mp.since(Math.max(0, ms)); }
    const id = JSON.stringify([done, o.also ? o.also() : 0, ss.map(s => { const r = o.run(s); return [s, o.nameOf(s), s === me || done ? [r.f, r.m, r.took, r.log.length] : upTo(r, t), r.st, o.here(s)]; })]);
    if (id === was) return;
    was = id;
    lanes.replaceChildren(...ss.map(s => lane(s, t, done)));
    if (done) o.after(st.after);
  }
  const tick = setInterval(draw, 250);
  draw();
  return {draw, destroy() { alive = false; clearInterval(tick); G.destroy(); document.documentElement.classList.remove('play'); }};
}
// Who got where when, one line each
function timeline(all, nameOf) {
  const rec = all.filter(x => x.r.log.length), far = Math.max(...rec.map(x => (x.r.took != null ? x.r.took : x.r.log[x.r.log.length - 1].t)), 1);
  if (rec.length < 2) return null;
  return [el('h2', {class: 'mp-sub'}, 'How it went'), el('div', {class: 'mp-times', role: 'img', 'aria-label': 'When each group was found and each mistake was made'}, rec.map(({s, r}) => el('div', null, mp.face(s, nameOf(s)), el('span', {class: 'mp-track'}, r.log.map((x, i) => el('i', {class: x.m > (i ? r.log[i - 1].m : 0) ? 'slip' : 'hit', '--at': `${(96 * x.t / far).toFixed(1)}%`})))))),
    el('p', {class: 'mp-small mp-legend'}, el('i', {class: 'hit', 'aria-hidden': 'true'}), 'found something', el('i', {class: 'slip', 'aria-hidden': 'true'}), 'a mistake')];
}
// The grey tiles before the words are dealt, with the button to deal them
const covered = (game, start) => el('div', {class: 'mp-behind'}, el('div', {class: 'mp-shade', 'aria-hidden': 'true'}, Array.from({length: game === 'knot' ? 12 : game === 'thread-the-needle' ? 9 : 16}, () => el('i'))), el('div', {class: 'mp-row'}, btn('Start', start, true)));
const blocks = (press, line) => el('div', {class: 'mp-games4'}, GAMES.map(g => el('button', {class: 'mp-block', type: 'button', 'data-game': g, onclick: () => press(g)}, el('span', {class: 'sr'}, NAME[g]), names(g), line ? line(g) : null)));

// ---------- with friends ----------
function friends(root, m, ctx) {
  const me = m.me, clock = el('b', {class: 'mp-clock'}), head = el('div', {class: 'mp-head'}), body = el('div', {class: 'mp-body'});
  root.append(head, body);
  let view = '', at = null, part = null, stop = [], alive = true;
  let told = null, board = null;   // what the database last said about everybody, and what the server said about the puzzle I'm on
  let late = false;   // the table waits a moment for that, so it doesn't say nobody has played and then think again
  const nameOf = s => (m.seats[s] ? m.seats[s].name : 'Somebody'), At = s => (s === me ? 'You' : nameOf(s)), seats = () => Object.keys(m.seats).sort(), id = (day, game) => `${day}/${game}`;
  const today = () => D.today(), first = () => (/^\d{4}-\d\d-\d\d$/.test(m.head.from) && m.head.from <= today() ? m.head.from : today()), out = day => GAMES.filter(g => D.start(g) <= day);
  const weekday = day => new Date(day + 'T12:00:00').toLocaleDateString('en-GB', {weekday: 'long'});
  const its = day => (day === today() ? 'today’s' : day === D.shift(today(), -1) ? 'yesterday’s' : day > D.shift(today(), -7) ? `${weekday(day)}’s` : day === D.shift(today(), -7) ? `last ${weekday(day)}’s` : `the ${D.pretty(day)}`), puzzle = (day, game) => `${its(day)} ${NAME[game]}`;
  const Up = s => s[0].toUpperCase() + s.slice(1);
  const who = ss => (ss.length > 2 ? `${ss.length} people` : list(ss.map(nameOf))), have = ss => `${who(ss)} ${ss.length > 1 ? 'have' : 'has'}`;   // more than two names make a long sentence
  const level = ss => (ss.length > 2 ? `${ss.length} of you are level` : `${list([...ss].sort((a, b) => (b === me) - (a === me)).map(At))} are level`);
  function go(v, x) { stop.forEach(f => f()); stop = []; part = null; board = null; view = v; at = x || null; body.replaceChildren(); ctx.dress(at ? at.game : null); ({table, ready, play})[v](); drawHead(); scrollTo(0, 0); }
  function drawHead() { head.replaceChildren(el('a', {class: 'mp-title', href: '#beat-my-daily'}, 'Beat My Daily'), view === 'play' ? clock : el('p', {class: 'mp-score'}, el('span', {class: 'mp-date'}, D.pretty(today(), true)))); }

  // How somebody did on a daily: what the database says, and the time from their recording if it has all of it
  function result(s, day, game) {
    const k = id(day, game), r = ((m.seats[s] || {}).runs || {})[k], d = ((told || {})[k] || {})[s], log = r && Array.isArray(r.l) ? r.l.filter(Array.isArray).map(([t, f, x]) => ({t: +t || 0, f: +f || 0, m: +x || 0})) : [], end = log[log.length - 1];
    if (s === me && board && at && k === id(at.day, at.game)) {   // the puzzle on the screen
      const run = cloud.runs.get(game, day), l = run ? run.log.map(([t, f, x]) => ({t, f, m: x})) : [];
      return {st: board.status, m: board.mistakes, f: far(board), log: l, took: board.status !== 'play' && l.length && l[l.length - 1].f === far(board) ? run.ms : null};
    }
    if (!d && !r) return null;
    const x = d && !(r && d.st === 'play' && r.s !== 'play') ? d : {st: r.s, m: end ? end.m : 0};   // a recording can get here before the database has been asked again
    return {st: x.st, m: x.m, f: end ? end.f : 0, log, took: x.st !== 'play' && end && r.s === x.st && end.m === x.m ? end.t : null};
  }
  const far = s => (s.game === 'thread-the-needle' ? s.thread.length - 1 : s.solved.length);
  const done = (day, game) => seats().filter(s => over(result(s, day, game)));
  // Who takes the point: anybody who solved it and whom nobody beat. It takes two to make a game of it.
  function best(day, game) { const ss = done(day, game); return ss.length < 2 ? [] : ss.filter(s => result(s, day, game).st === 'won' && !ss.some(o => o !== s && beats(result(o, day, game), result(s, day, game)))); }
  const monday = day => { const n = (new Date(day + 'T12:00:00').getDay() + 6) % 7; return D.shift(day, -n); }, week = mon => [0, 1, 2, 3, 4, 5, 6].map(n => D.shift(mon, n));
  const points = mon => { const p = Object.fromEntries(seats().map(s => [s, 0])); week(mon).filter(d => d >= first() && d <= today()).forEach(d => out(d).forEach(g => best(d, g).forEach(s => { p[s]++; }))); return p; };

  // ---------- what the database knows ----------
  let asking = false, again = false, asked = 0;
  async function ask() {
    if (asking) { again = true; return; }
    asking = true;
    try { do { again = false; asked = Date.now(); const rows = await mp.ask('match_dailies', {p_code: m.code}), t = {}; rows.forEach(([d, g, s, x, n]) => { (t[id(d, g)] = t[id(d, g)] || {})[s] = {st: x, m: n}; }); told = t; } while (again && alive); if (alive && part) part(); } catch (e) { /* it asks again in a while */ } finally { asking = false; }
  }
  // My recordings since this game began, for the others to race
  function hand() {
    const runs = {...((m.mine || {}).runs || {})};
    let more = false;
    for (let d = today(), n = 0; n < 14 && d >= first(); d = D.shift(d, -1), n++) out(d).forEach(g => {
      const r = cloud.runs.get(g, d), k = id(d, g);
      if (!r || !r.log.length || (runs[k] && Array.isArray(runs[k].l) && runs[k].l.length >= r.log.length)) return;
      runs[k] = {l: r.log.map(x => x.slice(0, 3)), s: r.log[r.log.length - 1][3]};
      more = true;
    });
    if (!more) return;
    Object.keys(runs).sort().slice(0, -12).forEach(k => delete runs[k]);
    m.put({runs});
  }

  // ---------- the table: today's puzzles, the week so far and who is ahead ----------
  function table() {
    const st = mp.stage(body), state = {}, grid = blocks(g => open(today(), g), g => (state[g] = el('span', {class: 'mp-state'}))), wk = el('section', {class: 'mp-week'}), more = el('div', {class: 'mp-more'}), inv = el('section');
    st.spot.append(grid, more);
    st.after.append(wk, inv);
    st.spot.parentNode.classList.add('mp-daily');
    let was = '', wasInv = null;
    part = () => {
      if (!told && !late) return;
      const t = today(), all = JSON.stringify([t, seats().map(s => [s, nameOf(s)]), told, seats().map(s => Object.entries((m.seats[s] || {}).runs || {}).map(([k, r]) => [k, r.s, r.l.length]))]);
      if (all === was) return;
      was = all;
      const others = seats().filter(s => s !== me), left = out(t).filter(g => !over(result(me, t, g))), dare = left.find(g => done(t, g).length);
      st.say.textContent = !others.length ? 'Play today’s puzzles, then send this to your friends. They race the recording of how you did.' : dare ? `${have(done(t, dare))} played today’s ${NAME[dare]}. Can you beat ${done(t, dare).length > 1 ? 'them' : 'that'}?`
        : left.length === out(t).length ? 'Nobody’s played today’s puzzles yet. You could go first.' : left.length ? 'Carry on with today’s puzzles.' : 'You’ve played all of today’s. There are new ones at midnight.';
      GAMES.forEach(g => {
        const b = state[g].parentNode, mine = result(me, t, g), ss = done(t, g), top = best(t, g);
        b.hidden = !out(t).includes(g);
        b.classList.toggle('mp-played', over(mine));
        state[g].replaceChildren(el('span', {class: 'mp-faces'}, ss.map(s => mp.face(s, nameOf(s)))), el('span', null, mine && !over(mine) ? 'Carry on' : !mine ? (ss.length ? `${have(ss)} played` : 'Nobody’s played it yet')
          : ss.length < 2 ? `You: ${say(mine)}` : !top.length ? 'Nobody solved it' : top.length > 1 ? level(top) : top[0] === me ? 'You’re ahead' : `${nameOf(top[0])} is ahead`));
      });
      // puzzles from the last days that somebody else has played and I haven't
      const open_ = [];
      for (let d = D.shift(t, -1), n = 0; n < 7 && d >= first(); d = D.shift(d, -1), n++) out(d).forEach(g => { if (!over(result(me, d, g)) && done(d, g).length) open_.push([d, g]); });
      more.replaceChildren(...(open_.length ? [el('h2', {class: 'mp-sub'}, 'You can still play'), el('div', {class: 'mp-row'}, open_.slice(0, 6).map(([d, g]) => btn(Up(puzzle(d, g)), () => open(d, g))))] : []));
      wk.replaceChildren(...chart(monday(t)));
      if (wasInv !== others.length) {
        wasInv = others.length;
        inv.replaceChildren();
        if (seats().length < 8) mp.add(inv, el('h2', {class: 'mp-sub'}, others.length ? 'Anybody else?' : 'Get your friends in'), ctx.invite(others.length > 0));
        inv.append(mp.bell('a friend has played'));
      }
    };
    part();
  }
  // A square for every puzzle of the week, in the colour of whoever did best on it
  function chart(mon) {
    const t = today(), p = points(mon), ranks = seats().slice().sort((a, b) => p[b] - p[a] || (a < b ? -1 : 1)), old = D.shift(mon, -7), q = points(old), won = Math.max(...Object.values(q));
    const cell = (d, g) => {
      const ss = done(d, g), top = best(d, g), live = d >= first() && d <= t && out(d).includes(g), say_ = `${NAME[g]}, ${weekday(d)}: ${!live ? 'nothing yet' : top.length ? list(top.map(s => (s === me ? 'you' : nameOf(s)))) : ss.length ? `${list(ss.map(s => (s === me ? 'you' : nameOf(s))))} played it` : 'nobody has played it'}`;
      const c = `mp-sq${top.length ? ` mp-won mp-n${Math.min(3, top.length)}` : ss.length ? ' mp-one' : ''}${live ? '' : ' mp-off'}`, kids = top.length ? (top.length < 3 ? top.map(s => mp.face(s, nameOf(s))) : [el('b', null, String(top.length))]) : ss.slice(0, 1).map(s => mp.face(s, nameOf(s)));
      return live ? el('button', {class: c, type: 'button', 'aria-label': say_, onclick: () => open(d, g)}, kids) : el('span', {class: c, 'aria-label': say_, role: 'img'});
    };
    const days = week(mon);
    return [el('h2', {class: 'mp-sub'}, 'This week'),
      el('div', {class: 'mp-chart'}, el('i'), days.map(d => el('span', {class: d === t ? 'mp-now' : '', 'aria-hidden': 'true'}, weekday(d)[0])), GAMES.filter(g => D.start(g) <= days[6]).map(g => [el('b', {'data-game': g}, SHORT[g]), days.map(d => cell(d, g))])),
      el('ul', {class: 'mp-people mp-racers'}, ranks.map(s => el('li', null, mp.face(s, nameOf(s)), el('span', null, At(s)), el('b', {'aria-label': many(p[s], 'point')}, p[s])))),
      el('p', {class: 'mp-small'}, won > 0 ? `${list(seats().filter(s => q[s] === won).map(At))} won last week, with ${many(won, 'point')}.` : 'The best result on a puzzle gets a point, once two of you have played it. The points start again on Monday.')];
  }
  function open(day, game) { const mine = result(me, day, game), ss = done(day, game).filter(s => s !== me); cue('pick'); go(mine || !ss.length ? 'play' : 'ready', {day, game}); }

  // ---------- about to race somebody ----------
  function ready() {
    const {day, game} = at, st = mp.stage(body), lanes = el('ul', {class: 'mp-lanes'});
    st.spot.append(covered(game, () => go('play', {day, game})));
    st.after.append(lanes, el('p', null, `The clock starts as soon as you see the words.${day === today() ? ' This is the real daily, so it counts on the leaderboard too.' : ''}`), el('div', {class: 'mp-row'}, btn('Back to the table', () => go('table'))));
    part = () => {
      const ss = done(day, game);
      st.say.textContent = `${have(ss)} played ${puzzle(day, game)}. Your turn.`;
      lanes.replaceChildren(...ss.map(s => el('li', null, mp.face(s, nameOf(s)), el('span', null, `${nameOf(s)}: ${say(result(s, day, game))}`))));
    };
    part();
  }

  // ---------- playing it ----------
  function play() {
    const {day, game} = at, here = at, t0 = Date.now(), seen = s => { if (at !== here) return s; board = s; if (s && s.status !== 'play') ask(); hand(); if (part) part(); return s; };
    const r = race(body, me, {game, clockFace: clock, nameOf, here: s => m.here(s), seats, run: s => result(s, day, game), clock: () => { const run = cloud.runs.get(game, day); return run ? run.ms : Date.now() - t0; }, also: () => out(today()).filter(g => !over(result(me, today(), g))).join(),
      daily: {number: D.number(day, game), today: day === today(), saveKey: id(game, day).replace('/', ':'), load: () => cloud.daily.get(game, day).then(seen), guess: w => cloud.daily.guess(game, day, w).then(seen), lede: () => (day === today() ? '' : `This is ${puzzle(day, game)}.`)},
      after: host => finish(host, day, game)});
    stop.push(() => r.destroy());
    part = r.draw;
  }
  function finish(host, day, game) {
    const ss = done(day, game).sort((a, b) => (beats(result(a, day, game), result(b, day, game)) ? -1 : beats(result(b, day, game), result(a, day, game)) ? 1 : 0)), rest = ss.filter(s => s !== me), mine = result(me, day, game), top = best(day, game), x = rest[0] && result(rest[0], day, game);
    const line = !rest.length ? (mine.st === 'won' ? 'Solved. Now see who can beat that.' : 'It got you. See if anybody can do better.') : !top.length ? `${rest.length > 1 ? 'None of you' : `Neither you nor ${nameOf(rest[0])}`} solved it`
      : rest.length === 1 ? (top.length > 1 ? `You and ${nameOf(rest[0])} are level` : top[0] === me ? `You beat ${nameOf(rest[0])}` : `${nameOf(rest[0])} beat you`) : top.length === 1 ? (top[0] === me ? 'You beat everybody' : `${nameOf(top[0])} is ahead`) : level(top);
    const left = out(today()).filter(g => !over(result(me, today(), g))), next = left.find(g => done(today(), g).length) || left[0];   // one that a friend has played, if there is one
    host.replaceChildren();
    mp.add(host, el('p', {class: 'mp-big mp-verdict'}, line), rest.length ? el('ul', {class: 'mp-says'}, ss.map(s => el('li', null, mp.face(s, nameOf(s)), el('span', null, `${At(s)}: ${say(result(s, day, game))}`)))) : null,
      top.length ? el('p', {class: 'mp-small'}, top.length > 1 ? 'That’s a point each.' : `That’s a point for ${top[0] === me ? 'you' : nameOf(top[0])}.`) : null,
      timeline(ss.map(s => ({s, r: result(s, day, game)})), nameOf),
      el('div', {class: 'mp-row'}, next ? btn(`Play today’s ${NAME[next]}`, () => open(today(), next), true) : null, btn('Back to the table', () => go('table'), !next)),
      m.others().length ? null : [el('h2', {class: 'mp-sub'}, 'Send it to a friend'), ctx.invite()]);
  }

  const off = m.on(() => { if (!alive) return; if (Date.now() - asked > 700) ask(); else { clearTimeout(soon); soon = setTimeout(ask, 800); } if (part) part(); });
  let soon = 0, last = today();
  const beat = setInterval(() => { if (document.visibilityState === 'hidden') return; if (Date.now() - asked > 45000) { hand(); ask(); } if (last !== today()) { last = today(); drawHead(); if (part) part(); } }, 1000);
  const back = () => { if (document.visibilityState !== 'hidden') { hand(); ask(); } };   // perhaps they've been playing one on the daily page
  document.addEventListener('visibilitychange', back);
  hand();
  go('table');
  ask();
  setTimeout(() => { late = true; if (alive && part) part(); }, 2500);
  return {destroy() { alive = false; clearInterval(beat); clearTimeout(soon); document.removeEventListener('visibilitychange', back); stop.forEach(f => f()); off(); }};
}

// ---------- alone ----------
// A made-up run for Corkboard, about as good as a fair player
function ghost(n) {
  const log = [], miss = [0, 0, 1, 1, 1, 2, 2, 3][mp.rnd(8)], marks = mp.shuffle([...Array(n).fill('f'), ...Array(miss).fill('m')]);
  if (marks[marks.length - 1] === 'm') { const i = marks.lastIndexOf('f'); [marks[i], marks[marks.length - 1]] = ['m', 'f']; }
  let t = 6000 + mp.rnd(9000), f = 0, m = 0;
  marks.forEach(k => { t += (n > 4 ? 5000 : 13000) + mp.rnd(n > 4 ? 13000 : 32000) * (1 - .5 * f / n); if (k === 'f') f++; else m++; log.push({t: Math.round(t), f, m}); });
  return {log, st: 'won', took: Math.round(t)};
}
function alone(root, m, ctx) {
  const me = m.me, H = () => m.head, clock = el('b', {class: 'mp-clock'}), head = el('div', {class: 'mp-head'}), body = el('div', {class: 'mp-body'}), nameOf = s => (m.seats[s] ? m.seats[s].name : 'Corkboard');
  root.append(head, body);
  let view = '', stop = [], alive = true;
  const at = () => H().pz, run = s => { const r = m.seats[s] && m.seats[s].run; if (!r || !at() || r.id !== at().id) return null; const e = r.log[r.log.length - 1] || {f: 0, m: 0}; return {st: r.st || 'play', f: e.f, m: e.m, log: r.log, took: r.st ? r.took : null}; };
  function go(v) { stop.forEach(f => f()); stop = []; view = v; body.replaceChildren(); ctx.dress(v === 'pick' ? null : at().game); ({pick, play})[v](); head.replaceChildren(el('a', {class: 'mp-title', href: '#beat-my-daily'}, 'Beat My Daily'), view === 'play' ? clock : el('span')); scrollTo(0, 0); }
  function choose(game) {
    const used = H().used || [], count = mp.puzzles.count[game](), was = used.filter(x => x[0] === game).map(x => x[1]);
    let num = mp.rnd(count);
    for (let t = 0; t < 60 && was.includes(num) && was.length < count; t++) num = mp.rnd(count);
    const id = `${used.length}${mp.rnd(1e6).toString(36)}`;
    cue('stamp');
    m.setHead({pz: {id, game, num}, used: [[game, num], ...used].slice(0, 60)});
    m.putAs('b', {run: {id, t0: 0, ...ghost(steps(game))}});
    m.put({run: {id, t0: Date.now(), log: [], st: '', took: 0}});
    go('play');
  }
  function pick() { body.append(el('p', {class: 'mp-lede'}, 'Pick a game. You race a recording of Corkboard playing it. These are practice puzzles, so the real dailies stay a surprise.'), blocks(choose)); }
  function play() {
    const {id, game, num} = at(), seen = 'mp-beat-solo', p = mp.puzzles.get(game, num, H().seed || 1), r0 = m.mine.run;
    let t0 = r0.t0;
    if (!r0.st) { const was = mp.keep.get(seen), away = was && was.id === id ? Date.now() - was.t : 0; if (away > 3000) { t0 += away; m.put({run: {...r0, t0}}); } }   // the clock stops while the page is closed
    const desk = mp.desk(game, p, {log: r0.log, clock: () => Date.now() - t0, on: x => { const r = m.mine.run; m.put({run: {...r, log: [...r.log, x], ...(x.s !== 'play' ? {st: x.s, took: x.t} : {})}}); }});
    const r = race(body, me, {game, practice: true, clockFace: clock, nameOf, here: () => true, seats: () => [me, 'b'], run, clock: () => Date.now() - t0,
      daily: {number: 1, today: true, name: `Practice ${NAME[game]}`, saveKey: `mp:solo:${id}`, load: () => desk.load(), guess: w => desk.guess(w), lede: () => ''}, after: finish});
    const tick = setInterval(() => { if (m.mine.run.st) mp.keep.drop(seen); else mp.keep.set(seen, {id, t: Date.now()}); }, 500), off = m.on(() => { if (alive) r.draw(); });
    stop.push(() => { clearInterval(tick); off(); r.destroy(); });
  }
  function finish(host) {
    const a = run(me), b = run('b');
    host.replaceChildren();
    mp.add(host, el('p', {class: 'mp-big mp-verdict'}, beats(a, b) ? 'You beat Corkboard' : beats(b, a) ? 'Corkboard beat you' : 'A dead heat with Corkboard'), el('ul', {class: 'mp-says'}, [[me, a, 'You'], ['b', b, 'Corkboard']].sort((x, y) => (beats(y[1], x[1]) ? 1 : -1)).map(([s, r, n]) => el('li', null, mp.face(s, nameOf(s)), el('span', null, `${n}: ${say(r)}`)))),
      timeline([{s: me, r: a}, {s: 'b', r: b}], nameOf), el('div', {class: 'mp-row'}, btn('Another puzzle', () => go('pick'), true)));
  }
  go(at() && run(me) ? 'play' : 'pick');
  return {destroy() { alive = false; stop.forEach(f => f()); }};
}

mp.modes.push({id: 'beat-my-daily', name: 'Beat My Daily', players: '2 to 8 players, every day', max: 8, bots: ['Corkboard'], solo: 'Try it against Corkboard', friends: 'Play with friends', make: () => ({from: D.today()}),
  say: 'You and your friends play the day’s puzzles whenever you like, and race each other’s recordings.',
  how: ['Everybody plays the day’s puzzles when it suits them, here or on the daily page.',
    'The page records when you found each group and when you slipped up. That recording runs beside your friends while they play the same puzzle.',
    'Fewest mistakes takes the point. If it’s level, the faster one does.',
    'It goes on for as long as you keep playing. The points start again every Monday.'],
  gist(m) {
    const t = D.today(), mine = m.mine.runs || {}, did = (runs, g) => (runs || {})[`${t}/${g}`] && runs[`${t}/${g}`].s !== 'play', new_ = [];
    m.others().forEach(o => GAMES.forEach(g => { const r = cloud.runs.get(g, t); if (did(o.runs, g) && !did(mine, g) && !(r && r.log.length && r.log[r.log.length - 1][3] !== 'play')) new_.push(`${o.name} has played today’s ${NAME[g]}`); }));
    return new_.length ? {say: new_[new_.length - 1], turn: true} : {say: m.others().length ? `With ${list(m.others().map(o => o.name))}` : 'Nobody has joined yet'};
  },
  joins: host => `${host} wants to see if you can beat them at the day’s puzzles.`, mount: (root, m, ctx) => (m.local ? alone : friends)(root, m, ctx)});
})();

;
// mp/tourist.js
/* Tourist Trap. One Hoodwink board with a bait in it, for anybody who has the link. Whoever set it sees how many people it caught.
   A trap goes to the database as numbers: which kit (mp/kits.js), which four words from each group, how they lie on the board and which
   one is the bait. So the kits have to stay in the order they're in, and their words too. The database works out how a try went from
   the guesses, and keeps everybody's first (set_trap, see_trap and try_trap in supabase/schema.sql). */
(() => {
'use strict';
const mp = window.mp, {el, many, cue} = mp, ID = 'tourist-trap';
const btn = (label, fn, go) => el('button', {class: `btn${go ? ' go' : ''}`, type: 'button', onclick: fn}, label);
// The board behind the numbers, or nothing if this page doesn't know the kit
function read(b) {
  const k = b && mp.kits[b.kit], words = k ? b.picks.flatMap((g, i) => g.map(j => k.groups[i].words[j])) : [];
  if (words.length !== 16 || words.some(w => !w)) return null;
  return {kit: k, words, groups: k.groups.map((g, i) => ({name: g.name, words: words.slice(i * 4, i * 4 + 4)})), order: b.order.map(n => words[n]), bait: words[b.bait]};
}
const write = (k, picks, order, bait) => { const words = picks.flat(); return {kit: k.n, picks: picks.map((ws, i) => ws.map(w => k.groups[i].words.indexOf(w))), order: order.map(w => words.indexOf(w)), bait: words.indexOf(bait)}; };
const traps = mp.traps = {
  id: ID, read, write,
  see: code => mp.peek('see_trap', {p_code: code}),
  tried: (code, guesses, name) => mp.ask('try_trap', {p_code: code, p_guesses: guesses, p_name: name || null}),
  drop: code => mp.ask('drop_trap', {p_code: code}),
  async set(name, board) {
    for (let t = 0; t < 12; t++) { const code = mp.newCode(); if (await mp.ask('set_trap', {p_code: code, p_name: name, p_board: board})) return code; }
    throw new Error('busy');
  },
  gist: x => (!x.tries ? 'Nobody has tried it yet' : `${many(x.tries, 'person has', 'people have')} tried it and ${x.bit} took the bait`)
};
// This browser's own tries, so a reload carries on, and one that couldn't be sent goes the next time
const tries = code => (mp.keep.get('mp-tries') || {})[code] || {g: [], st: ''};
const note = (code, x) => { const all = mp.keep.get('mp-tries') || {}; delete all[code]; all[code] = x; Object.keys(all).slice(0, -30).forEach(k => delete all[k]); mp.keep.set('mp-tries', all); };
const people = n => (n === 1 ? 'one person' : `${n} people`);
// The words in a wrong guess that don't belong there: the odd one out, or all four when it's two and two. try_trap goes by the same rule.
const astray = q => { const n = q.map(w => q.filter(v => Math.floor(v / 4) === Math.floor(w / 4)).length); return q.filter((w, i) => n[i] === Math.min(...n)); };

function page(main, rest, shell) {
  let alive = true, stop = [];
  const over = {destroy() { alive = false; stop.forEach(f => f()); }}, off = f => stop.push(f);
  const top = right => el('div', {class: 'mp-head'}, el('a', {class: 'mp-title', href: '#' + ID}, 'Tourist Trap'), right || el('span'));

  // ---------- setting one ----------
  function make() {
    main.className = 'mp-match';
    const body = el('div', {class: 'mp-body'}), draft = mp.keep.get('mp-trap-draft') || {}, used = mp.keep.get('mp-kits-used') || [];
    main.replaceChildren(top(), body);
    let k = mp.kits[draft.kit], picks = k && Array.isArray(draft.picks) ? draft.picks : null, order = null, bait = null, end = null;
    const fresh = () => { const free = mp.kits.filter(x => x !== k && !used.slice(0, Math.min(used.length, mp.kits.length - 6)).includes(x.n)); k = free[mp.rnd(free.length)]; picks = [[], [], [], []]; used.unshift(k.n); mp.keep.set('mp-kits-used', used.slice(0, 40)); };
    const save = () => mp.keep.set('mp-trap-draft', {kit: k.n, picks});
    if (!picks) fresh();
    function pick() {
      body.replaceChildren();
      end = mp.maker.pick(body, {kit: k, picks, lede: 'Pick four words from each group. Words with a second meaning make the best decoys.', save: x => { picks = x.map(w => w.slice()); save(); }, next: x => { picks = x; save(); choose(); },
        more: btn('Other words', () => { end(); fresh(); save(); cue('shuffle'); pick(); scrollTo(0, 0); })});
      scrollTo(0, 0);
    }
    function choose() {
      if (end) end();
      end = null;
      body.replaceChildren();
      mp.maker.bait(body, {kit: k, picks, order, bait, lede: 'This is what they’ll see. Which word will fool the most people?', tell: 'That’s your bait. You’ll see how many people put it in the wrong group.', back: pick,
        done: async (o, w, b) => {
          order = o; bait = w;
          b.disabled = true;
          b.textContent = 'Setting it…';
          try { const code = await traps.set(mp.name() || 'Somebody', write(k, picks, order, bait)); mp.keep.drop('mp-trap-draft'); if (alive) location.replace(`#${ID}-${code}`); }
          catch (e) { if (!alive) return; b.disabled = false; b.textContent = 'Set the trap'; body.querySelector('.mp-callout').textContent = e.message && e.no ? e.message : 'That didn’t get through. Check your connection and try again.'; }
        }});
      scrollTo(0, 0);
    }
    off(() => { if (end) end(); });
    pick();
  }

  // ---------- your own trap: who has been caught ----------
  function owner(code, t) {
    main.className = 'mp-match';
    const body = el('div', {class: 'mp-body'});
    main.replaceChildren(top(), body);
    const x = read(t.board), st = mp.stage(body), board = el('div', {class: 'rh-board rh mp-caught'}), sum = el('div'), who = el('div'), inv = mp.invite(mode, code, false, {text: 'I’ve set a trap for you on Corkboard. See if you can get out of it.', note: 'Send it to as many people as you like, or put it somewhere everybody can see. They don’t have to sign in.'});
    st.spot.append(board, el('ul', {class: 'mp-key'}, x.groups.map((g, i) => el('li', {class: `rh-l${i + 1}`}, g.name))));
    let sure = false;
    const down = btn('Take it down', async () => { if (!sure) { sure = true; down.textContent = 'Take it down for good?'; setTimeout(() => { sure = false; down.textContent = 'Take it down'; }, 4000); return; } try { await traps.drop(code); mp.forget(code); location.hash = ID; } catch (e) { down.textContent = 'That didn’t work'; } });
    st.after.append(sum, inv, mp.bell('somebody tries it'), who, el('div', {class: 'mp-row'}, el('a', {class: 'btn', href: `#${ID}-new`}, 'Set another one'), down));
    const home = w => x.groups.findIndex(g => g.words.includes(w));
    let was = '';
    function draw() {
      const id = JSON.stringify([t.tries, t.people]);
      if (id === was) return;
      const more = was && t.tries;
      was = id;
      const hits = x.words.map((w, i) => (t.caught || {})[i] || 0), most = Math.max(...hits), tops = x.words.filter((w, i) => hits[i] === most);
      board.replaceChildren(...x.order.map(w => {
        const n = hits[x.words.indexOf(w)], c = el('div', {class: `rh-card mp-peek rh-l${home(w) + 1}${w === x.bait ? ' mp-bait' : ''}${n && n === most ? ' mp-most' : ''}`, 'data-w': w, 'aria-label': `${w}${w === x.bait ? ', your bait' : ''}${n ? `, put in the wrong group by ${people(n)}` : ''}`}, el('span', null, w), n ? el('em', null, n) : null);
        if (w === x.bait) c.append(mp.eyes());
        return c;
      }));
      mp.fit([...board.children]);
      st.say.classList.add('mp-end');
      st.say.textContent = !t.tries ? 'Your trap is set' : t.bit ? `${t.bit} of ${t.tries} took the bait` : `Nobody has taken the bait yet`;
      sum.replaceChildren(...(!t.tries ? [el('p', null, 'Now send it out. This page keeps count, so come back whenever you like.')]
        : [el('p', null, `${many(t.tries, 'person has', 'people have')} tried it. ${t.lost ? `${t.lost === t.tries ? 'All of them' : t.lost} ran out of guesses. ` : ''}${t.clean ? `${t.clean === t.tries ? 'All of them' : t.clean} saw through all of it. ` : ''}${most > 1 && tops.length === 1 ? `${tops[0]} tripped up the most, ${people(most)}.` : ''}`)]));
      const named = (t.people || []).filter(p => p.name), rest = t.tries - named.length;
      who.replaceChildren(...(named.length ? [el('h2', {class: 'mp-sub'}, 'Who came by'), el('ul', {class: 'mp-says'}, named.map(p => el('li', null, mp.face('abcdefgh'[[...p.name].reduce((a, c) => a + c.charCodeAt(0), 0) % 8], p.name), el('span', null, `${p.name} ${!p.won ? 'ran out of guesses' : p.bit ? 'took the bait' : p.mistakes ? `made ${many(p.mistakes, 'mistake')}` : 'saw through it'}`))), rest ? el('li', null, el('span', {class: 'mp-small'}, `and ${rest === 1 ? 'somebody' : rest} who didn’t say`)) : null)] : []));
      if (more) { cue('stamp'); shell.call('Somebody has walked into your trap'); }
    }
    draw();
    let asked = Date.now();
    const re = () => mp.fit([...board.children]), tick = setInterval(async () => { if (document.visibilityState === 'hidden' && Date.now() - asked < 55000) return; if (Date.now() - asked < 11000) return; asked = Date.now(); try { const n = await traps.see(code); if (alive && n) { t = n; draw(); } } catch (e) { /* next time */ } }, 1000);
    addEventListener('resize', re);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (alive) re(); });
    off(() => { clearInterval(tick); removeEventListener('resize', re); });
  }

  // ---------- somebody else's trap ----------
  function visit(code, t) {
    main.className = 'mp-match';
    const body = el('div', {class: 'mp-body'});
    main.replaceChildren(top(), body);
    const x = read(t.board), st = mp.stage(body), mine = tries(code), idx = g => g.map(w => x.words.indexOf(w)), back = g => g.map(n => x.words[n]);
    let guesses = t.you ? null : mine.g.filter(g => Array.isArray(g) && g.length === 4);
    const count = () => (!t.tries ? 'Nobody has tried it yet. You’re the first.' : t.tries < 3 ? `${many(t.tries, 'person has', 'people have')} tried it before you.` : `${t.tries} people have tried it, and ${t.bit === t.tries ? 'every one of them' : t.bit || 'none of them'} took the bait.`);
    if (t.you && !mine.g.length) { result(null); return; }   // finished on another device
    st.say.textContent = `${t.name} has set a trap. Can you get out of it?`;
    st.after.append(el('p', null, 'Sort the sixteen words into four groups of four. Some of them look as if they belong somewhere else, and one is the bait.'), el('p', null, 'You can make three mistakes. The fourth one gets you.'), el('p', {class: 'mp-small'}, count()));
    const s = mp.sorter(st.spot, {groups: x.groups, order: x.order, play: true, guesses: (guesses || mine.g).map(g => ({w: back(g)})),
      onGuess: (g, end) => { guesses = [...guesses, idx(g.w)]; note(code, {g: guesses, st: end || ''}); if (guesses.length === 1) mp.ask('see_trap', {p_code: code}).catch(() => {}); },   // the first guess gets the guest account ready
      onEnd: how => { result(how); send(); }});
    off(() => s.destroy());
    let count2 = null, sending = null;
    // If it doesn't get through, it goes the next time this page opens, or with the name
    function send() { return sending = sending || traps.tried(code, guesses || mine.g).then(n => { if (n && alive) { t = n; if (count2) count2(); } }, () => {}).finally(() => { sending = null; }); }
    function result(how) {
      const g = how ? (guesses || mine.g) : [], wrong = g.filter(q => new Set(q.map(n => Math.floor(n / 4))).size > 1), bit = how ? wrong.some(q => astray(q).includes(x.words.indexOf(x.bait))) : t.you.bit, lost = how ? how === 'lost' : !t.you.won, miss = how ? wrong.length : t.you.mistakes, n = mp.nameBox(`Tell ${t.name} it was you`);
      st.say.textContent = lost ? 'You’ve been hoodwinked!' : bit ? 'You took the bait' : miss ? 'You got out of it' : 'You saw through all of it';
      st.say.classList.add('mp-end');
      if (!how) st.spot.append(el('div', {class: 'rh-board rh'}, x.groups.map((q, i) => el('div', {class: `rh-band rh-l${i + 1}`}, el('b', null, q.name), el('span', null, q.words.join(', '))))));
      const line = el('p'), sign = el('form', {class: 'mp-sign', onsubmit: async e => {
        e.preventDefault();
        const v = n.get('');
        if (!v) { n.i.focus(); return; }
        const b = sign.querySelector('button');
        b.disabled = true;
        try { if (!t.you) await send(); if (!t.you) throw new Error('offline'); await traps.tried(code, null, v); sign.replaceChildren(el('p', null, `${t.name} will see that you came by.`)); } catch (x) { b.disabled = false; b.textContent = 'Try again'; }
      }}, n.box, el('button', {class: 'btn', type: 'submit'}, 'Send'));
      st.after.replaceChildren(el('p', null, bit ? `${x.bait} was the bait. It belonged in “${x.groups.find(q => q.words.includes(x.bait)).name}”.` : `The bait was ${x.bait}, and you didn’t fall for it.`), line);
      mp.add(st.after, el('div', {class: 'mp-row'}, el('a', {class: 'btn go', href: `#${ID}`}, 'Set a trap of your own')), t.you && t.you.name ? null : sign, el('h2', {class: 'mp-sub'}, 'Who else would fall for it?'), mp.invite(mode, code, true, {text: `${t.name} has set a trap on Corkboard. See if you can get out of it.`}), el('p', {class: 'mp-small'}, el('a', {href: './#hoodwink-daily'}, 'Play today’s Hoodwink'), ' while you’re here.'));
      count2 = () => {   // how the others got on, now that it doesn't give anything away
        const n_ = t.tries - (t.you ? 1 : 0), c = t.bit - (t.you && t.you.bit ? 1 : 0), one = n_ === 1, All = n_ === 2 ? 'Both' : `All ${n_}`;
        line.textContent = !n_ ? 'You’re the first to try it.'
          : !c ? (bit ? (one ? 'The other person who tried it didn’t fall for it.' : `None of the other ${n_} people who tried it fell for it.`) : one ? 'The other person who tried it didn’t either.' : `None of the other ${n_} people who tried it did either.`)
          : `${c < n_ ? `${c} of the ${n_} other people` : one ? 'The other person' : `${All} of the other people`} who tried it fell for it${bit ? ' too' : ''}.`;
      };
      count2();
      if (how === 'won' && !mine.st) { cue('stamp'); const F = window.Corkboard.feel, q = st.spot.getBoundingClientRect(); if (F) F.burst(q.left + q.width / 2, Math.max(120, Math.min(innerHeight * .5, q.top + 200)), {n: 56, w: q.width * .6, h: 60}); }
      if (how && innerWidth < 1000) st.say.scrollIntoView({block: 'nearest', behavior: mp.calm() ? 'auto' : 'smooth'});
    }
    if (s.status !== 'play') { result(s.status); if (!t.you) send(); }
  }

  async function look(code) {
    main.append(el('p', {class: 'mp-wait'}, 'Finding the trap…'));
    let t;
    try { t = await traps.see(code); } catch (e) { if (alive) mp.lostPage(mode, ''); return; }
    if (!alive) return;
    if (!t || !read(t.board)) { mp.lostPage(mode, code); return; }
    if (t.yours) owner(code, t); else visit(code, t);
  }

  if (rest === 'new') make();
  else if (mp.isCode(rest)) look(rest);
  else shell.front(mode, rest ? 'That link isn’t a trap we know. Check it, or set one of your own.' : '', {press: () => { location.hash = `${ID}-new`; }});
  return over;
}

const mode = {id: ID, game: 'red-herring', name: 'Tourist Trap', players: 'Any number of players', friends: 'Set a trap', page,
  say: 'Set one trap, send it to everybody you know and see who falls for it.',
  how: ['You get four groups of words and choose four from each. Some words could pass for another group, and those are your decoys.',
    'Then you name your bait, the one word you think will fool people.',
    'Anybody with the link can have a go whenever they like, without signing in.',
    'You see how many people took the bait, and which other words caught them out.']};
mp.modes.push(mode);
})();

;
// mp/table.js
/* The pages around the games: the list, each game's front page, joining with a link or a code, invitations, your own games, and what
   you can shout across the table. */
(() => {
'use strict';
const mp = window.mp, {el, cue} = mp, cloud = window.Corkboard.cloud, page = document.documentElement, main = document.querySelector('main');
let open = null, turn = 0;
const mode = id => mp.modes.find(x => x.id === id);
const link = (md, code) => `${window.MP_HOME || location.origin + location.pathname}#${md.id}-${code}`;
// Something a page only sometimes needs, such as a game's own word list, fetched the first time it does
const HERE = document.currentScript.src, loads = {};
const load = src => loads[src] || (loads[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src + (HERE.match(/\?.*/) || [''])[0]; s.onload = ok; s.onerror = () => { delete loads[src]; s.remove(); no(new Error('offline')); }; document.head.append(s); }));
const btn = (label, fn, cls = '') => el('button', {class: 'btn ' + cls, type: 'button', onclick: fn}, label);
const dark = matchMedia('(prefers-color-scheme: dark)');
function dress(md) {
  if (md && md.game) page.dataset.game = md.game; else delete page.dataset.game;
  const meta = document.querySelector('meta[name="theme-color"]'), isDark = page.dataset.theme ? page.dataset.theme === 'dark' : dark.matches;
  if (meta) meta.content = isDark ? '#000000' : md && md.game ? getComputedStyle(page).getPropertyValue(`--${{'red-herring': 'yellow', knot: 'orange', 'thread-the-needle': 'blue', 'running-stitch': 'pink'}[md.game]}`).trim() : '#ffffff';
  title = md ? `${md.name} on Corkboard` : 'Corkboard multiplayer';
  document.title = title;
}
// When it's your move and you're looking at another tab, this one's title says so until you come back.
let title = '';
const call = text => { if (document.visibilityState === 'hidden' && text) document.title = text; };
document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'hidden') document.title = title; });
function close() { if (open) { open.ctl && open.ctl.destroy(); open.m && open.m.close(); } open = null; shouting(null); }

async function route() {
  let h = decodeURIComponent(location.hash.slice(1)).toLowerCase();
  // From a message that it's your turn, or from your own games: .me means you're already in this one. An email's link ends in a pass
  // instead, for a browser that doesn't know you yet.
  const t = ++turn, tail = (h.match(/\.(me|[0-9a-f-]{36})$/) || [])[1];
  if (tail) { h = h.slice(0, -tail.length - 1); history.replaceState(null, '', '#' + h); }
  const md = mp.modes.slice().sort((a, b) => b.id.length - a.id.length).find(x => h === x.id || h.startsWith(x.id + '-')), rest = md && h.length > md.id.length ? h.slice(md.id.length + 1) : '';
  if (open && open.hash === h) return;
  close();
  main.replaceChildren();
  main.className = '';
  scrollTo(0, 0);
  dress(md);
  if (window.Corkboard.native) window.Corkboard.native.moved();
  const seen = window.Corkboard && window.Corkboard.count;
  if (seen) seen.page(md ? 'mp-' + md.id : 'multiplayer');
  const answer = h.match(/^(yes|stop)-([0-9a-f-]{36})$/);
  if (answer) return mp.answer(main, answer[1], answer[2]);
  if (!md) return home();
  if (tail && tail !== 'me' && mp.isCode(rest)) {
    main.append(el('p', {class: 'mp-wait'}, 'Finding the game…'));
    await mp.ask('use_pass', {p_code: rest, p_key: tail}).catch(() => {});
    if (t !== turn) return;
    main.replaceChildren();
  }
  if (md.page) { open = {hash: h, ctl: md.page(main, rest, {front, dress: game => dress({...md, game}), call})}; return; }
  if (!rest) return front(md);
  if (rest === 'solo') return start(md, mp.solo(md.id, md.bots), h);
  if (!mp.isCode(rest)) return front(md, 'That link isn’t a game we know. Check the code, or start a new one.');
  main.append(el('p', {class: 'mp-wait'}, 'Finding the game…'));
  let m;
  try { m = await mp.open(rest); } catch (e) {
    if (t !== turn) return;
    lostPage(md, e.message === 'missing' ? rest : '');
    return;
  }
  if (t !== turn) { m.close(); return; }
  if (m.head.game !== md.id && mode(m.head.game)) { m.close(); location.replace(`#${m.head.game}-${rest}`); return; }
  // No need to ask who you are if you've just come from your own games, or if there's no other seat you could mean
  if (!m.me && m.maybe && (tail || Object.keys(m.seats).length >= md.max)) m.settle(m.maybe);
  if (m.me) return start(md, m, h);
  join(md, m, h);
}
// There's no such game, or no way to reach it
function lostPage(md, code) {
  main.replaceChildren(el('div', {class: 'mp-front'}, el('h1', null, md.name), el('p', {class: 'mp-say'}, code ? `There’s no game called ${mp.sayCode(code)}. Check the code with whoever sent it.` : 'We can’t reach the other players right now. Check your connection and try again.'),
    el('div', {class: 'mp-row'}, code ? null : btn('Try again', () => { open = null; route(); }, 'go'), el('a', {class: 'btn', href: '#' + md.id}, 'Back'))));
}

function home() {
  const mine = el('div');
  main.append(el('h1', {class: 'mp-h1'}, 'Multiplayer'), el('p', {class: 'mp-say'}, mp.words.intro), mine, codeBox(),
    el('nav', {class: 'mp-list', 'aria-label': 'Games'}, mp.modes.map(x => el('a', {class: 'mp-block', href: '#' + x.id, 'data-game': x.game}, el('span', null, x.say), el('b', null, x.name), el('small', null, x.players)))));
  yours(mine);
}
function codeBox() {
  const input = el('input', {id: 'code', type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', placeholder: 'blue teapot'}), said = el('p', {class: 'mp-note', role: 'status', hidden: true});
  return el('form', {class: 'mp-code', onsubmit: async e => {
    e.preventDefault();
    const c = input.value.trim().toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
    said.hidden = false;
    if (!mp.isCode(c)) { said.textContent = 'A code is two words, such as “blue teapot”.'; return; }
    said.textContent = 'Looking for it…';
    try { const g = await mp.find(c); if (g) location.hash = `${g}-${c}`; else said.textContent = `There’s no game called ${mp.sayCode(c)}.`; } catch (x) { said.textContent = 'Can’t reach the other players right now. Try again in a moment.'; }
  }}, el('label', {for: 'code'}, 'Got a code from someone?'), el('div', {class: 'mp-row'}, input, el('button', {class: 'btn', type: 'submit'}, 'Join')), said);
}
const nameBox = (label = 'Your name') => { const i = el('input', {id: 'name', type: 'text', maxlength: 14, autocomplete: 'nickname', spellcheck: 'false', value: mp.name() || (cloud.state.name || '').slice(0, 14)}); return {i, box: el('div', {class: 'mp-name'}, el('label', {for: 'name'}, label), i), get: fallback => { const n = i.value.replace(/\s+/g, ' ').trim().slice(0, 14); mp.name(n); return n || fallback; }}; };

/* A game's front page. o.press(name): what the main button does, if it isn't starting a match; it can throw an error with something to say. */
function front(md, problem, o = {}) {
  const n = nameBox(), said = el('p', {class: 'mp-note', role: 'status', hidden: !problem}, problem || ''), mine = el('div');
  const friends = md.friends || 'Play with a friend', solo = md.solo || 'Try it against Corkboard';
  const go = btn(friends, async () => {
    go.disabled = true;
    go.textContent = 'Setting it up…';
    try { if (o.press) o.press(n.get('')); else { const m = await mp.create(md.id, n.get('Player 1'), md.make ? md.make() : {}); m.close(); location.hash = `${md.id}-${m.code}`; } }
    catch (e) { if (!['offline', 'locked', 'busy'].includes(e.message)) console.error(e); said.hidden = false; said.textContent = e.say || (e.message === 'locked' ? mp.words.locked : 'We can’t reach the other players right now. You can still try it on your own.'); go.disabled = false; go.textContent = friends; }
  }, 'go');
  main.append(el('div', {class: 'mp-front'},
    el('h1', null, md.name), el('p', {class: 'mp-say'}, md.say),
    n.box,
    el('div', {class: 'mp-row'}, go, md.bots ? btn(mp.hasSolo(md.id) ? md.carry || solo.replace('Try it', 'Carry on') : solo, () => { n.get(''); location.hash = md.id + '-solo'; }) : null,
      md.bots && mp.hasSolo(md.id) ? btn('Start over', () => { n.get(''); mp.endSolo(md.id); location.hash = md.id + '-solo'; }) : null),
    said, codeBox(), mine,
    el('section', {class: 'mp-how'}, el('h2', null, 'How it works'), md.how.map(x => el('p', null, x)))));
  yours(mine, md);
}

// ---------- your games ----------
// Every game this player has a seat in, on any device they've signed in on, and what's going on in it. Nothing is asked for a visitor who
// has never played.
const hidden = () => mp.keep.get('mp-gone') || [];
const names = m => m.others().map(o => o.name);
async function yours(host, md) {
  if (!cloud || !cloud.hasStoredSession()) return;
  let all;
  try { all = await mp.peek('my_games'); } catch (e) { return; }
  if (!all || !host.isConnected) return;
  const rows = [];
  (all.matches || []).forEach(x => {
    const g = mode(x.head && x.head.game);
    if (!g || g.page || hidden().includes(x.code)) return;
    const m = new mp.Match(x.code, false);
    Object.assign(m, {head: x.head, seats: Object.fromEntries(Object.entries(x.seats).filter(([, s]) => s)), me: x.yours[0]});
    let s;
    try { s = g.gist ? g.gist(m, false) : null; } catch (e) { s = null; }
    const who = names(m);
    rows.push({md: g, code: x.code, at: x.touched, turn: !!(s && s.turn), say: s ? s.say : who.length ? `With ${mp.list(who)}` : 'Nobody has joined yet'});
  });
  (all.traps || []).forEach(x => { const g = mp.modes.find(y => y.page); if (g && !hidden().includes(x.code)) rows.push({md: g, code: x.code, at: x.touched, turn: false, say: mp.traps.gist(x)}); });
  const show = rows.filter(r => !md || r.md === md).sort((a, b) => b.turn - a.turn || (a.at < b.at ? 1 : -1)).slice(0, md ? 12 : 8);
  if (!show.length) return;
  host.replaceChildren(el('section', {class: 'mp-yours'}, el('h2', null, 'Your games'), el('ul', {class: 'mp-games'}, show.map(r => el('li', {class: r.turn ? 'mp-turn' : '', 'data-game': r.turn ? r.md.game || '' : null},
    el('a', {href: `#${r.md.id}-${r.code}${r.md.page ? '' : '.me'}`}, md ? null : el('b', null, r.md.name), el('span', null, r.say)),
    el('button', {class: 'mp-link', type: 'button', 'aria-label': `Take ${r.md.name}, ${mp.sayCode(r.code)}, off this list`, onclick: e => { mp.keep.set('mp-gone', [r.code, ...hidden()].slice(0, 60)); mp.forget(r.code); const s = e.target.closest('section'); e.target.closest('li').remove(); if (!s.querySelector('li')) s.remove(); }}, 'Hide')))), mp.bell('it’s my turn', 'it’s your turn')));
}

function join(md, m, h) {
  const host = m.others()[0], full = Object.keys(m.seats).length >= md.max, n = nameBox(), said = el('p', {class: 'mp-note', role: 'status', hidden: true});
  const sit = btn('Join', async () => {
    sit.disabled = true;
    const s = await m.sit(n.get(`Player ${Object.keys(m.seats).length + 1}`), md.max).catch(() => null);
    if (s) return start(md, m, h);
    said.hidden = false;
    said.textContent = Object.keys(m.seats).length >= md.max ? 'Somebody else just took the last seat.' : mp.words.sit;
    sit.disabled = false;
  }, 'go');
  n.i.addEventListener('keydown', e => { if (e.key === 'Enter' && !sit.disabled) sit.click(); });
  const back = m.maybe ? btn(`Carry on as ${m.seats[m.maybe].name}`, () => { m.settle(m.maybe); start(md, m, h); }, 'go') : null;
  open = {hash: h, m};
  main.replaceChildren(el('div', {class: 'mp-front'}, el('h1', null, md.name),
    el('p', {class: 'mp-say'}, m.maybe ? 'You already have a seat in this game.' : full ? 'This game is full. You can start one of your own.' : md.joins(host ? host.name : 'Someone')),
    back ? el('div', {class: 'mp-row'}, back) : null,
    full ? el('div', {class: 'mp-row'}, el('a', {class: 'btn', href: '#' + md.id}, 'Start a new game')) : [m.maybe ? el('p', null, md.max > 2 ? 'Or join as another player, to try it out yourself.' : 'Or join as another player, to try both sides yourself.') : null, n.box, el('div', {class: 'mp-row'}, sit), said],
    el('section', {class: 'mp-how'}, el('h2', null, 'How it works'), md.how.map(x => el('p', null, x)))));
}

// ---------- getting somebody else in ----------
// The code as a square to point a phone's camera at, for whoever is in the same room
function square(url) {
  const box = el('button', {class: 'mp-qr', type: 'button', 'aria-label': 'Show the square to scan, bigger', hidden: true});
  load('mp/qr.js').then(() => {
    const q = mp.qr(url), n = q.length, t = document.createElement('template');
    t.innerHTML = `<svg viewBox="-3 -3 ${n + 6} ${n + 6}" aria-hidden="true" shape-rendering="crispEdges"><path d="${q.map((r, y) => r.map((x, i) => (x ? `M${i} ${y}h1v1h-1z` : '')).join('')).join('')}"/></svg>`;
    box.append(t.content.firstChild);
    box.hidden = false;
    box.addEventListener('click', () => {
      const d = el('dialog', {class: 'mp-card mp-scan', 'aria-label': 'Scan to join'}, box.firstChild.cloneNode(true), el('p', null, 'Point a phone’s camera at this to join.'), btn('Close', () => d.close(), 'go'));
      d.addEventListener('close', () => d.remove());
      d.addEventListener('click', e => { if (e.target === d) d.close(); });
      document.body.append(d);
      d.showModal();
    });
  }).catch(() => {});
  return box;
}
/* The link and the code for someone else to join with. small: just the button. o.text: what a phone sends along with the link; o.note: what to say under it */
function invite(md, code, small, o = {}) {
  const url = link(md, code), b = btn('Copy the link', async () => {
    try { await navigator.clipboard.writeText(url); b.textContent = 'Copied'; } catch (e) { box.hidden = false; box.focus(); box.select(); }
    setTimeout(() => { b.textContent = 'Copy the link'; }, 1800);
  }, small ? '' : 'go');
  // Phones have their own way of sending a link to someone
  const send = mp.words.share && navigator.share && matchMedia('(pointer: coarse)').matches ? btn('Send the link', () => { navigator.share({title: `${md.name} on Corkboard`, text: o.text || `Play ${md.name} with me`, url}).catch(() => {}); }, small ? '' : 'go') : null;
  if (send) b.classList.remove('go');
  const box = el('textarea', {class: 'rh-copybox', rows: 2, readonly: true, hidden: true, 'aria-label': 'Link to this game'}, url);
  return el('div', {class: 'mp-invite'}, small ? null : el('p', {class: 'mp-bigcode'}, mp.sayCode(code)), el('div', {class: 'mp-row'}, send, b), box, small ? null : el('p', {class: 'mp-small'}, o.note || mp.words.invite), small ? null : square(url));
}

// ---------- shouting across the table ----------
// A few things to say to the others while the game goes on. They go over the live channel and nobody keeps them.
const SAY = ['Ha!', 'Ouch', 'Nice one', 'Hurry up', 'No way', 'Oops', 'Again?', 'Well played'];
const menu = document.querySelector('.menu'), heard = el('div', {class: 'mp-heard', role: 'status', 'aria-live': 'polite'});
let mouth = null;
document.body.append(heard);
function shouting(m) {
  if (mouth) { mouth.off(); mouth.b.remove(); mouth.box.remove(); mouth = null; heard.replaceChildren(); }
  if (!m || m.local || !m.hear) return;
  const last = {}, box = el('div', {class: 'mp-shouts', hidden: true}, SAY.map((x, i) => el('button', {class: 'btn', type: 'button', onclick: () => shout(i)}, x)));
  const b = el('button', {class: 'mp-mouth', type: 'button', 'aria-expanded': 'false', hidden: true, onclick: () => fold(!box.hidden)}, 'Shout');
  const fold = shut => { box.hidden = shut; b.setAttribute('aria-expanded', String(!shut)); };
  let quiet = 0, tidy = 0;
  function shout(i) {
    fold(true);
    if (Date.now() < quiet) return;
    quiet = Date.now() + 900;
    m.say({shout: [i, Date.now()]});
    bubble(m.me, i);
    clearTimeout(tidy);
    tidy = setTimeout(() => m.say({shout: null}), 1500);   // so that whoever comes in later doesn't hear it
  }
  function bubble(seat, i) {
    const s = m.seats[seat];
    if (!s || !SAY[i]) return;
    const x = el('p', {class: 'mp-bubble'}, mp.face(seat, s.name), el('span', {class: 'sr'}, `${seat === m.me ? 'You' : s.name}: `), el('b', null, SAY[i]));
    [...heard.children].slice(2).forEach(y => y.remove());
    heard.prepend(x);
    if (seat !== m.me) cue('pick', {n: 3});
    setTimeout(() => x.remove(), 3200);
  }
  const ear = m.hear((seat, live) => { const x = live.shout; if (seat === m.me || !Array.isArray(x) || last[seat] === x[1]) return; last[seat] = x[1]; bubble(seat, x[0]); });
  const look = () => { b.hidden = !m.others().some(o => !o.bot && m.near(o.id)); if (b.hidden) fold(true); }, offs = [m.on(look), ear, m.hear(look)];
  const away = e => { if (!box.hidden && !box.contains(e.target) && e.target !== b) fold(true); }, esc = e => { if (e.key === 'Escape') fold(true); };
  document.addEventListener('pointerdown', away);
  document.addEventListener('keydown', esc);
  menu.prepend(b);
  document.querySelector('.bar').after(box);
  mouth = {b, box, off() { clearTimeout(tidy); offs.forEach(f => f()); document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); }};
  look();
}

async function start(md, m, h) {
  main.replaceChildren();
  open = {hash: h, m};
  if (md.needs) {
    main.append(el('p', {class: 'mp-wait'}, 'Fetching the words…'));
    try { await load(md.needs); } catch (e) {
      if (open && open.m === m) main.replaceChildren(el('div', {class: 'mp-front'}, el('h1', null, md.name), el('p', {class: 'mp-say'}, 'The words didn’t load. Check your connection and try again.'), el('div', {class: 'mp-row'}, btn('Try again', () => start(md, m, h), 'go'))));
      return;
    }
    if (!open || open.m !== m) return;
    main.replaceChildren();
  }
  main.className = 'mp-match';
  open.ctl = md.mount(main, m, {
    leave: () => { location.hash = md.id; },
    dress: game => dress({...md, game}),   // a match can take on another game's colour
    invite: small => invite(md, m.code, small)
  });
  // Moves that aren't getting through, and moves you should know about while you're in another tab
  const lost = el('p', {class: 'mp-lost', role: 'status', hidden: true});
  let was = null;
  const look = () => {
    lost.hidden = !m.trouble;
    lost.textContent = m.trouble ? mp.words[m.trouble] : '';
    if (m.local || !md.gist) return;
    let s;
    try { s = md.gist(m, true); } catch (e) { return; }
    if (s && s.say !== was) { if (was !== null && s.turn) call(s.say); was = s.say; }
  };
  main.append(lost);
  m.on(look);
  look();
  shouting(m);
}
mp.find = async code => { try { const m = await mp.open(code), g = m.head.game; m.close(); return g; } catch (e) { if (e.message !== 'missing') throw e; } return mp.traps && await mp.traps.see(code) ? mp.traps.id : ''; };
Object.assign(mp, {current: () => open && open.m, invite, nameBox, lostPage});
addEventListener('hashchange', route);
route();
})();

