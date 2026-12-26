import{$ as e,$t as t,A as n,At as r,B as i,Bt as a,C as o,Ct as s,D as c,Dt as l,E as u,Et as d,F as f,Ft as p,G as m,Gt as h,H as g,Ht as _,I as v,It as y,J as b,Jt as x,K as S,Kt as C,L as w,Lt as T,M as E,Mt as D,N as O,Nt as k,O as A,Ot as j,P as M,Pt as N,Q as P,Qt as F,R as I,Rt as L,S as ee,St as te,T as ne,Tt as re,U as ie,Ut as ae,V as oe,Vt as se,W as ce,Wt as le,X as ue,Xt as de,Y as fe,Yt as pe,Z as R,Zt as me,_ as he,_t as ge,a as _e,an as ve,at as ye,b as be,bt as xe,c as Se,cn as Ce,ct as we,d as Te,dt as z,en as Ee,et,f as tt,ft as nt,g as rt,gt as it,h as at,ht as ot,i as st,in as ct,it as lt,j as ut,jt as dt,k as ft,kt as pt,l as mt,ln as B,lt as ht,m as gt,mt as _t,n as vt,nn as yt,nt as bt,o as xt,on as St,ot as Ct,p as wt,pt as Tt,q as Et,qt as en,r as tn,rn as nn,rt as rn,s as an,sn as on,st as sn,t as cn,tn as ln,tt as un,u as dn,ut as fn,v as pn,vt as mn,w as hn,wt as gn,x as _n,xt as vn,y as yn,yt as bn,z as xn,zt as Sn}from"./visual-models-CMcJSQXM.js";import{t as Cn}from"./body-contacts-yrFNv_YA.js";import{i as wn,n as Tn,r as En,t as er}from"./three-webgl-QiAI31OG.js";import{$n as V,An as tr,At as nr,B as rr,Bn as ir,Ct as ar,D as or,Dn as sr,Dt as cr,E as lr,Et as ur,F as dr,Fn as fr,G as pr,H as mr,Hn as hr,In as gr,It as _r,K as vr,Ln as yr,M as H,Nn as br,O as xr,Ot as Sr,P as Cr,Pn as wr,Qn as Tr,R as Er,Rn as ei,Sn as ti,St as ni,T as ri,Tt as ii,U as ai,Un as oi,V as si,W as ci,Wn as li,X as ui,Y as di,Z as fi,Zn as pi,_ as mi,_n as hi,a as gi,b as _i,bn as vi,c as yi,ct as bi,dt as xi,er as Si,et as Ci,f as U,gn as wi,gt as Ti,h as Ei,ht as ea,i as ta,it as na,j as ra,jn as ia,kn as aa,l as oa,lt as W,m as sa,mt as ca,nr as la,nt as ua,o as da,ot as G,pt as fa,q as pa,r as ma,tr as ha,u as ga,ut as _a,v as va,vn as ya,vt as ba,wt as xa,xt as Sa,z as Ca,zn as wa}from"./three-core-CU6UBh2M.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function Ta(e){return e<0?e>=-1?3:e>=-2?2:+(e>=-3):e<2.5?4:0}var Ea=[141,675],eo=(e,t)=>e+40+64*t;function to(e,t){for(let n of Ea)for(let r=0;r<3;r++){let i=(eo(n,r)-512)/64;function a(t){let n=t*Math.PI/12,r=Math.cos(n),a=Math.sin(n),o=(t,n)=>e(-.54-n,i+t*r,6.62+.93*t*a),s=.095+.31*Math.max(0,a)**.7;return[o(.464,0),o(.454,.065),o(.426,.089),o(.39,.089),o(.372,0),o(.416,s),o(.394,s)]}let o=a(0);for(let e=1;e<=24;e++){let n=a(e),r=(e,r,i)=>t(o[e],n[e],n[r],o[r],i);r(0,1,2106412),r(1,2,8752532),r(2,3,3423043),r(3,4,1448222),e<=12&&(r(2,5,4212818),r(5,6,7831946),r(6,3,1251615)),o=n}}}function no(e,t,n){return t(1536,192,t=>{t.scale(1.5,1.5);let r=t.createLinearGradient(0,0,0,128);r.addColorStop(0,`#31373d`),r.addColorStop(.14,`#171b21`),r.addColorStop(.81,`#111619`),r.addColorStop(1,`#080c0e`),t.fillStyle=r,t.fillRect(0,0,1024,128);for(let e of[0,896])for(let n=0;n<5;n++)for(let r=0;r<5;r++)t.fillStyle=(n+r)%2?`#151c22`:`#e9e7e1`,t.fillRect(e+4+n*24,4+r*24,24,24);for(let e of Ea){t.fillStyle=`#070a0c`,t.fillRect(e,21,208,86),t.fillStyle=`#494e51`,t.fillRect(e,17,208,4),t.fillStyle=`#212932`,t.fillRect(e,107,208,3);for(let n of[0,1,2]){let r=eo(e,n),i=t.createRadialGradient(r,54,0,r,64,30);i.addColorStop(0,`#3a3231`),i.addColorStop(.72,`#18191c`),i.addColorStop(.84,`#0f1215`),i.addColorStop(.91,`#555a5f`),i.addColorStop(1,`#101316`),t.fillStyle=i,t.beginPath(),t.arc(r,64,30,0,Math.PI*2),t.fill()}for(let n of[e+5,e+203])for(let e of[27,100])t.fillStyle=`#a8acad`,t.fillRect(n-1,e-1,3,3)}t.fillStyle=n;for(let e of[361,657])t.fillRect(e,14,6,100);t.font=`italic 90px Anton,Impact,sans-serif`,t.textAlign=`center`,t.fillStyle=`#faf7ee`,t.fillText(e,505,102,244)})}function ro(e){let t=e?.firstElementChild,n=0;return(r,i=r,a=6)=>{if(!t?.isConnected)return;let o=new DOMMatrixReadOnly(getComputedStyle(t).transform).a;n=Math.max(n,o,r);for(let e of t.getAnimations())e.cancel();t.style.animation=`none`;let s=e=>`scaleX(${e})`,c=250+a*1e3;t.animate([{transform:s(o),easing:`ease-out`},{transform:s(n),offset:250/c,easing:`cubic-bezier(0.1, 0.6, 0.3, 1)`},{transform:s(Math.max(n,i))}],{duration:c,fill:`forwards`}),e.setAttribute(`aria-valuenow`,Math.round(n*100))}}function io(e,t,n,r){let i=(n-t)/r.length,a=0,o=()=>e(t+i*a,Math.min(n,t+i*(a+.85)));return o(),Promise.all(r.map(e=>Promise.resolve(e).then(e=>(a++,o(),e))))}async function ao(e,t){let n=await fetch(`/api/`+e,t?{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(t),keepalive:!0}:{});if(!n.ok)throw Object.assign(Error(`Request failed`),{status:n.status});return n.json()}var oo=()=>ao(`session`),so=(e,t,n)=>ao(`login`,{handle:e,guest:t,...n}),co=(e,t,n,r)=>ao(`shop`,{handle:e,item:t,action:n,kit:r}),lo=(e,t,n,r,i)=>ao(`start`,{handle:e,id:t,course:n,kit:r,difficulty:i}),uo=()=>ao(`logout`,{}),fo=e=>`wfPending:`+e,po=null,mo=[],ho=``;function go(){try{localStorage.setItem(fo(ho),JSON.stringify(mo))}catch{}}var _o;function vo(e=0){_o=e;let t=e?B(e===401?`세션 만료 · 새로고침`:`저장 대기 · 재시도`):``,n=document.querySelector(`#sync`);n.textContent=t,n.hidden=!t}var yo;function bo(e,t){yo=t,ho=e;try{mo=JSON.parse(localStorage.getItem(fo(ho)))||[]}catch{mo=[]}mo.length&&So()}function xo(e,t){if(!ho)return;mo.length>1&&!mo.at(-1).race&&mo.at(-1).state.kit===e.kit&&mo.pop();let{wins:n,records:r,...i}=e;return mo.push({handle:ho,state:structuredClone(i),race:t}),go(),So()}function So(){return po||=(async()=>{try{for(;mo.length;){let e;try{e=await ao(`save`,mo[0])}catch(e){if(e.status!==403||mo[0].state?.difficulty!==void 0)throw e;mo.shift(),go();continue}mo[0].race&&yo?.(e,mo[0].race.id),mo.shift(),go()}return vo(),!0}catch(e){return vo(e.status||500),!1}})().finally(()=>po=null)}function Co(){ve(()=>vo(_o)),document.querySelector(`#sync`).onclick=async()=>{_o===401?location.reload():await So()},addEventListener(`online`,()=>So())}var wo=e=>Math.floor(e/6e4)+`:`+String(Math.floor(e/1e3)%60).padStart(2,`0`)+`.`+String(e%1e3).padStart(3,`0`);function To(e,t,n,r,i){let a={mine:!1,course:r,order:`fast`,page:0},o=e.querySelector(`.timings`),s=e.querySelector(`.pageNumber`),c=e.querySelector(`[data-list=prev]`),l=e.querySelector(`[data-list=next]`),u=0,d=async()=>{let r=++u;c.disabled=l.disabled=!0,o.textContent=B(`기록을 불러오는 중…`),s.textContent=a.page+1;for(let t of e.querySelectorAll(`[data-course]`))t.setAttribute(`aria-pressed`,+t.dataset.course===a.course);let d=i[a.course];e.querySelector(`.recordBest`).textContent=a.course<0?B(`전체 서킷`):d?B(`내 최고 `)+wo(Math.round(d.race*1e3))+`　/　LAP `+wo(Math.round(d.lap*1e3)):B(`개인 기록 없음`);for(let t of e.querySelectorAll(`[data-list=all],[data-list=mine]`))t.setAttribute(`aria-pressed`,t.dataset.list===`mine`===a.mine);try{await So();let i=await ao(`records`,{...a,handle:t});if(r!==u)return;e.scrollTop=0,s.textContent=a.page+1+` / `+i.pages+`　·　`+i.total+B(`건`),c.disabled=!a.page,o.scrollTop=0,l.disabled=!i.more,o.textContent=``,i.runs.length||(o.textContent=B(`아직 완주 기록이 없습니다.`));for(let e of i.runs){let r=document.createElement(`div`);r.className=`timing`+(e.handle===t?` self`:``);let i=!a.mine&&e.position>0&&e.position<=3;r.innerHTML=`<span class="rank">${i?n(`cup`):``}${a.mine?St(e.place):e.position??`—`}</span>
       <strong></strong><span>${nt[e.kit][0]}</span>
       <span>${it[e.course][0]}</span><time>${new Date(e.finished_at*1e3).toLocaleString(`sv-SE`).slice(2,16)}</time>
       <b>${wo(e.finish_ms)}</b><b>${wo(e.best_lap)}</b>`,i&&r.firstChild.classList.add(`trophy`+e.position),r.querySelector(`strong`).textContent=e.handle,r.querySelector(`strong`).title=e.handle,o.append(r)}}catch{r===u&&(o.textContent=B(`기록을 불러오지 못했습니다. 다시 선택해 주세요.`))}};for(let t of e.querySelectorAll(`[data-course]`))t.onclick=()=>{a.course=Number(t.dataset.course),a.page=0,d()};e.querySelector(`[name=order]`).onchange=e=>{a.order=e.target.value,a.page=0,d()};for(let t of e.querySelectorAll(`[data-list]`))t.onclick=()=>{let n=t.dataset.list;n===`next`?a.page++:n===`prev`?a.page--:(a.mine=n===`mine`,a.page=0,e.querySelector(`[name=order]`).value=a.order=a.mine?`latest`:`fast`,e.querySelector(`.rankNote`).textContent=a.mine?B(`왼쪽 순위는 해당 경기의 최종 순위입니다.`):B(`코스별 개인 최고 기록에 순위를 표시합니다.`)),d()};d()}var Eo=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@0a6979bc267cf45639b6602891ab59acad6981ca/assets/horizons-Dv4WRu-E.webp`,es=new URL(`echo-k-NSuGvU.jpg`,import.meta.url).href,ts=new URL(`iron-valley-B5MLL16-.jpg`,import.meta.url).href,ns=new URL(`storm-ridge-C8wL2HHh.jpg`,import.meta.url).href,rs=new URL(`prism-ice-CSCSOLby.jpg`,import.meta.url).href,is=new URL(`echo-woods-Kq6R9DqW.jpg`,import.meta.url).href,as=new URL(`azure-coast-utqrcfc0.jpg`,import.meta.url).href,os=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@0a6979bc267cf45639b6602891ab59acad6981ca/assets/tempest-DATEdtcw.webp`;function ss(e){"@babel/helpers - typeof";return ss=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},ss(e)}function cs(e,t){if(ss(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(ss(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function ls(e,t,n){return(t=function(e){var t=cs(e,`string`);return ss(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var us={gas:[`가속`,`KeyW`],brake:[`제동`,`KeyS`],left:[`왼쪽`,`KeyA`],right:[`오른쪽`,`KeyD`],drift:[`드리프트`,`Space`],boost:[`니트로`,`Shift`],fire:[`주무기`,`KeyF`],rocket:[`로켓`,`KeyE`],item:[`아이템`,`KeyQ`],look:[`후방 확인`,`KeyC`],weapon:[`다음 무기`,`KeyR`],center:[`조준 초기화`,`KeyH`],aimLeft:[`조준 ←`,`KeyJ`],aimRight:[`조준 →`,`KeyL`],aimUp:[`조준 ↑`,`KeyI`],aimDown:[`조준 ↓`,`KeyK`]};nn(us,[0]);var ds={ArrowLeft:`left`,ArrowRight:`right`,ArrowUp:`gas`,ArrowDown:`brake`},fs=()=>Object.fromEntries(Object.entries(us).map(([e,[,t]])=>[e,t])),ps=e=>/^Shift(Left|Right)$/.test(e)?`Shift`:e,ms=e=>e.replace(/^Key|^Digit/,``).toUpperCase();function hs(e,t){return ds[t]??Object.keys(e).find(n=>e[n]===ps(t))}var gs=e=>/^(Key[A-Z]|Space|Shift|Digit[09]|Numpad[0-9]|Comma|Period|Slash|Semicolon|Quote|BracketLeft|BracketRight|Minus|Equal)$/.test(e)&&e!==`KeyM`;function _s(e){let t=fs();if(!e)return t;for(let n of Object.keys(t)){if(!gs(e[n]))return fs();t[n]=e[n]}return new Set(Object.values(t)).size===Object.keys(t).length?t:fs()}function vs(e,t,n){let r=ps(n);if(!gs(r)||!Object.hasOwn(us,t))return!1;let i=hs(e,r);return i&&(e[i]=e[t]),e[t]=r,!0}var ys=`wreckfang.touch.v1`;function bs(e){let t=(e,t,n,r)=>Number.isFinite(e)?Math.max(t,Math.min(e,n)):r;return{size:t(e?.size,85,125,100),lift:t(e?.lift,0,100,0),right:e?.right===!0,dragFire:e?.dragFire===!0,autoAim:e?.autoAim!==!1}}function xs(e){try{localStorage.setItem(ys,JSON.stringify(bs(e)))}catch{}}function Ss(e,t,n,r){let i=e-n.box.left-n.box.width/2,a=r.buttons?Math.abs(i)<3||n.direction&&Math.sign(i)!==n.direction&&Math.abs(i)<7?0:Math.sign(i):function(e,t,n){let r=(e-t.left)*2/t.width-1,i=Math.max(0,(Math.abs(r)-.055)/.49);return i?Math.sign(r)*Math.min(1,i**(100/n)):0}(e,n.box,r.steering);a&&(n.direction=Math.sign(a));let o=n.y-t,s=Math.max(35,Math.min(52,(n.box.height||84)*.5));n.drift=n.key===`drift`||o>=s*(n.drift?.47:1);let c=n.drift?{drift:!0}:{};return(n.key!==`drift`||Math.abs(e-n.x)>=10)&&(c.steer=a),c}var Cs=class{reset(){this.direction=0,this.duration=0,this.braking=!1,this.tap=0,this.tapTime=0,this.lastTurn=0,this.turnTime=0}constructor(){this.reset()}tapDirection(e){this.tap=e,this.tapTime=e?.085:0}sample(e,t,n,r){let i=e.player,a=t.steer??(this.tapTime>0?this.tap:+!!t.right-!!t.left);this.tapTime=Math.max(0,this.tapTime-r);let o=Math.sign(a);this.turnTime=o?.4:Math.max(0,this.turnTime-r),o&&(this.lastTurn=o),(o!==this.direction||!o||i.dead)&&(this.duration=0),this.direction=o,this.duration+=r;let s=n.steering/100,c=a;if(o&&!t.drift){let t=this.duration*s,r=e.track.at(i.s),l=o*r.k*i.v**2/(25*i.grip*r.traction),u=o*i.side<-1,d=Math.max(l,(t-.6)/.5,+!!u),f=.64+.36*Math.max(0,Math.min(1,d));if(n.buttons){let e=u?1:Math.min(1,t/.5);c*=f*(1-(1-.3*s)*(1-e)**2)}else c=o*Math.min(Math.abs(a),f)}let l=n.assist&&!t.drift&&!i.dead&&e.t>=0;if(l){let t=e.track.at(i.s),n=e.track.at(i.s+i.v*.14),r=(t.k*.65+n.k*.35)*i.v**2/(50*i.grip*t.traction);(!o||o*r>0)&&(c+=Math.max(-.55,Math.min(.55,r*.64))*(1-Math.abs(c))),o||(c-=Math.max(-.56,Math.min(.56,i.side*.085)))}let u=l&&n.automatic&&!t.boost&&!t.brake?e.corner(i):null;return this.braking=!!u&&(u.brake||this.braking&&u.distance>-5&&i.v>u.speed),{...t,touch:!0,turnIntent:this.turnTime>0?this.lastTurn:0,steer:Math.max(-1,Math.min(1,c)),gas:t.gas&&!this.braking,brake:t.brake||this.braking}}};function ws(e,t,n,r,i,a,o=!1){let s=Math.hypot(e,t)/Math.max(5,n),c=Math.min(1,Math.max(0,(s-.11)/.78)),l=(.81+1.65*c*c*(3-2*c))*a/100*(o?.79:1);return{x:e*l/Math.min(r,810),y:t*l*.69/Math.min(i,650)}}var Ts=class{constructor(){ls(this,`sources`,new Map),ls(this,`held`,{}),ls(this,`automatic`,!1)}press(e,t){this.sources.set(e,t),this.merge()}release(e){this.sources.delete(e)&&this.merge()}reset(e=!1){for(let[t,n]of this.sources)e&&n.gas||this.sources.delete(t);this.merge()}merge(){let e=this.held;for(let t in e)delete e[t];for(let t of this.sources.values())Object.assign(e,t);(this.automatic||e.boost)&&(e.gas=!0),e.brake&&(e.gas=!1,e.boost=!1)}};function Es(){let e=[[.88,-.263,2238258],[.994,-.217,9674149],[1.024,-.181,0xd3d5d4],[1.024,-.123,5529194],[.988,-.097,1712170],[.989,-.066,724754],[.998,-.052,5198679],[.998,.043,3226436],[.987,.056,593171],[.987,.096,1119255],[1.024,.126,0x989a9a],[1.024,.21,4609639],[.996,.246,0xd7dbda],[.959,.269,7700107],[.952,.262,790549],[.899,.262,1514531]],t=[],n=[],r=new U;function i(e,i,a,o){t.push(...e,...i,...a),r.setHex(o);for(let e=0;e<3;e++)n.push(r.r,r.g,r.b)}let a=e.map(([e,t])=>Array.from({length:6},(n,r)=>{let i=Math.PI*r/3;return[Math.sin(i)*e,Math.cos(i)*e,t]}));for(let t=0;t<6;t++){let n=(t+1)%6;i([0,0,e[0][1]],a[0][t],a[0][n],e[0][2]);for(let r=1;r<e.length;r++){let o=a[r-1],s=a[r],c=e[r][2];i(o[t],s[t],o[n],c),i(o[n],s[t],s[n],c)}i([0,0,e.at(-1)[1]],a.at(-1)[n],a.at(-1)[t],e.at(-1)[2])}let o=new da;return o.setAttribute(`position`,new H(t,3)),o.setAttribute(`color`,new H(n,3)),o.computeVertexNormals(),o}function ec(e,t){let n=G.smoothstep(Math.abs(e),.45,9),r=G.smoothstep(Math.abs(t),.62,2.32);return 1-(1-n)*(1-r)}function tc(e,t){let n=Array.from({length:3},()=>new Si(0,0,0,-10)),r={ink:{value:new U(4377343)},now:{value:0},sourceDir:{value:t},jammer:{value:0},hit:{value:n},charge:{value:1},activation:{value:-10}},i=new tr({transparent:!0,depthWrite:!1,blending:2,uniforms:r,vertexShader:`
    varying vec3 eye,face,local;
    void main(){
      vec4 point=modelViewMatrix*vec4(position,1.);
      eye=-point.xyz;
      face=normalMatrix*normal;
      local=position;
      gl_Position=projectionMatrix*point;
    }`,fragmentShader:`
    varying vec3 eye,face,local;
    uniform vec3 ink,sourceDir;
    uniform float now,jammer,charge,activation;
    uniform vec4 hit[3];

    // Hexagons in a wrapped chart. Damp the pole and minified cells
    // before they can alias into bright streaks on a distant car.
    float cells(vec3 p){
      vec2 stride=vec2(1.73205,1.);
      float angle=atan(p.x,p.z+1.e-6);
      vec2 uv=vec2(angle*(8.66025/3.14159265),p.y*3.9);
      vec2 a=mod(uv,stride)-.5*stride;
      vec2 b=mod(uv+.5*stride,stride)-.5*stride;
      vec2 q=abs(dot(a,a)<dot(b,b)?a:b);
      float d=.5-max(dot(q,vec2(.866025,.5)),q.y);
      float aa=clamp(length(fwidth(uv)),.014,.54);
      return (1.-smoothstep(.0,.018+aa*.45,d))*(.031/(.031+.51*aa))
        *(1.-smoothstep(.72,.98,abs(p.y)))*(1.-smoothstep(.21,.51,aa));
    }
    void main(){
      vec3 p=normalize(local);
      vec3 n=normalize(face);
      vec3 v=normalize(eye);
      vec3 light=mat3(viewMatrix)*sourceDir;
      float ndv=clamp(dot(n,v),0.,1.);
      float edge=1.-ndv;
      float fresnel=pow(edge,3.7);
      float glint=pow(max(0.,dot(reflect(-v,n),light)),50.);
      float grid=cells(p);
      float wave=0.,spark=0.,spread=0.;
      float aa=min(.16,length(fwidth(p)));
      for(int j=0;j<3;j++){
        float age=(now-hit[j].w)/.26;
        if(age>=0.&&age<1.){
          float distanceToHit=length(p-hit[j].xyz);
          float d=distanceToHit-age*(2.34-.71*age);
          float width=.029+.083*age+aa;
          float front=1.-smoothstep(.0,width,abs(d));
          float wake=1.-smoothstep(.0,width*1.36,abs(d+.133));
          float fade=(1.-age)*(1.-age*.36);
          wave+=(front+.32*wake)*fade;
          spark+=exp(-7.7*distanceToHit-5.*age);
          spread+=fade*(1.-smoothstep(.0,.33+age,distanceToHit));
        }
      }
      float sweep=(now-activation)*6.5;
      float engage=(sweep>=0.&&sweep<2.4)?1.-smoothstep(.0,.18,abs(p.y+1.15-sweep)):0.;
      float flutter=.5+.5*sin(18.*now+6.*p.y);
      float arc=jammer*(.1+.39*flutter)*(1.-smoothstep(.03,.14,abs(p.y-.7*sin(7.*now+2.*p.x))));
      float intensity=.008+.034*edge+.43*fresnel+.056*grid+.079*glint;
      intensity*=.64+.36*charge;
      intensity+=jammer*(.019+.033*flutter)+.21*engage+arc;
      intensity+=.52*wave+.15*spread+grid*(1.57*wave+.93*spread+.33*engage+.092*jammer);
      vec3 pale=mix(ink,vec3(.66,.94,1.),.24*fresnel);
      vec3 energy=pale*intensity+vec3(.38,.76,1.)*min(1.,spark*2.1+.16*wave);
      float alpha=clamp(max(max(energy.r,energy.g),energy.b),.001,1.);
      gl_FragColor=vec4(energy/alpha,alpha);
      #include <colorspace_fragment>
    }`}),a=new W(e,i);a.name=`deflector`,a.position.y=.87,a.scale.set(1.58,1.53,3.05);let o=new V,s=new nr,c=0;function l(){for(let e of n)e.w=-10;r.activation.value=-10}return{bubble:a,block:function(e,t,r){t&&a.parent&&(a.parent.getWorldQuaternion(s).invert(),o.subVectors(t,e).applyQuaternion(s).sub(a.position).divide(a.scale),!Number.isFinite(o.lengthSq())||o.lengthSq()<1e-8||(o.normalize(),n[c].set(o.x,o.y,o.z,r),c=(c+1)%n.length))},arm:function(e){l(),r.activation.value=e},update:function(e,t,n){a.visible=!e.dead&&!n&&!!(e.shield||e.deflect||e.jam),e.dead?l():a.visible&&(r.now.value=t,r.jammer.value=+!!e.jam,r.ink.value.set(e.jam?0xbe73ff:3590399),r.charge.value=e.jam?1:Math.min(1,e.shield/62))}}}function nc(e){let t=new tr({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{hue:{value:new U},life:{value:0}},vertexShader:`
      varying vec2 point;
      void main(){
        point=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 point;
      uniform float life;
      uniform vec3 hue;
      void main(){
        float radius=length(point);
        float aa=min(.09,fwidth(radius));
        float front=1.-smoothstep(.004,.018+aa,abs(radius-.956));
        float afterglow=1.-smoothstep(.0,.115,abs(radius-.87));
        float flux=.81+.19*cos(dot(point,vec2(37.,42.))+life*12.);
        float a=life*(.92*front*.019/(.019+aa*.52)+.17*afterglow)*flux;
        gl_FragColor=vec4(mix(hue,vec3(1.),front*.41),a);
        #include <colorspace_fragment>
      }`});t.forceSinglePass=!0;let n=new W(e,t);return n.name=`supply-pulse`,n}var rc=new U(0xffffff);function ic(e,t,n,r,i){let a=new U(r),o=a.clone().lerp(rc,.45),s=a.clone().multiplyScalar(.3),c=e.map(([r,a,o,s,c=0],l)=>{let u=t+a,d=e[Math.max(0,l-1)],f=e[Math.min(e.length-1,l+1)],p=Math.atan2(r*(f[1]-d[1]),f[0]-d[0]),m=r*Math.cos(u),h=r*Math.sin(u),g=-Math.sin(u+p),_=Math.cos(u+p);return[[-.5,-i],[-.5,-.007],[-.36,0],[.36,0],[.5,-.007],[.5,-i]].map(([e,t])=>[n*(s+t+c*e),m+g*e*o,h+_*e*o])}),l=[],u=[],d=new V,f=new V,p=new V,m=new V;for(let e=1;e<c.length;e++){let t=c[e-1],n=c[e];m.set(0,0,0);for(let e of[t,n])for(let t of[0,5])m.add(d.fromArray(e[t]).multiplyScalar(.25));for(let e=0;e<5;e++){let r=e===2?a:e===1||e===3?o:s;for(let i of[[t[e],n[e],n[e+1]],[t[e],n[e+1],t[e+1]]]){d.fromArray(i[0]),f.fromArray(i[1]).sub(d),p.fromArray(i[2]).sub(d),f.cross(p).dot(d.sub(m))<0&&i.reverse();for(let e of i)l.push(...e),u.push(r.r,r.g,r.b)}}}let h=new da;return h.setAttribute(`position`,new H(l,3)),h.setAttribute(`color`,new H(u,3)),h.computeVertexNormals(),h}var ac=(e,t)=>Array.from({length:e+1},(n,r)=>t(r/e)),oc=G.lerp,sc=.309;function cc(e,t,n,{add:r,cyl:i},a=!0){let o=a?9:4,s=(e,i,a=.022)=>{for(let o=0;o<e;o++)r(ic(i,o*2*Math.PI/e,n,t,a),null,0,0,0)},c=(e,t=.254,n=.238,r=.242)=>e<.55?oc(t,n,e/.55):oc(n,r,(e-.55)/.45);if(e===1)for(let e of[-1,1])s(5,ac(o,t=>{let n=oc(.05,sc,t),r=oc(.027,.047,t*t);return[n,e*r/n,oc(.034,.03,t),c(t)]}));else if(e===2){for(let e of[-1,1])s(12,ac(o,t=>[oc(.06,sc,t),e*oc(-.26,.26,t),oc(.013,.017,t),c(t,.25,.24,.246)+e*.0015]),.018);if(a)for(let e=0;e<12;e++){let t=(e+.5)*Math.PI/6;i(0xd9dbde,.249*n,.291*Math.cos(t),.291*Math.sin(t),.0075,.012,`x`,`trim`,6)}}else if(e===3){s(6,ac(o,e=>[oc(.05,.292,e),0,e<.5?oc(.082,.05,e*2):oc(.05,.092,e*2-1),c(e,.252,.236,.248)]),.03);let e=new ei(.292,.021,a?10:5,a?72:32);e.scale(1,1,.62),r(e,t,.243*n,0,0,0,Math.PI/2);for(let e=0;e<12;e++){let t=(e+.5)*Math.PI/6;i(0xc2c7cb,.258*n,.292*Math.cos(t),.292*Math.sin(t),.0125,.012,`x`,`trim`,6)}}else if(e===4)s(13,ac(o,e=>[oc(.055,sc,e),.62*e**1.35,oc(.018,.047,e),c(e,.254,.243,.245),.012*n*Math.min(1,e*2)]),.018);else if(e===5){s(5,ac(Math.ceil(o/2),e=>[oc(.05,.172,e),0,oc(.066,.052,e),oc(.262,.248,e)]),.03);for(let e of[-1,1])s(5,ac(o,t=>[oc(.152,sc,t),e*oc(.055,.335,t**.9),oc(.032,.025,t),oc(.249,.241,t)]),.024)}else if(e===6){let e=new ia;e.absarc(0,0,.303,0,2*Math.PI,!1);for(let t=0;t<8;t++){let n=t*2*Math.PI/8,r=.235,i=new xa,a=(e,t)=>[e*Math.cos(n+t),e*Math.sin(n+t)];i.moveTo(...a(.15,0)),i.quadraticCurveTo(...a(.15,r),...a(.2,r)),i.lineTo(...a(.235,r)),i.quadraticCurveTo(...a(.272,r),...a(.272,r*.45)),i.lineTo(...a(.272,-.10575)),i.quadraticCurveTo(...a(.272,-.235),...a(.235,-.235)),i.lineTo(...a(.2,-.235)),i.quadraticCurveTo(...a(.15,-.235),...a(.15,0)),e.holes.push(i)}r(new ra(e,{depth:.012,bevelThickness:.005,bevelSize:.005,bevelSegments:a?3:1,curveSegments:a?10:4}),t,.226*n,0,0,0,n*Math.PI/2),r(new mi(.075,.108,.018,a?48:20),t,.251*n,0,0,0,0,-n*Math.PI/2)}}var lc={z:.49},uc=[{room:[.036,.034],tub:!0},{room:[0,.03],tub:!1},{room:[.034,.034],tub:!0},null,{room:[.03,.03],tub:!1},{room:[.034,0],tub:!1},{room:[0,.03],tub:!0},{room:[.036,.036],tub:!0}];function dc({z:e,y:t,radius:n},r=34){let i=[[e-n,-1],[e+n,-1]];for(let a=0;a<=r;a++){let o=Math.PI*a/r;i.push([e+n*Math.cos(o),t+n*Math.sin(o)])}return i.map((e,t)=>{let n=i[(t+1)%i.length];return[n[0]-e[0],n[1]-e[1],e[0],e[1]]})}function fc(e,t,n){let r=Object.keys(e.attributes),i=r.map(t=>e.attributes[t]),{position:a,index:o}=Object.assign({},e.attributes,{index:e.index}),s=new Float32Array(a.count*3),c=new V;for(let e=0;e<a.count;e++)c.fromBufferAttribute(a,e).applyMatrix4(t).toArray(s,e*3);let l=o?o.count:a.count,u=[],d=i.map(()=>[]),f=a.count,p=0,m=(e,t,n)=>({p:e.p.map((e,r)=>e+(t.p[r]-e)*n),data:e.data.map((e,r)=>e.map((e,i)=>e+(t.data[r][i]-e)*n))}),h=e=>(e.id===void 0&&(e.id=f++,e.data.forEach((e,t)=>d[t].push(...e))),e.id);for(let e=0;e+2<l;e+=3){let t=[0,1,2].map(t=>o?o.getX(e+t):e+t),r=null;for(let e of n){let{side:n,inner:a,z:o,y:c,radius:l}=e,u=-9,d=9,f=-9,h=9;for(let e of t)u=Math.max(u,n*s[3*e]),d=Math.min(d,s[3*e+2]),f=Math.max(f,s[3*e+2]),h=Math.min(h,s[3*e+1]);if(u<a||f<o-l||d>o+l||h>c+l)continue;r??=[t.map(e=>({id:e,p:[s[3*e],s[3*e+1],s[3*e+2]],data:i.map(t=>Array.from({length:t.itemSize},(n,r)=>t.getComponent(e,r)))}))];let g=[e=>n*e[0]-a,...(e.edges??=dc(e)).map(([e,t,n,r])=>i=>e*(i[1]-r)-t*(i[2]-n))],_=[];for(let t of r){let n=t,r=[],i=[];for(let[e,t]of g.entries()){if(n.length<3)break;let a=[],o=[];n.forEach((r,s)=>{let c=n[(s+1)%n.length],l=t(r.p),u=t(c.p);if((l>=0?a:o).push(r),l>=0!=u>=0){let t=m(r,c,l/(l-u));a.push(t),o.push(t),e>1&&i.push(t.p)}}),o.length>2&&r.push(o),n=a}n.length<3?_.push(t):(p++,_.push(...r),e.rim.push(...i))}r=_}if(!r)u.push(...t);else for(let e of r)for(let t=1;t<e.length-1;t++)u.push(h(e[0]),h(e[t]),h(e[t+1]))}if(!p)return e;let g=new da;if(r.forEach((e,t)=>{let n=i[t],r=n.itemSize,a=new n.array.constructor(f*r);for(let e=0;e<n.count;e++)for(let t=0;t<r;t++)a[e*r+t]=n.array[n.isInterleavedBufferAttribute?e*n.data.stride+n.offset+t:e*r+t];let o=new gi(a,r,n.normalized);for(let e=0;e<d[t].length;e++)o.setComponent(n.count+Math.floor(e/r),e%r,d[t][e]);g.setAttribute(e,o)}),o)g.setIndex(u);else{let t=g.clone();t.setIndex(u);let n=t.toNonIndexed();return n.userData=e.userData,n}return g.userData=e.userData,g}function pc(e,t=36){let n=new Float32Array(t+1);for(let[r,i,a]of e.rim){let o=Math.atan2(i-e.y,a-e.z);if(o<-.02||Math.abs(r)<e.inner+.05)continue;let s=Math.min(t,Math.max(0,Math.round(o/Math.PI*t)));n[s]=Math.max(n[s],Math.abs(r))}return n}function mc(e,t,n){let r=uc[t];if(!r)return;let{shell:i,wheels:a,mats:o}=e.userData;e.updateMatrixWorld(!0);let s=e.matrixWorld.clone().invert(),c=new ma,l=new ma,u=new bi,d=[];for(let e of a){let{x:n,y:i,z:a}=e.position,f=t===6&&Math.abs(a-lc.z)<.1,p=r.room[+(a>0)];if(!p&&!f||(c.makeEmpty(),e.traverse(e=>{e.isMesh&&e.material===o.tire&&(e.geometry.computeBoundingBox(),u.multiplyMatrices(s,e.matrixWorld),c.union(l.copy(e.geometry.boundingBox).applyMatrix4(u)))}),c.isEmpty()))continue;let m=Math.sign(n);d.push({side:m,z:a,y:i,radius:(c.max.y-c.min.y)/2+p+(f?.034:0),inner:(m>0?c.min.x:-c.max.x)-.025,middle:f,rim:[]})}let f=[];i.traverse(e=>{let t=e;for(;t&&t!==i&&t.name!==`coilover`;)t=t.parent;t===i&&e.isMesh&&!e.isInstancedMesh&&(e.material===o.trim||e.material===o.paint||e.material.isMeshPhysicalMaterial)&&f.push(e)});for(let e of f){let t=e.geometry;e.geometry=fc(t,u.multiplyMatrices(s,e.matrixWorld),d),e.geometry!==t&&t.dispose()}r.tub&&i.add(hc(d,n))}function hc(e,t){let n=new Er,r={p:[],i:[]},i={p:[],i:[]};for(let t of e){let{side:e,z:n,y:a,radius:o,inner:s,middle:c}=t,l=pc(t),u=l.length-1,d=Math.max(...l),f=(t,r,i)=>{let s=-1;for(let[c,l,u]of r){if(!l){s=-1;continue}let r=i(l),d=r.length,f=t.p.length/3;for(let[i,s]of r)t.p.push(e*i,u??a+(o+s)*Math.sin(c),n+(o+s)*Math.cos(c));if(s>=0)for(let e=0;e<d-1;e++){let n=s+e,r=f+e;t.i.push(n,n+1,r+1,n,r+1,r)}s=f}},p=Array.from(l,(e,t)=>[Math.PI*t/u,e]);for(let e=1;e<u;e++)!p[e][1]&&p[e-1][1]&&p[e+1][1]&&(p[e][1]=(p[e-1][1]+p[e+1][1])/2);if(p[0][1]&&p.unshift([0,p[0][1],.24]),p.at(-1)[1]&&p.push([Math.PI,p.at(-1)[1],.24]),f(r,p,e=>[[s,-o*.35],[s,.004],[Math.max(s+.02,e-.002),.004]]),!c)continue;let m=[];for(let e=0;e<=30;e++)m.push([.64+(Math.PI-.64)*e/30,d]);m.push([Math.PI,d,.375]),f(i,m,e=>[[e-.03,-.004],[e+.028,-.012],[e+.043,.002],[e+.044,.028],[e+.03,.052],[e-.004,.066]])}let a=(e,t,r)=>{if(!e.i.length)return;let i=new da;i.setAttribute(`position`,new H(e.p,3)),i.setIndex(e.i),i.computeVertexNormals();let a=new W(i,t);a.name=r,a.castShadow=a.receiveShadow=!0,a.userData.impactProxy=!1,n.add(a)};return a(r,new Ti({color:789775,roughness:.93,side:2}),`arch-tub`),a(i,new ea({color:new U(t).multiplyScalar(.36),metalness:.32,roughness:.354,clearcoat:.96,clearcoatRoughness:.083,side:2}),`arch-lip`),n.name=`wheel-arches`,n}function gc({wheels:e,mats:t}){for(let[n,r]of e.entries())for(let{geometry:e,material:i}of r.children)(i===t.trim||i===t.tire)&&e.setAttribute(`hubIndex`,new hr(new Uint8Array(e.attributes.position.count).fill(n+1),1));for(let e of[t.trim,t.tire]){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.defaultAttributeValues={hubIndex:[0]},e.customProgramCacheKey=()=>n+`-hub`,e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.vertexShader=`attribute float hubIndex; varying float hub;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 hub=hubIndex;`),n.fragmentShader=`varying float hub;
`+n.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
 if(hub>.5)gl_FragColor.a=1.+hub;`)}}}function _c(){let e=()=>Array.from({length:6},()=>new bi),t=e(),n=e(),r=e(),i=e(),a=new Float32Array(6),o=new Int32Array(6).fill(-1);return{uniforms:{hubSpace:{value:n},hubClip:{value:r},hubNow:{value:i},sweepAngle:{value:a}},update(e,s,c,l,u){let d=e.userData.wheels;for(let e=0;e<6;e++){let f=d?.[e];a[e]=0,f?(n[e].copy(f.matrixWorld).invert().multiply(s.matrixWorld),i[e].multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).multiply(f.matrixWorld),l&&o[e]===f.id?(r[e].multiplyMatrices(c,t[e]),a[e]=Math.min(1.52,Math.abs(f.userData.rollRate||0)*Math.min(.009,u))):r[e].copy(i[e]),t[e].copy(f.matrixWorld),o[e]=f.id):o[e]=-1}}}}var vc=`
  uniform mat4 hubSpace[6],hubClip[6],hubNow[6];
  uniform float sweepAngle[6];
  // Integrate an arc in the actual wheel plane. Reject samples where the
  // ray encounters bodywork, the fixed brake, another wheel or the road.
  vec3 rollingExposure(vec3 color,vec3 point,int wheel,float tag){
    float arc=sweepAngle[wheel];
    if(arc<.012)return color;
    vec4 local=hubSpace[wheel]*vec4(point,1.);
    float travel=arc*length(local.yz)/max(.00001,-point.z*texel.y*2.*invProjection[1].y);
    if(travel<.7)return color;
    float total=1.;
    vec3 light=color;
    int count=travel<4.?2:travel<12.?4:8;
    float stepAngle=arc/float(count+1);
    float a=sin(stepAngle),b=cos(stepAngle);
    mat2 turn=mat2(b,a,-a,b);
    vec2 left=local.yz,right=left;
    for(int j=0;j<count/2;j++){
      left=turn*left;
      right=right*turn;
      for(int side=0;side<2;side++){
        vec4 clip=hubNow[wheel]*vec4(local.x,side==0?left:right,1.);
        vec2 uv=.5+.5*clip.xy/max(.001,clip.w);
        if(any(greaterThan(abs(uv-.5),vec2(.5))))continue;
        vec4 sampleColor=textureLod(currentFrame,uv,0.);
        float w=1.-smoothstep(.04,.31,abs(sampleColor.a-tag));
        light+=sampleColor.rgb*w;
        total+=w;
      }
    }
    return mix(color,light/total,smoothstep(.7,2.,travel));
  }
`,yc=(e,t)=>e===6?[-1.593,.56,t.axle]:[-t.axle,t.axle],bc=1448738,xc=6318707,Sc=592911,Cc=[-1,1];function wc(e,t,n,{box:r,beam:i,face:a,cyl:o,add:s,accent:c}){let l=[1,4,5,6].includes(e),u=e>=3&&e<=5,d=[2.35,2.31,2.315,2.287,2.284,2.318,2.34,2.285][e],[f,p]=n.exhaust,m=l?.36:e===3?.15:.207,h=l?.518:e===3?.29:.447,g=yc(e,n),_=[[-2.01,.86,.105],[g[0],1,.167],[g[0]+.52,1.06,0],[g[1]-.49,1.06,0],[g[1],1,.173],[d-.15,.84,.144]];for(let o of Cc){let c=([e,t,n],r,i)=>[o*(h*t+r*.057),m+n+i*.063,e];for(let e=1;e<_.length;e++){let t=_[e-1],n=_[e];for(let e of Cc)a([c(t,e,-1),c(n,e,-1),c(n,e,1),c(t,e,1)],bc,`trim`),a([c(t,-1,e),c(t,1,e),c(n,1,e),c(n,-1,e)],3422529,`trim`);l||a([c(t,1,-1),c(n,1,-1),[0,m+n[2]-.06,n[0]],[0,m+t[2]-.06,t[0]]],bc,`trim`)}l&&i([o*h,m,g[0]+.52],[-o*h,m,g[1]-.49],.038,xc);let u=o*f,v=e===3?.079:e===2||l?.102:.086;i([o*h*.68,m+.082,.93],[u,p,d-.15],v*.79,8414283);let y=(e,n)=>s(new fi(n.map(([e,t])=>new Tr(e*v,t)),t?12:32),e,u,p,d,Math.PI/2);if(y(xc,[[.8,-.22],[.97,-.155],[.97,.02]]),y(4208961,[[.97,.02],[1.115,.051],[1.115,.122]]),y(l?0xae754a:6453143,[[1.115,.122],[1.09,.146]]),y(0xd4ced0,[[1.09,.146],[1.04,.157],[.945,.157],[.89,.145]]),y(1512983,[[.89,.145],[.83,.041],[.77,-.066],[0,-.066]]),!t){y(9273464,[[1.115,.076],[1.161,.081],[1.16,.087],[1.115,.091]]),y(5390410,[[.89,.141],[.816,.135],[.77,.108]]);for(let e=0;e<18;e++){let t=(e,t)=>[u+v*(.82+.035*t)*Math.cos(e*Math.PI/9),p+v*(.82+.035*t)*Math.sin(e*Math.PI/9),d+.093+.032*t];a([t(e,0),t(e+.47,0),t(e+.47,1),t(e,1)],1578266,`trim`)}}if(i([u,p+v*.87,d-.09],[o*h,m+.22,d-.19],.019,xc),l){let e=n.axle+.55;r(bc,o*.94,.418,e,.328,.494,.034),r(9849136,o*.94,.233,e+.018,.309,.029,.006)}}i([0,m+.084,g[0]],[0,m+.084,n.axle],.059,xc);for(let a of g){let d=e===5&&a<0?.371:n.rim;r(bc,0,m+.169,a,h*2.1,.095,.13),o(3553854,0,d,a,.054,n.width*2,`x`,`trim`,10),a>0&&(o(3553082,0,d,a,l?.171:.126,.29,`z`,`trim`,12),o(xc,0,d,a+.15,l?.139:.094,.019,`z`,`trim`,12));for(let e of Cc){let r=e*(n.width-.14);for(let t of Cc)i([e*h,m+.095,a+t*.318],[r,d-.075,a],.031,xc),u&&i([e*h*.82,d+.144,a+t*.182],[r,d+.081,a],.022,bc);if(!l)continue;let o=e*.673;if(i([o,d-.106,a+.086],[o,d+.314,a+.086],.046,0xa96d36),i([o,d+.312,a+.086],[e*h,d+.23,a],.043,xc),t||a<0&&!u)continue;let f=Array.from({length:61},(e,t)=>{let n=t/60,r=12*Math.PI*n;return new V(.078*Math.cos(r),.334*n,.078*Math.sin(r))});s(new wa(new oa(f),60,.013,5),c,o,d-.056,a+.086)}}if(!u&&e!==6)for(let e of Cc){let t=(e>0?n.rear:n.front)[1]-.083,a=e>0?2.113:-2.102;r(Sc,0,t,a,1.33,.361,.138);for(let n=-4;n<=4;n++)r(n%2?xc:4540756,0,t+n*.034,a+.076*e,1.27,.012,.015);for(let n of Cc)r(xc,n*.578,t,a+.09*e,.032,.399,.026),i([n*.69,t-.185,a+.104*e],[n*.27,t+.169,a+.104*e],.022,4540755)}return d+.157}function Tc(e,t,n){let r=new Map,i=17;return e.traverse(e=>{if(e.parent.name===`muzzle`||e.material!==t.paint&&e.material!==t.trim)return;let{position:a,color:o}=e.geometry.attributes,s=e.parent.position,c=e.parent.scale;for(let e=0;e<a.count;e++){let t=a.getX(e)*c.x+s.x,l=a.getY(e)*c.y+s.y,u=a.getZ(e)*c.z+s.z,d=Math.round(t*100)*1048576+Math.round(l*100)*1024+Math.round(u*100),f=r.get(d);f===void 0&&(f=r.size,r.set(d,f),i=Math.imul(i^d,16777619)),n(f,t,l,u,o.array,3*e)}}),i}function Ec(e,t,n){if(!n)return;let r=atob(n[1]);Tc(e,t,(e,t,n,i,a,o)=>{if(e>=r.length*2)return;let s=.386+.614*(r.charCodeAt(e>>1)>>(e&1)*4&15)/15;a[o]*=s,a[o+1]*=s,a[o+2]*=s})}var{sin:K,cos:el,PI:q,abs:tl,sqrt:nl,max:rl}=Math,il=G.lerp,al=G.smoothstep,ol=(e,t)=>Math.exp(-((e/t)**2)),sl=592913,J=2106411,cl=0xa1abb6,ll=2701130,ul=[-1,1];function dl({add:e,body:t},n){let{fine:r}=y;return{patch:function(i,a,o,s=t,c=`paint`){let l=r?n?1:1.8:n?.58:1;i>1&&(i=Math.ceil(i*l)),a>1&&(a=Math.ceil(a*l));let u=new da,d=[],f=[];for(let e=0;e<=a;e++)for(let t=0;t<=i;t++){d.push(...o(t/i,e/a));let n=e*(i+1)+t,r=n+i+1;t<i&&e<a&&f.push(n,r,n+1,r,r+1,n+1)}u.setAttribute(`position`,new H(d,3)),u.setIndex(f),u.computeVertexNormals(),e(u,s,0,0,0,0,0,0,c)},line:function(t,i,a=sl,o=`trim`,s=16){s=Math.max(3,Math.ceil(s*(r?n?.9:2:n?.5:1)));let c=new oa(Array.from({length:s+1},(e,n)=>new V(...t(n/s))));e(new wa(c,s,i,n?r?6:4:r?10:7,!1),a,0,0,0,0,0,0,o)}}}function fl(e,t,n,r=!1){let{body:i,stripe:a,add:o,box:s,cyl:c,beam:l,finish:u,shell:d,part:f,decal:p,number:m}=n,{patch:h,line:g}=dl(n,t),{axle:_,rim:v,front:y,rear:b}=fn[e],x=e===1,S=e===7,[C,w,T,E,D,O]=x?[-.95,-.51,.44,.57,2.015,.84]:S?[-1.03,-.31,1.24,1.78,1.617,.77]:[-1.012,-.083,.609,1.69,1.386,.644],k=v+(x?.092:.058),A=_-k,j=x?.53:S?.328:.269,M=e=>(x?1.283:S?1.018:.965)+.048*e+.04*ol(e+1.47,.52)-.079*al(-e,1.54,2.3),N=t=>(x?1.063:S?.992:1.012)+(x?.126:.166)*ol(tl(t)-_,.536)-.048*al(tl(t),1.73,2.3)+(e===0?.058*ol(t-1.59,.61)-.048*ol(t-.22,.68):0),P=e=>(x?.076:.132)*ol(tl(e)-_,.63),F=(t,n)=>M(n)+P(n)*ol(tl(t)-.82,.211)+.038*(1-t*t)+(e===0?.071*ol(tl(t)-.87,.129)*ol(n-1.7,.626)-.044*ol(n-1.86,.4)*ol(t,.61):0);if(r)return ie();let I=(e,t,n=0)=>[N(t)*e,F(e,t)+n,t],L=e=>tl(tl(e)-_)<k-1e-6?v+nl(rl(0,k**2-(tl(e)-_)**2)):j,ee=(t,n,r,i=0,a=L(n))=>{let o=1-r;return[t*(N(n)+i+.028*K(q*r)-.066*o*o-.027*ol(r-.26,.159)-(e===0?.082*ol(n-.44,.49)*ol(r-.41,.29):0)),il(a,F(1,n),r),n]},te=(e,t,n)=>{let r=il(e?E:C,e?T:w,n),i=(e?1:-1)*(.069*(1-t*t)+.052*K(q*n));return[t*il(N(r)*.875,O,n),il(F(t*.875,r),D-.047*t*t,n)+.034*K(q*n),r+i]},ne=(e,t,n)=>{let r=te(!1,e,n),i=te(!0,e,n),a=il(r[2],i[2],t);return[e*(il(N(a)*.875,O,n)+.03*K(q*n)),il(F(.875,a),D-.047,n)+.034*K(q*n)+.039*K(q*t)*n,a]};s(sl,0,j+.163,0,1.42,.327,4.41,.07),s(J,0,M(-1.4)-.184,-1.413,1.26,.244,1.41,.067);for(let e=-4;e<=4;e++)s(sl,.127*e,M(-1.47)-.055,-1.46,.051,.054,.774);for(let e of ul){for(let t of ul){let n=(n,r=0,i=0)=>{let a=t*_+(k+r)*el(q*n),o=v+(k+r)*K(q*n);return[e*(N(a)-.057+i+.06*K(q*n)),o,a]};if(h(36,4,(e,t)=>n(e,.046*t,.019*K(q*t)),x?J:i,x?`trim`:`paint`),h(36,1,(e,t)=>n(e,0,-.38*t),sl,`trim`),g(e=>n(e,0,.008),.017),x||S)for(let e=1;e<10;e++)c(cl,...n(e/10,.024,.039),.011,.018,`x`,`trim`,8);h(36,10,(t,r)=>{let i=n(t),a=ee(e,i[2],r,0,i[1]);return a[0]=il(i[0],a[0],al(r,0,.62)),a}),h(5,9,(n,r)=>ee(e,t*il(_+k,2.251,n),r,0,j))}s(J,e*1.004,j-.007,0,.176,.122,2*A+.07,.045),s(x?cl:i,e*1.081,j-.027,0,.046,.037,A*2,.012,`paint`);for(let t of ul)for(let n of ul){let r=t*_+n*k;h(5,3,(t,n)=>[e*(N(r)-.065-.37*n),il(j,v,t),r],sl,`trim`)}h(6,64,(t,n)=>I(e*il(.854,1,t),il(-2.25,2.25,n))),h(24,12,(t,n)=>ne(e,t,n),ll,`glass`);for(let[t,n]of[[0,.039],[x?.925:S?.889:.786,1]])h(6,14,(r,i)=>{let a=ne(e,il(t,n,r),i);return a[0]+=e*.012,a});for(let t of[0,1])g(n=>ne(e,n,t),.018);g(t=>ne(e,t,.018),.007,cl);for(let t of[0,x?.93:S?.55:.654,1])g(n=>ne(e,t,n),t===0?.041:.029,t===0?i:sl);s(J,e*.81,M(0)-.116,0,.136,.199,1.89,.02)}for(let e of[!1,!0]){h(28,14,(t,n)=>te(e,2*t-1,n),ll,`glass`);for(let t of[0,1])g(n=>te(e,2*n-1,t),.021)}for(let e of ul)g(t=>te(!1,e*.45-.36+.74*t,.083+t*.091),.011);let re=(e,t)=>[O*e,D-.047*e*e+.039*K(q*t),il(w,T,t)+.069*(1-e*e)*(2*t-1)];h(24,18,(e,t)=>re(2*e-1,t));for(let e of ul)g(t=>re(e*.96,t),.012,J),g(t=>re(e,t),.029,i,`paint`),x||h(5,16,(t,n)=>{let r=re(e*(.079+.18*t),n);return r[1]+=.005,r},a);if(h(32,6,(e,t)=>I((2*e-1)*.879,il(C-.17,C+.015,t))),x){s(sl,0,.867,1.386,1.812,.085,1.68,.034);for(let e=-6;e<=6;e++)s(J,.123*e,.922,1.419,.049,.046,1.51);s(i,0,1.124,.612,1.941,.493,.093,.023,`paint`),s(i,0,1.102,2.18,1.916,.534,.147,.039,`paint`);for(let e of ul)s(sl,e*.899,1.114,1.4,.081,.474,1.66),l([e*.824,1.321,.709],[e*.824,1.95,.709],.056,J),l([e*.824,1.938,.709],[e*.861,1.39,1.738],.054,J),l([e*.824,1.297,.72],[-e*.824,1.907,.72],.029,cl),g(t=>I(e*.89,il(.69,2.215,t)),.042);l([-.82,1.95,.71],[.82,1.95,.71],.053,J),o(new ei(.361,.144,12,36),sl,0,1.074,1.418,q/2),c(cl,0,1.09,1.418,.232,.229,`y`),c(J,0,1.156,1.418,.209,.137,`y`);for(let e of ul)l([e*.552,.931,1.007],[-e*.541,1.004,1.858],.023,0xcf471c);s(sl,0,2.052,-.409,1.444,.099,.137,.021);for(let e=-9;e<=9;e++)s(0xffecc3,e*.072,2.052,-.484,.055,.044,.01,0,`light`)}else{h(36,14,(e,t)=>I((2*e-1)*.879,il(E-.007,2.25,t)));for(let e of ul)h(4,8,(t,n)=>I(e*(.065+.15*t),il(E+.072,2.25,n),.006),a)}if(!x)for(let e of ul){let t=(t,n,r=0)=>I(e*(.323+t*(.24-.038*n)),il(E+.092,2.188,n),r);h(8,8,(e,n)=>t(e,n,.009),sl,`trim`);for(let e=0;e<5;e++)h(6,2,(n,r)=>t(n,(e+.08+.78*r)/5,.014+.024*r*(.72+.28*K(n*q))),J,`trim`);g(e=>t(e,.991,.018),.007,cl,`trim`,8)}if(S){s(i,0,1.676,.13,.72,.115,.549,.055,`paint`),s(sl,0,1.672,-.149,.621,.067,.047,.019);for(let e of ul)l([e*.173,1.646,-.171],[e*.173,1.696,-.171],.011,cl);for(let e of ul)for(let t of[-_,_])s(sl,e*.959,.297,t+.493,.346,.367,.036,.011,`trim`,.097)}if(x)for(let e of ul)l([e*.75,.58,-2.374],[e*.576,1.186,-2.389],.047,J),l([e*.928,.431,-.77],[e*1.209,.431,-.648],.044,cl),l([e*1.209,.431,-.648],[e*1.209,.431,.688],.055,cl),l([e*1.209,.431,.688],[e*.928,.431,.735],.044,cl);if(x&&l([-.576,1.186,-2.389],[.576,1.186,-2.389],.048,J),e===0){if(!t){let e=(e,t,n)=>{let r=e*(.028+.016*K(q*t))*(1-.93*n)*K(q*t),i=.121+.274*t+.065*n,a=re(r/O,(i-w)/(T-w));return a[1]+=.006+(.138*t+.025)*K(q*t)*n,a};for(let t of ul)h(14,5,(n,r)=>e(t,n,r),J,`trim`),g(n=>e(t,n,0),.0065,sl,`trim`,11)}let e=(e,t,n)=>{let r=te(!0,(2*e-1)*(.47-.044*(1-t)),.832+.115*t);return r[1]+=.013+n,r[2]+=.006+n*.41,r};h(18,3,(t,n)=>e(t,n,0),sl,`trim`),h(20,2,(t,n)=>e(.054+.892*t,.23+.46*n,.005),9636615,`light`),g(t=>e(t,.78,.004),.008,J,`trim`,14);for(let e of ul){let t=(t,n)=>{let r=te(!0,e*(1-.177*n),t),i=K(q*t);return r[1]+=.008+.087*i*(1-n*n),r[0]+=e*.041*i*(1-n),r};h(18,6,t),g(e=>t(e,1),.011,sl),h(18,2,(n,r)=>{let i=t(n,0);return i[0]-=e*.041*r*K(q*n),i[1]-=r*(.014+.087*K(q*n)),i},J,`trim`)}}u(d);for(let t of ul){h(24,12,(e,n)=>ee(t,il(-A,A,e),n,0,j));for(let e of ul)g(n=>ee(t,e*(A-.055-.081*n),n,.002,j),.007);for(let e of[.13,.182,.782])g(n=>ee(t,il(-A,A,n),e,.004,j),e===.13?.019:.006,e===.182?a:J);if(e===0){let e=(e,n,r=0)=>{let i=.155+.27*n+.058*K(n*q),a=A-.062-i*(1-e)-.071*n;return ee(t,a,.19+.53*n,r+.012+.054*e*K(q*n),j)};h(9,12,e,sl,`trim`),h(4,14,(t,n)=>e(1-.14*t,n,.009+.033*K(q*n)*K(q*t)),i),g(t=>e(.02,t,.009),.009,J,`trim`,12);for(let t=1;t<5;t++){let n=t/5;h(6,2,(t,r)=>e(.09+t*.74,n+.04*(r-.5),.006+.017*r),J,`trim`)}}let n=ee(t,A-.316,.842,.014,j);s(sl,...n,.045,.058,.218,.022),s(cl,n[0]+t*.02,n[1]+.011,n[2],.036,.024,.157,.009);let r=M(-.56)+.123;l([t*.887,r-.115,-.45],[t*1.119,r,-.503],.024,J);let o=(e,n,i=1)=>{let a=2*q*e,o=i*Math.cos(n*q*.5),s=o*Math.cos(a);return[t*(1.157+s*.147),r+o*.071*Math.sin(a)+s*.012,-.422-.17*Math.sin(n*q*.5)+s*.027]};if(h(24,7,o,i,`paint`),g(e=>o(e,0),.011,sl,`trim`,22),h(24,4,(e,t)=>{let[n,r,i]=o(e,0,.93*(1-t));return[n,r,i+.006*t]},7965849,`glass`),g(e=>o(.71+.31*e,.41),.008,J,`trim`,9),g(e=>o(.91+.18*e,.43,1.025),.005,0xffaf39,`light`,8),S)for(let e=0;e<3;e++)h(3,10,(n,r)=>ee(t,-.681+.152*e+.104*n+.46*r,.226+.751*r,.011,j),e===1?0xff4718:a);p(f(t>0?`right`:`left`,t,j+.261,0),m,.391,.249,t*(x?.098:.05),x?.12:.061,0,t*q/2)}h(36,20,(e,t)=>I((2*e-1)*.875,il(-2.25,C-.169,t)));for(let n of ul)if(g(e=>I(n*.855,il(-2.25,C-.17,e)),.008),h(6,20,(e,t)=>I(n*(.06+e*.168),il(-2.25,C-.17,t),.006),a),h(6,8,(e,t)=>I(n*(.31+e*.219),-1.861+.53*t,.009),sl,`trim`),e===0&&!t){let e=(e,t,r)=>I(n*(.31+e*.219),-1.861+.53*t,r);for(let t of[0,1])h(3,15,(n,r)=>e(t+(t-.5)*.13*n,r,.011+.016*K(n*q)),i);for(let t=0;t<6;t++)h(9,4,(n,r)=>e(.028+n*.944,(t+.14+.735*r)/6,.012+(.013+.023*r)*K(q*n)),J,`trim`),g(n=>e(.028+n*.944,(t+.875)/6,.014+.036*K(q*n)),.004,6910842,`trim`,8)}else for(let e=0;e<6;e++)g(t=>I(n*(.32+t*.201),-1.805+.079*e,.029),.016,J,`trim`,5);f(`hood`,0,M(-1.55),-1.57);for(let n of ul){let r=n===1,u=n*2.25,d=r?b[1]:y[1],_=r?b[0]:y[0],v=(e,t,r=0)=>[il(N(u),ee(1,u,t,0,j)[0],e**4)*e,il(j,F(e,u),t),n*(2.25+.069*K(q*t)*(1-e*e)+r)];if(r&&e===0){pl({patch:h,line:g,box:s,cyl:c,body:i,stripe:a,deck:I,id:t}),p(f(`rear`,0,d,u),`WF `+m,.425,.118,0,.662-d,.161);continue}if(h(44,16,(e,t)=>v(2*e-1,t)),s(J,0,j+.009,n*2.237,2.104,.108,.295,.049),s(x?cl:i,0,j-.017,n*2.373,2.023,.024,.055,.009,`paint`),S&&!r)for(let e of[-.383,-.128,.128,.383]){c(sl,e,.788,-2.391,.138,.156,`z`),c(cl,e,.788,-2.474,.128,.026,`z`),c(0xffefbb,e,.788,-2.495,.103,.021,`z`,`light`);for(let t of[-1,0,1])s(J,e+.052*t,.788,-2.512,.007,.171,.007)}if(r){g(e=>v(1.981*e-.99,.956,.009),.012,J);for(let e of ul)g(t=>v(e*.834,.488+t*.456,.008),.008),s(J,e*.818,j+.157,2.295,.271,.095,.078,.03),s(0xa51209,e*.818,j+.168,2.341,.199,.029,.019,.006,`light`);if(!x&&!S)for(let e of ul)h(6,10,(t,n)=>v(e*(.065+.15*t),il(.637,1,n),.006),a),s(J,e*.937,d+.013,2.28,.103,.246,.153,.049);let e=(e,t)=>[(2*e-1)*.963,d+(t-.5)*.234,2.332-.026*(2*e-1)**4];h(32,5,e,sl,`trim`),s(3422785,0,-.036+d,2.344,.617,.188,.044,.014),s(sl,0,d-.036,2.363,.591,.169,.012);for(let e of ul)if(s(cl,e*.234,d+.072,2.352,.092,.014,.023),s(0xffe5bc,e*.234,d+.064,2.362,.061,.006,.012,0,`light`),!t){for(let t of ul)c(cl,e*.246,d-.036+t*.058,2.374,.007,.006,`z`,`trim`,6);if(!x)for(let t of[.832,.881])g(n=>v(e*n*.091,t+.041*n,.014),.009,cl,`trim`,5)}for(let t of[0,1])h(32,2,(n,r)=>{let i=e(n,t);return i[2]-=r*.097,i},J,`trim`),g(n=>e(n,t),.012,J,`trim`,28);s(sl,0,j+.054,2.243,1.38,.236,.151,.049);for(let e of ul)s(sl,e*.953,d,2.268,.038,.221,.079,.018);let n=(e,t)=>{let n=tl(e),r=n**4,i=.029*el(q*t)+.021*K(q*t);return[e*(1.017-.041*t*t),d-.13-.082*t-.029*r+.026*ol(n-.77,.155),2.344+i-.071*r-.041*ol(n-.63,.14)]};h(34,5,(e,t)=>n(2*e-1,t),i,`paint`),g(e=>n(e*2-1,0),.009,5132886,`trim`,28);let r=(e,t)=>[e*(.647-.12*t),il(d-.206,j+.082,t)+.024*e*e,2.342-.019*t-.038*e*e];h(18,3,(e,t)=>r(e*2-1,t),526862,`trim`);for(let e of ul){g(t=>r(e,t),.021,J,`trim`,7);let t=(t,n)=>[e*(.819+.142*t+.041*n),d-.159-(d-j-.246)*n-.017*t,2.347-.071*t-.035*n];h(9,3,(e,n)=>t(2*e-1,n),sl,`trim`),g(e=>t(1,e),.025,i,`paint`,8);for(let e=1;e<=3;e++)h(7,2,(n,r)=>{let i=t(n*1.85-.93,e/4+.045*r);return i[2]+=.009+.024*r,i},5263704,`trim`)}if(!t){for(let e=-12;e<=12;e++){let t=e/13;h(1,3,(e,n)=>{let i=r(t+.01*(e-.5),n);return i[2]+=.012,i},5460821,`trim`)}for(let e=1;e<5;e++)h(12,1,(t,n)=>{let i=r(t*2-1,(e+.19*n)/5);return i[2]+=.009,i},4277063,`trim`)}let o=(e,t)=>[e*(.381+.147*t),j-.029+.151*t*t+.027*e*e,2.04+.38*t];h(18,8,(e,t)=>o(2*e-1,t),J,`trim`),g(e=>o(2*e-1,1),.012,5461594,`trim`,16);for(let e=-3;e<=3;e++){let t=(t,n,r)=>{let[i,a,s]=o(e/3,t);return[i+r*.009,a-(.052+.124*t*t)*n,s-.034*n]};for(let e of ul)h(8,1,(n,r)=>t(n,r,e),sl,`trim`);h(8,1,(e,n)=>t(e,1,2*n-1),J,`trim`),h(1,1,(e,n)=>t(1,n,2*e-1),5462115,`trim`)}x||s(0xff1508,0,d+.055,2.348,1.373,.016,.012,0,`light`)}else{let e=(d+j)/2+.011,t=d-j+.041,n=(n,r,i=0)=>{let a=x?.525:.537-.106*(1-r)**3-.036*r**6;return[(2*n-1)*a,e+t*(r-.5),-2.351+.021*(2*n-1)**2-i]};h(18,10,n,sl,`trim`);for(let e of[0,1])g(t=>n(e,t,.019),.018,x?cl:J,`trim`,10),g(t=>n(t,e,.019),.017,e?cl:J,`trim`,12);for(let e=1;e<22;e++)h(1,6,(t,r)=>n(e/22+(t-.5)*.009,r,.009),J,`trim`);for(let e=1;e<6;e++)g(t=>n(t,e/6,.015),x?.01:.006,4344145,`trim`,7);for(let e of ul)l([0,d-.084,-2.379],[e*.103,d-.031,-2.379],.015,cl)}for(let e of ul){let n=e*_;if(r){let r=x?.102:.269;if(h(20,4,(t,i)=>[n+e*r*(t*2-1)*1.06,d+(i*2-1)*(.057+.042*t*t)*(x?2:1),2.346-.043*t*t+.005*K(i*q)],5442066,`trim`),!t)for(let t of ul)g(i=>[n+e*r*(i*2-1),d+t*(.059+.044*i*i)*(x?2:1),2.348-.041*i*i],.005,0x9a6264,`trim`);for(let t of[-1,1])g(i=>[n+e*r*(i*2-1),d+t*(.036+.044*i*i)*(x?2:1),2.357-.04*i*i],x?.017:.014,0xff1a09,`light`);for(let t=-4;t<=4;t++)s(9700103,n+r*t*.212,d,2.354-.036*(e*t/4+1)**2/4,r*.127,x?.144:.056,.017,0,`light`)}else{s(sl,e*.786,j+.154,-2.261,.351,.187,.095,.047);for(let t=-1;t<=1;t++)s(J,e*.786,j+.155+.045*t,-2.314,.304,.021,.019,.008);let r=x?.356:.528,i=(t,i,a=0)=>[n+e*(t-.5)*r*(1-.086*(2*i-1)**4),d+.047*(t-.5)+(.201-.043*t)*(i-.5),-2.339+.031*t*t-a];h(16,6,i,sl,`trim`);for(let e of[0,1])g(t=>i(t,e,.006),.011,J,`trim`,10),g(t=>i(e,t,.006),.011,J,`trim`,6);for(let e of x?[.29,.71]:[.252,.545,.797]){let[n,r,a]=i(e,.48),s=x?.067:.076-e*.022;c(6844794,n,r,a-.009,s,.038,`z`),c(sl,n,r,a-.029,s*.89,.011,`z`),t||o(new ei(s*.78,.006,5,22),cl,n,r,a-.038),o(new wr(s*.59,t?8:16,t?5:9).scale(1,1,.49),0xddeeff,n,r,a-.036,0,0,0,`light`)}if(g(e=>i(.047+e*.916,.928,.037),.009,0xfff7e9,`light`),g(e=>i(.961,.928-.67*e,.037),.009,0xfff7e9,`light`,5),!t)for(let e=0;e<4;e++)g(t=>i(.07+.041*e+t*.022,.119,.024),.006,0xffa025,`light`,3)}}let C=f(r?`rear`:`front`,0,d,u);r&&p(C,`WF `+m,.555,.151,0,-.036,.121)}ie();function ie(){let n=S?1.253:2.088,r=S?1.697:x?1.422:1.456;for(let e of ul){x||l([e*.657,S?D-.052:F(.57,n),n-.073],[e*.672,r,n+.086],.031,J);let t=(t,i,a)=>[e*(1.002+.019*i+.012*a),r+.098*(i*2-1)+.047*(t-.5)+.028*(1-i)*K(q*t),n-.208+.385*t+.051*i];for(let e of ul)h(8,3,(n,r)=>t(n,r,e),J,`trim`);for(let e of[0,1])h(8,1,(n,r)=>t(n,e,r*2-1),e?i:J,e?`paint`:`trim`),h(3,1,(n,r)=>t(e,n,r*2-1),5461851,`trim`)}if(!t&&!x)for(let e of ul){let t=(t,i)=>{let a=.253+.734*t;return[e*a,r+.038+.034*a*a+.029*i,n+.15+.009*i]};h(18,2,t,J,`trim`),g(e=>t(e,1),.0047,8949395,`trim`,16);for(let e=0;e<4;e++){let[n,r,i]=t(.11+.26*e,.48);c(0xc5bab0,n,r,i+.006,.007,.01,`z`,`trim`,6)}}let a=(e,t,i)=>{let a=e*2-1,o=.293-.039*a*a*(1-t),s=.054*nl(t)*(1-t);return[a*1.006,r+.038*t-.019*K(q*t)+.034*a*a+i*s,n+.146-o*(1-t)]};for(let e of ul)h(22,10,(t,n)=>a(t,n*n,e),x?i:J,x?`paint`:`trim`);if(!x)for(let e of ul){let i=F(.57,n);if(h(7,3,(t,a)=>[e*(.655+.019*a),il(i,r,a),n-.126+.212*a+t*(.155-.061*a)-.042*K(a*q)],J,`trim`),s(J,e*.657,i+.012,n-.045,.122,.033,.227,.012),!t)for(let t of[-.113,.021])c(cl,e*.657,i+.034,n+t,.013,.012,`y`,`trim`,6)}if(g(e=>[2.012*(e-.5),r+.038+.034*(2*e-1)**2,n+.146],.016,x?J:i,`paint`),!x){s(sl,0,r+.023,n+.147,.464,.044,.029,.009);for(let e=-7;e<=7;e++)s(9700103,.028*e,r+.024,n+.164,.024,.018,.008,0,`light`);for(let e of ul)if(s(3422528,e*.665,r-.046,n+.064,.071,.078,.15,.012),!t)for(let t of[-.074,.078])c(cl,e*1.026,r+.018,n+t,.011,.012,`x`,`trim`,6)}if(e===0){for(let e of ul)h(22,6,(t,i)=>{let a=t*2-1;return[a*1.014,r+.077+.043*i+.034*a*a+e*.009*K(q*i),n+.084+.119*i]},J,`trim`),l([e*.653,F(.57,n),n+.046],[e*.677,r-.02,n-.092],.017,cl),s(4409424,e*.665,r+.055,n+.106,.028,.112,.067,0,`trim`,.33);g(e=>[(2*e-1)*1.014,r+.12+.034*(2*e-1)**2,n+.203],.009,cl)}f(`wing`,0,r,n)}let ae=x?.077:S?.134:.186;d.traverse(e=>{if(!e.isMesh||!e.geometry.attributes.skin)return;let{skin:t,normal:n,position:r}=e.geometry.attributes,i=new V;for(let e=0;e<t.count;e++){let a=t.getX(e),o=t.getZ(e);if(tl(o)<1.84)continue;let s=Math.min(1,(tl(o)-1.84)/.435),c=ae*Math.sign(o)*s*s*(3-2*s),l=-c*a**4,u=1-ae*6*s*(1-s)*a**4/.435;i.fromBufferAttribute(n,e),i.z/=rl(.19,u),i.x+=4*c*a**3*i.z,i.normalize(),n.setXYZ(e,i.x,i.y,i.z),t.setZ(e,o+l),r.setZ(e,r.getZ(e)+l)}})}function pl({patch:e,line:t,box:n,cyl:r,body:i,stripe:a,deck:o,id:s}){let c=(e,t)=>{let n=2*e-1,r=n*n,i=o(n,2.25),a=.102*r+.026*r*r;switch(t){case 0:return i;case 1:return[n*1.026,i[1]+.022,2.352];case 2:return[n*1.028,.916+.079*r,2.403];case 3:return[n*1.012,.86+a,2.423];case 4:return[n*1.008,.834+a,2.365];case 5:return[n*.984,.571+.039*r,2.349];case 6:return[n*1.012,.552+.049*r,2.429];case 7:return[n*1.005,.49+.031*r,2.421];case 8:return[n*.971,.448-.113*r,2.34];case 9:return[n*.981,.329-.125*r,2.413];default:return[n*.979,.284-.132*r,2.219]}},l=(e,t,n)=>{let r=c(t,e+1),i=c(t,e).map((e,t)=>il(e,r[t],n));return e===1&&(i[2]+=.014*K(q*n)),i};for(let t of[0,1,2,3,4,5,6,7,8,9]){let n=t<3||t===6||t===7;if(e(36,t===1?5:1,(e,n)=>l(t,e,n),n?i:t===4||t===8?sl:J,n?`paint`:`trim`),t<3)for(let n of ul)e(4,t===1?5:1,(e,r)=>l(t,.5+n*(.033+.075*e),r).map((e,t)=>e+(t===1?.002:t===2?.004:0)),a);for(let n of[0,1])e(1,2,(e,r)=>{let i=l(t,n,r);return i[0]=il(i[0],(2*n-1)*(.942+.061*i[1]),e),i[2]=il(i[2],2.216,e),i},i)}let u=(e,t,n,r=0)=>{let i=.272+.692*t+.036*n;return[e*i,.673+.1*i*i+(.149+.019*t)*n+.044*t**5,2.378+.019*t+r]};for(let r of ul){if(e(18,5,(e,t)=>u(r,e,t),4196106,`trim`),t(e=>u(r,e,.88,.019),.015,0xff1d09,`light`,20),t(e=>u(r,e,.05,.019),.007,0xff1909,`light`,18),s)for(let t=0;t<6;t++)e(3,3,(e,n)=>u(r,(t+.09+.56*(r<0?e:1-e)+.25*n)/6,.19+.53*n,.014),t%2?9700103:0xff1309,`light`);e(16,2,(e,t)=>u(r,e,-.14-.38*t),sl,`trim`);for(let e=0;e<2;e++)t(t=>u(r,t,-.19-.23*e,.013),.008,5330525,`trim`,12);if(!s){for(let t of[0,1])e(16,1,(e,n)=>u(r,e,t+(t?1:-1)*n*.081,.013-.028*n),1380632,`trim`),e(1,3,(e,n)=>u(r,t+(t?1:-1)*e*.018,n,.019-.032*e),4669508,`trim`);for(let t=0;t<6;t++){let n=(t+.86)/6;e(1,2,(e,t)=>u(r,n+.019*e+.037*t,.12+.66*t,.016-.022*e),6430755,`trim`)}for(let t=0;t<6;t++){let n=e=>(t+.09+.25*e)/6;e(3,4,(e,t)=>u(r,n(t)+e*.093,.19+.53*t,.016+.011*K(q*e)),t%2?9700103:0xff170b,`light`),e(2,2,(e,t)=>u(r,n(t)-.014*e,.19+.53*t,.016-.017*e),8665649,`trim`),e(2,2,(e,t)=>u(r,n(t)+.094+.013*e,.19+.53*t,.016-.017*e),2167832,`trim`)}t(e=>u(r,e,1.048,.024),.006,9651265,`trim`,22),t(e=>l(1,.5+r*(.247+.24*e),.2+.076*e),.006,2627098,`trim`,14);for(let e=0;e<5;e++)n(1119514,r*(.08+.088*e),.366,2.432,.014,.099,.042,0,`trim`,-.12,0,.12*r);for(let t=0;t<16;t++)e(1,1,(e,n)=>u(r,(t+.2+n*.27+e*.44)/16,-.5+.31*n,.019-.022*e),t%2?3158585:2172202,`trim`);let i=(e,t)=>[r*(.014+.484*e),.186+.061*t+.036*e*e,2.062+.39*t-.027*e*e];e(8,3,i,2237996,`trim`),e(8,1,(e,t)=>{let n=i(e,1);return n[1]+=.039*t,n[2]+=.015*t,n},6843245,`trim`);for(let t=0;t<3;t++)e(6,1,(e,n)=>[r*(.015+.474*e),.296+.039*t+.015*n-.021*e*e,2.423+.022*n],t===2?4342857:2500652,`trim`)}let i=(e,t)=>{let n=e*q;return[r*(.67+(.132+.067*t)*el(n)),.275+(.128+.059*t)*K(n),2.46-.035*t]};e(16,2,i,J,`trim`),t(e=>i(e,.08),.009,8881546,`trim`,16),t(e=>[r*(.24+.65*e),.527+.043*e*e,2.435],.007,7698820,`trim`,14);for(let t of[.25,.465,.855]){let n=(e,n,i)=>[r*(t+.034*e+.009*i),.152+.047*e+n*(.235-.076*t*t),1.843+.579*e+.057*n];for(let t of ul)e(1,1,(e,r)=>n(e,r,t),J,`trim`);e(1,1,(e,t)=>n(1,e,2*t-1),.5<t?6513256:3619138,`trim`)}for(let e=0;e<3;e++)n(cl,r*(.036+.064*e),.809,2.397,.035,.058-.011*e,.021,0,`trim`,0,0,-r*.47)}n(sl,0,.662,2.38,.492,.178,.053,.016);for(let e of ul)r(cl,e*.23,.665,2.41,.01,.013,`z`,`trim`,6);t(e=>[(e-.5)*.616,.859+.009*(e*2-1)**2,2.429],.009,0xff1805,`light`)}function ml(e,t,n){let{add:r,box:i,beam:a,cyl:o,body:s,stripe:c,finish:l,shell:u}=n,{line:d,patch:f}=dl(n,t),{axle:p,rim:m}=fn[e],h=(e,t,n,r,i,a,o,s)=>{let c=(a,c)=>{let l=il(o,s,a)*q,u=n+.039*K(c*q);return[e*(r+i*c),m+u*K(l),t+u*el(l)]};f(32,9,c,a),d(e=>c(e,1),.026,sl),d(e=>c(e,.862),.011,cl),f(32,2,(e,t)=>{let n=c(e,1);return n[1]-=t*.052,n},J,`trim`)};if(e===6){let e=(e,t)=>[e*(1.003-.081*t),2.618+.242*K(q*t*.59)-.094*e*e,-1.89+1.442*t+.085*e*e];if(f(24,16,(t,n)=>e(2*t-1,n)),!t)for(let t of ul){for(let n of[.44,.78])d(r=>e(t*n,.09+r*.855),.013,cl,`trim`,18);for(let n=0;n<5;n++){let r=.47+n*.083;d(n=>e(t*(.095+.271*n),r),.023,sl,`trim`,7)}a([t*1.113,1.046,-.527],[t*1.113,1.636,-.527],.019,cl);for(let e of[1.049,1.634])a([t*1.033,e,-.527],[t*1.12,e,-.527],.026,sl);for(let e of[2.229,2.53,2.65])r(new ei(.107,.012,5,24),cl,t*.881,e,-.108,q/2)}for(let t of ul)f(16,3,(n,r)=>{let i=e(t,n);return i[1]=il(2.526,i[1],r),i});f(20,4,(t,n)=>{let r=e(2*t-1,1);return r[1]=il(2.57,r[1],n),r});for(let e=0;e<16;e++){let t=e*q/8;o(cl,.449*K(t),1.26+.449*el(t),2.25,.019,.066,`z`,`trim`,8)}for(let e of[.332,1.04,1.737])d(t=>[.632*el(q*t),1.276+.655*K(q*t),e],.045,J,`trim`,32),d(t=>[.67*el(q*t),1.276+.693*K(q*t),e],.016,cl,`trim`,32)}if(e===3){if(!t){for(let e of ul){a([e*.283,.899,.079],[e*.369,.681,.305],.032,J),d(t=>[e*(.166+.185*K(q*t)),.7-.024*t,-.499+.719*t],.022,sl,`trim`,16);for(let t=0;t<6;t++)i(cl,e*(.219+.063*t),.674,.474+t*.085,.057,.013,.019)}i(J,0,.725,-.336,.368,.091,.08,.024),i(sl,0,.778,-.32,.23,.043,.023);for(let e=-4;e<=4;e++)i(e<0?7470925:0xff4917,.023*e,.786,-.306,.014,.011,.006,0,`light`)}f(32,24,(e,t)=>[.206*(1-.78*t)*el(2*q*e),.937-.432*t+.154*K(2*q*e),.246+1.488*t]),d(e=>[.198*el(2*q*e),.938+.146*K(2*q*e),.241],.026,s,`paint`,32),f(24,1,(e,t)=>[t*.191*el(2*q*e),.938+t*.146*K(2*q*e),.238],sl,`trim`)}for(let n of ul){if(e===2){f(30,6,(e,t)=>[n*(1.052+.093*t+.044*K(q*e)),.183+.05*t+.25*e**5,il(-.873,.989,e)],J,`trim`),d(e=>[n*(1.145+.044*K(q*e)),.233+.25*e**5,il(-.873,.989,e)],.011,c);for(let e=0;e<6;e++){let t=1.324+.098*e;f(14,3,(r,i)=>[n*(.17+.432*r),1.01-.023*e+.037*K(q*r)-.031*i,t+.076*i],J,`trim`)}}if(e===3){let e=(e,t)=>{let r=q*2*t;return[n*(.615-.326*e*e+(.263-.076*e)*el(r)),.463+.205*K(r)-.085*e*e,-.791+1.936*e]};f(24,22,e),d(t=>e(0,t),.021,s,`paint`,24),f(22,1,(e,t)=>[n*(.615+.26*el(2*q*e)*t),.463+.199*K(2*q*e)*t,-.787],sl,`trim`);for(let e=-2;e<=2;e++)i(J,n*.621,.461+e*.058,-.806,.349,.016,.035);d(t=>e(t,.053),.013,c),f(24,5,(e,t)=>[n*(.655+.336*t),.183+.035*t+.084*e**5,-1.032+2.17*e],sl,`trim`);for(let e=0;e<5;e++)i(J,n*(.296+.074*e),.302,1.963,.025,.237,.618,.012,`trim`,-.168)}if(e===4){for(let e of[-p,p]){h(n,e,.674,.785,.475,s,.253,.737);for(let t of ul)a([n*.48,.777,e],[n*1.009,1.079,e+t*.387],.027,J)}for(let e of[-.519,.451])a([n*.555,.408,e],[n*.877,.364,e],.045,cl);a([n*.887,.364,-.529],[n*.887,.364,.459],.048,J);for(let e of[-1.18,1.271])d(t=>[n*(.821-.257*t+.068*K(24*q*t)),.593+.521*t,e+.068*el(24*q*t)],.014,0xff6419,`trim`,t?56:108);d(e=>[n*(.582+.376*K(q*e)),.479+.383*e,-2.338+.974*e],.048,cl)}if(e===5){h(n,p,.623,.635,.546,s,.004,.976);for(let e=0;e<4;e++){let t=-1.548+e*.241;o(cl,n*.343,1.171,t,.079,.303,`y`),o(cl,n*.343,1.332,t,.098,.044,`y`),o(sl,n*.343,1.358,t,.082,.017,`y`)}for(let e=0;e<8;e++)i(J,n*.472,.943,-1.808+e*.13,.056,.141,.051,.016);d(e=>[n*(.413+.273*e),.859+.262*K(q*e),-2.163+.067*e],.027,cl),d(e=>[n*(.753+.127*e),.454+.075*K(q*e),-.426+1.422*e],.044,J),a([n*.667,1.493,1.16],[n*.583,.969,1.862],.042,s)}if(e===6){h(n,-1.593,.697,.812,.453,J,.027,.986),i(J,n*1.118,1.498,-.738,.027,.064,.221,.012);for(let e of[-1,1]){i(cl,n*1.189,1.287,1.143+.89*e,.026,.152,.451,.012);for(let t=-1;t<=1;t++)i(0xff8819,n*1.216,1.307,1.143+.89*e+t*.14,.019,.061,.098,.007,`light`)}}}l(u)}var hl=128,gl=32,_l=40,vl=4096*_l*4;function*yl(e,t,n){t.fill(0);let r=new ma,i=[];e.updateWorldMatrix(!0,!0);let a=e.matrixWorld.clone().invert();if(e.traverseVisible(e=>{if(!e.isMesh)return;let t=e.geometry;t.boundingBox||t.computeBoundingBox();let n=new bi().multiplyMatrices(a,e.matrixWorld);r.union(t.boundingBox.clone().applyMatrix4(n)),i.push({geo:t,transform:n})}),r.isEmpty())return!1;let o=r.getSize(new V).max(new V(.01,.01,.01)),s=o.z>o.x,c=new V(s?_l:hl,gl,s?hl:_l),l=c.clone();c.subScalar(4).divide(l),c.divide(o);let u=r.getCenter(new V).multiply(c);n.makeScale(c.x,c.y,c.z),n.setPosition(.5-u.x,.5-u.y,.5-u.z),s&&n.premultiply(new bi().set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1));let d=new bi().makeScale(hl,gl,_l).multiply(n),f=new V,p=new V,m=new V,h=new V,g=new V,_=new V;for(let{geo:e,transform:n}of i){n.premultiply(d);let{position:r,color:i}=e.attributes,a=e.index?.array;for(let e=0;e<(a?.length??r.count);e+=3){e&&e%384==0&&(yield);let o=a?a[e]:e;f.fromBufferAttribute(r,o).applyMatrix4(n),p.fromBufferAttribute(r,a?a[e+1]:e+1).applyMatrix4(n),m.fromBufferAttribute(r,a?a[e+2]:e+2).applyMatrix4(n);let s=i?i.getX(o):.08,c=i?i.getY(o):.08,l=i?i.getZ(o):.08,u=f.distanceTo(p),d=f.distanceTo(m),v=p.distanceTo(m),y=Math.min(u,d,v),b=y===v?f:y===u?m:p,x=b===f?p:f,S=b===m?p:m,C=Math.max(1,Math.ceil(1.25*Math.max(u,d,v)));for(let e=0;e<=C;e++){let n=e/C;h.lerpVectors(b,x,n),g.lerpVectors(b,S,n);let r=Math.max(1,Math.ceil(1.25*n*y));for(let e=0;e<=r;e++){_.lerpVectors(h,g,e/r);let n=4*(Math.floor(_.x)+hl*(Math.floor(_.y)+gl*Math.floor(_.z)));t[n]=Math.min(255,255*s),t[n+1]=Math.min(255,255*c),t[n+2]=Math.min(255,255*l),t[n+3]=255}}}}return!0}function bl(e){let t=new Uint8Array(3*vl),n=new va(t,hl,gl,120);n.minFilter=Ci,n.magFilter=Ci;let r=Array.from({length:3},()=>new bi),i=r.map(()=>({local:new bi,next:new bi})),{guns:a,parts:o,shell:s}=e.userData;function c(e=!1){let c;for(let l=0;l<3;l++){let u=l===2?o.wing:a[l?1:-1],d=i[l],f=r[l],p=u;for(;p&&p!==s&&p.visible;)p=p.parent;if(!u||p!==s){f.elements[15]=0;continue}let m=l===2?null:u.getObjectByName(`muzzle`);if((d.group!==u||d.tip!==m)&&(d.group!==u&&(d.valid=!1),d.group=u,d.tip=m,d.buffer??=new Uint8Array(vl),d.job=yl(u,d.buffer,d.next)),d.job)for(c??=e?1/0:performance.now()+1.25;performance.now()<c;){let e=d.job.next();if(e.done){d.valid=e.value,d.local.copy(d.next),t.set(d.buffer,l*vl),n.needsUpdate=!0,d.job=null;break}}d.valid?(u.updateWorldMatrix(!0,!1),f.copy(u.matrixWorld).invert().premultiply(d.local)):f.elements[15]=0}}return c(!0),{uniforms:{wfFittings:{value:n},wfPartSpace:{value:r}},update:c,dispose:()=>n.dispose()}}var xl=`
uniform highp sampler3D wfFittings;
uniform mat4 wfPartSpace[3];
vec4 wfMirror(vec3 start, vec3 ray, float blur) {
  vec4 hit=vec4(0.);
  float closest=3.6;
  for(int part=0;part<3;part++){
    mat4 frame=wfPartSpace[part];
    if(frame[3].w<.5) continue;
    vec3 o=(frame*vec4(start,1.)).xyz;
    vec3 d=mat3(frame)*ray;
    vec3 inv=mix(vec3(-1.),vec3(1.),greaterThanEqual(d,vec3(0.)))/max(abs(d),vec3(.00001));
    vec3 p=-o*inv, q=(1.-o)*inv;
    vec3 lo=min(p,q), hi=max(p,q);
    float enter=max(lo.x,max(lo.y,lo.z));
    float leave=min(closest,min(hi.x,min(hi.y,hi.z)));
    // Exclude the reflecting part itself.
    if(enter<.003 || enter>=leave) continue;
    vec3 cells=abs(d)*vec3(${hl}.,${gl}.,${_l}.);
    float stride=max(.78/max(cells.x,max(cells.y,cells.z)),(leave-enter)/40.);
    for(int i=0;i<40;i++){
      float t=enter+(float(i)+.5)*stride;
      if(t>=leave) break;
      vec3 uv=o+d*t;
      uv.z=(uv.z+float(part))/3.;
      vec4 surface=textureLod(wfFittings,uv,0.);
      if(surface.a>.16){
        if(t>closest && surface.a<=hit.a) break;
        closest=t;
        hit=vec4(surface.rgb/surface.a,smoothstep(.16,.59,surface.a)*(1.-smoothstep(1.4,3.6,t)));
        if(surface.a>.58) break;
        // Continue through a partially covered leading edge.
        leave=min(leave,t+stride*1.1);
      }
    }
  }
  hit.a*=.94-.37*clamp(blur,0.,1.);
  return hit;
}
`;function Sl(e){let t=Tn.lights_fragment_begin,n=t.indexOf(`getPointLightInfo(`),r=t.indexOf(`RE_Direct(`,n),i=t.indexOf(`;`,r)+1;n<0||r<0||(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_begin>`,t.slice(0,r)+`{
        vec3 bulb=reflectedLight.directSpecular;
        #ifdef USE_CLEARCOAT
        vec3 bulbCoat=clearcoatSpecularDirect;
        #endif
        ${t.slice(r,i)}
        if(pointLight.color.r>20.*pointLight.color.g){
          reflectedLight.directSpecular=bulb;
          #ifdef USE_CLEARCOAT
          clearcoatSpecularDirect=bulbCoat;
          #endif
        }
      }`+t.slice(i)))}function Cl({paint:e,glass:t},n){for(let r of[e,t]){let t=r===e,i=r.onBeforeCompile,a=r.customProgramCacheKey();r.customProgramCacheKey=()=>a+`-workshop`,r.onBeforeCompile=(e,r)=>{i(e,r),e.uniforms.workshopLight={value:n},e.fragmentShader=`uniform samplerCube workshopLight;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        {
          vec3 n=${t?`clearcoatNormal`:`normal`};
          vec3 eye=normalize(vViewPosition);
          vec3 dir=inverseTransformDirection(reflect(-eye,n),viewMatrix);
          float edge=pow(1.-clamp(dot(eye,n),0.,1.),5.);
          float pixel=.5*float(textureSize(workshopLight,0).x)*max(length(dFdx(dir)),length(dFdy(dir)));
          float spread=max(1.05,log2(max(1.,pixel))+.45);
          vec3 mirror=min(textureLod(workshopLight,dir,spread).rgb,vec3(18.));
          ${t?`
          // Retain bright narrow luminaires above the coloured base.
          vec3 accent=max(mirror-textureLod(workshopLight,dir,spread+2.).rgb,vec3(0.));
          // Resolve bright light strips without whitening the entire body.
          float grazing=1.-clamp(dot(eye,n),0.,1.);
          vec3 detailSpec=(mirror*(.045+.8*edge)+accent*(.05+.12*grazing))*material.clearcoat;
          outgoingLight+=detailSpec*mix(.18,1.,polishBand)*(1.-mud);
          // Pale paint under the diffusers rolls off like exposed film.
          float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
          float excess=max(0.,peak-.62);
          outgoingLight*=min(1.,(.62+excess/(1.+1.15*excess))/max(peak,.001));
          `:`
          // Laminated glass transmits the cabin at face-on angles and
          // reflects more of the surroundings at grazing incidence.
          float fresnelGlass=(.084+.58*edge)*(1.-seal)*(1.-splinters);
          outgoingLight=mix(outgoingLight,mirror*vec3(.84,.94,1.),fresnelGlass);
          `}
        }
        #include <opaque_fragment>`)}}}function wl(e,t,n,r=256){if(!e.extensions.has(`EXT_color_buffer_float`))return null;let i=t.material,a=new tr({defines:{COURSE_LIGHT:1},side:1,depthWrite:!1,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,uniforms:{...i.uniforms,earthTint:{value:new U([0xb06742,9785393,4411990,0xb1d1ed,4612153,0xc7a877][n])},skyGain:{value:i.uniforms.sky.value.userData.hdr?1:[1.76,1.95,1.92,1.47,1.72,1.62][n]}}}),o=new aa;o.add(new W(t.geometry,a));let s=new er(e);try{return s.fromScene(o,0,.1,900,{size:r})}finally{s.dispose(),a.dispose()}}function Tl(e,t,n,r,i=!1){let a=new En(k?128:i?512:256,{type:e.extensions.has(`EXT_color_buffer_float`)?Ca:li,generateMipmaps:!0,minFilter:ua});k||(a.depthTexture=new Ei(a.width));let o=new sa(.28,125,a);o.layers.set(2),o.coordinateSystem=ha,o.updateCoordinateSystem();let s=[];for(let e of[n.sky,...n.chunks.map(e=>e.group)])e.traverse(e=>{e.userData.skipProbe||(e.layers.enable(2),e.userData.lod&&s.push(e))});t.traverse(e=>{e.isLight&&e.layers.enable(2),e.userData.mirrorBands&&s.push(e)});let c=new V,l=Array.from({length:6},()=>new V),u={value:0},d=i&&!k&&r[0]?.userData.guns?bl(r[0]):null;for(let e of r){let t=e===r[0]&&d,{paint:n,glass:o}=e.userData.mats;for(let e of[n,o]){if(e.userData.motor)continue;let n=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+(i?`-fine`:``)+(t?`-equipment`:``)+(e===o?`-glass`:`-body`)+`-local`,e.onBeforeCompile=(r,s)=>{n(r,s),r.uniforms.localMap={value:a.texture},t&&Object.assign(r.uniforms,t.uniforms),k||(r.uniforms.wfProbeDepth={value:a.depthTexture}),r.uniforms.localMix=u,r.uniforms.localOrigin={value:c},r.uniforms.faceOrigins={value:l},r.fragmentShader=(t?xl:``)+(k?``:`uniform highp samplerCube wfProbeDepth;
`)+`uniform samplerCube localMap;uniform float localMix;uniform vec3 localOrigin; uniform vec3 faceOrigins[6];
`+r.fragmentShader.replace(`#include <opaque_fragment>`,`
         if(localMix>0.){
         vec3 coatN=normal;
         #ifdef USE_CLEARCOAT
            coatN=clearcoatNormal;
         #endif
         vec3 eyeVector=normalize(vViewPosition);
         vec3 screenRay=reflect(-eyeVector,coatN);
         vec3 directionWorld=inverseTransformDirection(screenRay,viewMatrix);
         // Project the shell onto a finite roadside enclosure. Nearby posts
         // move across the glass with the viewer. Sky rays stay at infinity.
         vec3 relative=cameraPosition-localOrigin-transpose(mat3(viewMatrix))*vViewPosition;
         float dist2=dot(relative,relative);
         float nearCar=1.-smoothstep(10.,96.,dist2);
         float horizonWeight=1.-smoothstep(.12,.79,directionWorld.y);
         float radius=mix(38.,13.,horizonWeight);
         float along=dot(relative,directionWorld);
         float reach=sqrt(max(.01,radius*radius-dist2+along*along))-along;
         vec3 enclosure=relative+max(reach,.01)*directionWorld;
         vec3 axis=abs(enclosure);
         float dominant=max(axis.x,max(axis.y,axis.z));
         vec3 weights=smoothstep(vec3(.74*dominant),vec3(dominant+.0001),axis);
         weights/=max(.0001,weights.x+weights.y+weights.z);
         vec3 stamp=weights.x*(enclosure.x>0.?faceOrigins[0]:faceOrigins[1])
                   +weights.y*(enclosure.y>0.?faceOrigins[2]:faceOrigins[3])
                   +weights.z*(enclosure.z>0.?faceOrigins[4]:faceOrigins[5]);
         vec3 lag=localOrigin-stamp;
         float slip=dot(lag,lag);
         vec3 corrected=normalize(enclosure+lag*inversesqrt(1.+.056*slip));
         ${k?`directionWorld=normalize(mix(directionWorld,corrected,nearCar*horizonWeight));`:`
         // Perspective depth is measured along the cube face axis. Turn
         // it into a radial distance before projecting the specular ray.
         if(nearCar>.001){
           vec3 origin=relative+lag;
           vec3 ray=corrected;
           float trust=1.;
           for(int k=0;k<2;k++){
             float depth=textureLod(wfProbeDepth,ray,0.).r;
             float viewDepth=35./(125.-124.72*depth);
             vec3 axisSize=abs(ray);
             float hit=viewDepth/max(axisSize.x,max(axisSize.y,axisSize.z));
             float travel=dot(ray*hit-origin,directionWorld);
             trust=min(trust,smoothstep(.1,1.6,travel)*(1.-smoothstep(74.,120.,viewDepth)));
             vec3 nextRay=normalize(origin+directionWorld*max(.05,travel));
             trust*=smoothstep(.63,.94,dot(nextRay,ray));
             ray=nextRay;
           }
           float confidence=trust*(1.-smoothstep(12.,144.,slip));
           // A missed depth intersection at a post edge should return to
           // the local enclosure, not jump to the infinitely distant sky.
           vec3 fallback=mix(directionWorld,corrected,.76*horizonWeight);
           directionWorld=normalize(mix(directionWorld,mix(fallback,ray,confidence),nearCar));
         }`}
         float fr=pow(1.-clamp(dot(coatN,eyeVector),0.,1.),5.);
         // Filter the cubemap footprint on curved panels and narrow trim.
         float freshness=1.-.62*horizonWeight*smoothstep(12.,176.,slip);
         float blend=localMix*freshness*(.66+.34*nearCar)*(1.-.9*max(scorch,max(rupture,splinters)));
         float level=${e===o?`.07+1.7*wearGlass`:`.16+2.1*damage+1.6*mud`};
${i?`         // Curved highlights often cover several texels along one axis,
         // but only a fraction of a texel across the panel crease.
         vec3 du=dFdx(directionWorld),dv=dFdy(directionWorld);
         float pixels=.5*float(textureSize(localMap,0).x);
         float major=max(length(du),length(dv))*pixels;
         float minor=length(cross(du,dv))*pixels*pixels/max(.001,major);
         float floorLod=level+1.08*(1.-nearCar);
         vec3 probeColor;
         if(nearCar>.8 && major>1.7*max(exp2(floorLod),minor)){
           vec3 wide=dot(du,du)>dot(dv,dv)?du:dv;
           float lod=max(floorLod,log2(max(major*.48,minor)));
           probeColor=.5*(textureLod(localMap,directionWorld-wide*.26,lod).rgb
                          +textureLod(localMap,directionWorld+wide*.26,lod).rgb);
         }else probeColor=textureLod(localMap,directionWorld,max(floorLod,log2(max(1.,major)))).rgb;`:`vec3 spread=max(abs(dFdx(directionWorld)),abs(dFdy(directionWorld)));
float footprint=max(max(spread.x,spread.y),spread.z)*float(textureSize(localMap,0).x)*.5;
         vec3 probeColor=textureLod(localMap,directionWorld,max(level+1.08*(1.-nearCar),log2(max(footprint,1.)))).rgb;`}
         // Preserve a neutral specular highlight while retaining reflected
         // colour in the shadows. A hard per-channel clamp turns sunlit
         // rock and cloud edges into identical white bands.
         float probePeak=max(probeColor.r,max(probeColor.g,probeColor.b));
         float knee=max(0.,probePeak-1.32);
         probeColor*=min(1.,(1.32+2.68*knee/(2.68+knee))/max(probePeak,.001));
         ${t?`
         vec4 nearHit=wfMirror(relative+localOrigin,inverseTransformDirection(screenRay,viewMatrix),level);
         // A dark underside screens the bright sky even over metallic paint.
         vec3 bounce=textureLod(localMap,vec3(.01,-1.,.01),4.).rgb;
         vec3 fittingLight=nearHit.rgb*(.18+.74*bounce)+.09*bounce;
         probeColor=mix(probeColor,fittingLight,nearHit.a);`:``}
         ${e===o?`float clarity=(1.-.32*band)*(1.-.65*splinters)*(1.-.92*seal);
                // Soft film tint deepens toward the roof seal.
                vec3 film=mix(vec3(.72,.88,.97),vec3(.41,.61,.74),smoothstep(.69,.98,height));
                // The outer surface reflects daylight before it reaches
                // the tinted interlayer. Keep grazing reflections neutral.
                film=mix(film,vec3(.97,.985,1.),.19+.81*fresnel);
                float reflectance=.096+.6*fresnel+.30*fr;
                // A steep pane shows more cabin than sky. The bright
                // reflection attenuates the transmitted view underneath.
                vec3 laminate=outgoingLight*(.72-.5*reflectance)+probeColor*film*reflectance*clarity;
                outgoingLight=mix(outgoingLight,laminate,blend);
                diffuseColor.a=mix(diffuseColor.a,1.,blend*clarity*fresnel);`:i?`// The sky convolution is still used for illumination. Substitute the
                // local reflection once, at distinct clear and pigmented widths.
                float intact=clamp((1.-damage*.78)*(1.-.96*mud)*(1.-rupture),0.,1.);
                float varnish=material.clearcoat*intact;
                vec3 varnishF=Fcc*varnish;
                vec3 transmittance=vec3(1.)-varnishF;
                // The pigment cannot resolve finer detail than the
                // projected pixel footprint, even at a sharp crease.
                float footprint=max(major*.48,minor);
                float underLod=clamp(log2(max(footprint,pixels*max(.005,roughnessFactor*roughnessFactor)*1.18)),.6,5.9);
                // The metallic base sees the unbroken painted panel under
                // the water. Only the lacquer sees the raised bead normal.
                vec3 substrate=inverseTransformDirection(reflect(-eyeVector,normal),viewMatrix);
                vec3 baseRay=mix(directionWorld,substrate,rain*.93);
                vec3 wideReflection=textureLod(localMap,baseRay,underLod).rgb;
                ${t?`wideReflection=mix(wideReflection,fittingLight,nearHit.a*.69);`:``}
                vec3 pigmentF=mix(vec3(.04),diffuseColor.rgb,metalnessFactor);
                vec3 baseF=mix(pigmentF,vec3(1.),fr*.84);
                // Compensate for the compressed highlight range in the captured
                // sky and keep the edge reflection neutral over dark paint.
                float brightSky=smoothstep(.55,1.7,max(probeColor.r,probeColor.g));
                // Mid-grey sky must not veil the pigment; clouds, sun and the
                // horizon stay as crisp shapes on top of it.
                float coatReturn=mix(.72+.38*fr,1.47+.24*polishBand,brightSky);
                vec3 localCoat=probeColor*varnishF*coatReturn;
                // Recover contrast on BOTH sides of the reflected skyline.
                // The narrow lobe sees a dark rail against the bright sky
                // even when the metallic base integrates them together.
                vec3 contour=probeColor-wideReflection;
                float edgeDetail=(.18+.17*fr+.1*rain)*polishBand*varnish;
                localCoat=max(vec3(0.),localCoat+contour*edgeDetail);
                float roadSide=1.-smoothstep(-.18,.14,directionWorld.y);
                vec3 baseReturn=wideReflection*(.45+.18*polishBand);
                baseReturn*=1.-.24*roadSide;
                vec3 localBase=baseReturn*baseF*transmittance*transmittance;
                vec3 oldSky=clearcoatSpecularIndirect*varnish+reflectedLight.indirectSpecular*transmittance;
                float strength=blend*intact*(.54+.45*nearCar);
                outgoingLight=max(vec3(0.),outgoingLight-strength*min(outgoingLight*.72,oldSky*.92));
                // Strong edge reflections screen the pigment rather than
                // adding a second complete layer of illumination on top.
                outgoingLight*=1.-strength*varnish*(.095+.34*fr);
                outgoingLight+=strength*(localCoat+localBase);`:`// Replace the broad sky reflection by local radiance, leaving
                // the direct sun and light from the pigmented base intact.
                float clear=(.066+fr*.934+.038*rain)*(1.-damage*.78)*(1.-.91*mud);
                float lightBreak=smoothstep(.22,1.12,max(probeColor.r,probeColor.g));
                vec3 reflected=probeColor*(.82+.91*lightBreak);
                vec3 pigment=mix(vec3(1.),sqrt(max(vec3(0.),diffuseColor.rgb)),metalnessFactor);
                vec3 specular=reflected*(clear+pigment*.124*polishBand);
                vec3 shelter=min(outgoingLight,reflectedLight.indirectSpecular*.64);
                float incidence=1.-clamp(dot(coatN,eyeVector),0.,1.);
                float coat=polishBand*(1.-mud)*(1.-damage);
                float gloss=coat*(.053+.22*incidence*incidence);
                outgoingLight+=blend*(specular+gloss*(reflected-outgoingLight)-shelter);`}
         }
         #include <opaque_fragment>
       `)}}}let f=[0,1,2,3,4,5],p=[0,4,1,5,2,0,4,1,5,3],m=0,h=new V,g=[],_=0,v=0;return{capture:function(r,y,b=1/60,x,S=!1){if(c.copy(r),d?.update(),!y){u.value=0,m=0,_=0;return}if(m>=12){if(S||(_+=Math.min(1,b*y))<.99999)return;_=Math.max(0,_-1)}if(m>=12&&r.distanceToSquared(h)<.0016&&++v%5!=0)return;h.copy(r),o.position.copy(r),o.updateMatrixWorld(!0);let C=i&&m>=12?p:f,w=(m<12?m:m-12)%C.length,T=C[w],E=o.children[T],D=x?n.cull(x,e.shadowMap.enabled,E):void 0,O=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;try{for(let e of s)e.parent.visible&&e.visible&&e.geometry!==e.userData.lod.far&&(g.push([e,e.geometry]),e.geometry=e.userData.lod.far);a.texture.mipmapsAutoUpdate=C===p?w%5==4:w===5,e.setRenderTarget(a,T),e.render(t,E),m++,l[T].copy(r),u.value=Math.min(1,Math.max(0,m-5)*.17)}finally{D?.();for(let[e,t]of g)e.geometry=t;g.length=0,e.setRenderTarget(null),e.shadowMap.autoUpdate=O}return!0},texture:a.texture,weight:u,dispose:()=>{d?.dispose(),a.dispose()}}}var El=[0xb57049,9531738,6576202,0xd4e3ee,7823677,0xd2ad73].map(e=>new U(e));function eu(e){let t=new Si(0,0,0,0),n=new U,r=new Si(-1.36,1.36,.91,.41);e?.isVector4&&r.copy(e);let i=!!e?.isVector4;return{uniforms:{soilLoad:{value:t},soilTint:{value:n},soilAxle:{value:r}},reset(){t.set(0,0,0,0)},tick(a,o,s,c,l,u=0){let d=Math.abs(a.v)*o;if(!(d>0)||a.dead||a.flight||a.air)return;if(!i&&e?.length){let t=1/0,n=-1/0;for(let i of e){let e=i.position;t=Math.min(t,e.z),e.z>n&&(n=e.z,r.z=Math.abs(e.x),r.w=i.userData.radius||e.y)}r.setX(t).setY(n),i=!0}n.copy(El[u]??El[0]);let f=u===3,p=s||l?.dirt||a.off,m=1+.55*Math.min(1,Math.abs(a.scrub||0)),h=(e,t,n)=>e+(t-e)*-Math.expm1(-d/n);t.x=h(t.x,p?c?.73:1:f?.12:0,p?(f?82:118)/m:c?42:f?138:590),t.y=h(t.y,p?c?.27:1:f?.14:c?0:.055,p?180:c?25:310),t.z=+!!f,t.w=+!!c}}}function tu(e,t,n){function r(n,r,i){let a=Math.ceil(i+1);for(let o=-a;o<=a;o++)for(let s=-a;s<=a;s++){let a=Math.floor(n)+s,c=Math.floor(r)+o,l=Math.hypot(a+.5-n,c+.5-r);if(l>i+.5)continue;let u=4*((c+t)%t*t+(a+t)%t)+3,d=Math.min(1,i+.5-l);e[u]=Math.max(e[u],Math.round(d*(162+86*Math.min(1,l/i))))}}for(let e=0;e<340;e++){let e=n(),t=n(),i=.52+3.8*(n()/255)**5;r(e,t,i);for(let a=0;a<5;a++){let a=n()*Math.PI/128,o=i*(1.2+n()/53);r(e+o*Math.cos(a),t+o*Math.sin(a),.26+i*n()/660)}}}var nu=`
 float mud=0.;
 if(soilLoad.x+soilLoad.y>.001){
   vec2 side=vec2(abs(panel.x),panel.z);
   float height=panel.y/max(.24,soilAxle.w);
   float edge=smoothstep(soilAxle.z-.53,soilAxle.z+.06,side.x);
   float rear=smoothstep(soilAxle.y-.1,soilAxle.y+.54,side.y);
   // Two fans open aft of the front and rear wheel arches.
   vec2 aft=side.yy-soilAxle.xy;
   vec2 fan=smoothstep(vec2(.06),vec2(.41),aft)
     *(1.-smoothstep(vec2(.65),vec2(2.14),aft));
   float throwMask=max(fan.x,fan.y)*edge;
   float reach=max(throwMask,.44*rear+.23*edge);
   // Crossing a convex corner, changes in x and z cancel in one
   // diagonal projection. Cross-fade to the other before it stretches.
   vec2 chart=vec2(panel.x+.86*panel.z,panel.y-.19*panel.z+.047*panel.x);
   vec2 other=chart-vec2(1.72*panel.z,0.);
   float quadrant=smoothstep(-.48,.48,panel.x*panel.z);
   vec4 film=mix(texture2D(scarMap,chart*vec2(.52,.81)),texture2D(scarMap,other*vec2(.52,.81)),quadrant);
   vec2 shift=film.rg*.027;
   vec4 spray=mix(texture2D(scarMap,chart*vec2(1.73,2.35)+shift),texture2D(scarMap,other*vec2(1.73,2.35)+shift),quadrant);
   float noise=.46*film.r+.29*film.g+.25*spray.r;
   float band=height+1.63*(noise-.5)+.47*(spray.g-.5);
   float low=1.-smoothstep(.38,1.31+1.08*reach,band);
   float salt=soilLoad.z;
   float veil=soilLoad.y*(.009+.034*rear+.048*edge+.11*low)*(.46+.9*noise);
   float mass=soilLoad.x*low*(.19+.79*reach);
   float drops=max(film.a,spray.a);
   float clumps=smoothstep(.49,.84,mass+1.58*(noise-.5)+.47*(spray.g-.5));
   float fleck=soilLoad.x*reach*drops*(1.-smoothstep(1.06,2.83,band));
   mud=clamp(veil+mass*(.15+.055*salt)+clumps*(.46+.26*salt)*low*soilLoad.x+fleck*.84,.0,.95);
   mud*=1.-max(scorch,rupture);
   #ifdef SOIL_HARDWARE
   // Preserve the depth of recessed and blackened metal.
   mud*=.13+.56*smoothstep(.003,.15,max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b));
   #endif
   #ifdef WF_TAILPIPE
   // Hot sleeves shed snow and water. Only the apron can hold a crust.
   if(outlet.w>0.){
     float vent=length(vec3(abs(panel.x)-outlet.x,panel.y-outlet.y,max(0.,outlet.z-panel.z-.16)));
     mud*=smoothstep(1.07,1.86,vent/outlet.w);
   }
   #endif
   vec3 deposit=soilTint*(.49+.61*spray.r+.16*film.b);
   diffuseColor.rgb=mix(diffuseColor.rgb,deposit,mud);
   roughnessFactor=mix(roughnessFactor,mix(.91,.47,soilLoad.w),mud);
   metalnessFactor*=1.-mud;
   float thickness=(.00048+.0025*salt)*mud*(.32+spray.g+.77*drops);
   vec3 gxSoil=cross(dv,normal),gySoil=cross(normal,du);
   float areaSoil=dot(du,gxSoil);
   vec3 bend=sign(areaSoil)*(dFdx(thickness)*gxSoil+dFdy(thickness)*gySoil)/max(abs(areaSoil),1.e-8);
   normal=normalize(normal-bend/(1.+length(bend)*2.));
 }
`,ru;function iu(){if(ru)return ru;let e=new Uint8Array(262144),t=12699,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)>>>24,r=Uint8Array.from({length:65536},n);for(let t=0,n=0;t<256;t++)for(let i=0;i<256;i++,n+=4){for(let a=0;a<2;a++){let o=a?4:16,s=i/o,c=t/o,l=Math.floor(s),u=Math.floor(c),d=256/o,f=s-l,p=c-u,m=(u+a*64)*256,h=(l+1)%d,g=((u+1)%d+a*64)*256;e[n+a]=(r[m+l]*(1-f)+r[m+h]*f)*(1-p)+(r[g+l]*(1-f)+r[g+h]*f)*p}e[n+2]=r[t*256+i]}tu(e,256,n);let i=new _i(e,256,256);return i.generateMipmaps=!0,i.minFilter=ua,i.magFilter=Ci,i.wrapS=i.wrapT=vi,i.needsUpdate=!0,ru=i}var au=`
uniform float travel;
vec3 rivulet(vec3 p){
  vec2 uv=vec2((p.x+.31*p.z)*22.,(-p.y+.85*p.z)*3.1);
  float pixel=length(fwidth(uv));
  float strip=floor(uv.x);
  vec3 jitter=fract(strip*vec3(.3197,.1721,.2187)+.131);
  jitter+=dot(jitter,jitter.yzx+23.15);
  jitter=fract(jitter.xxy*jitter.yzz);
  float phase=travel*(.71+.61*jitter.x)+jitter.z;
  float dx=fract(uv.x)-.5-.52*(jitter.y-.5)-.043*sin(uv.y*6.1+strip);
  float dy=fract(uv.y-phase+.78)-.78;
  float tip=length(vec2(dx,dy*4.7));
  float blur=min(.15,pixel*.51);
  float body=1.-smoothstep(.044,.109+blur,tip);
  float tail=(1.-smoothstep(.009,.033+blur,abs(dx)))*smoothstep(-.72,-.09,dy)*(1.-smoothstep(-.024,.001,dy));
  float wet=(1.-smoothstep(.11,.46,pixel))*smoothstep(.37,.75,jitter.y);
  float bend=(body+.48*tail)*wet;
  return vec3(clamp(dx*9.,-1.,1.)*bend,-dy*38.*body*wet,wet*(body*(.29+smoothstep(.002,.016,dy))+.13*tail));
}
`,ou=8,su=[[.54,.26,.123],[.32,.22,.16],[.121,.162,.218],[.69,.863,1],[.193,.243,.129],[.69,.526,.284]].map(e=>new V(...e)),cu=new V(.132,.141,.152);function lu(e,t,n=!1,r,i){let a=eu(r),o=new V,s=new V(0,1,0),c=new V,l=Array.from({length:ou},()=>new Si(0,0,0,0)),u=Array.from({length:ou},()=>new Si),d=new Si(0,0,0,0),f=new V,p={value:0},m=0,h={value:0},g={value:0},_={value:0},v={value:0},y={flame:[.58,1],laser:[.276,2],rail:[.369,4],shell:[.88,1],rocket:[1.01,1],blast:[.96,1],contact:[.48,3],pulse:[.41,5],scatter:[.138,0],twin:[.184,0],gun:[.196,0]},b=new Float32Array(4);for(let[r,i]of Object.entries(e)){if(r===`tire`)continue;let e=i.onBeforeCompile,c=i.customProgramCacheKey(),f=n&&(r===`paint`||r===`glass`),m=n&&r===`paint`,y=r===`paint`||r===`trim`;i.customProgramCacheKey=()=>c+`-impacts-`+r+(f?`-drops`:``),i.onBeforeCompile=(n,i)=>{e(n,i),Object.assign(n.uniforms,{scars:{value:l},energy:{value:u},activeMarks:h,wreckSource:{value:d},wreckAge:p,...a.uniforms,rain:g,airflow:v,travel:_,bodyMap:{value:t},scarMap:{value:iu()},lampHits:{value:b},roadReturn:{value:o},roadUp:{value:s}}),n.vertexShader=`attribute vec3 skin;varying vec3 panel;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
panel=skin;`),m&&(n.fragmentShader=n.fragmentShader.replace(`#include <clearcoat_normal_fragment_maps>`,`
        #include <clearcoat_normal_fragment_maps>
        float dropGlint=0.;
        float dropShade=0.;
        if(rain>.01){
          vec2 uvDrop=vec2(panel.x+.68*panel.z,panel.y-.67*panel.z)*38.;
          vec2 span=fwidth(uvDrop);
          vec3 hash=fract(floor(uvDrop).xyx*vec3(.1031,.11369,.13787));
          hash+=dot(hash,hash.yzx+19.19);
          vec3 jitter=fract((hash.xxy+hash.yzz)*hash.zyx);
          vec2 delta=fract(uvDrop)-.5-.52*(jitter.xy-.5);
          delta.y*=1.-airflow*.24;
          float radius=.06+.161*jitter.z*jitter.z;
          vec2 d=delta/radius;
          float edge=dot(d,d);
          float cover=(1.-smoothstep(.56,1.28,edge))*(1.-smoothstep(.27,.86,length(span)));
          float crown=max(0.,dot(clearcoatNormal,mat3(viewMatrix)*vec3(0.,1.,0.)));
          // Lacquer sheds most of the water: beads gather in patches.
          cover*=rain*(.52+.48*crown)*step(jitter.z*.45+jitter.x*.55,.38+.49*texture2D(bodyMap,uvDrop*.0061).r);
          // A bead bends the reflection along the surface of the panel.
          // Project the chart gradient into the local tangent plane so a
          // camera orbit doesn't rotate every drop on the car.
          vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
          vec3 gx=cross(dy,clearcoatNormal),gy=cross(clearcoatNormal,dx);
          vec2 du=dFdx(uvDrop),dv=dFdy(uvDrop);
          vec3 slope=gx*dot(du,d)+gy*dot(dv,d);
          float area=dot(dx,gx);
          slope*=sign(area)/max(38.*abs(area),1.e-8);
          clearcoatNormal=normalize(clearcoatNormal+slope*(.72*cover/max(1.,length(slope))));
          vec2 focus=d-vec2(-.25,.32);
          dropGlint=cover*max(0.,1.-dot(focus,focus)*2.45);
          dropShade=cover*.42*edge;
          vec3 flow=rivulet(panel)*rain;
          clearcoatNormal=normalize(clearcoatNormal+vec3(flow.xy*.54,0.));
          dropGlint+=flow.z*.12;
        }`));let c=r!==`light`;c&&Sl(n);let x=c?`#include <normal_fragment_begin>`:`#include <opaque_fragment>`;n.fragmentShader=n.fragmentShader.replace(x,`
         ${uu(r)}
         ${x}
         ${c?du:``}
         ${y?nu:``}
      `),r===`paint`&&(n.fragmentShader=n.fragmentShader.replace(`#include <lights_physical_fragment>`,`
         #include <lights_physical_fragment>
         #ifdef USE_CLEARCOAT
         material.clearcoat*=(1.-max(rupture,scorch))*(1.-mud*(1.-.56*soilLoad.w));
         material.clearcoatRoughness=max(material.clearcoatRoughness,.62*max(max(rupture,scorch),mud*(1.-.71*soilLoad.w)));
         clearcoatNormal=normalize(clearcoatNormal+scarBend);
         #endif
      `)),n.fragmentShader=`
       varying vec3 panel;
       uniform vec3 roadReturn,roadUp;
       uniform int activeMarks;
       uniform vec4 scars[8];
       uniform vec4 energy[8];
       uniform vec4 wreckSource; uniform float wreckAge;
       uniform sampler2D bodyMap,scarMap;
       ${r===`trim`?`#define SOIL_HARDWARE`:``}
       ${f?`#define MOVING_DROPS
`+au:``}
       uniform vec4 soilLoad,soilAxle; uniform vec3 soilTint;
       uniform float rain,airflow;uniform float lampHits[4];
     `+n.fragmentShader.replace(`#include <opaque_fragment>`,`
       ${r===`trim`||r===`paint`?`
       // The underside receives little skylight. A change of finish on the
       // rocker panels makes the surface read differently from the roof.
       float skyAccess=smoothstep(.09,.98,panel.y);
       float horizon=dot(normal,mat3(viewMatrix)*roadUp);
       outgoingLight*=mix(.49,1.,skyAccess)*(.85+.19*smoothstep(-.65,.62,horizon));
       // Diffuse interreflection from the lane. Mask the contact patch
       // and the roof. Recessed trim retains its baked occlusion.
       float apron=smoothstep(.06,.28,panel.y)*(1.-smoothstep(.68,1.48,panel.y));
       float groundView=apron*(1.-smoothstep(-.52,.59,horizon));
       outgoingLight+=roadReturn*groundView*(diffuseColor.rgb*.81+vec3(.021))*(1.-scorch);
       if(rain>.01){
          vec2 proj=vec2(panel.x+panel.z*.72,panel.y+.19*panel.x);
          float flecks=smoothstep(.62,.94,texture2D(bodyMap,proj*vec2(.51,.7)).r+.22*texture2D(bodyMap,proj*2.32).r);
          outgoingLight*=1.-rain*(.09+.08*flecks);
          ${m?`
          // Water has no colour of its own. A bead gathers the light that
          // already reaches the panel, so it stays dark in shadow.
          outgoingLight*=1.-dropShade+.55*dropGlint;
          outgoingLight+=(clearcoatSpecularIndirect*2.1+reflectedLight.indirectDiffuse*.83)*dropGlint;`:``}
       }
       `:``}
       ${r===`light`?`if(abs(panel.z)>1.76&&abs(panel.x)>.35)outgoingLight*=1.-.985*smoothstep(9.,29.,lampHits[(panel.z>0.?2:0)+(panel.x>0.?1:0)]);`:``}
       outgoingLight*=1.-.78*scorch;
       outgoingLight+=incandescence;
       ${r===`glass`?`outgoingLight+=vec3(.53,.66,.78)*splinters; diffuseColor.a=max(diffuseColor.a,splinters);`:``}
       ${r===`light`?`outgoingLight*=1.-.93*max(pitMark,abrasion);`:``}
       #include <opaque_fragment>
     `)}}return{hit:function(e,t,n,r=0){if(!e||t===`burn`)return;let[a,o]=y[t]||y.gun;f.copy(e);let s=Math.sin(17.61*e.x+8.57*e.y+23.17*e.z),c=a*(1+.1*s)*(o===3?G.clamp(n/19,.54,1.64):o===0?.65:1),d=G.clamp(r,-1,1)*.23+s*(o===3?.14:.47),p=G.clamp(.3+n/(o===0?14:43),.33,1),g=-1;for(let t=0;t<h.value;t++){let n=l[t];if(u[t].y===o&&Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z)<c*(o===0?.19:.35)){g=t;break}}let _=g<0?p:Math.max(p,u[g].w);if(g<0)g=m,m=(m+1)%ou,l[g].set(e.x,e.y,e.z,c);else{let e=l[g];e.w=Math.max(e.w,Math.min(c*1.48,e.w+c*.12))}u[g].set(o===3?0:1,o,d,_),h.value=Math.max(h.value,g+1);let v=i?.[+(e.z>0)];if(v?Math.abs(Math.abs(e.z)-v.z)<.55&&Math.abs(Math.abs(e.x)-v.x)<.42&&Math.abs(e.y-v.y)<.47:Math.abs(e.z)>1.69&&Math.abs(e.x)>.33&&e.y<1.39){let t=(e.z>0?2:0)+ +(e.x>0);b[t]+=n}},glow:b,wreck(e){let t=[`rocket`,`shell`,`blast`,`flame`,`burn`].includes(e),n=h.value?f:new V(.22,.9,-1.35);return d.set(n.x,n.y,n.z,t?1:.58),p.value=0,n.clone()},reset(){h.value=m=_.value=0,a.reset(),b.fill(0),d.set(0,0,0,0),p.value=0,f.set(0,0,0)},tick(e,t,r,i=!1,l,f){if(l&&su[f]){s.copy(l.u);let n=l.dirt||e.off?1:f===3?.62:.18,r=(l.cave?.08:1)/(1+Math.max(0,e.air||0));o.lerp(c.lerpVectors(cu,su[f],n).multiplyScalar(r),1-Math.exp(-t*11))}d.w>0&&(p.value+=t),g.value=+!!i,v.value=G.smoothstep(e.v,5,58),i&&n&&(_.value+=t*(.197+.538*v.value)),a.tick(e,t,r,i,l,f);for(let e=0;e<h.value;e++)u[e].x=Math.max(0,u[e].x-t*(u[e].y===1?.78:u[e].y===2?1.19:3.12))}}}function uu(e){return`
 float abrasion=0.,pitMark=0.,scorch=0.,primer=0.,relief=0.,splinters=0.;
 vec3 incandescence=vec3(0.);
 vec2 chart=vec2(panel.x+.79*panel.z,panel.y-.32*panel.z+.26*panel.x);
 float pixelWidth=clamp(length(fwidth(panel)),.0007,.048);
 vec2 grainUV=chart*.73;
 vec2 grainUV2=vec2(panel.z-.56*panel.y,panel.x+.73*panel.y)*1.68;
 if(activeMarks>0 || wreckSource.w>0.){
   vec3 fine=texture2D(scarMap,grainUV2).rgb;
   vec3 grain=texture2D(scarMap,grainUV).rgb;
   vec2 irregular=mix(grain.rg,fine.gr,.31);
   float grit=clamp(dot(grain.gb,vec2(.46,.84))+.47*fine.b-.38,0.,1.);
   float jag=(irregular.r-.5)*.49+(grit-.5)*.18;
   for(int i=0;i<8;i++){
     if(i>=activeMarks)break;
     vec4 hit=scars[i],eventInfo=energy[i];
     vec3 delta=panel-hit.xyz;
     float radius2=dot(delta,delta);
     if(radius2>hit.w*hit.w*2.2)continue;
     float tilt=eventInfo.z;
     float force=eventInfo.w;
     bool side=abs(hit.x)>.69 && abs(hit.z)<1.93;
     bool roof=!side && abs(hit.z)<1.85;
     vec2 coord=side ? delta.zy : roof ? delta.xz : delta.xy;
     float depth=side ? delta.x : roof ? delta.y : delta.z;
     vec2 q=vec2(coord.x+tilt*coord.y,coord.y-tilt*coord.x)/hit.w;
     float aa=min(.35,pixelWidth/hit.w);
     float heat=eventInfo.x*eventInfo.x;
     float d=length(vec3(q,depth/hit.w));
     if(eventInfo.y==3.){
       // Shallow grazing contact drags streaks across the slipping panel.
       // Three ribbons with independent taper and interrupted bare edges.
       float along=abs(q.x);
       float taper=1.-smoothstep(.41,1.27,along+.3*jag);
       float path=q.y+.054*q.x*q.x+.025*sin(q.x*6.+tilt*44.)+.05*jag;
       float gap=abs(path);
       float scrape=min(gap, min(abs(path-.113+.036*q.x),abs(path+.071-.025*q.x)));
       float width=(.008+.019*force+.013*grit)*taper;
       float hair=(1.-smoothstep(width*.36,width+aa*.53,scrape))*taper;
       float patchiness=smoothstep(.13,.74,grit+.41*irregular.g-.21*along);
       float rub=(1.-smoothstep(.02,.26,gap+abs(jag)*.44))*taper;
       float contact=(1.-smoothstep(.1,.53,abs(depth)/hit.w))*force;
       abrasion=max(abrasion,contact*(hair*(.47+patchiness)+rub*.24));
       primer=max(primer,contact*rub*(.33+patchiness*.66));
       relief-=contact*hair*.002;
     }else if(eventInfo.y==1.){
       // Convection draws soot up the body. Paint blisters at the hot
       // boundary, leaving bright fragments between darker carbon deposits.
       float plume=length(vec3(q.x,q.y*(q.y>0.?.69:1.49),depth/hit.w));
       float burn=plume+.83*jag+.12*sin(q.x*8.+tilt*23.+q.y*4.);
       float fringe=1.-smoothstep(.1,.49,abs(burn-.49));
       scorch=max(scorch,force*(1.-smoothstep(.17,1.08,burn)));
       primer=max(primer,fringe*.67);
       abrasion=max(abrasion,fringe*smoothstep(.42,.73,grit)*.76);
       incandescence+=vec3(1.62,.182,.014)*heat*fringe*smoothstep(.56,.91,grit+.17*(irregular.r-.5));
       relief-=.009*(1.-smoothstep(.08,.64,plume));
     }else{
       // Recessed puncture, raised lip, primer and locally chipped enamel.
       bool arc=eventInfo.y==2.||eventInfo.y==4.;
       float edge=d+jag*.43;
       if(arc)edge+=.49*abs(q.y);
       float core=1.-smoothstep(.083-aa*.21,.156+aa*.43,edge);
       float lip=(1.-smoothstep(.022,.109+aa*.3,abs(edge-.188)));
       float peel=(1.-smoothstep(.21,.59,edge))*(.24+.76*smoothstep(.29,.59,grit+jag));
       float halo=1.-smoothstep(.12,.97,edge);
       pitMark=max(pitMark,core);
       primer=max(primer,peel);
       abrasion=max(abrasion,lip*.91+peel*.5);
       scorch=max(scorch,halo*(arc?.74:.37));
       relief+=lip*.0027-core*.009-halo*.002;
       vec3 tint=eventInfo.y==5.?vec3(.12,1.6,.91):arc?vec3(2.6,.87,.19):vec3(2.27,.32,.024);
       incandescence+=tint*heat*(lip+core*.28);
       if(arc)incandescence+=halo*(1.-core)*mix(vec3(.017,.04,.094),vec3(.11,.048,.013),smoothstep(.21,.64,d));
     }
     ${e===`glass`?`
       vec2 crackUV=vec2(q.x+q.y*.39,q.y-q.x*.39);
       float scale=mix(.17,.096,force);
       float stepMask=(1.-smoothstep(.09,.41,abs(depth)))*smoothstep(.31,.81,force);
       float fractures=fracture(crackUV*scale+vec2(jag*.006));
       splinters=max(splinters,stepMask*max(fractures,1.-smoothstep(.04,.16,d)));
     `:``}
   }
   if(wreckSource.w>0.){
     vec3 offset=panel-wreckSource.xyz;
     float wave=length(offset*vec3(.72,.93,.54))+.59*jag+.19*irregular.g;
     float plume=1.-smoothstep(.18,.94+wreckSource.w*.71,wave);
     float ash=clamp(plume+.16*irregular.r+.13*(1.-smoothstep(.18,.78,panel.y)),0.,1.);
     scorch=max(scorch,min(1.,ash+.12*plume));
     ${e===`glass`?`
     // Stress from a failed pillar propagates into the nearest pane.
     vec3 pillar=vec3(clamp(wreckSource.x,-.68,.68),1.09,clamp(wreckSource.z,-1.25,1.48));
     vec3 shard=panel-pillar;
     vec2 sheet=vec2(shard.x-.6*shard.z,shard.y+.51*shard.z);
     splinters=max(splinters,fracture(sheet*.37+.003*jag)*(1.-smoothstep(.17,.65,length(shard))));
     `:``}
     float flakes=smoothstep(.41,.72,grit+irregular.r*.23)*plume;
     abrasion=max(abrasion,flakes*.68);
     float embers=smoothstep(.71,.96,grit+.55*(grain.r-.63))*plume*plume;
     incandescence+=vec3(2.72,.291,.009)*embers*wreckSource.w*exp(-wreckAge*.84);
   }
 }
 abrasion=clamp(abrasion,0.,1.);
 float rupture=max(pitMark,max(primer,abrasion));
 `}var du=`
 // Convert a relief field in metres to a screen-space surface gradient.
 // Scratches bend the specular reflection as well as changing the pigment.
 vec3 scarBend=vec3(0.);
 vec3 du=dFdx(-vViewPosition),dv=dFdy(-vViewPosition);
 vec2 slope=vec2(dFdx(relief),dFdy(relief));
 if(activeMarks>0||wreckSource.w>0.){
   vec3 across=cross(dv,normal),up=cross(normal,du);
   float area=dot(du,across);
   vec3 gradient=sign(area)*(slope.x*across+slope.y*up)/max(abs(area),.0000001);
   scarBend=-gradient*.64/(1.+length(gradient));
   normal=normalize(normal+scarBend);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.104,.086),primer*.85);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.54,.49),abrasion);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.003,.002,.001),pitMark);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.019,.014,.012),scorch*.89);
   roughnessFactor=mix(roughnessFactor,.68,primer);
   roughnessFactor=mix(roughnessFactor,.31,abrasion);
   roughnessFactor=mix(roughnessFactor,.92,max(scorch,pitMark));
   metalnessFactor=mix(metalnessFactor,.81,abrasion)*(1.-max(scorch,pitMark));
 }
`;function fu(e,t,n){let{mats:r,shell:i}=e.userData,a=[1,4,5,7].includes(t),o=a?0xffdb9e:0xc5eaff,{front:s,rear:c}=fn[t],l={value:new Float32Array(4)},u={value:0},d={value:1},f=new da,p=[],m=[],h=[];for(let e of[-1,1]){let[n,r]=s;for(let[i,a,o]of[[n,r,t===2?-2.15:-2.32],[...c,t===2?2.42:2.34]]){let t=p.length/3;for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])p.push(i*e,a,o),m.push(t,n);h.push(t,t+1,t+2,t,t+2,t+3)}}f.setAttribute(`position`,new H(p,3)),e.userData.lensAnchors=f.attributes.position,e.userData.warmBeam=a,f.setAttribute(`corner`,new H(m,2)),f.setIndex(h);let g=new W(f,new tr({transparent:!0,depthWrite:!1,blending:2,uniforms:{braking:u,on:d,lampHits:l,beam:{value:new U(o)}},vertexShader:`
 attribute vec2 corner;uniform float lampHits[4];
 uniform float braking;
 varying float back,angle;
 varying vec2 coords;
 void main(){
   back=step(0.,position.z);coords=corner;
   vec4 center=modelViewMatrix*vec4(position,1.);
   vec3 direction=normalize(modelViewMatrix[2].xyz)*sign(position.z);
   angle=smoothstep(.09,.87,dot(direction,normalize(-center.xyz)));
   angle*=1.-smoothstep(9.,29.,lampHits[(position.z>0.?2:0)+(position.x>0.?1:0)]);
   center.xy+=corner*vec2(1.21,.72)*mix(1.,.48+.39*braking,back);
   gl_Position=projectionMatrix*center;
   // Lift only the depth over the lens. Moving the quad itself made the
   // glare slide off the lamp when seen from the side.
   center.z+=.15;
   vec4 lifted=projectionMatrix*center;
   gl_Position.z=lifted.z/lifted.w*gl_Position.w;
 }`,fragmentShader:`
 uniform float braking,on;
 uniform vec3 beam;
 varying float back,angle;
 varying vec2 coords;
 void main(){
  float d=length(coords*vec2(1.62,1.));
  // A tight core and a faint veil. A wide halo reads as paint, not glare.
  float lens=mix(.95*exp(-19.*d)+.022*exp(-5.5*d),1.15*exp(-13.*d)+.128*exp(-4.6*d),back);
  // Integrate the horizontal streak over the pixel footprint at distance.
  float band=max(.012,fwidth(coords.y)*.53);
  float streak=exp(-abs(coords.y)/band)*(.012/band)*pow(max(0.,1.-abs(coords.x)),3.);
  vec3 color=mix(beam*1.85,vec3(1.,.027,.003)*(.43+braking*2.8),back);
  gl_FragColor=vec4(color,angle*on*(.68*lens+.19*streak));
  #include <colorspace_fragment>
 }`}));g.renderOrder=3,i.add(g),r.light.onBeforeCompile=e=>{e.uniforms.braking=u,e.vertexShader=`varying float incidence;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      incidence=abs(dot(normalize(normalMatrix*normal), normalize(-mvPosition.xyz)));
    `),e.fragmentShader=`varying float incidence; uniform float braking;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    if(vColor.b>3.*vColor.g && vColor.r>4.*vColor.b){
       // Moulded round tail lens. Its bulb and bowl are stored per vertex.
       float bead=sin(panel.x*330.)*sin(panel.y*330.)*(1.-smoothstep(.3,1.4,fwidth(panel.x)*330.));
       diffuseColor.rgb=vColor.rgb*(1.9+braking*8.)*(1.+.3*bead)*(.5+.6*smoothstep(.1,.9,incidence));
       diffuseColor.gb+=vColor.r*vColor.r*vec2(.05,.012)*(1.+3.*braking);
    }else if(vColor.g<.09 && vColor.r>.2){
       bool stopOnly=vColor.r<.36;
       // Prismatic reflector flutes resolve into a continuous strip in the distance.
       float cell=panel.x*52.+panel.y*21.;
       float detail=1.-smoothstep(.24,.73,fwidth(cell));
       float lens=sin(cell*6.28318);
       float driver=(stopOnly?.082+braking*18.:1.76+braking*5.2);
       // Lens ribs over individual light pipes on the rear cluster.
       float strip=abs(panel.x)*23.+.07;
       float pipeAA=clamp(fwidth(strip),.002,.65);
       float pipe=1.-smoothstep(.22-pipeAA*.3,.43+pipeAA*.3,abs(fract(strip)-.5));
       float module=mix(.72,pipe,1.-smoothstep(.31,.64,pipeAA));
       float ruby=1.-smoothstep(.034,.083,abs(panel.y-.69));
       float axis=smoothstep(.21,.96,incidence);
       // Keep the dark partitions visible through the tinted housing.
       // Resolve the narrow core into the same average at a distance.
       float core=smoothstep(.7,1.,module)*axis;
       diffuseColor.rgb*=driver*(.28+1.09*module+.27*detail*lens)*(.58+.52*axis);
       diffuseColor.gb+=diffuseColor.r*vec2(.022,.003)*module*(.56+.44*ruby);
       diffuseColor.gb+=vec2(.046,.01)*core*(.28+braking);
       diffuseColor.gb+=vec2(.11,.019)*braking+vColor.r*vec2(.042,.012)*detail*smoothstep(.43,1.,lens);
    }else {
       float prism=panel.y*91.;
       float aperture=smoothstep(.2,.93,incidence);
       float optic=panel.x*62.+panel.y*12.;
       float facets=sin(optic*6.28318)*(1.-smoothstep(.26,.61,fwidth(optic)));
       diffuseColor.rgb*=(.38+.72*aperture+.19*facets)*vec3(.95,.98,1.06);
       diffuseColor.rgb*=2.21+.64*sin(prism*6.28318)*(1.-smoothstep(.28,.55,fwidth(prism)));
    }
    `)};let _=[],v;if(n){for(let t of[-1,1]){let n=new fr(o,186,32,.325,.78,2);n.position.set(t*s[0],s[1],-2.41),n.target.position.set(t*1.38,-.5,-13.7),e.add(n,n.target),_.push(n)}(v=new Sr(0xff1b07,1.26,3.9)).position.set(0,.64,2.68),e.add(v)}e.userData.setLamps=(t,n)=>{u.value=+!!t.braking,d.value=t.dead?0:1-n,g.visible=d.value>.05,r.light.color.setScalar(t.dead?.015:1);let i=e.userData.finish.glow;l.value=i;for(let e=0;e<_.length;e++){let n=e?1:-1,r=G.clamp(t.steer*1.75-t.tail*4,-1.8,1.8);_[e].target.position.x=n*1.38+r,_[e].intensity=t.dead?0:(210+Math.max(0,n*r)*32)*(1-G.smoothstep(i[e],9,29))}v&&(v.intensity=t.dead?0:(t.braking?6.8:.41)*(1-.4*(Number(i[2]>29)+Number(i[3]>29))))}}function pu(e,{box:t,cyl:n,add:r,finish:i,shell:a}){let{front:[o,s],rear:[c,l]}=fn[e],u=(e,t,n,i,a,o=`trim`)=>r(new ei(i,.009,6,24),a,e,t,n,0,0,0,o),d=(e,r,i,a)=>{u(e,r,i,a,0xb7bfc4),u(e,r,i-.004,a*.75,3420994),n(0xfff5e8,e,r,i-.005,a*.41,.019,`z`,`light`);for(let n=-2;n<=2;n++)t(9669489,e+n*a*.316,r,i-.007,.003,a*(1.52-n*n*.15),.004)};for(let r of[-1,1])if(e===0)for(let e of[.58,.778])d(r*e,s,-2.298,.082);else if(e===1){for(let e of[.746,.895])d(r*e,s,-2.311,.073);for(let e=0;e<3;e++)t(9700103,r*c,.93+e*.124,2.341,.126,.032,.01,0,`light`)}else if(e===2)for(let e of[.551,.851]){let i=.727+.088*(e-.551);u(r*e,i,2.39,.064,0xada29b),n(9700103,r*e,i,2.396,.054,.012,`z`,`light`);for(let n=0;n<9;n++)t(6163730,r*e,i+(n-4)*.012,2.404,.093,.003,.003)}else d(r*o,s,-2.321,e===3?.086:.129),u(r*c,l,2.295,e===6?.119:.085,8747629),n(9700103,r*c,l,2.3,e===6?.083:.052,.012,`z`,`light`);let[f,p,m]=[[.95,2.25,.54],[1.271,2.33,.56],[.846,2.369,.73],[.596,2.297,.29],[.765,2.275,.28],[.762,2.265,.3],[1.16,2.39,.72],[.996,2.235,.48]][e];t(2363413,0,f,p,m+.025,.049,.038,.012);for(let e=-6;e<=6;e++)t(9700103,e*m/13,f,p+.021,m/15,.027,.01,0,`light`);i(a)}var mu=`
 float shardHash(float x){return fract(sin(x*32.271)*1334.17);}
 float fracture(vec2 p){
 float r=length(p);
 float theta=atan(p.y,p.x+.000001)*1.90986;
 float ray=floor(theta+.5);
 float jitter=shardHash(ray);
 float kink=.082*sin(r*92.+jitter*6.)+.045*sin(r*231.+ray);
 float radial=abs(theta-ray+(jitter-.5)*.63+kink)*r;
 float ring=(r+.018*sin(theta*3.14)+.004*sin(17.*theta))*28.;
 float web=abs(fract(ring)-.5);
 float wire=1.-smoothstep(.00042,.0027,radial);
 float arc=(1.-smoothstep(.007,.067,web))*step(.38,shardHash(floor(ring)+ray));
 return max(wire,arc*.67)*(1.-smoothstep(.037,.105+.124*jitter,r));
 }
`,hu=[[1,1.4,.82,.35,-.73],[1.31,1.97,.91,.16,-.779],[.83,1.34,.665,.253,-.742],null,null,[.99,1.537,.645,.657,-.089],[1.614,2.514,.955,-.911,-1.94],[1.02,1.56,.81,.498,-.884]];function gu(e,{box:t,beam:n,add:r,finish:i,shell:a}){if(!hu[e])return;let[o,s,c,l,u]=hu[e],d=s-o,f=592913;t(f,0,o+.014,(l+u)*.5,c*1.87,.072,l-u+.46,.035),t(1448220,0,o+.048,u,c*1.84,.11,.279,.035);for(let r of[-1,1]){let i=r*c*.475;t(1646117,i,o+d*.146,l,c*.609,d*.867,.149,.061,`trim`,-.112),t(2500657,i,o+d*.663,l+.037,c*.396,d*.318,.139,.051);for(let e of[-1,1])n([i+e*.105,o,l-.104],[i+e*.056,o+d*.534,l-.056],.013,0xad4a16);e!==2&&n([r*c*.914,o,l+.237],[r*c*.889,s-.04,l+.237],.031,f)}if(e===0||e===7)for(let e of[-1,1])n([e*.64,o+.015,l+.48],[-e*.57,s-.071,l+.256],.024,9200967);r(new ei(.142,.019,7,24),f,-c*.47,o+.06,u+.21,-.393),t(1448478,0,s-.127,u+.37,.248,.067,.046,.012),i(a)}function _u(e,t,n){let[r,i]=hu[t]||[.71,1.47];e.transparent=!0,e.forceSinglePass=!0,e.depthWrite=!1,e.metalness=.32,e.roughness=.091,e.onBeforeCompile=t=>{t.uniforms.wearGlass=n,t.uniforms.glassLimits={value:e.userData.paneLimits??new Tr(r,i)},t.vertexShader=`varying vec3 pane,glassCurve;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
pane=skin;glassCurve=mat3(modelMatrix)*vec3(.21*pane.x,.13*(pane.y-1.),0.);`),t.fragmentShader=`varying vec3 pane,glassCurve;
 uniform vec2 glassLimits;
 uniform float wearGlass;
${mu} `+t.fragmentShader.replace(`#include <normal_fragment_maps>`,`
 #include <normal_fragment_maps>
 // Gentle cylindrical curvature across the rear laminate. Keep it attached
 // to the vehicle even while the chase camera swings around a bend.
 // Use the factory chart across the door pivots as well as the rear
 // screen. Dents must not shift a heater wire or move the ceramic edge.
 float aft=smoothstep(.36,.91,abs(pane.z))*(1.-smoothstep(.59,.96,abs(pane.x)));
 normal=normalize(normal+mat3(viewMatrix)*glassCurve*aft);
 #ifdef MOVING_DROPS
 float filmLight=0.;
 #endif
 // Rivulets bend reflections through the glass. The local chart moves with
 // the cabin and the longer axis of the droplets follows airflow at speed.
 if(rain>.01){
   vec2 uvRain=vec2(pane.x+pane.z*.67,pane.y-.36*pane.z);
   vec2 beads=uvRain*vec2(41.,29.);
   vec2 cell=floor(beads);
   vec3 key=fract(vec3(cell.xyx)*vec3(.1031,.103,.0973));
   key+=dot(key,key.yzx+33.33);
   vec3 hash=fract((key.xxy+key.yzz)*key.zyx);
   vec2 offset=fract(beads)-.25-.5*hash.xy;
   offset.y*=1.-.49*airflow;
   float size=.083+.19*hash.z;
   float detail=1.-smoothstep(.26,.99,length(fwidth(beads)));
   float bead=(1.-smoothstep(size*.71,size,length(offset)))*detail;
   normal=normalize(normal+vec3(offset*bead*2.41,0.));
   #ifdef MOVING_DROPS
    vec3 run=rivulet(pane);
    normal=normalize(normal+vec3(run.xy*.34,0.));
    filmLight=run.z;
   #endif
 }`).replace(`#include <opaque_fragment>`,`
 float height=clamp((pane.y-glassLimits.x)/(glassLimits.y-glassLimits.x),0.,1.);
 float side=smoothstep(.555,.786,abs(pane.x));
 float rear=smoothstep(.46,.95,pane.z);
 float edge=1.-smoothstep(.013,.063,min(height,1.-height));
 float band=smoothstep(.792,.892,height);
 float fresnel=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),3.);
 vec3 tint=mix(vec3(.009,.016,.024),vec3(.047,.092,.126),height);
 // Laminated edges have a denser ceramic border and a stippled transition.
 vec2 dots=vec2(pane.x*96.+pane.z*51.,pane.y*107.);
 float frit=(1.-smoothstep(.21,.38,length(fract(dots)-.5)))*(1.-smoothstep(.3,.95,length(fwidth(dots))));
 float seal=clamp(edge+frit*(1.-smoothstep(.035,.118,min(height,1.-height))),0.,1.);
 outgoingLight=outgoingLight*.46+tint*(.27+.41*side);
 outgoingLight=mix(outgoingLight,vec3(.008,.011,.016),seal*.83);
 outgoingLight*=1.-.51*band-.18*edge;
 float wire=pane.y*19.+.34*pane.x*pane.x;
 float thread=abs(fract(wire)-.5);
 float filterWidth=max(.01,fwidth(wire)*.5);
 float lines=(1.-smoothstep(.0,.035+filterWidth,thread))*rear*(1.-side)*(.038/(.038+filterWidth));
 #ifdef MOVING_DROPS
 outgoingLight*=1.+1.4*filmLight*(1.-seal);
 #endif
 outgoingLight+=vec3(.148,.081,.032)*lines;
 diffuseColor.a*=clamp(.62+.13*side+.155*rear+.33*band+.39*seal+.65*fresnel,.62,1.);
 #include <opaque_fragment>
 `)}}function vu(e){let[t,n,r,i]=e.map(e=>new V(...e)),a=Math.abs(t.x+n.x+r.x+i.x)>1.6,o=a?Math.sign(t.x):0,s=a?0:Math.sign(t.z),c=[],l=[];for(let e=0;e<=6;e++)for(let u=0;u<=16;u++){let d=u/16,f=e/6,p=t.clone().lerp(n,d).lerp(i.clone().lerp(r,d),f),m=Math.sin(d*Math.PI)*Math.sin(f*Math.PI)*(a?.029:.064);p.x+=o*m,p.z+=s*m,c.push(...p.toArray());let h=e*17+u;u&&e&&l.push(h-18,h-17,h,h-18,h,h-1)}let u=new da;return u.setAttribute(`position`,new H(c,3)),u.setIndex(l),u.computeVertexNormals(),u}function yu(e,{body:t,stripe:n,accent:r,add:i,box:a,cyl:o,beam:s,finish:c,part:l,shell:u,number:d,decal:f,face:p},m=!1){let h=1053723,g=6646128,_=0xa7aeb1,v=1319217,y=(e,n,r,i,o,s,c=.035,l=0)=>a(t,e,n,r,i,o,s,c,`paint`,l),b=[-1,1],{axle:x,rim:S,width:C,front:w,rear:T}=fn[e],E=e===3||e===4||e===5,D=e===6,O=(e,t,n,r,i,o)=>a(h,e,t,n,r,i,o,.023),k=(e,t,n,r,i)=>{o(h,e,t,n,r+.027,.081,`z`),o(i,e,t,n+Math.sign(n)*.049,r,.032,`z`,`light`)},A=(e,t,n,r,i,o)=>{for(let s=0;s<i;s++)a(g,e,t+s*o,n,r,.016,.027,.004)},j=D?[-1.593,.56,x]:[-x,x];for(let t of j){o(h,0,S,t,.082,C*2);for(let n of b){for(let e of[-1,1])s([n*.29,S+.11,t+e*.36],[n*C,S,t],.029,g);if(e===4||D){s([n*.85,S,t],[n*.51,S+.47,t],.062,h);for(let e=0;e<8;e++)o(r,n*(.81-e*.036),S+.064+e*.05,t,.082,.022,`y`,`trim`,9)}}}let M=(e,n,r,i,a,o)=>{let c=i-r;p([[-a,r,n],[a,r,n],[a-.04,i,n],[-a+.04,i,n]],v,`glass`),p([[-a,r,e],[a,r,e],[a-.04,i,e+o],[-a+.04,i,e+o]],v,`glass`),y(0,i,(e+o+n)/2,a*2+.067,.109,n-e-o+.114,.054);for(let l of b)p([[l*a,r,e],[l*a,r,n],[l*(a-.04),i,n],[l*(a-.04),i,e+o]],v,`glass`),s([l*a,r,e],[l*(a-.04),i,e+o],.049,t),y(l*(a-.026),r+c/2,n,.101,c,.153),O(l*(a+.096),r+.129,e+.207,.21,.132,.173)};if(O(0,S-.09,0,E?1.11:1.736,E?.26:.466,4.39),e===3){for(let e of b){for(let t of[-x,x]){for(let n of[.303,.486])for(let r of[-.35,.35])s([e*.263,n,t+r],[e*.993,n-.033,t],.026,h);s([e*.265,.594,t],[e*.943,.289,t],.028,_)}for(let n=0;n<3;n++)a(n===1?t:h,e*.607,.211+n*.081,-2.087+n*.068,.831,.043,.239,.016,`paint`,-.276),a(h,e*1.006,.226+n*.078,-2.096+n*.039,.033,.136,.477,.016);s([e*.323,.597,-.454],[e*.797,.747,-.518],.016,t),y(e*.813,.763,-.524,.247,.102,.138,.046);for(let t=0;t<6;t++)a(1315605,.418*e,.639,.471+t*.085,.355,.042,.05,.009,`trim`,.215)}for(let e=0;e<16;e++){let n=e=>{let t=-2.29+e*4.437,n=Math.sin(e*Math.PI);return[[-.146-.247*n,.283,t],[-.132-.225*n,.441+.252*n,t],[.132+.225*n,.441+.252*n,t],[.146+.247*n,.283,t]]},r=n(e/16),i=n((e+1)/16);for(let e=0;e<3;e++)p([r[e],r[e+1],i[e+1],i[e]],t)}y(0,.427,.126,1.108,.494,2.41,.221),O(0,.184,0,1.573,.067,2.4),i(new wr(.273,24,14),v,0,.721,-.08,0,0,0,`glass`),i(new ei(.359,.034,7,32),h,0,.919,-.09,1.54),s([0,.61,-.62],[0,.93,-.44],.044,h),y(0,.737,.84,.383,.488,1.43,.128,.207),O(0,.978,.366,.271,.133,.19);for(let e of b)s([e*.21,.416,1.81],[e*.48,1.023,2.01],.041,g)}else if(e===4){y(0,.613,-1.28,1.31,.294,1.618,.138);for(let e of b){let t=(t,n,r)=>[e*t,n,r];s(t(.69,.652,-1),t(.58,1.552,-.448),.062,r),s(t(.58,1.552,-.448),t(.58,1.597,.574),.062,r),s(t(.58,1.597,.574),t(.725,.635,2.03),.062,r),s(t(.58,1.597,.574),t(-.63,.583,.83),.045,g),s(t(.58,1.597,.574),t(.709,.512,.693),.06,h),O(e*.334,.891,.212,.449,.742,.24),O(e*.334,1.272,.226,.239,.267,.206);for(let t of[-x,x])y(1.019*e,1.134,t,.519,.081,.957,.034,t>0?.197:-.197)}if(p([[-.659,.76,-.92],[.659,.76,-.92],[.57,1.531,-.44],[-.57,1.531,-.44]],v,`glass`),y(0,1.594,.016,1.276,.078,1.151),i(new ei(.343,.155,10,28),h,0,1.034,1.645,-.889),m){let e=(e,t)=>i(e,t,0,1.034,1.645,-.889);e(new ei(.218,.033,6,36).translate(0,0,.087),g),e(new mi(.212,.212,.168,28).rotateX(Math.PI/2),h),e(new mi(.071,.071,.102,8).rotateX(Math.PI/2).translate(0,0,.126),_);for(let t=0;t<32;t++){let n=t*Math.PI/16;for(let t of b)e(new ta(.056,.084,.147).rotateX(t*.25).translate(t*.068,.464,t*.058).rotateZ(n),1645342);t%4==0&&e(new ta(.048,.149,.035).translate(0,.133,.096).rotateZ(n),g),t%2==0&&e(new ga(.009,6).translate(0,.217,.121).rotateZ(n),_)}for(let e of b){for(let t of b)s([e*.335+t*.073,.725,.035],[e*.335+t*.097,1.2,.068],.026,0xbd4120);s([e*.584,1.32,-.59],[e*.841,1.289,-.655],.019,g),a(h,e*.831,1.293,-.662,.197,.119,.085,.026),a(_,e*.831,1.293,-.613,.165,.088,.01)}}for(let e of b)s([e*.31,.781,2.1],[-e*.366,1.379,1.042],.036,r)}else if(e===5){M(-.303,1.199,.99,1.573,.697,.243),y(0,.731,.687,1.441,.622,2.45,.149),y(0,.669,1.866,1.244,.423,.782,.179),a(g,0,.772,-1.355,.89,.614,1.327,.1),a(_,0,.789,-2.167,.924,.982,.127,.06),O(0,.796,-2.231,.83,.876,.067);for(let e=-6;e<=6;e++)a(g,e*.059,.792,-2.276,.023,.813,.026);for(let e of b){for(let t=0;t<4;t++){let n=-1.426+t*.194;s([e*.344,1.044,n],[e*.704,.631,n+.181],.069,_),s([e*.704,.631,n+.181],[e*.829,.365,.063+t*.175],.065,_)}o(g,.432*e,.413,1.92,.105,.907,`z`)}}else if(D){for(let e of b){for(let t=0;t<3;t++)O(1.069*e,.45+.18*t,-.626,.276,.098,.552),a(_,1.21*e,.467+.18*t,-.626,.021,.022,.48);for(let t of[1.681,2.278])s([1.021*e,t,-1.791],[1.291*e,t,-1.953],.021,h);O(1.293*e,1.993,-1.943,.102,.477,.153);for(let t=0;t<6;t++)o(g,e*.886,1.82+t*.059,-.108,.117,.022,`y`);for(let t=0;t<9;t++)a(h,e*.86,.845+t*.062,-2.213,.262,.024,.045,.007);for(let t=0;t<3;t++)k(e*(.609+t*.144),1.158,2.315,.049,t===0?0xf2eacb:0xff3506);s([.704*e,.78,2.362],[.233*e,.638,2.367],.022,g),O(.992*e,.413,2.326,.413,.569,.073)}for(let e of b)s([.821*e,1.699,-2.267],[.218*e,1.837,-2.224],.017,h);y(0,1.264,-1.291,2.142,.912,1.837,.107),M(-2.213,-.408,1.605,2.587,1.024,.17),O(0,1.298,-2.202,1.524,.58,.115),A(0,1.094,-2.271,1.408,7,.061),O(0,2.427,-2.162,2.23,.132,.33),O(0,2.631,-1.198,1.576,.116,1.34);for(let e=-3;e<=3;e++)k(e*.237,2.626,-1.952,.061,0xffb536);s([0,1.665,-2.237],[0,2.517,-2.051],.051,h);for(let e of b){o(g,e*.881,1.677,-.108,.108,1.933,`y`),o(h,e*.881,2.659,-.108,.085,.04,`y`),y(.953*e,1.229,1.155,.54,.156,2.365);for(let t=0;t<3;t++)O(.985*e,1.342,.393+t*.778,.495,.076,.213);for(let t=0;t<4;t++)a(r,e*.877,1.242,-1.395+t*.209,.42,.671,.091,.017,`trim`,.37)}o(6580338,0,1.273,1.079,.624,2.163,`z`);for(let e of[.124,.654,1.47,2.044])i(new ei(.632,.051,8,32),g,0,1.276,e);o(h,0,1.281,2.161,.494,.13,`z`),o(g,0,1.281,2.233,.389,.04,`z`),o(3159098,0,1.281,2.263,.309,.036,`z`),i(new ei(.297,.021,6,36),_,0,1.281,2.284);for(let e=0;e<12;e++){let t=e*Math.PI/6;o(_,Math.cos(t)*.353,1.281+Math.sin(t)*.353,2.263,.025,.027,`z`,`trim`,6)}O(0,1.281,2.29,.433,.116,.05),a(0xffc751,0,1.281,2.32,.386,.039,.012);for(let e=0;e<3;e++)a(h,.086*(e-1),1.281,2.328,.036,.042,.008,0,`trim`,0,0,-.52);for(let e of b){s([e*.689,1.47,.142],[e*.689,1.47,2.17],.032,g);for(let t of[.21,.86,1.54,2.15])s([e*.69,1.23,t],[e*.69,1.47,t],.019,g);for(let t of[.745,.959])s([e*t,1.47,-.185],[e*t,2.59,-.185],.023,_);for(let t=0;t<6;t++)s([e*.745,1.51+t*.192,-.165],[e*.959,1.51+t*.192,-.165],.018,_);O(e*.749,2.508,-.315,.348,.131,.145),a(0xff4e12,e*.749,2.514,-.234,.29,.052,.016,.008,`light`),s([e*.892,1.67,-.306],[e*.33,2.468,-.292],.042,g),s([e*.732,1.627,-2.326],[e*.741,1.081,-2.344],.048,g)}for(let e=0;e<4;e++)o(e%2?g:h,0,1.927+.046*e,.48,.216,.05,`y`);for(let e=0;e<4;e++)a(h,0,1.936,.904+e*.227,1.082,.038,.146,.012);for(let e of[-.492,.492])s([e,1.971,.759],[e,1.971,2.032],.026,_)}for(let e of b)k(w[0]*e,w[1],-2.254,E?.087:.129,0xfff4cc),k(T[0]*e,T[1],2.227,D?.119:.085,0xff2010);c(u);let N=[0,0,0,.427,.651,.734,1.293,.695][e],P=[0,0,0,.736,.737,.765,1.084,1.003][e];for(let t of b){let n=D?-1.145:e===5?.474:0;y(t*(P-.105),N,n,.225,D?.66:E?.323:.55,D?1.286:1.489,.056),(e===4||e===5)&&s([t*P,N-.133,n-.683],[t*P,N+.167,n+.672],.025,h),e===3&&O(t*.566,.444,-.76,.323,.237,.071),f(l(t>0?`right`:`left`,t*P,N,n),d,.443,.202,.038*t,0,-.212,t*Math.PI*.5)}if(e===5){if(a(_,0,1.169,-1.124,.692,.332,.868,.079),m){for(let e=-1;e<=1;e++)i(new ei(.09,.011,6,22),_,e*.213,1.185,-1.636),o(0x9b6a36,e*.213,1.185,-1.637,.069,.006,`z`,`trim`,18),a(g,e*.213,1.185,-1.644,.165,.014,.009);for(let e=-3;e<=3;e++)a(e===0?r:h,e*.055,1.337,-1.122,.025,.009,.696);for(let e of b){s([e*.238,1.351,-1.478],[e*.238,1.351,-.778],.016,g);for(let t=0;t<4;t++)o(_,e*.238,1.361,-1.45+.211*t,.021,.02,`y`,`trim`,6)}}for(let e=-1;e<=1;e++)o(h,e*.213,1.185,-1.575,.097,.119,`z`)}else e===3?a(n,0,.553,-1.528,.237,.045,1.341,.019,`trim`,-.174):D?O(0,1.567,-2.211,1.533,.131,.084):y(0,.774,-1.624,1.23,.114,1.011);l(`hood`,0,D?1.55:N+.3,-1.635);for(let t of b){let n=D?.669:E?.303:.425;if(O(0,n,t*2.242,D?2.287:2.033,D?.319:.183,.213),m&&E){for(let r of b){for(let e=0;e<3;e++){let i=r*(.575+.154*e);o(g,i,n,t*2.354,.046,.018,`z`,`trim`,12),o(395276,i,n,t*2.365,.036,.009,`z`,`trim`,12)}e!==3&&s([r*.395,n,t*2.25],[r*.558,n+.36,t*2.058],.03,g)}e!==3&&i(new ei(.047,.014,6,16),r,-.461,n,t*2.372)}if(e===3&&y(0,n-.094,t*2.224,2.077,.073,.438),D)for(let e=-4;e<=4;e++)a(0xffab1a,e*.23,n,t*2.358,.129,.31,.025,.004,`trim`,0,0,.43);e===4&&s([-.713,n+.37,t*2.26],[.713,n+.37,t*2.26],.068,r);let c=l(t===1?`rear`:`front`,0,n,t*2.242);t===1&&f(c,`WF `+d,.356,.139,0,0,.122)}if(e===3){let e=1.082;for(let t of b)y(t*.943,e,2.051,.055,.307,.515);for(let n of[0,1])a(n?t:h,0,e+.141*n,1.989+.142*n,1.903,.061,.338,.02,`paint`,-.23);if(m){for(let e of b){for(let t=0;t<4;t++)a(h,e*.973,1.013+t*.049,2.088,.009,.023,.279,0,`trim`,-.23);a(_,e*.944,1.238,2.067,.056,.015,.451)}a(h,0,1.275,2.286,1.89,.037,.026)}l(`wing`,0,e,2.05)}else if(e===4){O(0,1.68,-.335,1.197,.153,.162);for(let e=-2;e<=2;e++)k(e*.216,1.681,-.443,.075,0xffeabe);l(`wing`,0,1.68,-.335)}else if(D){O(0,1.991,1.06,1.293,.126,1.937);for(let e=0;e<6;e++)a(g,0,2.071,.193+.331*e,1.296,.049,.058);if(m){for(let e of b){for(let t of[.193,.855,1.517,1.848])s([e*.626,2.064,t],[e*.626,2.193,t],.019,g),o(_,e*.543,2.103,t,.019,.023,`y`,`trim`,6);s([e*.626,2.193,.193],[e*.626,2.193,1.848],.02,_)}for(let e=-4;e<=4;e++)a(4343115,e*.103,2.066,1.019,.04,.012,1.786)}l(`wing`,0,1.99,1.06)}else O(0,1.059,1.769,1.335,.132,.304),l(`wing`,0,1.059,1.769)}function bu({body:e,stripe:t,add:n,box:r,cyl:i,beam:a,finish:o,part:s,shell:c,number:l,decal:u}){let d=526864,f=1382433,p=5593960,m=t===0xffecd2?0xff5014:0xffeccc,{sin:h,cos:g,PI:_,abs:v,pow:y,sqrt:b,max:x}=Math,S=(e,t,n)=>e+(t-e)*n,C=(e,t)=>Math.exp(-((e/t)**2)),w=(e,t,n)=>G.smoothstep(e,t,n);function T(t,r,i,a=e,o=`paint`){let s=[],c=[];for(let e=0;e<=r;e++)for(let n=0;n<=t;n++)if(s.push(...i(n/t,e/r)),n&&e){let r=e*(t+1)+n;c.push(r-t-2,r-t-1,r,r-t-2,r,r-1)}let l=new da;l.setAttribute(`position`,new H(s,3)),l.setIndex(c),l.computeVertexNormals(),n(l,a,0,0,0,0,0,0,o)}function E(e,t,r,i,a=`trim`){let o=Array.from({length:e+1},(n,r)=>new V(...t(r/e)));n(new wa(new oa(o),e,r,6,!1),i,0,0,0,0,0,0,a)}let D=e=>e<0?-1.48:1.47,O=e=>C(e-D(e),.61),k=e=>1.016+.179*O(e)+.03*w(e,0,1)-.083*w(v(e),1.87,2.38),A=e=>.832+.09*w(e,.17,1.89)-.302*w(-e,.84,2.56),j=e=>.785+.249*O(e)+.062*w(e,.22,1.5)-.212*w(-e,1.77,2.36),M=(e,t,n=0)=>{let r=v(e)/k(t);return[e,S(A(t),j(t),w(r,.36,.86))-.112*y(r,20)-.019*C(r-.48,.083)+n,t]},N=(e,t)=>{let n=.528*w(t,-1.149,.04)*(1-w(t,.22,1.763)),r=(v(e)/.845)**2;return[e,A(t)+n*(1-.18*r-.82*r**3.32)-.014*r,t]};r(d,0,.336,0,1.544,.314,4.38,.104),r(f,0,.405,-1.46,1.311,.206,1.43,.065);for(let[n,r,i,a]of[[-1.165,-.184,2108476,`glass`],[-.184,.59,e,`paint`],[.59,1.82,1317925,`glass`]]){let e=a===`paint`;if(T(40,14,(e,t)=>N((2*e-1)*.845,S(n,r,t)),e?1516595:i,`glass`),e){T(22,8,(e,t)=>{let i=N((2*e-1)*.586,S(n,r,t));return i[1]+=.012,i});for(let[e,i,a]of[[0,.338,t],[.208,.039,m],[-.208,.039,m]])T(6,6,(t,a)=>{let o=N(e+i*(t-.5),S(n,r,a));return o[1]+=.019,o},a)}}for(let t of[-1,1]){E(32,e=>N(t*S(.777,.572,w(e,0,.51)),S(-1.087,.57,e)),.028,e,`paint`),E(16,e=>N(t*S(.565,.779,e),S(.59,1.55,e)),.048,e,`paint`),E(6,e=>N(t*S(.819,.563,e),S(.644,.38,e)),.02,d);for(let e=3;e<6;e++){let n=.784+.145*e;T(8,2,(r,i)=>{let a=N(t*r*(.589+e*.017),n+.055*i);return a[1]+=.021+i*.032,a},f,`trim`)}E(12,e=>N(t*.752*e,-1.05+.092*e*e),.019,d);let n=(e,n)=>{let r=N(t*.354-.281+.56*e,-.932+.093*e);return r[1]+=n,r};E(12,e=>n(e,.029),.009,f),a(n(.51,.045),[t*.357+.23,.859,-1.049],.009,p),E(16,e=>N(t*.624*e,.59),.014,d);for(let[e,n]of[[-2.338,-1.98],[-1.98,-.98],[-.98,.97],[.97,1.97],[1.97,2.32]]){let r=v(e-n)>1?30:24;if(T(13,r,(r,i)=>{let a=S(e,n,i);return M(t*S(e<=-1.98?.653:0,k(a),r),a)}),e===-.98)continue;let i=e=>{let t=v(e-D(e));return t<=.501?.415+b(x(0,.5**2-t*t)):.188},a=(e,n)=>{let r=k(n),a=M(r,n);return[t*(r+.018*h(e*_)-.047*e*e),S(a[1],i(n),e),n]};T(5,r,(t,r)=>a(t,S(e,n,r)))}for(let n of[-1.48,1.47]){let r=(e,r,i)=>[t*i,.414+h(_*e)*r,n+g(_*e)*r];T(3,34,(e,t)=>r(t,.476+e*.046,1.194-.013*e),e),T(2,34,(e,t)=>r(t,.476,S(1.194,.786,e)),d,`trim`);for(let r of[-1,1])T(4,4,(e,i)=>[t*S(1.19-.033*i,1.06,e),.433-i*.249,n+r*(.477+.112*e)],e)}a([t*.865,.803,-.74],[t*1.095,.921,-.581],.019,p),r(e,1.116*t,.948,-.59,.219,.089,.164,.044,`paint`,0,.22*t),r(p,1.117*t,.946,-.511,.161,.061,.018,.012,`glass`,0,.22*t),r(d,1.013*t,.177,0,.214,.127,2.013,.042),r(m,t*1.116,.162,0,.018,.026,1.947,.01)}for(let e of[-1,1]){let t=(t,n,r)=>M(e*(.515+.478*t-.032*n),-2.297+.123*t+.197*n,r);T(12,5,(e,n)=>t(e,n,.014),d,`trim`);for(let e of[.03,.965])E(12,n=>t(n,e,.023),.009,p);for(let e of[.14,.87])E(12,n=>t(.073+.853*n,e,.032),.009,0x98d6ff,`light`);for(let e of[.23,.48,.74]){let r=t(e,.49,.033);n(new ei(.041,.008,8,20),9873597,...r,.73),n(new wr(.032,12,8),0xb1e8ff,...r,0,0,0,`light`)}}for(let e of[-1,1]){for(let t=0;t<5;t++)r(f,e*.861,.986-t*.013,1.534+t*.078,.237,.034,.049,.012,`trim`,.146);for(let t=0;t<12;t++){let n=t*Math.PI/6;i(0xffb093,e*.551+Math.sin(n)*.111,.727+Math.cos(n)*.111,2.392,.009,.012,`z`,`light`,5)}}for(let e=0;e<4;e++)r(d,0,.924,1.738+e*.082,.789,.03,.052,.009);r(d,0,.726,2.254,2.104,.369,.191,.084),r(e,0,.887,2.281,2.078,.103,.123,.049,`paint`);for(let e of[-1,1]){for(let t of[.551,.851]){let r=.727+.088*(t-.551);i(d,e*t,r,2.346,.147,.054,`z`,`trim`,32);for(let[i,a,o,s]of[[.131,.011,p,`trim`],[.111,.019,0xff1b09,`light`],[.082,.006,0xff3710,`light`]])n(new ei(i,a,6,32),o,e*t,r,2.378,0,0,0,s);i(6689803,e*t,r,2.38,.059,.012,`z`,`trim`)}for(let t=0;t<4;t++)r(p,e*.316,.656+.044*t,2.357,.162,.012,.017)}r(0xff2407,0,.846,2.355,.787,.021,.017,0,`light`),o(c),u(c,`WF `+l,.408,.165,0,.732,2.36);for(let e of[-1,1]){let n=(t,n,r=0)=>{let i=S(-.976,.966,n),a=M(k(i),i),o=.117*C(i-.613,.294)*h(t*_);return[e*(k(i)+.027*h(t*_)-.054*t*t-o+r),S(a[1],.218,t),i]};T(10,32,n),T(6,12,(e,t)=>n(.16+.79*e,.918-.323*e+.07*t,.009),d,`trim`),T(3,22,(e,t)=>n(.59+.216*e,.008+.978*t,.016),t),T(2,22,(e,t)=>n(.824+.061*e,.008+.978*t,.017),m);for(let e of[.01,.985])E(6,t=>n(t,e,.005),.008,d);r(f,e*1.045,.698,.258,.031,.032,.192,.012),u(s(e>0?`right`:`left`,e,.515,0),l,.476,.215,.093*e,.049,-.36,e*_/2)}T(22,28,(e,t)=>M((e-.5)*1.32,S(-2.338,-.98,t),.002));for(let[e,n,r]of[[-.171,.171,t],[.19,.229,m],[-.229,-.19,m]])T(4,24,(t,r)=>M(S(e,n,t),S(-2.338,-1.087,r),.012),r);for(let e of[-1,1]){E(20,t=>M(.651*e,S(-2.338,-1.085,t),.003),.008,d);for(let t=0;t<6;t++)T(8,2,(n,r)=>M((.315+.235*n)*e,-1.913+.091*t+.053*r+.034*n,.018+.016*r),d,`trim`)}s(`hood`,0,.695,-1.67),T(34,4,(e,t)=>{let n=(2*e-1)*.99,r=M(n,-2.338);return r[1]=S(.41,r[1],t),r[2]-=.028*(1-t),r}),r(e,0,.425,-2.244,1.998,.158,.215,.068,`paint`),r(d,0,.327,-2.295,2.048,.268,.235,.083);for(let t of[-1,1]){r(e,t*.562,.351,-2.399,.075,.276,.111,.027,`paint`,0,0,-.388*t);for(let e=0;e<3;e++)r(p,t*.793,.277+.052*e,-2.417,.343,.012,.041,.004)}for(let e=-7;e<=7;e++)r(p,.06*e,.323,-2.413,.011,.169,.018);r(f,0,.168,-2.239,2.136,.093,.532,.042),r(m,0,.176,-2.498,1.952,.019,.013),s(`front`,0,.378,-2.279),r(e,0,.481,2.239,2.093,.211,.178,.074,`paint`),r(d,0,.297,2.22,2.123,.223,.253,.062);for(let e of[-1,1])r(m,e*.688,.529,2.328,.657,.033,.027,.008),r(f,e*.692,.447,2.313,.546,.079,.06,.018);r(f,0,.212,2.268,1.971,.078,.303,.016,`trim`,-.19);for(let e=-4;e<=4;e++)r(2566445,e*.219,.21,2.238,.022,.129,.393,.009,`trim`,-.24);s(`rear`,0,.39,2.269);for(let t of[-1,1]){for(let e of[1.885,2.023])a([t*.471,.87,e],[t*.567,1.194,2.133],.021,p);r(e,t*1.101,1.199,2.111,.041,.196,.419,.018,`paint`,-.132)}T(28,6,(e,t)=>[(e-.5)*2.2,1.179+.063*t*t+.034*(2*e-1)**2,1.916+t*.381],f,`trim`),r(f,0,1.196,2.101,2.186,.037,.315,.016,`trim`,-.105),E(16,e=>[(e-.5)*2.2,1.234+.034*(2*e-1)**2,2.298],.017,m),s(`wing`,0,1.18,2.12)}var xu=1777447,Su=8201239,Cu=0xa8321c,wu=790033,Tu=0xc9ccd0,Eu=329483,ed=[{at:[-.36,.29,.06],lean:.4,wheel:[-.36,.68,-.42],k:.85},{at:[-.35,.73,0],lean:.22,wheel:[-.35,1.17,-.56],k:.9},{at:[-.34,.17,.12],lean:.48,wheel:[-.34,.72,-.56],k:.86},{at:[0,.29,-.46],lean:.58,wheel:[0,.5,-.9],k:.86,rim:1},{at:[0,.6,0],lean:.2,wheel:[0,.79,-.42],k:.98,grip:.18,legs:{knee:[.16,.615,-.43],ankle:[.165,.265,-.72]}},{at:[-.3,.8,.16],lean:.2,wheel:[-.3,1.12,-.29],k:.78},{at:[-.45,1.2,-.84],lean:.16,wheel:[-.45,1.5,-1.46],k:.98,rim:1},{at:[-.36,.7,.28],lean:.22,wheel:[-.36,1,-.28],k:.9,rim:1}],td=new V(0,1,0),nd=new V(0,-.044,-.012);function rd(e,t,n,r,i){let a=t.clone().sub(e),o=a.length(),s=[new Tr(0,-n)];for(let e=1;e<=3;e++){let t=e/3*.5*Math.PI;s.push(new Tr(n*Math.sin(t),-n*Math.cos(t)))}s.push(new Tr(.5*(n+r)*1.06,o*.45));for(let e=0;e<=3;e++){let t=e/3*.5*Math.PI;s.push(new Tr(Math.max(1e-4,r*Math.cos(t)),o+r*Math.sin(t)))}return new fi(s,i).applyQuaternion(new nr().setFromUnitVectors(td,a.normalize())).translate(e.x,e.y,e.z)}function id(e,{add:t},n=!0){let{at:r,lean:i,wheel:a,k:o,rim:s,grip:c,legs:l}=ed[e],u=n?16:8,d=new bi().compose(new V(...r),new nr().setFromAxisAngle(new V(1,0,0),i),new V(o,o,o)),f=(e,n)=>t(e,n,0,0,0,0,0,0,`tire`),p=(e,n,r=d)=>(n===Eu?t:f)(e.applyMatrix4(r),n,0,0,0);p(new fi([[0,-.09],[.13,-.08],[.165,0],[.15,.13],[.175,.3],[.2,.42],[.16,.5],[.075,.545],[.06,.6],[0,.6]].map(([e,t])=>new Tr(e,t)),u).scale(1,1,.68),xu);for(let e of[-1,1]){let t=new oa([[.11*e,.5,.09],[.105*e,.525,0],[.095*e,.43,-.142],[.07*e,.25,-.132],[.015*e,.09,-.125]].map(e=>new V(...e)));p(new wa(t,n?14:6,.014,5).scale(1.35,1,1),Cu),p(new wr(.082,u,8).scale(1.1,.8,.95).translate(.185*e,.43,0),Su)}p(new mi(.03,.03,.016,12).rotateX(Math.PI/2).translate(0,.085,-.13),0x9aa0a6);let m=new V(0,.6,0).applyMatrix4(d),h=new bi().compose(m,new nr().setFromAxisAngle(new V(1,0,0),i*.16),new V(o,o,o)),g=(e,t,r,i,a)=>new wr(e,n?28:14,n?18:9,t,r,i,a).scale(.88,1,1.06).translate(0,.12,-.015);p(g(.136,0,2*Math.PI,0,Math.PI*.86),Tu,h),p(g(.1395,Math.PI*1.13,Math.PI*.74,1.16,.62),Eu,h),p(g(.1385,Math.PI*1.1,Math.PI*.8,1.79,.055),2237996,h);for(let[e,t]of[[-1,Su],[1,Su]])p(g(.1378,Math.PI*(1.5+.1*e)-.12,.24,0,1.13),t,h);p(new ei(.088,.024,7,u).rotateX(Math.PI/2).translate(0,.005,0),1382428,h);let _=new V(...a),v=e===3,y=c??(v?.1:.145);for(let e of[-1,1]){let t=new V(.19*e,.43,-.01).applyMatrix4(d),n=_.clone().add(new V(y*e,.01,.02)),i=t.clone().lerp(n,.5).add(new V((v?-.01:.075)*e,-.085,.02));f(rd(t,i,.057*o,.045*o,u),xu),f(rd(i,n,.045*o,.033*o,u),xu),f(new wr(.043,u,8).scale(.82,1.1,1).translate(n.x,n.y,n.z),wu);let s=new V(.085*e,0,-.03).applyMatrix4(d),c=l?new V(l.knee[0]*e,l.knee[1],l.knee[2]):new V(r[0]+.12*e,r[1]+.13,Math.max(r[2]-.47*o,a[2]+.08));if(f(rd(s,c,.082*o,.062*o,u),xu),!l)continue;let p=u/2,m=new V(l.ankle[0]*e,l.ankle[1],l.ankle[2]);f(rd(c,m,.06*o,.043*o,p),xu),f(rd(c.clone().lerp(m,.72),m,.053*o,.05*o,p*.75),wu);let h=m.clone().add(new V(.012*e,.03,-.2));f(rd(m,h,.05*o,.034*o,p),wu),f(new ta(.075,.018,.27).applyMatrix4(new bi().lookAt(m,h,td).setPosition(m.clone().lerp(h,.42).add(nd))),Su)}if(!s)return;let b=new bi().makeRotationX(-.42).setPosition(_.x,_.y,_.z);t(new ei(y,.015,8,n?36:18).applyMatrix4(b),855826,0,0,0),t(new ta(y*1.9,.05,.022).applyMatrix4(b),2304046,0,0,0)}function ad(e,t,n){let r=new ta(e,t,n),{position:i,normal:a}=r.attributes,o=Math.min(.039,.24*Math.min(e,t,n)),s=Array.from({length:8},()=>[]),c=Array.from(r.index.array);for(let e=0;e<i.count;e++){let t=+(i.getX(e)>0)|(i.getY(e)>0?2:0)|(i.getZ(e)>0?4:0);for(let n=0;n<3;n++)a.getComponent(e,n)?s[t][n]=e:i.setComponent(e,n,i.getComponent(e,n)-(t>>n&1?o:-o))}for(let e=0;e<8;e++){let[t,n,r]=s[e],i=e===1||e===2||e===4||e===7;i?c.push(t,n,r):c.push(t,r,n);for(let t=0;t<3;t++){if(e&1<<t)continue;let n=e|1<<t,r=(t+1)%3,a=(t+2)%3,o=s[e][r],l=s[e][a],u=s[n][r],d=s[n][a];i?c.push(l,o,u,l,u,d):c.push(o,l,d,o,d,u)}}return r.setIndex(c),r.clearGroups(),r}function od(){let e=new _a({vertexColors:!0});return e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 lampAxis;varying vec2 opticUV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
lampAxis=normal;opticUV=uv;`),e.fragmentShader=`varying vec3 lampAxis;varying vec2 opticUV;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 lens=opticUV*2.-1.;
      float radius=length(lens);
      float cap=smoothstep(.86,.98,abs(lampAxis.z));
      float glint=1.-smoothstep(.02,.23,length(lens-vec2(-.24,.32)));
      float lensAA=max(.008,fwidth(radius));
      float core=1.-smoothstep(.33,.96,radius);
      float edge=1.-smoothstep(.78,1.,radius);
      float angle=atan(lens.y,lens.x+.0001);
      float facet=cos(angle*24.)*(1.-smoothstep(.035,.125,lensAA));
      float slit=1.-smoothstep(.16,.46,abs(opticUV.y-.5));
      diffuseColor.rgb*=mix(.18+.91*slit,.115+.52*edge+.106*facet+core*.83,cap);
      diffuseColor.rgb+=vColor.rgb*(.12+.23*core)*cap+vec3(.54,.66,.72)*glint*cap;
    `)},e}function sd(e){let t=new Ti({vertexColors:!0,map:e,metalness:.69,roughness:.31});return t.onBeforeCompile=e=>{e.vertexShader=`varying vec3 fitting;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
fitting=position;`),e.fragmentShader=`varying vec3 fitting;
`+e.fragmentShader.replace(`#include <map_fragment>`,`vec4 ink=texture2D(map,vMapUv);`).replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Work in metres so the diagonal twill changes direction across a
      // rolled edge. Fade the weave to its mean below a pixel footprint.
      float carbon=(1.-smoothstep(.019,.042,diffuseColor.g))*step(.009,diffuseColor.g);
      vec2 cloth=mat2(.8,.6,-.6,.8)*vec2(fitting.x+fitting.y,fitting.z-.61*fitting.y)*99.;
      float detail=1.-smoothstep(.23,.68,length(fwidth(cloth)));
      float over=step(1.5,mod(floor(cloth.x)-floor(cloth.y),4.));
      float yarn=cos(6.28318*mix(cloth.x,cloth.y,over));
      float twill=carbon*detail*(.4-over+.44*yarn);
      float facing=clamp(abs(dot(normalize(vViewPosition),normalize(vNormal))),0.,1.);
      diffuseColor.rgb*=1.+twill*.48+carbon*.25;
      diffuseColor.rgb=mix(diffuseColor.rgb,ink.rgb,ink.a*.94);
      float metalTone=dot(diffuseColor.rgb,vec3(.27,.62,.11));
      float anodized=smoothstep(.10,.42,abs(diffuseColor.r-diffuseColor.b));
      float bare=smoothstep(.018,.23,metalTone)*(1.-anodized);
      float reach=1.-smoothstep(7.,23.,length(vViewPosition));
      vec2 grain=vec2(fitting.z*96.+fitting.x*35.,fitting.y*173.+fitting.x*61.);
      float resolve=1.-smoothstep(.22,.66,length(fwidth(grain)));
      float tool=sin(grain.y*6.283+sin(grain.x*.61))*resolve;
      float dust=fract(52.982*fract(dot(floor(grain*vec2(.42,1.)),vec2(.06711,.00584))))-.5;
      float cut=reach*(.48*tool+.67*dust*resolve)*(1.-carbon);
      diffuseColor.rgb*=1.+cut*.32+bare*.15;
      vec2 lattice=vec2(fitting.z+fitting.x,fitting.y)*49.;
      float footprint=length(fwidth(lattice));
      if(vMapUv.x>1.5) {
        lattice.x+=.5*mod(floor(lattice.y),2.);
        vec2 hole=fract(lattice)-.5;
        float port=1.-smoothstep(.29,.44,length(hole));
        diffuseColor.rgb*=mix(.46,1.1-.98*port,1.-smoothstep(.22,1.,footprint));
      }
      float rim=1.-facing;
      diffuseColor.rgb+=vec3(.043,.057,.069)*rim*rim*(1.-anodized);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.49-.28*bare-.19*anodized+.17*cut-.18*carbon+.11*twill+.085*ink.a,.145,.61);
    `).replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      metalnessFactor=mix(.42+.53*bare-.22*anodized,.12,carbon)*(1.-.87*ink.a);
    `)},t}function cd(e,t,n,r){let i=new ta(2,2,1,10,1,7),a=i.attributes.position;for(let i=0;i<a.count;i++){let o=a.getX(i),s=a.getZ(i)+.5,c=n*(.083+1.42*Math.sqrt(s)*(1-s));a.setXYZ(i,o*e*.5,r*(s-.5)+.041*o*o-.022*Math.sin(s*Math.PI)+a.getY(i)*c,(s-.5)*t+.068*o*o*(1-s))}return i.computeVertexNormals(),i}function ld(e=`27`){let t=document.createElement(`canvas`);t.width=1024,t.height=512;let n=t.getContext(`2d`),r=(e,t,r,i,a)=>{n.fillStyle=a,n.fillRect(e,t,r,i)},i=(e,t,r,i,a)=>{n.font=`italic 900 `+r+`px Arial, sans-serif`,n.fillStyle=a,n.fillText(i,e,t)},a=`#fa6324`,o=`#f3ece0`;r(0,12,1024,8,a),r(0,210,1024,5,o),i(184,151,96,`WRECKFANG`,o);for(let e=0;e<5;e++)for(let t=0;t<5;t++)(t+e)%2==0&&(r(24+24*t,56+e*24,24,24,o),r(880+24*t,56+e*24,24,24,o));r(0,264,490,239,`#08111b83`),r(22,289,13,164,a),i(61,378,77,`WF  //  `+e,o),i(65,417,24,`COMPOSITE   ARMOUR`,o);for(let e=0;e<8;e++)r(334+e*14,440,9,24,e%3==0?a:o);r(536,280,476,195,`#0e151a`),r(545,290,461,57,a),i(569,332,39,`CAUTION   /   HOT`,`#080b12`);for(let e=0;e<51;e++)r(569+e*8,377,1+e*7%6,54,o);let s=new yi(t);return s.colorSpace=sr,s.anisotropy=4,s}function ud(e,t){let{uv:n,normal:r}=e.attributes;for(let e=0;e<n.count;e++){let i=Math.abs(r.getX(e))>.94,a=r.getY(e)>.88,o=n.getX(e),s=n.getY(e);t===`wing`&&a?n.setXY(e,.02+.96*o,.54+.46*s):t===`armor`&&i?n.setXY(e,.48*o,.48*s):t===`warning`&&a?n.setXY(e,.52+.48*o,.48*s):n.setXY(e,t===`grille`?2:0,1)}}var dd=.05,fd=Math.cos(40*Math.PI/180);function pd(e){let t=new Map,n=new Uint32Array(e.length/3);for(let r=0;r<n.length;r++){let i=(Math.round((e[3*r]+8)*4e3)*65536+Math.round((e[3*r+1]+4)*4e3))*131072+Math.round((e[3*r+2]+8)*4e3),a=t.get(i);a===void 0&&t.set(i,a=t.size),n[r]=a}return n}function md(e){let t=new Map,n=new Uint32Array(e.length),r=[];for(let i=0;i<e.length;i++){let a=i-i%3+(i+1)%3,o=Math.min(e[i],e[a]),s=Math.max(e[i],e[a]),c=o*4194304+s,l=t.get(c);l===void 0&&(t.set(c,l=r.length),r.push([])),n[i]=l,r[l].push(i)}return{edge:n,sides:r}}function hd(e,t,{sides:n}){let r=e.length/9,i=new Float32Array(r*3),a=new Float32Array(r),o=new V,s=new V,c=new V;for(let t=0;t<r;t++)o.fromArray(e,9*t),s.fromArray(e,9*t+3).sub(o),c.fromArray(e,9*t+6).sub(o),s.cross(c),a[t]=s.length(),s.multiplyScalar(1/Math.max(a[t],1e-12)).toArray(i,3*t);let l=Uint32Array.from(t,(e,t)=>t),u=e=>{for(;l[e]!==e;)e=l[e]=l[l[e]];return e},d=n.map(e=>{if(e.length!==2)return!1;let n=Math.floor(e[0]/3)*3,r=Math.floor(e[1]/3)*3;if(i[n]*i[r]+i[n+1]*i[r+1]+i[n+2]*i[r+2]<fd)return!1;for(let i of[e[0],n+(e[0]+1)%3])for(let e=0;e<3;e++)t[r+e]===t[i]&&(l[u(r+e)]=u(i));return!0}),f=new Float32Array(e.length);for(let e=0;e<t.length;e++){let t=u(e),n=Math.floor(e/3);for(let e=0;e<3;e++)f[3*t+e]+=i[3*n+e]*a[n]}let p=new Float32Array(e.length);for(let e=0;e<t.length;e++)o.fromArray(f,3*u(e)).normalize().toArray(p,3*e);return{normal:p,soft:d,group:l.map((e,t)=>u(t))}}function gd({points:e,extra:t,size:n}){let r=pd(e),i=md(r),{normal:a,soft:o}=hd(e,r,i),s=new Float32Array(i.sides.length*3),c=new V,l=new V,u=new V,d=new V,f=new V;i.sides.forEach((t,n)=>{f.set(0,0,0);for(let[r,i]of t.entries()){let s=i-i%3+(i+1)%3;if(c.fromArray(e,3*i),l.fromArray(e,3*s),t.length>2||r&&o[n])continue;let p=d.copy(l).sub(c),m=p.dot(u.fromArray(a,3*i));f.addScaledVector(u,-m/8);let h=p.dot(u.fromArray(a,3*s));f.addScaledVector(u,h/8)}f.clampLength(0,.09*c.distanceTo(l)),c.add(l).multiplyScalar(.5).add(f).toArray(s,3*n)});let p=new Float32Array(e.length*4),m=new Float32Array(t.length*4),h=0,g=r=>{p.set(e.subarray(3*r,3*r+3),3*h),m.set(t.subarray(n*r,n*r+n),n*h++)},_=e=>{let r=e-e%3+(e+1)%3,a=3*i.edge[e];p.set(s.subarray(a,a+3),3*h);for(let i=0;i<n;i++)m[n*h+i]=(t[n*e+i]+t[n*r+i])/2;h++};for(let e=0;e<r.length;e+=3)g(e),_(e),_(e+2),_(e),g(e+1),_(e+1),_(e+2),_(e+1),g(e+2),_(e),_(e+1),_(e+2);return{points:p,extra:m,size:n}}function _d(){let e=[],t=(t,n,r,i)=>e.push((t.index?t.toNonIndexed():t).translate(n,r,i));t(cd(1.68,.27,.03,.045),0,1,2.1),t(cd(1.68,.095,.017,.055),0,1.062,2.262);let n=new ia().moveTo(-.17,-.1).lineTo(.12,-.13).quadraticCurveTo(.17,-.13,.175,-.08).lineTo(.2,.08).quadraticCurveTo(.2,.115,.165,.115).lineTo(-.06,.095).quadraticCurveTo(-.17,.07,-.17,-.1),r=new ia().moveTo(-.42,-.53).lineTo(-.2,-.53).bezierCurveTo(-.17,-.3,-.13,-.05,.05,0).lineTo(.05,.035).bezierCurveTo(-.2,.06,-.33,-.2,-.42,-.53),i=(e,t)=>new ra(e,{depth:t,bevelSize:.003,bevelThickness:.003,bevelSegments:2,curveSegments:14}).translate(0,0,-t/2).rotateY(-Math.PI/2);for(let e of[-1,1])t(i(n,.012),e*.845,1.03,2.13),t(i(r,.016),e*.27,1.005,2.17);return e}function vd(e){let{position:t,normal:n,uv:r,axle:i,motor:a}=e.attributes,{near:o,glass:s,distant:c}=e.userData,l=e.index.array,u=o/3,d=new Float32Array(o*3);for(let e=0;e<o;e++)for(let n=0;n<3;n++)d[3*e+n]=t.array[3*l[e]+n];let f=pd(d),p=Uint32Array.from(f,(e,t)=>t),m=e=>{for(;p[e]!==e;)e=p[e]=p[p[e]];return e};for(let e=0;e<o;e+=3)p[m(f[e+1])]=m(f[e]),p[m(f[e+2])]=m(f[e]);let h=new Map;for(let e=0;e<u;e++){let t=m(f[3*e]);h.has(t)||h.set(t,{faces:[],y:-9,z:-9,half:0});let n=h.get(t);n.faces.push(e);for(let t=9*e;t<9*e+9;t+=3)n.half=Math.max(n.half,Math.abs(d[t])),n.y=Math.max(n.y,d[t+1]),n.z=Math.max(n.z,d[t+2])}let g=e=>a.getX(e)===9&&Math.abs(r.getX(e)-.166)<.004,_=[],v=[],y=[];for(let{faces:e,y:t,z:n}of h.values()){let r=l[3*e[0]];if(i.getX(r)<.5&&t>.97&&n>2.1&&e.length<60)continue;let o=e.some(e=>g(l[3*e]))?e.length>2e3?v:e.length>16&&e.length<200?y:_:_;for(let t of e){let e=9*t,n=(d[e]+d[e+3]+d[e+6])/3;a.getX(l[3*t])===6&&Math.abs(n)<.35||o.push(t)}}let b=e=>{let t={points:new Float32Array(e.length*9),extra:new Float32Array(e.length*3*4),size:4};return e.forEach((e,n)=>{t.points.set(d.subarray(9*e,9*e+9),9*n);for(let i=0;i<3;i++){let o=l[3*e+i];t.extra.set([r.getX(o),r.getY(o),g(o)?12:a.getX(o),a.getY(o)],4*(3*n+i))}}),t},x=[gd(gd(b(v))),gd(b(y))],S=_d(),C=x.reduce((e,t)=>e+t.points.length/3,0)+S.reduce((e,t)=>e+t.attributes.position.count,0),w=t.count+C,T={position:new Float32Array(w*3),normal:new Float32Array(w*3),uv:new Uint16Array(w*2),axle:new Float32Array(w*3),motor:new Uint8Array(w*2)};T.position.set(t.array),T.uv.set(r.array),T.axle.set(i.array),T.motor.set(a.array);for(let e=0;e<t.count;e++)T.normal[3*e]=n.getX(e),T.normal[3*e+1]=n.getY(e),T.normal[3*e+2]=n.getZ(e),g(e)&&(T.motor[2*e]=12);let E=[],D=t.count;for(let{points:e,extra:t}of x){let n=pd(e),{normal:r,group:i}=hd(e,n,md(n)),a=new Map;for(let o=0;o<n.length;o++){let[n,s,c,l]=t.subarray(4*o,4*o+4),u=(i[o]*16+c)*1024+Math.round(n*1e3),d=a.get(u);d===void 0&&(a.set(u,d=D++),T.position.set(e.subarray(3*o,3*o+3),3*d),T.normal.set(r.subarray(3*o,3*o+3),3*d),T.uv.set([n*65535,s*65535],2*d),T.motor.set([c,l],2*d)),E.push(d)}}for(let e of S){let{position:t,normal:n}=e.attributes;T.position.set(t.array,3*D),T.normal.set(n.array,3*D);for(let e=0;e<t.count;e++)T.uv.set([.166*65535,dd*65535],2*D),T.motor.set([12,255],2*D),E.push(D++)}let O=new Uint32Array(_.length*3+E.length+s+c);_.forEach((e,t)=>O.set(l.subarray(3*e,3*e+3),3*t)),O.set(E,_.length*3);let k=_.length*3+E.length;O.set(l.subarray(o,o+s+c),k);let A=new da,j=(e,t,n=!1)=>A.setAttribute(e,new gi(T[e].slice(0,D*t),t,n));return j(`position`,3),j(`normal`,3),j(`uv`,2,!0),j(`axle`,3),j(`motor`,2),A.setIndex(new gi(O,1)),A.userData={...e.userData,near:k},A}function yd(e){if(e.userData.cabin)return e;e.userData.cabin=!0;let t=e.attributes.position,n=e.index.array,{near:r}=e.userData,i=new Float32Array(r*3);for(let e=0;e<r;e++)for(let r=0;r<3;r++)i[3*e+r]=t.array[3*n[e]+r];let a=pd(i),o=Uint32Array.from(a,(e,t)=>t),s=e=>{for(;o[e]!==e;)e=o[e]=o[o[e]];return e};for(let e=0;e<r;e+=3)o[s(a[e+1])]=s(a[e]),o[s(a[e+2])]=s(a[e]);let c=new Map;for(let e=0;e<r;e++){let t=s(a[e]);c.has(t)||c.set(t,{list:new Set,box:new ma,n:0});let r=c.get(t);r.list.add(n[e]),r.n++,r.box.expandByPoint(bd.fromArray(i,3*e))}for(let{list:n,box:r,n:i}of c.values()){let{min:a,max:o}=r;if(e.attributes.axle.getX(n.values().next().value)>.5)continue;let s=null;if(a.x>-.43&&o.x<.43&&a.z>-.45&&a.z<.45&&o.z<.7?o.y>.5&&a.y>.15&&(s=a.z<-.3?e=>o.z-(o.z-e)*.74-.28:e=>e-.28):a.x>-.2&&o.x<.2&&a.y>.66&&a.z>-.7&&o.z<0?s=e=>e+.15:i>600&&a.x>-.13&&o.x<.13&&a.z<-1.4&&o.z<-.4&&(s=e=>e+.15*G.clamp((e+1.02)/.32,0,1)),s)for(let e of n)t.setZ(e,s(t.getZ(e)))}return e}var bd=new V,xd=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-ace-color-DO-Fh1mU.avif`,Sd=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-ace-finish-Ddj_Be4n.avif`,Cd=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-ace-D48dxX0t.bin`,wd=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-ambulance-color-Cs6iGVT_.avif`,Td=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-ambulance-finish-C3nHFXWd.avif`,Ed=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-ambulance-NU2XTwUF.bin`,ef=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-armored-color-B6phFJGR.avif`,tf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-armored-finish-DPh7hgRZ.avif`,nf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-armored-DMqRfDhK.bin`,rf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-bokaroo-color-CKuaEVGI.avif`,af=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-bokaroo-finish-BeZJI91C.avif`,of=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-bokaroo-D3_vtFkj.bin`,sf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-buggy-color-D35RRMx9.avif`,cf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-buggy-finish-Dia3mJRd.avif`,lf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-buggy-DQnxuOx2.bin`,uf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-conquer-color-BtP7JcUj.avif`,df=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-conquer-finish-b_rosm1h.avif`,ff=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-conquer-Cdv4dYX_.bin`,pf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-doutrive-color-BI2hQX05.avif`,mf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-doutrive-finish-BQxOP0FQ.avif`,hf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-doutrive-BDa-iaFm.bin`,gf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-dump-color-BmZ9_mVh.avif`,_f=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-dump-finish-DqyITa4T.avif`,vf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-dump-nK1UaKT8.bin`,yf=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAABJwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAEAAAABAAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBBQwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAABL21kYXQSAAoKGWZ///2iAhoNCDKWAhoFR4eGZUQQIJ5QAAAIAJ3ZlOtOamGbwcVwRV3Uzo02ROGDlTd3f7zvOEyy4mLZcwf6Hmmpa0uu8GIiaLMpFSGAeTH/SAtw+7IMX/sMzo4EGHBkDAVFBKJTpyNjx2t2BxmtOx33UF3Gb+pPizsUGBu0MZCbAbDlNCEG7t1FFRVKyrJMkx+wj7kCeUQNa8fRn0VXWPdEg7To2irSHlPHlS/+f43USuEzhEgWimNiMCFMYX4ycIyVY9mcdpprcoqGnv45pWX+3Sb4p8vJdExM0gFCIUxhfjJwjJVj2Zx2mmtyioae/jmlZf7dJviny8l0TEzSAUJMYX4ycIyVY9mcdpprcoqGnv45pWX+3Sb4p8vJdExM0gFC`,bf=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAA3AAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAADAAAAAwAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBJAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAA5G1kYXQSAAoKOSZv+/2kBDQaQDLLARgaCYwShBCBPKAAABAAkUxi0nJ3rRiimiDVBsRf/di6U3YLgLUJXXw0xCYtgYDpmk2AFbYn2EnKJ76iFBNkHm3sWBokjqtE524Qxt68Bvk6ByKN01N+kaJZ20eTvWC9mNYaPTSk5BkImNpPL/ZALlSEmCj75iI2SL0bGyfExXOdi7t1APj6oM21XivBARJtXZitwPLig0200mKhMmaRojAiTGK8QnUyBQVs85FJBCq4s65UGQzzq2u35jJdZNwbMhIigdVeKe03jgJ+`,xf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-ecoline-DnS1Ar67.bin`,Sf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-fairhaven-color-Cn19a9_T.avif`,Cf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-fairhaven-finish-CQW5H30f.avif`,wf=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-fairhaven-Dha3kMHG.bin`,Tf=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAABZAAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAEAAAABAAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBBQwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAABbG1kYXQSAAoKGWZ///2iAhoNCDLTAhoFR4eGZUQQIJ5QAAAIANrZlOtOamGHSZ1/jQmugy/7qotaYilWXAjVwo8zVIMbe06HMBwI94HIXRQHCsskYagjrFIexQL4bXPP4HYU0q79u96IDAcXD2Je5Y4b+IUdnTLCxy0xi0Qa0qb5Ak41m5ZQxGTF2BFH+Kkz8TxpOi+kiWKtnSssRBgQrhs3cqdOxn6pR2tz91dFjYTixtsXDtEDTITRvBkbRvyCKr51X4PlSD8Qzgzd9JxebSQx8v/tlFwkwbCQPvG2s3xFJjv9Yq3mUIk8f2DCGHeuieudqPxhT0yUmxcEQHE7by0hTGF+MnCMlWPZnHaaa3KKhp7+OaVl/t0m+KfLyXRMTNIBQiFMYX4ycIyVY9mcdpprcoqGnv45pWX+3Sb4p8vJdExM0gFCTGF+MnCMlWPZnHaaa3KKhp7+OaVl/t0m+KfLyXRMTNIBQg==`,Ef=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAtQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAADAAAAAwAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBJAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAvW1kYXQSAAoKOSZv+/2kBDQaQDKkARgaCYwSgAPKAAABAABr9JdLuf3I3fWWjOQNT4hTMOyEq7uIDtni4WDtZ2Vw8yury/qYBytW7+Si/DrL6BdHqk1Uony1rcGTAaRAN6Oa+7ZbHjf9+K8AbjfJU9PtdiMM1o9ghIY6tIR5362+IxIth3zfT9EqOCGhvtXgTGK8QnUyBQVs85FJBCq4s65UGQzzq2u35jJdZNwbMhIigdVeKe03jgJ+`,ep=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-formula-DWcq_GtT.bin`,tp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-goblin-color-Dz01-8Iu.avif`,np=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-goblin-finish-BXKyTfem.avif`,rp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-goblin-BPuws_xP.bin`,ip=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-hotrod-color-B_I2vo9L.avif`,ap=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-hotrod-finish-BxD67wLe.avif`,op=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-hotrod-B3mmzvgo.bin`,sp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-kiri-color-CGuLZgvO.avif`,cp=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAACpQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAADAAAAAwAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBJAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAACrW1kYXQSAAoKOSZv+/2kBDQaQDKUBRlaCYwSiCDwvKAAABAArwBMYrxCcqyKTC92jVS6E4hBzn0LKpvgt4Gzg7WL8jXBg5LM59/QARTBbn7xdtF4kWVcSCRokIlQffD7rUo+HkiOVaB2ofyBrH3mqaUZ2MU+XtULkusMpWK2Ut4cC7Hq8/eSl4f6vh4lk1H0fHMziZ4HRQ0xT34v4Tiq+Lq+F3mZ/b0CTCCvH13KwAOVwnijA4T+FLoTEbHM9rkEf6ji58Jf3DAkTKLZL97Ke9GpSkgTgJfnLMRB2PGrYbKbrq0NX/PWRQqqtTpROsl9FRQq9aRVnYfObE//4CTofUoNqTVAxhDAO/KkImbDng/Un74OxxF/mRUwySqRcC18kdDS+2Bd0OBsBaSohj5XnBRrIxE/2GJcptKtWx1yOT7GjrT1bTPQRmP/LBO3M+LdUCLWlAoBRIQjRfdXQ610Qgw0OqP9XZxa6QLDRb2VgV4i9YzpEZ67bs5LwlTM6+KoHRhl712fB1xQYerjPcwbRGzeRqRj+iYPM4736MOj04WFb0RNlTfAfa65FwBvtHIVwKv/MhHOMQ/H16nbM8z4P0gujmH7U3wyH1ydIDfhxbnPk/muGTClCur1pKE9Xa0tJZzN+DgLh4ZyRwbSGKYTVANOx92j/XfFnnTUikL6TwGzz56ooZRki3DjitqyUtoe674LKNLuXmferF+x1hdTSWuAzWwkxG6qUuJiN+y1XK8aUFQWUMzwPQmg+pBsuvxEW/6szcxnSbT1ilthoeeYi3jHccQ5g8AB5nYZcZrOcED48c87YqdpzW1vDdwlFCPRsh0jZZjxVNbxoxGnMwu75cES22qs1aKUiCecl///qQSbsskNfu2xVXZY8r4LQmT8pbNWPcuWHEQAgA==`,lp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-kiri-CGtE-5g_.bin`,up=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-kiri86-color-D-Fz_ksq.avif`,dp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-kiri86-finish-aMMgGpsv.avif`,fp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-kiri86-CeNdNzYx.bin`,pp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-lct07-color-_1SGvfvc.avif`,mp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-lct07-finish-Ba1ccEJI.avif`,hp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-lct07-CXFIFtjm.bin`,gp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-lct95-color-DGamtSfZ.avif`,_p=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-lct95-finish-Ch9jEzXX.avif`,vp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-lct95-D24JNCZf.bin`,yp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-lightbody-color-CII7uE5r.avif`,bp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-lightbody-finish-D4-KN95T.avif`,xp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-lightbody-BEh6p-Hj.bin`,Sp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-mixer-color-DdrkuQQl.avif`,Cp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-mixer-finish-B960-jTL.avif`,wp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-mixer-DOFRRfSQ.bin`,Tp=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-negotiator-color-C4Zb9e84.avif`,Ep=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-negotiator-finish-D1t1eVOp.avif`,em=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-negotiator-CEPuy2wH.bin`,tm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-placeholder-color-aJlzE8vi.avif`,nm=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAFzgAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAGAAAAAwAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBKAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAF1m1kYXQSAAoKOipv/f7SAhoNIDK9CxzWgmMEogg4fygAAAQAawBMYs+/pBIOF5WWLuiNk7ew8WZArIWRHPJGvQBhFRrnSrryIhskiWey++3SOzN7Pz3/5RX9FK/mhFZYtfUnwykYIecfgkNl/D4DKYmnc9YzYUjDTI54eDsWl3oC7QsPLH7sMV09e1zICzfMHDBRAZfnGgBkOAqL8qUiIhYK72dRkvPuibCpkPBe3U5azu+4WrS2Wabye++8z56PUXVcjDE5MUKmDUXXhnXXrTOxOhZtcAJPMkxN1DsSJVu2JYwuqs21p5Y6yHBnTdeJHNwLNq7x3xoy7O38v88yIvznnD9tKIZaho5tMkt9vOZcExtrLxlFNyYx0Olq9107Ig0+YYLSRxUVNYO1ljKsqHrw34W49SKd91dSNQuFQbmsoZ7YP24dE+zpCKqOYHBMkXYeV8BQYtjBg35dJRLXzU/zAVInBIgNoaXv0u1hVhDY6qzg3bSLisqFmF081Fn2YKrLASqu3FY5S42O8WouQTjXTo1PBViY0cVa3u9zmU4mh/l07/BD2fa1O0ijfSSZhtvX6s3/dXrPhFrXlpX2/Z/w4HEfb5S24rTKhDu1kfT/lUhTkwXCJzwmorAlO1qdLp2k2mvA9ABMYs+/pBIOF5WWLuiNk7ew8WZArIWRHPJGvQBhgt00lxDSh9fmpu/n9NcV3idGh2MiKemwR+UmnCI3ewi1O+vsHUF+t+CmoNsrURPwXh/kXE83xVJqS4DoJNWI9C6Mwr+WqFICqIgixb+XxOc5Nv+1moXwEBdmRYuOBx0kI6kIrr+t3uGZbOLG1MUeyCVrJaAyGUdLHzGRLg3Hxodv60BiGAS0KdJdrc+4AGBTv/Ir/qAcgR+T38Q+lbkTRYMjfaQT/AC6vMkxaXlOVBH3NZYNtbstXgP9PhGNPA4s4nEJvEKmJ7HGWaV8gRO6XcW48liO6JVzwExiz7+kEg4XlZuSrYLay3Qv3tas6j0APxtvH6wHOd/iZdwBIwIqqQD27099OLgy3VQDjHsGknicC76hZGY4XSgjsd5gXPbQQzc/LhPKgqOTHr2Ff41XEXd9Scygk6nxGs26B7sKZz1o+r/yt0XTgvs/VIy7wsO0hXdEVAT0x6/lyGvBu9+0oPn6RUrTekOW3JMNOrZdBXY0qgY2hy7HUFPQ4mQ0C1alIM4aD42sYDz2HuR5cHT3uaHVls62Ld8r0ZAOkd1PFRuNmBOTRs350amUPOPPEIDA0+cSljtO5cJaD9Jt9Gm4ScKuPphUwXjYdEmGvXdUI4gi6XCN33IG9IusOwZvF4oezSHlqFh1twBoW8ZgxjWScK6+YqKTraztAFrzvxDXH1fFt2QDT6Xd2nk4NtilHUqweNL6jEhv/HScyy/2oL+NqoSUVeiCrkaDG9kwphGM6CvnWl8E+82SAX3i3EUvz/xQbDcFF0G9+wPbm07iXeJo36owl0br0niXgh+aKnhxlNJQbr+rePZEjh9B2gXJdsQCG94a0aEKJvaT7P2ioyCQGWHEnVimHv1lITBXze/aFnrwbYf0f0n9truJIUXNvUGx1trPGU0tBYsABHrPvZIhI12VLhmPJO5JxDIPHOGdRmhh75ek4afZwdcjhHeZh0zGVbQuHLhEHGNAyFQ6n3ZqXvh/cP/IKscwRGIUs62ac+Wrzte+J4XivPi7xPED5ZNDp7LgLs0kGvy5O1cXia8Hns4X1mUe2VtOj+nlMPFjc2uvF9otZqZzdjN0/suWSImEO2csXSZ6hAmJpPURc/VQH50LwZvY2zYdzhMT/nL481/oHvrUX3u/Wm42hnR3LF2ZIgrSeku6Mu3idr5IydV/+m7w3yyauKCuPBH54se6hgkclV5mmfqN/nZZWsFvH1LNhozOaxYVSSW9l14I+KKcrJkh8nVhw7nD/tdRGERFMkFbLBY9F+vJZLskDyyfILiYNARXdHO6R1X1V/T6DCww`,rm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-placeholder-CSQtFT0A.bin`,im=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAADDAAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAEAAAABAAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBBQwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAADFG1kYXQSAAoKGWZ///2iAhoNCDL7BRoVR4eGZUQQCB5QAHQIAEQC2yr7TmphgEXE7s3pGqlvCS7VSTzFsiVvFYko3Y/e5FaNyZIRTWcHCvgfesezxduSGVnv/GZSV0XpWUI/Kxz9qiaFw+l1g+lj1eGfy7bc/4I83HCCYzFnVAWVyiCyjyZ7mxEj+M3YuvgRNEOW/NfqegeRQ5xjzl9f2Q4BjxUU8/Pt7WdapMcD+1eh60tOyarr0Egt5M9tXZtxpENuc5ir9nxqvjCK91s9VrNx3jpBMQaCvbi/uLgPlmXJ7CzT7h+2TgMiAWcfl+B3d9vif1g4XdtZFp5nCd+UQtMfiyRix8PIu/KT7U7Mk7UNSEpFMrKMorKmtNc67/ZtSDMJPdbiFE6rhAgkcSGj6TVcHVWcxxFHP0C/cNAqEAekWEqLVfLapASOI6t21SjjLseIRJWxGlNUbiy7izTvtpmTjfG0mA1r21aUGF1ui32FvKtU5Og6aMZtfyhWIrEM1CtyYyGbwFBWNp8eYSj26L5+7jNocCAeFWrA9lwNGCf7KFRyr/FwbyN5t6qVXWtUAifZ4cchMOHEkq4sP6pSEy5QgC217ZXAp5DpHeVL0hoa9zYpqSAslkomIEWBFT6rWiQYs1bDs+Zc8mQtf926/7zr3iTjOHA4k+OR7uIr91IhM7R8NPiQrs2bvp77SVKEH6lL4Z4eIEDDxDamJYJZgXQ9D0NP6uZS7EA0gZO0hAxoVZTQmEHog8aLGgD0D1zOZs2xrD8ZrnSN2g0BdxqVe2Nglb4E36cgmkSLt75iL7TYFUnNNw0oy36JD2BcAM/RJ3qG+KjEOrGkB0ienuqbZcDP1p38qfcFhCAW+YsLOxe0rZO4v/TPSJB1MQQX1skpAoDOwv4tCoyOAiRjsaIeRniTjnkIZrosmXGYqwSEfo1R61W27QFpgrp2wCEATGF+MnCMlWPZnHaaa3KKhp7+OaVl/t0m+KfLyXRMTNIBQkxhfjJwjJVj2Zx2mmtyioae/jmlZf7dJviny8l0TEzSAUI=`,am=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAACMwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAADAAAAAwAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBJAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAACO21kYXQSAAoKOSZv+/2kBDQaQDKiBBhaCYwShBCCPKAAABAAxwH0l0u8Ya0AMtYGwWd+HxchxwoTr+6g8XS7yXGUSScYbkFvgVwWSIed+9nZck4gpBXaAx4CEhXqnMztMAALyTZaA7u4jHnX9U08fz9fCJ5D0saOkoeEBchT1soF6nktFKrjai9lOpdm4F7MFmutjfad3SyP4DWcfTq8J8F1eLAAPbCIh6GeRLk/RF8qgfH+KAseD/AN4fFPdzhJRhsnhYH6NuQJQ9GO0As7Hdc9Muh7SzhHkSERnQJUQK6n1a8DI2UpBTHh3TdzdACld2LH4LJXPhUUDbqDvWzp7FXDD+mu7/usiTViWRjpndiBeWTqm4RMtny7/JzGigVbgA6o+GFWLsky2L3Lfe4rtL60IkhYtyeohEzaEEOlEH8BuRzZRwESDuOqFvQrmtJG9KGxOysqq6muSgAYvz/uSNjeb+gex77psJ9X7ncWF5p4X6hf02+rgsrkUBIVIYLp89eqbeu6Hi9gZfd2LdXPMhXFz2hKL+3m22FAhcqKgrC0Pm7Vmx/mwNzf9UkvXSQar6AeUvGvPuScdFbeYI9x7PqhAXBViTDi/Hadifu4JHJ0t8nIi7mRao/zS7r//ioWiKi4tj0CiwS7m4wLTKBMYr6gikHuvgZvgOORSTSA/Scda2rpwX5h6xxt6nlKDZirFeIF/lZ1ZdKJmxuyWldIqbQzZPpRq3DEuJfZFShEDQnT8H4ejC8FXQ==`,om=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-racer-B6fgGPgF.bin`,sm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-riverside-color-B7yMNwg2.avif`,cm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-riverside-finish-DfRxqtiz.avif`,lm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-riverside-CBBDD__I.bin`,um=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-shvan-color-C55wgWvl.avif`,dm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-shvan-finish-UCvsOE6O.avif`,fm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-shvan-DzDqV98I.bin`,pm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-sigil-color-f7LjR0x6.avif`,mm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-sigil-finish-BzNMM23K.avif`,hm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-sigil-BQDBuTJ7.bin`,gm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-tanker-color-i8x6ElOT.avif`,_m=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAuQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAGAAAAAwAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBKAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAwW1kYXQSAAoKOipv/f7SAhoNIDKoARwGgmMEoADygAAAAAAlTGK9EBueJSdNaQNahrTAbvhu8V6OrOB9ZnFtF6rSXJhNn/3YfEAlTGK9EBueJSdNaQNahrTAbvhu8V6OrOB9ZnFtF6rSXJhNn/3YfEAlTGK9EBueJSdNaQNahrTAbvhu8V6OrOB9ZnFtF6rSXJhNn/3YfEBMYr0QG54lJ01pA1qGtMBu+G7xXo6s4H1mcW0XqtJcmE2f/dh8QA==`,vm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-tanker-ZbrIWFCP.bin`,ym=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-town-color-2ZHWMIUU.avif`,bm=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAC/wAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAGAAAAAwAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBKAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAADB21kYXQSAAoKOipv/f7SAhoNIDLuBRzWgmMEoYYcPygAAAQAXABMYrxCdTIFBWzzkUkEKriz98EltryjrB7wNyO4pLSiLfhw0fItgpo9wxl4LzTi2pkBaSy6RRnF66NiojYRTeUrmQ3le/pxGffnVlhRnnBAj7Sxm78EYmwZucu8jZCMAExivEJ68swUbGC3YFebcEAzjrioRwcrvAuAJu9uQhX/psPbhBpSp2LpeDtCcyD/+SOO96nmATBxm/4Dw6GyyJM2aZx5CYeiyrmKprKziyBkaNlAv83LDSYk8bOsmd7Qr9mBqgb809rkDpKFhEKtpz6NP4h4nbn5KBN9t0twRJLHN/xaDwdLoIwLTF8r+9gATGK8QnUyBQVs85FJBCq483bYkWgU+DUsld7RHZDw49X8m5rzMa8RMK291/XqHfbFxksZuMEh2wf15l0ALriWnkQ0Twx4l6Jp+n/IJ892yNQizb7N6ZGPTv4w4wAsRS/no8NYVDZqmoelfQqW3489zz9FxaQbRH0LTveFMmaYBYi/v15k4Jgdrgue6VhGdft57MJTY43dWpNej6uA1reXlNlpS5/oJda+hzQmYNn8V+1EyQbitqFfyXri6v0Q7kQQe9PF8GZhuZDqTna/EwkLZFISIf3ZKgxvIOa/wlzARSWb+DZYtc9/3ar25wzR2nKNyVZ3JQOKfl/LWYfXxxGbgm9yH14O9RoqnsIc5VGKGzuPckDxIpMtNQNzqH+mBIF4vVAY3ShPfy/eZqopbOix56d/Qz9S5ND/CgWAVhGCjjoA0stH4obV4t6nzxJ3VAzx6EI1NQUMnoAXORrXglt1+3cextnLNNzxmlGx9qpljTQyWvzHaFDCqAI5GxnjUsdkGRLTELjLlPVu5blwnnnDd4rEFn+1M77MhqUx2PYe57RDC8VS8jFstYg9eHn4zaHEyeG8a1Ru7F7art6QB/4NsCi3sGot0ACdJ1cMIFBXP/+S3tEEA4jz5xAqV8EE/f6twjipmGaa0AolzUWdoLKMwA==`,xm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-town-8XgFiK0n.bin`,Sm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-urban-color-CnStU6wA.avif`,Cm=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAACqwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAADAAAAAwAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBJAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAACs21kYXQSAAoKOSZv+/2kBDQaQDKaBRlaCYwSgwxCPKAAABAAiQBMYrxCiU6bohPwkt9FRBeSnLuNht55CZFEyiiUAR+cnIUNTbL0hH+yFoWVrJGOIZMJfaYY6slAmTDITMivxfi7ojJyKNfqidVvj7gygejyzRaxb/Z4/XP4Z1pcdPX714nkcCwS+BkjI8bq/bCkKo6KEdMFr2uCZXACtzyzhdZ8AxszgpdAcykU3cxMYuK/VNwCZKAxUAP9LwnSbj4FE8en+WjhX4f9/t/6fsP5wj1u+UnCxO2n1b2wwqsp4E2/yxECRiIAa2YbV8eXdyp4NbauXzAVzLt64ztne36/8kKIGRgh6w2J+/8upXIlidZyVmxDh9K0yCCFAiyFF8UCQq/W3aDKdmO3VODfETHVxQphRIDZl3LOIdlIKdv1zvTCAIZo8f/22R7+5dJIU8Bq9RCQ8DaodPVqA+LfZxPFb5PGP8lkVblpVDnrsom1GQr9eJckTTGURfywPvP6ARTxKzkgPqirACImmhipMgtZwQPHwKNfx+g/DixQ2P1CmNMO/FtozBWRBYCL+HfAYNOg2dIbd1ceaOaUaaBWxBPtSX0H8Jb3AlfoBPaD1R8NmJgVMB8jMF7+/A0E2klyah447CLfnzCZh5ouSOIScryam6Oim2FTtgQH+W0ubWjmoK5wBX20LSJ4f4KqNffgxNuqT9RLtxN04Fu//nzcuQOgIPGKUlX7nbdqyVUiE1vc9TYFL8GTn6mu3YiNZIAAdXDu/8hcEVi4v4Rze9coGvs6soKhZBeJVJH78TBIrQ+lVy9c7AkCCfhNXgH0/o2fOjax22vqi7RDY4ocFgk4WpBLhqqhVvniJFZKI869f79Gj1i/zEarfpBHwO3RMjS9KZAlHZInqOr1kY9pM5gZQA==`,wm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-urban-BYVd2eQ7.bin`,Tm=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-van-color-DRCwrODS.avif`,Em=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@4e2b5a34cdffd5ae5f7cc37e71d2ce1642fe2feb/assets/fleet-van-finish-ChJcNR4n.avif`,eh=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@519fe3a756fbf56df49b5070bece096a2bd80fe2/assets/fleet-van-Jyz1H3xm.bin`,th=[[.875,.858,3.81,.128],[.922,.565,3.92,.14]],nh={goblin:[[.531,.502,2.04,-.071],[.673,.747,2.057,-.165]],town:[[.77,.78,5.54,.145],[.806,1.16,5.61,.064]],van:[[.762,.79,3.29,.14],[.87,.89,3.33,.068]],dump:th,mixer:th,tanker:[[.92,.856,4.27,.136],[.91,.562,4.22,.142]],ace:[null,[.657,.812,1.785,.085]],placeholder:[[.644,.617,1.737,.104],null]};function rh(e,t,n){let{position:r,motor:i,surfaceKind:a}=e.attributes,o=[new ma,new ma],s=new V,c=i||a;for(let e=0;e<c.count;e++){let n=c.getX(e)-5;(n===0||n===1)&&(s.fromBufferAttribute(r,e),s.x=Math.abs(s.x),s.z*=n?1:-1,s.y<.32||s.y>1.46||s.x<t.width*.21||s.z<t.length*.34||o[n].expandByPoint(s))}return o.map((e,r)=>{let i=nh[n]?.[r];return i?new Si(...i):e.isEmpty()?new Si(t.width*.36,t.height*.41,t.length*.48,0):(e.getCenter(s),new Si(s.x,s.y,s.z,0))})}function ih(e,t,n){for(let r=0;r<4;r++)e.setComponent(r,n*(1-G.smoothstep(t[r],9,29)))}var ah=`
  bool back=panel.z>0.;
  vec4 unit=back?rearHousing:frontHousing;
  int index=(back?2:0)+(panel.x>0.?1:0);
  float supply=lampVoltage[index]*dynamic.z;
  vec2 offset=vec2(abs(panel.x),panel.y)-unit.xy;
  bool swept=unit.w<0.;
  if(swept)offset.y-=offset.x*(back?.268:.42);
  vec2 footprint=max(fwidth(offset),vec2(.001));
  float flute=cos(offset.x*310.)*(1.-smoothstep(.008,.021,footprint.x));
  if(unit.w!=0. && abs(abs(panel.z)-unit.z)<.165){
    vec2 size=vec2(abs(unit.w),swept?(back?.018:.023):.064);
    vec2 q=abs(offset)-size;
    vec2 aa=min(.57*footprint,size);
    float cover=1.-smoothstep(-aa.x,aa.x,q.x);
    cover*=1.-smoothstep(-aa.y,aa.y,q.y);
    cover*=min(1.,2.*size.y/footprint.y);
    float stepSize=swept?.038:.071;
    float cell=fract(offset.x/stepSize)-.5;
    float core=exp(-13.*cell*cell-2.3*pow(abs(offset.y)/size.y,2.));
    core=mix(core,.28,smoothstep(.28,.97,footprint.x/stepSize));
    vec3 tint=back?vec3(1.,.028,.006)*dynamic.w:vec3(.81,.91,1.)*3.25;
    outgoingLight=mix(outgoingLight,outgoingLight*.17+tint*(.17+2.42*core)*supply,cover);
  }else if(lamp){
    float lit=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
    // Dark reflector charts still have a bulb. Retain the original
    // indicator colours and keep clear trim outside the hot core.
    vec2 radial=offset/vec2(.14,.057);
    float core=exp(-dot(radial,radial))*(1.+.32*flute);
    vec3 glow=kind<5.5
      ?mix(vec3(1.,.93,.82),diffuseColor.rgb,.32)*(.12+2.4*smoothstep(.12,.55,lit)+4.6*core)
      :diffuseColor.rgb*vec3(1.35,.8,.8)*dynamic.w*1.5;
    outgoingLight+=glow*supply;
  }
`,oh=7,sh=0x54454c46;async function ch(e){if(!(j||e))for(let e of new Set(Object.values(lh).map(([e])=>e)))await vh(e)}var lh={Metro:[`ace`,0xf0b41c],Linea:[`kiri`,0x9fb0bd],Crest:[`negotiator`,1581615],Comet:[`sigil`,7281184],Parcel:[`riverside`,4023401],"City Cab":[`fairhaven`,0xf0a005],Kite:[`placeholder`,1858204],Volt:[`kiri86`,0xd9d9d4],Veloce:[`goblin`,0xc41d12],Aria:[`goblin`,0xe0a516],Sprint:[`doutrive`,1921608],Meteor:[`goblin`,2894674],Atlas:[`urban`,0xd5d1c4],Nomad:[`urban`,0x9c3f18],Ranger:[`bokaroo`,6119992],Summit:[`bokaroo`,2043699],Trail:[`lightbody`,8198688],Field:[`conquer`,0xa9b1b4],Voyager:[`shvan`,2836322],Transit:[`shvan`,0xdcdad0],Shuttle:[`van`,0xffffff],"City 32":[`town`,0xffffff],Horizon:[`ecoline`,2772870],Aggregate:[`dump`,0xc9700c],Batch:[`mixer`,0xd8d5c8],Freight:[`lct95`,2379914],Fuel:[`tanker`,0xffffff],Recovery:[`lct07`,0xc98d14],Rescue:[`ambulance`,0xffffff],Lift:[`armored`,3818572]};function uh(e){let[t,n,r,i,a,o,s]=new Uint32Array(e,0,7);if(t!==sh)throw Error(`Unknown vehicle mesh`);let c=new Float32Array(e,28,1)[0],l=32,u=new Float32Array(e,l,o*3);l+=o*12;let d=new Int16Array(e,l,n*4);l+=n*8;let f=new Int8Array(e,l,n*4);l+=n*4;let p=new Uint16Array(e,l,n*2);l+=n*4;let m=new(s?Uint32Array:Uint16Array)(e,l,r+i+a),h=new Float32Array(n*3),g=new Float32Array(n*3),_=new Uint8Array(n*2);for(let e=0;e<n;e++){for(let t=0;t<3;t++)h[3*e+t]=d[4*e+t]/32767*oh,g[3*e+t]=u[3*f[4*e+3]+t];_[2*e]=d[4*e+3]>>8,_[2*e+1]=d[4*e+3]&255}let v=new da;v.setAttribute(`position`,new gi(h,3)),v.setAttribute(`skin`,v.attributes.position);let y=new di(f,4);return v.setAttribute(`normal`,new ui(y,3,0,!0)),v.setAttribute(`uv`,new gi(p,2,!0)),v.setAttribute(`axle`,new gi(g,3)),v.setAttribute(`motor`,new gi(_,2)),v.setIndex(new gi(m,1)),v.userData={near:r,glass:i,distant:a,radius:c},v.setDrawRange(0,r),v.computeBoundingBox(),v.computeBoundingSphere(),v}var dh=e=>e.replace(`cdn.jsdelivr.net`,`fastly.jsdelivr.net`),fh=e=>new URL(Object.assign({"./motors/fleet-ace-color.avif":xd,"./motors/fleet-ace-finish.avif":Sd,"./motors/fleet-ace.bin":Cd,"./motors/fleet-ambulance-color.avif":wd,"./motors/fleet-ambulance-finish.avif":Td,"./motors/fleet-ambulance.bin":Ed,"./motors/fleet-armored-color.avif":ef,"./motors/fleet-armored-finish.avif":tf,"./motors/fleet-armored.bin":nf,"./motors/fleet-bokaroo-color.avif":rf,"./motors/fleet-bokaroo-finish.avif":af,"./motors/fleet-bokaroo.bin":of,"./motors/fleet-buggy-color.avif":sf,"./motors/fleet-buggy-finish.avif":cf,"./motors/fleet-buggy.bin":lf,"./motors/fleet-conquer-color.avif":uf,"./motors/fleet-conquer-finish.avif":df,"./motors/fleet-conquer.bin":ff,"./motors/fleet-doutrive-color.avif":pf,"./motors/fleet-doutrive-finish.avif":mf,"./motors/fleet-doutrive.bin":hf,"./motors/fleet-dump-color.avif":gf,"./motors/fleet-dump-finish.avif":_f,"./motors/fleet-dump.bin":vf,"./motors/fleet-ecoline-color.avif":yf,"./motors/fleet-ecoline-finish.avif":bf,"./motors/fleet-ecoline.bin":xf,"./motors/fleet-fairhaven-color.avif":Sf,"./motors/fleet-fairhaven-finish.avif":Cf,"./motors/fleet-fairhaven.bin":wf,"./motors/fleet-formula-color.avif":Tf,"./motors/fleet-formula-finish.avif":Ef,"./motors/fleet-formula.bin":ep,"./motors/fleet-goblin-color.avif":tp,"./motors/fleet-goblin-finish.avif":np,"./motors/fleet-goblin.bin":rp,"./motors/fleet-hotrod-color.avif":ip,"./motors/fleet-hotrod-finish.avif":ap,"./motors/fleet-hotrod.bin":op,"./motors/fleet-kiri-color.avif":sp,"./motors/fleet-kiri-finish.avif":cp,"./motors/fleet-kiri.bin":lp,"./motors/fleet-kiri86-color.avif":up,"./motors/fleet-kiri86-finish.avif":dp,"./motors/fleet-kiri86.bin":fp,"./motors/fleet-lct07-color.avif":pp,"./motors/fleet-lct07-finish.avif":mp,"./motors/fleet-lct07.bin":hp,"./motors/fleet-lct95-color.avif":gp,"./motors/fleet-lct95-finish.avif":_p,"./motors/fleet-lct95.bin":vp,"./motors/fleet-lightbody-color.avif":yp,"./motors/fleet-lightbody-finish.avif":bp,"./motors/fleet-lightbody.bin":xp,"./motors/fleet-mixer-color.avif":Sp,"./motors/fleet-mixer-finish.avif":Cp,"./motors/fleet-mixer.bin":wp,"./motors/fleet-negotiator-color.avif":Tp,"./motors/fleet-negotiator-finish.avif":Ep,"./motors/fleet-negotiator.bin":em,"./motors/fleet-placeholder-color.avif":tm,"./motors/fleet-placeholder-finish.avif":nm,"./motors/fleet-placeholder.bin":rm,"./motors/fleet-racer-color.avif":im,"./motors/fleet-racer-finish.avif":am,"./motors/fleet-racer.bin":om,"./motors/fleet-riverside-color.avif":sm,"./motors/fleet-riverside-finish.avif":cm,"./motors/fleet-riverside.bin":lm,"./motors/fleet-shvan-color.avif":um,"./motors/fleet-shvan-finish.avif":dm,"./motors/fleet-shvan.bin":fm,"./motors/fleet-sigil-color.avif":pm,"./motors/fleet-sigil-finish.avif":mm,"./motors/fleet-sigil.bin":hm,"./motors/fleet-tanker-color.avif":gm,"./motors/fleet-tanker-finish.avif":_m,"./motors/fleet-tanker.bin":vm,"./motors/fleet-town-color.avif":ym,"./motors/fleet-town-finish.avif":bm,"./motors/fleet-town.bin":xm,"./motors/fleet-urban-color.avif":Sm,"./motors/fleet-urban-finish.avif":Cm,"./motors/fleet-urban.bin":wm,"./motors/fleet-van-color.avif":Tm,"./motors/fleet-van-finish.avif":Em,"./motors/fleet-van.bin":eh})[`./motors/${e}`],import.meta.url).href,ph=new Set,mh=e=>e.forEach(e=>ph.add(e));function hh(e){if(e.width<2048)return e;let t=document.createElement(`canvas`);t.width=e.width/2,t.height=e.height/2;let n=t.getContext(`2d`);return n.imageSmoothingQuality=`high`,n.drawImage(e,0,0,t.width,t.height),e.close?.(),t}async function gh(e,t,n){let r=new mr;r.setOptions({premultiplyAlpha:`none`,colorSpaceConversion:`none`});let i=fh(e),a=()=>new ai().loadAsync(i),o=await(T?a():r.loadAsync(i).catch(()=>r.loadAsync(dh(i))).catch(a)),s=new gr(j&&!n?hh(o):o);return s.flipY=!1,s.anisotropy=j&&!n?4:8,t&&(s.colorSpace=sr),s.needsUpdate=!0,s}var _h=new Map;function vh(e){return _h.has(e)||_h.set(e,Promise.all([fetch(fh(`fleet-${e}.bin`)).then(e=>e.ok?e:Promise.reject(Error(``+e.status))).catch(()=>fetch(dh(fh(`fleet-${e}.bin`)))).then(t=>{if(!t.ok)throw Error(`Vehicle `+e+` `+t.status);return t.arrayBuffer()}),gh(`fleet-${e}-color.avif`,!0,ph.has(e)),gh(`fleet-${e}-finish.avif`,!1,ph.has(e))]).then(([e,t,n])=>({geo:uh(e),map:t,finishMap:n})).catch(t=>(_h.delete(e),console.warn(`Using compact vehicle`,e,t),null))),_h.get(e)}async function yh(e,t=!1,n=9e3){if(t)return new Map;let r=new Map,i=new Promise(e=>setTimeout(e,n));return await Promise.race([i,Promise.all(e.map(async({name:e})=>{let[t,n]=lh[e],i=await vh(t);i&&r.set(e,{...i,coat:n})}))]),new Map(r)}var bh=`
  attribute vec3 axle;
  attribute vec2 motor;
  uniform vec4 dynamic;
  varying float kind;
  varying float cavity;
  vec3 animatePart(vec3 v,float point){
    if(axle.x<.5)return v;
    vec3 center=vec3(0.,axle.yz)*point;
    bool drum=axle.x>1.5;
    float angle=drum?dynamic.y:-dynamic.x;
    // The mixer barrel leans back eleven degrees; wheels spin about x.
    vec3 dir=drum?vec3(0.,.1889,.982):vec3(1.,0.,0.);
    vec3 q=v-center;
    return center+q*cos(angle)+cross(dir,q)*sin(angle)+dir*dot(dir,q)*(1.-cos(angle));
  }
`;function xh(e,t){e.uniforms.dynamic={value:t},e.vertexShader=bh+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        objectNormal=animatePart(objectNormal,0.);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        kind=motor.x;cavity=motor.y/255.;
        transformed=animatePart(transformed,1.);`)}var Sh=`
  if(opacity<.999 && fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)))>opacity)discard;
`;function Ch({map:e,finishMap:t,coat:n},r,i,a=!1,o){let s=new ea({map:e,side:2,clearcoat:1,clearcoatRoughness:.035,metalness:.12,roughness:.34,vertexColors:a});return s.onBeforeCompile=e=>{xh(e,i),o&&(e.uniforms.frontHousing={value:o.lenses[0]},e.uniforms.rearHousing={value:o.lenses[1]},e.uniforms.lampVoltage={value:o.power}),e.uniforms.finishMap={value:t},e.uniforms.localMap={value:r.texture},e.uniforms.localMix=r.weight,e.uniforms.coat={value:new U(n)},e.fragmentShader=`
      varying float kind;
      varying float cavity;
      uniform vec4 dynamic;
      uniform vec3 coat;
      ${o?`uniform vec4 frontHousing,rearHousing,lampVoltage;`:``}
      uniform sampler2D finishMap;
      uniform samplerCube localMap;
      uniform float localMix;
      float roadFilm=0.;
      vec3 finishTexel;
      // Screen-space cotangent frame. The charts carry no vertex tangents.
      vec3 chartNormal(vec3 n,vec3 eye,vec2 uv,vec2 slope){
        vec3 dx=dFdx(eye),dy=dFdy(eye);
        vec2 ux=dFdx(uv),uy=dFdy(uv);
        vec3 px=cross(dy,n),py=cross(n,dx);
        vec3 t=px*ux.x+py*uy.x,b=px*ux.y+py*uy.y;
        float size=max(dot(t,t),dot(b,b));
        if(size<1e-14)return n;
        return normalize(n+(t*slope.x+b*slope.y)/sqrt(size));
      }
    `+e.fragmentShader.replace(`#include <map_fragment>`,`
          ${Sh}
          #include <map_fragment>
          bool coated=kind<.5||abs(kind-10.)<.5;
          bool pane=abs(kind-2.)<.5, lamp=kind>4.5&&kind<6.5;
          finishTexel=texture2D(finishMap,vMapUv).rgb;
          bool alloy=finishTexel.b>.5,carbon=kind>11.5;
          float weave=0.;
          if(kind<.5)diffuseColor.rgb=coat;
          else if(kind>11.5){
            // Twill carbon under satin lacquer. The tows run diagonally and
            // each crossing turns the fibres a quarter turn to the light.
            vec2 cloth=vec2(panel.x+.64*panel.z,panel.y-.58*panel.z);
            vec2 tow=vec2(cloth.x+cloth.y,cloth.x-cloth.y)*58.;
            float near=1.-smoothstep(.3,1.1,length(fwidth(tow)));
            float over=step(2.,mod(floor(tow.x)+floor(tow.y),4.));
            vec2 thread=fract(tow);
            float strand=mix(thread.x,thread.y,over);
            float round=4.*strand*(1.-strand);
            weave=mix(.5,mix(.18,1.,over)*(.45+.55*round),near);
            diffuseColor.rgb=vec3(.021,.023,.026)*(.45+1.25*weave);
            finishTexel=vec3(.502,.502,.17+.06*(1.-weave));
          }
          else if(kind>10.5){diffuseColor.rgb=vec3(.56,.57,.58);finishTexel=vec3(.502,.502,.62);alloy=true;}
          else if(kind>9.5){
            // Painted bodies drawn into a chart: tint only the pale base coat.
            float low=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
            float high=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
            diffuseColor.rgb=mix(diffuseColor.rgb,coat*high*1.35,smoothstep(.32,.5,low)*(1.-smoothstep(.08,.2,high-low)));
          }
          if(coated){
            // Keep the automotive colour below any race graphics.
          }
          if(coated){
            // Light crosses the binder twice, so saturated pigments read
            // deeper than their swatch while whites and greys stay put.
            vec3 swatch=sqrt(max(diffuseColor.rgb,vec3(0.)));
            float chroma=max(swatch.r,max(swatch.g,swatch.b))-min(swatch.r,min(swatch.g,swatch.b));
            diffuseColor.rgb*=mix(vec3(1.),.12+.68*swatch*swatch,smoothstep(.06,.4,chroma));
          }
          if(pane)diffuseColor.rgb=vec3(.012,.016,.017);
          if(kind>5.5&&kind<6.5){
            // Unpainted tail lenses in the source charts become red plastic.
            float low=min(diffuseColor.g,diffuseColor.b);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.012,.01),smoothstep(.55,.75,low));
          }
        `).replace(`#include <roughnessmap_fragment>`,`
          float roughnessFactor=max(.05,alloy?finishTexel.b*2.-1.:finishTexel.b*2.);
          if(coated){
            // Road film gathers behind the wheels and along the sills.
            float streak=.55+.45*sin(panel.z*2.3+panel.y*5.+1.7*sin(panel.z*5.1));
            roadFilm=clamp((1.-smoothstep(.22,.92,panel.y))*streak,0.,1.);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.118,.1),.42*roadFilm);
            roughnessFactor=roughness+.4*roadFilm;
          }
          if(abs(kind-4.)<.5)roughnessFactor=max(.74,roughnessFactor);
          if(pane)roughnessFactor=.05;
        `).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=coated?metalness:alloy&&!pane?.86:0.;`).replace(`#include <normal_fragment_maps>`,`
          #include <normal_fragment_maps>
          if(!coated&&!pane)normal=chartNormal(normal,-vViewPosition,vMapUv,(finishTexel.rg-.502)*vec2(2.,-2.));
        `).replace(`#include <lights_physical_fragment>`,`
          #include <lights_physical_fragment>
          // Pigment sits under lacquer of a similar index, so only the top
          // surface keeps a dielectric highlight.
          if(coated){material.specularColor*=.3;material.specularF90*=.18;}
          material.clearcoat=coated?1.-.8*roadFilm:lamp||pane?1.:carbon?.8:0.;
        `).replace(`#include <aomap_fragment>`,`
          // Baked contact shading: panel gaps, arches, grille and cabin.
          float shade=mix(cavity,1.,.12);
          reflectedLight.indirectDiffuse*=shade;
          reflectedLight.directDiffuse*=mix(smoothstep(0.,.45,cavity),1.,.35);
          float specShade=smoothstep(.02,.62,cavity);
          reflectedLight.indirectSpecular*=specShade;
          // The live probe below replaces most of the static sky reflection.
          clearcoatSpecularIndirect*=specShade*(1.-.8*localMix);
        `).replace(`#include <opaque_fragment>`,`
          if(coated||pane||lamp||alloy||carbon){
            vec3 eye=normalize(vViewPosition);
            vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
            float facing=min(1.,abs(dot(eye,normal)));
            float edge=pow(1.-facing,5.);
            float blur=carbon?1.3:coated?.1+2.4*roadFilm:pane||lamp?.2:1.4+3.*roughnessFactor;
            vec3 env=min(textureLod(localMap,ray,blur).rgb,vec3(6.));
            if(coated){
              // Lacquer shows the bright sky and the dark ground as separate
              // shapes. Without that contrast it turns to milk over the pigment.
              float glow=max(env.r,max(env.g,env.b));
              env*=mix(.42,1.12,smoothstep(.3,1.5,glow));
              // Light scattered inside a saturated base coat keeps its hue.
              float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
              vec3 hue=diffuseColor.rgb/max(.02,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
              float vivid=1.-min(hue.r,min(hue.g,hue.b));
              float shine=smoothstep(.75,2.2,grey);
              outgoingLight=mix(outgoingLight,outgoingLight*mix(vec3(1.),hue,.72)*1.1,vivid*(1.-shine));
            }
            float amount=coated?.05+.72*edge:alloy&&!lamp?.0:.05+.75*edge;
            amount*=smoothstep(.04,.6,cavity)*(1.-.85*roadFilm);
            outgoingLight=mix(outgoingLight,env,amount*localMix);
          }
          if(coated)outgoingLight*=mix(1.,.62,1.-smoothstep(.16,.7,panel.y));
          ${o?ah:`          if(lamp){
            float lit=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
            // Filament and LED zones are the bright texels of the lens chart.
            vec3 glow=kind<5.5
              ?mix(vec3(1.,.93,.82),diffuseColor.rgb,.4)*smoothstep(.12,.55,lit)*3.1
              :diffuseColor.rgb*vec3(1.35,.8,.8)*dynamic.w*1.5;
            outgoingLight+=glow*dynamic.z;
          }
`}
          outgoingLight*=.22+.78*dynamic.z;
          #include <opaque_fragment>
        `)},s.userData.motor=!0,s.customProgramCacheKey=()=>o?`traffic-lacquer`:`motor-lacquer`,s}function wh(e,t){let n=new ea({color:725007,side:2,roughness:.04,metalness:0,transparent:!0,depthWrite:!1});return n.onBeforeCompile=n=>{xh(n,t),n.uniforms.localMap={value:e.texture},n.uniforms.localMix=e.weight,n.fragmentShader=`
      varying float kind;
      varying float cavity;
      uniform vec4 dynamic;
      uniform samplerCube localMap;
      uniform float localMix;
      ${mu}
    `+n.fragmentShader.replace(`#include <map_fragment>`,Sh).replace(`#include <opaque_fragment>`,`
          vec3 eye=normalize(vViewPosition);
          vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
          float edge=pow(1.-min(1.,abs(dot(eye,normal))),5.);
          float mirrorShare=.07+.86*edge;
          vec3 env=min(textureLod(localMap,ray,.2).rgb,vec3(6.));
          outgoingLight=mix(outgoingLight,env*mirrorShare,localMix);
          diffuseColor.a=clamp(.42+mirrorShare,0.,1.);
          outgoingLight*=.22+.78*dynamic.z;
          #include <opaque_fragment>
          gl_FragColor.a=diffuseColor.a;
        `)},n.userData.motor=!0,n.customProgramCacheKey=()=>`motor-glazing`,n}function Th(e){let t=[[1,-.181,3423817],[1,-.126,6904398],[1.045,-.119,0xbbab93],[1.045,-.112,9398591],[1,-.106,0xa35e46],[1,-.068,7755391],[1,-.035,4746916],[1.014,-.019,6917804],[1.014,-.005,0xb8c1bb],[1.004,-.001,0xe8e3d8],[.976,.002,0xfaf2dd],[.947,.003,0xbcb9b4],[.924,.002,9604998],[.918,-.001,3223603],[.917,-.006,591881],[.88,-.006,1315605],[.864,-.003,7563107],[.851,-.002,0xbcb5ab],[.838,-.004,7825249],[.838,-.012,6313558],[.834,-.064,2498082],[.79,-.138,526603]],n=new fi(t.map(([t,n])=>new Tr(t*e,n)),32).rotateX(Math.PI/2),r=new gi(new Float32Array(n.attributes.position.count*3),3),i=t.map(([,,e])=>new U(e));for(let e=0;e<r.count;e++){let n=i[e%t.length];r.setXYZ(e,n.r,n.g,n.b)}return n.setAttribute(`color`,r)}function Eh(e,t,{box:n,piece:r,cylinder:i}){let a=1515564,o=9147546,s=1053465;for(let c of[-1,1]){let l=c*.49;n(l,e-.338,0,.206,.095,.87,s);for(let t of[-1,1]){let r=t*.326;n(l,e-.299,r,.234,.062,.184,o),n(l,e-.252,r,.28,.077,.126,a),n(c*.663,e-.206,r,.077,.106,.089,o),i(c*.66,e-.217,r+t*.052,.021,.022,2435891)}n(.66*c,e-.219,0,.133,.132,1.094,a),n(.661*c,e-.144,0,.107,.026,1.047,7832202),n(.661*c,e-.126,0,.051,.014,.744,0xe55217),n(.458*c,e-.172,0,.555,.101,.177,3950673);let u=t===`avenger`?.499:t===`swarm`?.278:.406,d=t===`avenger`?.5:.69;for(let t=0;t<2;t++){let n=t*.052,a=[[u,.052-n,d-.038],[u+.018,.04-n,d+.074],[u+.021,-.085-n,d+.109],[.52+n,-.152,.647],[.566+n,-.157,.474],[.566+n,-.18,.238]],l=new oa(a.map(([e,t,n])=>new V(e*c,t,n)));r(new wa(l,13,.017,6,!1),0,e,0,t?0xb45320:s),i(c*u,e+.052-n,d+.012,.026,.078,o)}n(.591*c,e-.136,.42,.109,.041,.044,o)}n(0,e-.213,.528,1.24,.092,.049,2370616);for(let t=-5;t<=5;t++)n(t*.055,e-.216,.555,.028,.065,.009,461327)}function eg(e,t,n,{piece:r,box:i}){let a=Math.sign(e);i(e,t-.083,n,.108,.077,.244,2633787),i(e,t-.031,n,.15,.014,.288,0xb6b6ae);for(let i of[-1,1])r(new mi(.024,.024,.12,6).rotateZ(Math.PI/2),e,t-.082,n+i*.073,0xabb7bc),r(new mi(.012,.012,.011,6).rotateZ(Math.PI/2),e+a*.06,t-.082,n+i*.073,1120288)}var tg=3751752,ng=593170,rg=1778736,ig=0x98a1a5,ag=5858416;function og(e,t,n,r,i=18){e>t&&([e,t]=[t,e]);let a=new da,o=[],s=[],c=[];for(let a=0;a<n.length;a++){let l=(a+1)%n.length;for(let u=0;u<=i;u++){let d=u/i,f=G.lerp(e,t,d),p=o.length/3;for(let e of[n[a],n[l]])o.push(...r(f,...e)),s.push(d,e===n[a]?0:1);u&&c.push(p-2,p,p-1,p,p+1,p-1)}}for(let i of[e,t]){let t=o.length/3;for(let[e,t]of n)o.push(...r(i,e,t)),s.push(.5,.5);for(let r=2;r<n.length;r++)i===e?c.push(t,t+r-1,t+r):c.push(t,t+r,t+r-1)}return a.setAttribute(`position`,new H(o,3)),a.setAttribute(`uv`,new H(s,2)),a.setIndex(c),a.computeVertexNormals(),a}function sg(e,t,n,r,i){return og(e,t,[[-n/2,-r/2],[-n/2,r/2],[n/2,r/2],[n/2,-r/2]],i)}function cg({add:e,box:t,cyl:n,body:r}){function i(t,n,r,i,a,o,s,c=`trim`,l=0){e(sg(t,n,a,o,(e,t,n)=>(a>.15&&(e*=1+t*.42),[e,r+t+l*e*e,i+n+.296*e*e+.33*e**4])),s,0,0,0,0,0,0,c)}i(-.916,.916,.119,-2.291,.055,.142,rg,`trim`,.037),i(-.896,.896,.151,-2.282,.021,.134,r,`paint`,.039),i(-.91,.91,.104,-2.357,.009,.014,7436678,`trim`,.034),e(og(-.929,.929,[[.132,-2.302],[.121,-2.056],[.465,-2.031],[.507,-2.157],[.444,-2.258],[.386,-2.278],[.225,-2.273]],(e,t,n)=>[e,t+.079*e*e,n+.296*e*e+.34*e**4],38),r,0,0,0,0,0,0,`paint`),i(-.468,.468,.299,-2.292,.235,.043,ng,`trim`,.018);for(let e=0;e<6;e++){let t=.417+e*.012;i(-t,t,.203+.036*e,-2.326,.012,.016,e===5?ag:tg,`trim`,.018)}for(let n of[-1,1]){for(let e=1;e<=6;e++){let r=e*.068*n;t(rg,r,.296,-2.323+.296*r*r,.01,.214,.012)}i(n*.537,n*.857,.286,-2.294,.181,.044,ng,`trim`,.043);for(let e=0;e<3;e++)i(n*(.558+.007*e),n*(.817+.01*e),.235+.053*e,-2.325,.018,.044,tg,`trim`,.043);i(n*.532,n*.87,.398,-2.282,.024,.079,r,`paint`,.065),i(n*.522,n*.872,.456,-2.256,.089,.106,ng,`trim`,.089),i(n*.548,n*.863,.473,-2.312,.012,.018,0xbbe2ff,`light`,.089),i(n*.853,n*.878,.449,-2.311,.029,.014,0xff901e,`light`,.089),i(n*.55,n*.84,.432,-2.311,.008,.02,9485311,`light`,.089);for(let t=0;t<3;t++){let r=n*(.595+t*.089),i=.451+.089*r*r,a=-2.308+.296*r*r+.33*r**4,o=-Math.atan(.592*r+1.32*r**3);e(new mi(.024,.024,.018,16),ig,r,i,a,Math.PI/2,o),e(new mi(.015,.015,.009,16),0xbcdfff,r,i,a-.013,Math.PI/2,o,0,`light`)}}i(-.525,.525,.429,-2.304,.027,.031,r,`paint`,.022),i(-.456,.456,.413,-2.324,.007,.012,ig,`trim`,.022),t(rg,0,.332,-2.344,.149,.066,.024,.009);for(let e of[-1,1])t(0xdd4126,e*.021,.332,-2.361,.021,.054,.01,0,`trim`,0,0,-e*.66)}var lg=[[.965,.4,.224,.604,.559,.574,1.13,.11],[.84,.165,.09,.668,.54,.68,1.59,-.092],[.887,.452,.169,.53,.495,.54,1.037,.14],[.81,.322,.128,.278,.292,.44,1.067,.51],[.719,.212,.067,.392,.349,.453,1.5,.18],[.708,.286,.131,.391,.441,.489,1.688,.092],[.98,.144,.09,.663,.674,.732,2.138,-.35],[.857,.286,.145,.563,.505,.56,1.612,.09]];function ug(e,t,n,r,i){let{piece:a,box:o,cylinder:s,bake:c}=i,{fit:l,shell:u,wheels:d,parts:f}=e.userData,[p,m,h,g,_]=lg[n],v=new U(l.coat).clone().lerp(new U(9937584),.17),y=d[0],b=d[d.length/2-1],x=y.position.z+y.position.y+.062,S=(n===6?d[1]:b).position.z-(n===6?d[1]:b).position.y-.062,C=S-x,w=(x+S)/2,T=r(`bumper`),E=r(`armor`),D=r(`engine`),O=r(`turbo`),k=r(`neon`),A=r(`wing`),j=[0,5295871,0xff770a,9587455,8716032,0xff1154,65470][k],M=(e,t,n)=>a(e,0,0,0,t,!1,n);if(T)for(let e of[-1,1]){let r=e<0,i=r?m:h,s=r?[-2.303,-2.24,-2.221,-2.307,-2.086,-2.145,-2.57,-2.036][n]:[2.185,2.248,2.06,2.25,1.97,2.164,2.541,1.969][n],c=r?[.111,.424,.113,.105,.152,.232,.365,.188][n]:[.119,.273,.188,.113,.145,.253,.344,.19][n],l=(t,n)=>(r,a,o)=>[r,c+t+a+.044*(r/p)**2,s+e*(n-i*(r/p)**2)+o],u=.104+.018*T;M(sg(-p,p,.054+.009*T,u,l(0,.012)),rg),M(sg(-p,p,.018,u*.94,l(.041,.022)),v),M(sg(-p*.97,p*.97,.009,.021,l(.01,.009+u*.5)),ig);for(let t of[-1,1]){let n=t*(p-.046);o(n,c+.053,s-e*(i+.139),.112,.063,.435,rg);for(let e=0;e<Math.min(r?2:1,T);e++)M(sg(p*(.784+.045*e)*t,p*t,.017,.123,l(.048+.027*e,.036-.038*e)),e?rg:v);r&&T>=2&&a(ad(.017,.103,.224).rotateX(-.215),n,c+.103,s-e*(i-.063),tg)}if(!r)for(let e of[-.46,-.28,0,.28,.46])Math.abs(Math.abs(e*p)-t.exhaust[0])<.105||a(ad(.016,.094,.31).rotateX(-.14),e*p,c-.034,s+.016-i*e*e,rg)}if(D&&n===5)for(let e of[-.115,0,.115]){let t=.035+D*.004;a(new mi(t,t*.73,.109,18),e,1.382,-1.406,ag),a(new mi(t*1.08,t*1.08,.021,18),e,1.439,-1.406,ig),a(new mi(t*.825,t*.825,.004,18),e,1.451,-1.406,ng)}else if(D){let e=n===3?.385:.57,t=.038+D*.024,r=n===6?-1.79:-1.55,i=[.757,1.122,.624,.579,.626,1.37,1.471,.987][n]-.062,s=(a,o,s)=>[a*(1-.23*s/e),i+o+(.17-.34*s/e)*t-.079*(a/g)**2+(n===4?.72*s:0),r+s];M(og(-g*.53,g*.53,[[-.133,-e/2],[-.107,e/2],[.023,e/2],[t,-e/2]],s),rg),M(sg(-g*.53,g*.53,.021,e,(n,r,i)=>s(n,r+t*(.58-.84*i/e),i)),v);let c=i+t*.75-(n===4?.36*e:0);a(ad(g*.92,t*.88,.032),0,c,r-e*.5,3424331,!1,`grille`);for(let e=0;e<D;e++)a(ad(g*(.72-.05*e),.018,.045).rotateX(.2),0,i+t*(.868-.104*e)+.014+(n===4?.72*(-.038+e*.065):0),r-.038+e*.065,rg);for(let n of[-1,1])o(n*g*.269,c,r-e*.53,.014,t*.89,.034,ig)}for(let n of[-1,1]){let r=l.side*n,i=l.sill;if(E){let e=C*.913,t=Math.min(.222+E*.031,i*.6),o=(o,s,c,l,u,d)=>{let f=o.attributes.position;for(let r=0;r<f.count;r++){let i=(l+f.getZ(r))/e,a=(c+f.getY(r))/t;f.setX(r,f.getX(r)+n*(.067*i*i-.083*a*a)),f.setY(r,f.getY(r)+.072*i*i+.045*i)}o.computeVertexNormals(),a(o,r+n*s,i+c,w+l,u,!1,d)};o(ad(.147,t*.93,e),-.049,0,0,ng),o(ad(.09,.049,e*1.02),.031,-t*.493,0,rg),o(ad(.034,.014,e*.99),.073,-t*.423,0,v);for(let n=0;n<E;n++){let r=e*((n+.5)/E-.5),i=e/E-.015,a=n===Math.floor(E/2);if(o(ad(.054,t*.901,i),.041,0,r,a?tg:rg,a?`armor`:void 0),!a)for(let e=-1;e<=1;e++)o(ad(.019,.012,i*.77),.075,e*.043,r,e===0?v:ag);for(let e of[-1,1])o(new mi(.016,.016,.014,6).rotateZ(Math.PI/2),.072,.31*t,r+e*(i*.5-.039),ig)}}if(k&&a(new ta(.026,.019,C*.94),r-n*.024,Math.max(.107,i-.314),w,j,!0),O){let[r,i]=t.exhaust,o=n*r,c=Math.min(r*.78,(.068+.012*O)*p/.89),u=Math.max(l.exhaustZ+.07+.02*O,l.tail-.038-h*(r/p)**2),d=l.exhaustZ-.372;e.userData.bore=c,e.userData.nozzle=u+.01,s(o,i,(u-.135+d)/2,c*.964,u-.135-d,rg),a(Th(c),o,i,u,null),s(o,i,u-.123,c*.834,.019,[0,0xff8816,2998015,9394431][O],!0),s(o,i,u-.106,c*.637,.015,ng);for(let e=0;e<O;e++)s(o,i,u-.086-e*.019,c*1.02,.007,ig)}}if(k){let t=new W(new cr(p*4.22,(l.tail-l.nose)*1.2),new tr({transparent:!0,depthWrite:!1,blending:2,uniforms:{ink:{value:new U(j)}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform vec3 ink;void main(){vec2 p=abs(v-.5)*2.;float band=1.-smoothstep(.08,.58,length(vec2(p.x-.39,p.y*.66)));gl_FragColor=vec4(ink,.63*band);}`}));t.rotation.x=-Math.PI/2,t.position.y=.063,e.add(t)}for(let e of d)e.scale.x*=1+.018*r(`tire`);if(c(u),A){let e=f.wing??new Er;f.wing||(f.wing=e,e.name=`wing`,u.add(e));for(let t of e.children)t.geometry?.dispose();e.clear(),e.scale.setScalar(1);let t=(.12+.047*A)*p,n=p*(1.684+.097*A);e.position.set(0,l.deck+t,l.wingZ);for(let e of[-1,1]){let r=_*e;a(ad(.046,t+.093,.133).rotateX(.27),r,-t*.49,-.046,rg),a(ad(.029,t*.87,.044).rotateX(-.371),r,-t*.48,.011,ig),o(r,-t,-.087,.127,.037,.236,tg),o(r,-.029,0,.102,.044,.217,ag);let i=n*.5*e;a(ad(.027,.108+A*.014,.324).rotateX(.19),i,.026,.019,rg),a(ad(.011,.019,.293).rotateX(.19),i+e*.013,.065,.03,v);for(let t of[-.082,.095])a(new mi(.012,.012,.011,6).rotateZ(Math.PI/2),i+e*.013,.02,t,ig)}a(cd(n,.31,.045,.045),0,0,0,rg,!1,`wing`),A>2&&a(cd(n,.107,.024,.059),0,.048,.126,v),c(e)}}var dg=1844011,fg=527635,pg=5003364,mg=9673894,hg=0xe2180d;function gg(e,{box:t,cyl:n,add:r,body:i},a){let o=(e,t,n,i,a,o,s,c,l=`trim`,u=0)=>{r(sg(e,t,a,o,(e,t,r)=>[e,n+t+u*e*e,i+r+s*e*e]),c,0,0,0,0,0,0,l)};if(e===2){o(-.807,.807,.287,-2.266,.085,.126,.718,i,`paint`,.075),o(-.44,.44,.213,-2.247,.111,.085,.596,fg);for(let e=0;e<3;e++)o(-.413,.413,.177+e*.034,-2.29,.009,.026,.596,pg);a.bumper||(o(-.855,.855,.123,-2.28,.038,.196,.752,dg,`trim`,.047),o(-.848,.848,.142,-2.362,.009,.016,.752,pg,`trim`,.047));for(let e of[-1,1]){o(.49*e,.823*e,.237,-2.245,.137,.111,.718,fg,`trim`,.053);for(let t of[.199,.244,.289])o(.502*e,.805*e,t,-2.301,.012,.024,.718,pg,`trim`,.053);o(.49*e,.749*e,.388,-2.252,.024,.07,.684,0xcdeaff,`light`,.068);for(let n of[.09,.18,.27,.36])t(dg,e*n,.213,-2.304+.596*n*n,.011,.11,.011);t(dg,e*.865,.143,.014,.089,.053,1.61,0,`trim`,0,e*.006),t(pg,e*.912,.152,.015,.008,.01,1.49);for(let n=0;n<3;n++){let r=.441+n*.083;t(fg,e*(.893+n*.012),.392,r,.038,.29-n*.031,.064,0,`trim`,-.32),t(pg,e*(.912+n*.012),.394,r-.026,.009,.283-n*.031,.009,0,`trim`,-.32)}o(.232*e,.709*e,.493,2.054,.107,.071,-.511,fg);for(let t=0;t<4;t++)o(.238*e,.702*e,.457+t*.024,2.095,.008,.012,-.511,pg);for(let n of[.312,.461,.617])t(dg,e*n,.222,1.855,.024,.186,.514,0,`trim`,-.18),t(mg,e*n,.267,2.107,.009,.175,.009,0,`trim`,-.18)}for(let[e,n,r,i]of[[.134,1.79,.2,.06],[.156,1.955,.19,.18],[.19,2.085,.12,.36]])t(dg,0,e,n,1.38,.018,r,.006,`trim`,-i);t(pg,0,.213,2.14,1.36,.009,.012)}if(e===6){t(fg,0,1.472,2.406,.024,1.176,.026);for(let e of[-1,1]){let r=e*.748;t(dg,r,1.493,2.406,.087,1.131,.055),t(pg,r,1.493,2.437,.023,1.101,.01);for(let e of[1.034,1.454,1.902]){t(dg,r,e,2.444,.209,.076,.037),n(mg,r,e,2.472,.022,.109,`y`,`trim`,10);for(let t of[-.073,.073])n(mg,r+t,e,2.465,.012,.013,`z`,`trim`,6)}t(fg,e*.395,1.155,2.408,.471,.214,.022);for(let n=0;n<5;n++)t(pg,e*.395,1.079+n*.039,2.43,.449,.018,.047,0,`trim`,-.27);t(dg,e*.091,1.394,2.419,.093,.248,.036),n(mg,e*.091,1.397,2.467,.012,.171,`y`,`trim`,10);for(let n of[1.31,1.48])t(pg,e*.091,n,2.441,.036,.029,.073);t(fg,e*.756,1.777,2.445,.108,.184,.042);for(let n of[1.731,1.782,1.833])t(hg,e*.756,n,2.471,.074,.028,.02,0,`light`);t(dg,e*.929,1.054,1.131,.042,.079,2.43),t(pg,e*.953,1.063,1.131,.012,.014,2.43),t(fg,e*.933,1.507,1.714,.026,.338,.838);for(let n=0;n<7;n++)t(pg,e*.959,1.367+n*.047,1.714,.064,.016,.795,0,`trim`,0,0,e*.29);for(let r=0;r<6;r++){let i=.089+r*.418;n(mg,e*.963,1.054,i,.013,.014,`x`,`trim`,6),r%2==0&&t(0xff8119,e*.933,2.024,i,.034,.034,.085,0,`light`)}t(dg,e*.408,.534,-2.644,.201,.058,.033);for(let n=0;n<3;n++)t(0xe4f8ff,e*(.348+.06*n),.535,-2.667,.041,.026,.017,0,`light`)}t(dg,0,2.019,2.423,.453,.072,.051),t(9570569,0,2.019,2.456,.407,.036,.018,0,`light`)}if(e===7){o(-.466,.466,.695,-2.025,.182,.052,.181,fg);for(let e=0;e<5;e++)o(-.454,.454,.626+e*.034,-2.056,.013,.018,.181,e===4?mg:pg);for(let e of[-1,1]){for(let n of[.086,.172,.258,.344,.43])t(dg,e*n,.693,-2.064+.181*n*n,.012,.163,.016);t(dg,e*.845,.294,.022,.086,.065,1.69),t(pg,e*.884,.316,.022,.017,.012,1.666)}o(-.667,.667,.404,-2.023,.041,.09,.099,dg),o(-.661,.661,.411,-2.068,.011,.013,.099,pg),o(-.608,.608,.796,1.943,.047,.049,-.115,dg),o(-.553,.553,.803,1.976,.013,.014,-.115,hg,`light`)}if(e===1)for(let e of[-1,1]){t(dg,e*.827,.419,.044,.165,.065,1.734),t(pg,e*.909,.431,.044,.011,.022,1.706);for(let n of[-.565,.634])t(pg,e*.691,.438,n,.314,.048,.085);for(let n=0;n<14;n++)t(pg,e*.845,.455,n*.116-.706,.109,.009,.023);t(fg,e*.535,.632,2.347,.294,.087,.026),t(hg,e*.535,.633,2.367,.242,.028,.015,0,`light`)}}function _g(e,t,{square:n=2,crown:r=.2,red:i=!1}){let a=[],o=[],s=[];for(let c=0;c<=12;c++)for(let l=0;l<=64;l++){let u=l/64*Math.PI*2,d=c/12,f=Math.cos(u),p=Math.sin(u),m=d/(Math.abs(f)**n+Math.abs(p)**n)**(1/n),h=f*m,g=p*m;a.push(h*e,g*t,Math.min(e,t)*r*(1-d*d));let _=.78+.22*Math.cos(l*Math.PI),v=Math.exp(-((d/.24)**2)),y=1-.72*Math.exp(-(((d-.36)/.09)**2)),b=.13+.42*p*p*(1-.5*d),x=1-.8*G.smoothstep(d,.86,1),S=(b*_*y+(i?.55:1.9)*v)*x;if(i?o.push(S,S*.014,S*.05):o.push(S,S*.94,S*.82),l&&c){let e=c*65+l;s.push(e-65-1,e-1,e,e-65-1,e,e-65)}}let c=new da;return c.setAttribute(`position`,new H(a,3)),c.setAttribute(`color`,new H(o,3)),c.setIndex(s),c.computeVertexNormals(),c}function vg({add:e},t,n,r,i,a,o,s={}){let{yaw:c=0,bowl:l=0,bezel:u=0xb4bac0,...d}=s,f=(o<0?Math.PI:0)+c,p=(i,a,o)=>e(i,a,t,n,r,0,f,0,o);if(p(_g(i,a,d),null,`light`),!d.square||d.square===2){let e=new ei(1,.085,10,48);e.scale(i*1.03,a*1.03,Math.min(i,a)),e.deleteAttribute(`uv`),p(e,u,`trim`)}if(l){let e=new wr(1,32,12,0,Math.PI*2,0,yg);e.rotateX(-yg).scale(i*1.07,a*1.07,l),p(e,u,`trim`)}}var yg=Math.PI/2;function bg(e,t,n,r){let i=t===4||t===5;if(!i&&!r)return;let a=e.onBeforeCompile,o=e.customProgramCacheKey();i||e.addEventListener(`dispose`,()=>r.dispose()),e.customProgramCacheKey=()=>o+(i?`-factory-chart`:`-door-number`),e.onBeforeCompile=(e,o)=>{a(e,o),i?(e.uniforms.bodyChart={value:n},e.vertexShader=`attribute vec2 chartUV; varying vec2 factoryUV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 factoryUV=chartUV;`),e.fragmentShader=`uniform sampler2D bodyChart; varying vec2 factoryUV;
`+e.fragmentShader.replace(`// The original twin bands`,`
        vec3 printed=texture2D(bodyChart,factoryUV).rgb;
        float lightest=max(printed.r,max(printed.g,printed.b));
        float darkest=min(printed.r,min(printed.g,printed.b));
        float tintable=smoothstep(.32,.5,darkest)*(1.-smoothstep(.08,.2,lightest-darkest));
        diffuseColor.rgb=mix(printed,diffuseColor.rgb*lightest*1.35,tintable);
        // The original twin bands`)):(e.uniforms.doorBadge={value:r},e.uniforms.badgeCentre={value:new Tr(t===1?-.36:t===6?-.28:-.12,t===1?.902:t===7?.49:.56)},e.fragmentShader=`uniform sampler2D doorBadge; uniform vec2 badgeCentre;
`+e.fragmentShader.replace(`vec2 sampleCell`,`
        vec2 badgeUV=(panel.zy-badgeCentre)*vec2(-sign(panel.x)/.391,1./.249)+.5;
        vec2 badgeDx=dFdx(badgeUV),badgeDy=dFdy(badgeUV);
        if(abs(panel.x)>.65 && max(abs(badgeUV.x-.5),abs(badgeUV.y-.5))<.5){
          diffuseColor.rgb=textureGrad(doorBadge,badgeUV,badgeDx,badgeDy).rgb;
        }
        vec2 sampleCell`))}}function xg(e,t){let n=new ma().setFromArray(t.data.position),r=t.y,i=G.clamp(n.max.x-n.min.x,.22,.48);e.position.set(t.x,r,t.z);let a=0;for(let{geometry:t}of e.children){let e=t.attributes.position;for(let t=0;t<e.count;t++)a=Math.max(a,-e.getY(t))}e.scale.set(i/.399,r/a,r/a),e.userData.radius=r}function Sg(e){let{wheels:t,mats:n}=e.userData,r=t.map(e=>e.children.filter(e=>e.material!==n.tire)),i=new V;return(n,a)=>{i.copy(n.position).sub(e.position).applyQuaternion(Cg.copy(e.quaternion).invert());for(let e=0;e<t.length;e++){let n=t[e],{x:o,z:s}=n.position,c=Math.sign(o)*((i.x-o)*Math.cos(n.rotation.y)+(i.z-s)*Math.sin(n.rotation.y)),l=a||c>-.12;for(let t of r[e])t.visible=l}}}var Cg=new nr,wg=[null,[],null,[],[[.438,.622,-1.942,.094,.094,-1],[.144,.612,-2.018,.094,.094,-1],[.72,.345,2.119,.05,.05,1,{bowl:.07,bezel:3883079}]],[[.507,.615,-2.166,.112,.118,-1],[.816,.543,2.218,.05,.05,1]],[[.798,.911,2.41,.052,.052,1]],[[.662,.74,-1.95,.088,.074,-1]]],Tg=[[[.695,.496,-2.119,.272,.7],[.68,.717,2.082,.397,.54]],[[.6,.815,-2.149,.218,.11],[.722,.94,2.238,.148,.12]],[[.603,.444,-1.969,.224,.74],[.61,.68,1.862,.33,.59]],[[.179,.323,-2.114,.152,.15],[.155,.458,2.288,.226,.06]],[[.438,.622,-1.96,.183,.18],[.72,.345,2.14,.164,.08]],[[.507,.615,-2.19,.128,.05],[.816,.543,2.24,.132,.06]],[[.798,.905,-2.556,.224,.12],[.798,.911,2.426,.175,.08]],[[.662,.74,-1.934,.207,.22],[.755,.788,1.903,.15,.29]]];function Eg(e,t,n,r){let{shell:i}=e.userData,{add:a,box:o,decal:s,number:c}=r,[l,u]=Tg[t];t===0&&cg(r),n.head.set(...l.slice(0,3)),n.tail.set(...u.slice(0,3));for(let t of e.children)t.isSpotLight&&t.position.set(Math.sign(t.position.x)*l[0],l[1],l[2]-.052);let d=wg[t];if(d)for(let[e,t,n,i,a,o,s]of d)for(let c of[-1,1])vg(r,c*e,t,n,i,a,o,{...s,red:o>0});if(t===3){o(1053463,0,.36,2.44,.118,.142,.05,.012);for(let e=0;e<5;e++)o(0xff1408,0,.312+e*.024,2.468,.084,.014,.01,0,`light`);n.head.z=9,n.tail.set(.02,.36,2.44)}for(let e of d?[]:[-1,1])for(let[n,[r,i,o,s,c]]of[l,u].entries()){if(t===0&&!n)continue;let l=n?1:-1,u=(n,a,s)=>new V(e*(r+n),i+a+(t===0?n*.172:0),o+l*(s-n*c)),d=(e,t,n,r,i,o,s=`trim`)=>{let c=u(e,n,i),l=u(t,n,i),d=c.clone().lerp(l,.5),f=new mi(r,r,c.distanceTo(l),10);f.applyQuaternion(new nr().setFromUnitVectors(new V(0,1,0),l.sub(c).normalize())),a(f,o,...d.toArray(),0,0,0,s)},f=s*.5;d(-f,f,0,.054,-.027,1317153),d(-f,f,.047,.007,-.014,5792624),d(-f,f,.018,.012,.026,n?0xff1b11:0xcbeaff,`light`),d(-f*.91,f*.73,-.025,.008,.024,n?0xee0b04:0xa2d5ff,`light`),d(-f,f,-.048,.006,-.006,3753042),d(-f*.96,f*.97,.033,.003,.017,7898508);let p=f*.93;if(d(p-.019,p+.006,.002,.016,.032,n?0xea3610:0xff8918,`light`),!n){let t=Math.min(.021,s*.106),n=-e*Math.atan(c);for(let e of[-.62,-.02,.58]){let r=(t,r,i,o=`trim`)=>{let s=new mi(t*.84,t,.011,12).rotateX(Math.PI*.5);a(s,i,...u(e*f,0,r).toArray(),0,n,0,o)};r(t*1.26,.031,9871277),r(t,.039,1385013),r(t*.71,.047,0xe4f6ff,`light`)}}else for(let e=0;e<7;e++){let t=(e/7-.49)*s*.93;d(t,t+s*.73/7,-.003,.012,.031,9635337,`light`)}}if(t!==3&&t!==4){let e=[.519,.833,.316,0,0,.571,.919,.676][t],n=[2.223,2.246,2.082,0,0,2.253,2.409,1.945][t],a=t===1?.32:t===6?-.36:0;o(1382684,a,e,n,.475,.17,.059,.011);for(let t of[-1,1]){let i=a+t*.112;o(2369836,i,e+.076,n+.035,.098,.018,.033,.005),o(0xe9eff5,i,e+.067,n+.041,.066,.004,.013,0,`trim`,-.32);for(let i of[-.047,.047]){let o=a+t*.195;r.cyl(4343368,o,e+i,n+.032,.007,.002,`z`,`trim`,12),r.cyl(0xc1bcb4,o,e+i,n+.034,.005,.003,`z`,`trim`,6)}}s(i,`WF `+c,.439,.135,a,e,n+.031)}t===0&&(o(1053205,0,.802,2.177,.72,.051,.034),o(9570569,0,.803,2.197,.652,.018,.01,0,`light`))}function e_(e,t,n,r,i){let{shell:a,fit:o}=e.userData;gg(t,n,i);let{cyl:s,finish:c,box:l,add:u}=n,d=1645858,f=8751760;if(t===3&&l(d,0,.447,2.202,.517,.098,.166),t===4)for(let e of[-1,1])l(d,e*.71,.244,2.074,.192,.117,.12),l(f,e*.71,.177,2.046,.039,.106,.066);if(t===0){l(d,0,.172,2.111,1.11,.046,.409,.009,`trim`,-.14),l(526606,0,.224,2.191,.96,.135,.113);for(let e of[-1,1]){for(let t of[.108,.282,.458])l(d,e*t,.158,2.18,.021,.152,.293,0,`trim`,-.15),l(f,e*t,.157,2.321,.012,.101,.005,0,`trim`,-.15);l(d,e*.936,.094,.023,.115,.051,1.81,.01,`trim`,0,e*.046),l(9978907,e*.99,.113,.023,.014,.012,1.78,0,`trim`,0,e*.046);for(let t=0;t<3;t++)l(3620422,e*.307,.242+t*.03,2.264,.312,.009,.031)}}if(t===1&&!i.wing)for(let e of[-1,1])l(d,e*.651,1.24,1.928,.063,.417,.104,.009,`trim`,.21),l(4739677,e*.651,1.082,1.894,.143,.067,.226,.012),s(f,e*.693,1.102,1.894,.016,.069,`x`,`trim`,8);if(t===6){s(d,0,.424,.49,.112,1.98,`x`);for(let e of[-1,1]){l(d,e*.944,.911,.928,.356,.075,1.942,.017),l(6054246,e*1.115,.927,.928,.033,.036,1.925);for(let t of[-.018,1.873])l(0xfb6412,e*1.122,.904,t,.04,.047,.076,0,`light`)}}if(!i.turbo){let[n,i]=r.exhaust,a=o.exhaustZ+.104,c=Math.min(n*.84,t===2?.06:t===3?.067:.085);e.userData.outlet.set(n,i,a,c);for(let e of[-1,1]){u(Th(c),null,n*e,i,a),s(395018,n*e,i,a-.086,c*.85,.013,`z`);let t=o.exhaustZ-.43;s(3422013,n*e,i,(a-.13+t)*.5,c*.93,a-.13-t,`z`),l(2172721,n*e,i+.061,o.exhaustZ-.143,c*1.58,.213,.107)}e.userData.nozzle=a+.009}c(a)}var t_=[{key:`goblin`,scale:1,gun:[.739,-1.09]},{key:`lightbody`,scale:.95,gun:[.55,-1.1]},{key:`racer`,scale:1.02,gun:[.72,-1.25],wing:.92},{key:`formula`,scale:1,gun:[.42,.1],wing:.62,tail:[[0,.36,2.44,.045]]},{key:`buggy`,scale:1,gun:[.45,-.22],head:[[.38,.62,-1.9]],tail:[[.7,.27,2.1,.04]]},{key:`hotrod`,scale:1.03,gun:[.49,-.366],head:[[.42,.72,-1.72]],tail:[[.72,.62,2.16,.055]]},{key:`armored`,scale:.8,gun:[.62,-1.75]},{key:`placeholder`,scale:1.1,gun:[.5,-1.2],wing:1.505}],n_=new Map;mh(t_.map(e=>e.key));var r_=e=>n_.get(t_[e].key)??null;async function i_(e,t=!1,n=9e3){t||await Promise.race([new Promise(e=>setTimeout(e,n)),Promise.all([...new Set(e)].map(async e=>{let{key:t}=t_[e];if(n_.has(t))return;let n=await vh(t);n&&!n_.has(t)&&n_.set(t,{...n,pieces:u_(e===2?vd(n.geo):e===4?yd(n.geo):n.geo,e)})}))])}var a_=async e=>{for(let t=0;t<t_.length;t++)await i_([t],e,6e4)};function o_(e,t,n,r){let{position:i,normal:a,uv:o,motor:s}=e.attributes,c=new Uint32Array(Math.min(i.count,t.length)),l=new Float64Array(c.length),u=c.length+1,d=0,f=e=>(Math.floor((i.getZ(e)+8)*4)*64+Math.floor((i.getY(e)+1)*4))*64+Math.floor((i.getX(e)+4)*4);for(let e=0;e<t.length;e++){let n=t[e];r[n]||(r[n]=1,c[d]=n,l[d]=f(n)*u+d,d++)}let p=l.subarray(0,d).sort(),m={position:new Float32Array(3*d),normal:new Float32Array(3*d),uv:new Uint16Array(2*d),motor:new Uint8Array(2*d)};for(let e=0;e<d;e++){let t=c[p[e]%u];r[t]=e,m.position[3*e]=i.getX(t)*n,m.position[3*e+1]=i.getY(t)*n,m.position[3*e+2]=i.getZ(t)*n,m.normal[3*e]=a.getX(t),m.normal[3*e+1]=a.getY(t),m.normal[3*e+2]=a.getZ(t),m.uv[2*e]=o.array[2*t],m.uv[2*e+1]=o.array[2*t+1],m.motor[2*e]=s.array[2*t],m.motor[2*e+1]=s.array[2*t+1]}let h=new Uint32Array(t.length);for(let e=0;e<h.length;e++)h[e]=r[t[e]];for(let e=0;e<d;e++)r[c[e]]=0;return{...m,index:h}}var s_=(e,t,n)=>e===4&&t.getX(n)>.93&&t.getY(n)>.7&&t.getY(n)<.88,c_=(e,t,n,r)=>e===5&&t.getZ(r)<-1.95&&Math.abs(t.getX(r))<.3&&n.getX(r)>.086&&n.getX(r)<.18&&n.getY(r)>.29&&n.getY(r)<.41,l_=[.4,.4,.4,.72,.4,.4,.4,.4];function u_(e,t){let{scale:n,wing:r}=t_[t],{position:i,axle:a,motor:o,uv:s}=e.attributes,{near:c,glass:l,distant:u}=e.userData,d=e.index.array,f=[1/0,-1/0,0,0],p=[];for(let e=0;e<c;e++){let t=d[e];if(a.getX(t)>.5){let e=i.getX(t)<0?-1:1,n=a.getY(t),r=a.getZ(t),o=p.find(t=>t.side===e&&Math.abs(t.z-r)<.3);o||p.push(o={side:e,y:n,z:r,lo:9,hi:-9,list:[]});let s=i.getX(t);o.lo=Math.min(o.lo,s),o.hi=Math.max(o.hi,s)}else f[0]=Math.min(f[0],i.getZ(t)),f[1]=Math.max(f[1],i.getZ(t)),f[2]=Math.max(f[2],Math.abs(i.getX(t))),f[3]=Math.max(f[3],i.getY(t))}let[m,h,g,_]=f,v=Math.min(...p.map(e=>e.z)),y=Math.max(...p.map(e=>e.z)),b=e.userData.radius,x={body:[],hood:[],front:[],rear:[],left:[],right:[],wing:[]},S=new V,C=new V,w=new V,T=new V,E=new V,D={head:[],tail:[]},O=[];if(t===5)for(let e=0;e<i.count;e++)o.getX(e)===10&&c_(t,i,s,e)&&o.setX(e,11);for(let e=0;e<c;e+=3){let c=d[e],l=d[e+1],u=d[e+2];if(S.fromBufferAttribute(i,c),a.getX(c)>.5){let e=a.getZ(c),t=S.x<0?-1:1;p.find(n=>n.side===t&&Math.abs(n.z-e)<.3).list.push(c,l,u);continue}if(o.getX(c)===10&&s_(t,s,c)){O.push(c,l,u);continue}C.fromBufferAttribute(i,l),w.fromBufferAttribute(i,u),T.copy(C).sub(S).cross(E.copy(w).sub(S)).normalize(),S.add(C).add(w).divideScalar(3);let f=o.getX(c);(f===5&&S.z<v||f===6&&S.z>y)&&(f===5?D.head:D.tail).push(S.clone());let m=Math.abs(S.x)>g*.72&&Math.abs(T.x)>.45,h=`body`;r&&(S.y*n>r&&S.z>y-.25||f===12&&Math.abs(s.getY(c)-.05)<.01)?h=`wing`:S.z<v-b*1.02&&S.y<_*l_[t]?h=`front`:S.z>y+b*1.05&&S.y<_*.82?h=`rear`:S.z<v+b*1.15&&T.y>.45&&S.y>b*1.5&&Math.abs(S.x)<g*.7?h=`hood`:m&&S.z>v+b*1.12&&S.z<y-b*1.12&&S.y>_*.2&&S.y<_*.68&&(h=S.x<0?`left`:`right`),x[h].push(c,l,u)}let k={},A=new Uint32Array(i.count);for(let[t,r]of Object.entries(x))r.length&&(k[t]=o_(e,r,n,A));return{cut:k,glass:l||O.length?o_(e,[...d.subarray(c,c+l),...O],n,A):null,far:o_(e,d.subarray(c+l,c+l+u),n,A),wheels:p.map(({side:t,y:r,z:i,lo:a,hi:o,list:s})=>({side:t,x:(a+o)/2*n,y:r*n,z:i*n,data:o_(e,s,n,A)})),radius:b*n,nose:m*n,tail:h*n,half:g*n,height:_*n,lens:d_(D,n)}}function d_({head:e,tail:t},n){let r=e=>{if(!e.length)return null;let t=new V;for(let n of e)t.add(new V(Math.abs(n.x),n.y,n.z));return t.multiplyScalar(n/e.length)};return{head:r(e),tail:r(t)}}function f_(e,t=new V,n=null){let r=e.position.length/3,i=new da,a=e.position.slice(),o=new Float32Array(3*r).fill(1);for(let i=0;i<r;i++)a[3*i]-=t.x,a[3*i+1]-=t.y,a[3*i+2]-=t.z,n&&e.motor[2*i]!==4&&n.toArray(o,3*i);return i.setAttribute(`position`,new gi(a,3)),i.setAttribute(`skin`,new gi(e.position,3)),i.setAttribute(`normal`,new gi(e.normal.slice(),3)),i.setAttribute(`color`,new gi(o,3)),i.setAttribute(`uv`,new gi(e.uv,2,!0)),i.setAttribute(`motor`,new gi(e.motor,2)),i.setIndex(new gi(e.index,1)),i}function p_({position:e}){return new ma().setFromArray(e).getCenter(new V)}var m_=new WeakMap;function h_(e,t){if(m_.has(e))return m_.get(e);let n=[],r=[];for(let i=0;i<e.index.length;i+=3){let a=e.motor[2*e.index[i]];(a===0||a===10||t&&a===9?n:r).push(e.index[i],e.index[i+1],e.index[i+2])}let i=t=>{if(!t.length)return null;if(t.length===e.index.length)return e;let n=[...new Set(t)].sort((e,t)=>e-t),r=new Uint32Array(e.position.length/3);n.forEach((e,t)=>{r[e]=t});let i=(e,t)=>{let r=new e.constructor(n.length*t);for(let i=0;i<n.length;i++)for(let a=0;a<t;a++)r[i*t+a]=e[n[i]*t+a];return r};return{position:i(e.position,3),normal:i(e.normal,3),motor:i(e.motor,2),uv:i(e.uv,2),index:Uint32Array.from(t,e=>r[e])}},a=[i(n),i(r)];return m_.set(e,a),a}function g_(e,t,n,r){let[i,a]=h_(e,r),o=i&&f_(i,t);if(o){let{skin:e,color:t,motor:r}=o.attributes;r.getX(0)===10&&o.setAttribute(`chartUV`,o.attributes.uv);let i=new gi(new Float32Array(2*e.count),2),a=new U(n);for(let n=0;n<e.count;n++){let o=e.getX(n),s=e.getY(n),c=e.getZ(n),l=.24+.76*r.getY(n)/255;t.setXYZ(n,a.r*l,a.g*l,a.b*l),i.setXY(n,(o+.62*c)*.26+.5,(s+.19*c)*.55)}o.setAttribute(`uv`,i)}return{enamel:o,hardware:a&&f_(a,t)}}function __(e,t,n){let r=new W(e,new _a({side:2}));return new hi(new V(t,5,n),new V(0,-1,0),0,5).intersectObject(r)[0]?.point.y??null}function v_(e,t,{kit:n,player:r,coat:i,equipped:a,wear:o,probe:s,rim:c,stripe:l,tools:u,spec:d}){let{pieces:f}=t,{gun:p,head:m,tail:h}=t_[n],g=e.userData,{shell:_,parts:v,wheels:y,guns:b,mats:x,finish:S}=g,C=r&&(n===0||n===1)?v.wing:null,w=new Si(0,0,1,1.49);r&&o&&bg(x.paint,n,t.map,n===4||n===5?null:u.plateMap(u.number));let T=Ch({...t,coat:i},s,w,!0),E=r?x.glass:wh(s,w),D=lu(r?{trim:T}:{paint:T,glass:E},o,!1,y);r||(x.paint.dispose(),x.glass.dispose(),x.paint=T,x.glass=E),g.finish={...r?S:D,hit(...e){S.hit(...e),D.hit(...e)},wreck(e){return S.wreck(e),D.wreck(e)},reset(){S.reset(),D.reset()},tick(...e){S.tick(...e),D.tick(...e)}},e.scale.x=1;let O=f_(f.far),k=(e,t,n=!0)=>{let r=new W(e,t);return r.castShadow=n,r.receiveShadow=!0,r.userData.impactProxy=!1,r};for(let[e,t]of Object.entries(f.cut)){let a=e===`body`,o=a?new V:p_(t),s=a?_:v[e]??=new Er;a||(s.name=e,s.position.copy(o),_.add(s));let{enamel:c,hardware:l}=r?g_(t,o,i,n===7&&(e===`left`||e===`right`)):{hardware:f_(t,o)},u=k(l??c,l?T:x.paint);a&&(u.userData.impactProxy=O),s.add(u),l&&c&&s.add(k(c,x.paint))}for(let e of Object.keys(v))!f.cut[e]&&v[e]!==C&&(v[e].removeFromParent(),delete v[e]);if(f.glass){let e=f_(f.glass);if(r){e.computeBoundingBox();let{min:t,max:n}=e.boundingBox;E.userData.paneLimits=new Tr(t.y,Math.max(t.y+.01,n.y));let{color:r}=e.attributes;for(let e=0;e<r.count;e++)r.setXYZ(e,.035,.062,.087)}_.add(k(e,E,!1))}let A=[...f.wheels].sort((e,t)=>e.side-t.side||e.z-t.z);if(y.sort((e,t)=>Math.sign(e.position.x)-Math.sign(t.position.x)||e.position.z-t.position.z),r&&n===6&&A.length===4){for(let e of[-1,1]){let t=A.find(t=>t.side===e&&t.z>0);A.push({...t,x:e*.953,z:.49})}A.sort((e,t)=>e.side-t.side||e.z-t.z)}if(y.length===6&&A.length===4)for(let e of[4,1])y.splice(e,1)[0].removeFromParent();for(;y.length>A.length;)y.pop().removeFromParent();let j=c==null?null:new U(c).multiplyScalar(1.6);A.forEach((e,t)=>{let n=y[t];if(r)xg(n,e);else{for(let e of[...n.children])e.removeFromParent(),e.geometry?.dispose();if(n.scale.setScalar(1),n.position.set(e.x,e.y,e.z),n.add(k(f_(e.data,n.position,j),T)),l){let t=new W(new ei(e.y*.86,.009,6,56),new Ti({color:l,roughness:.6})),r=new ma().setFromArray(e.data.position);t.rotation.y=Math.PI/2,t.position.x=e.side*(Math.max(Math.abs(r.min.x),Math.abs(r.max.x))-Math.abs(e.x)-.012),n.add(t)}}}),r&&(g.showWheelFaces=Sg(e));let M=[];for(let e of[-1,1]){let t=b[e];t.scale.multiplyScalar(r?[.76,.87,.83,.69,.72,.73,.91,.74][n]:.82),t.updateMatrixWorld(!0),t.position.set(0,0,0),t.updateMatrixWorld(!0);let i=new ma,a=new ma;for(let e of t.children)e.isMesh&&(e.geometry.computeBoundingBox(),i.union(a.copy(e.geometry.boundingBox)));i.min.multiply(t.scale),i.max.multiply(t.scale);let o=e*p[0],s=p[1],c=[.794,1.136,.702,.647,1.5,1.664,1.446,1.02][n];t.position.set(o-(i.min.x+i.max.x)/2,c+(r?.053:.075)-i.min.y,s-(i.min.z+i.max.z)/2),g.guns[e].userData.home=t.position.z,r&&e===1&&(g.primaryTip=[o,t.position.y,t.position.z-t.scale.z]),r&&(t.updateMatrix(),t.traverse(e=>{e.geometry?.attributes.skin&&e.geometry.attributes.skin.copy(e.geometry.attributes.position).applyMatrix4(t.matrix)})),M.push([o,c,s])}let N=!r&&new Ti({color:1776928,metalness:.7,roughness:.42});for(let[e,t,n]of M)for(let i of[-.14,.14]){if(r){let r=n+i*.83,a=__(O,e,r),o=a&&Math.abs(t-a)<.19?Math.min(a,t):t-.042;u.box(1119773,e,o-.019,r,.173,.072,.154,.013),u.box(4608090,e,(o+t)*.5+.027,r,.12,t-o+.102,.097,.012),u.box(1580066,e,t+.056,r,.17,.021,.125),u.cyl(0xa2a6aa,e,t+.041,r,.016,.151,`x`,`trim`,6);continue}let a=new W(new ta(.07,.2,.05),N);a.position.set(e,t+.03,n+i),a.castShadow=!0,_.add(a)}let P={head:f.lens.head?.clone()??new V(...m?.[0]??[.4,.4,9]),tail:f.lens.tail?.clone()??new V(...h?.[0].slice(0,3)??[.6,.7,2.2])};r&&Eg(e,n,P,u);let F=_.children.find(e=>e.geometry?.attributes.corner);if(F){let e=F.geometry.attributes.position;for(let t=0;t<e.count;t++){let n=Math.floor(t/4)%2,r=t<8?-1:1,i=n?P.tail:P.head;e.setXYZ(t,r*i.x,i.z===9?-9:i.y,i.z+(n?.05:0))}}if(!r&&!f.lens.tail&&h){let e=[];for(let[t,n,r,i]of h)for(let a of t?[-1,1]:[1]){let o=new mi(i,i,.03,20).rotateX(Math.PI/2);o.translate(a*t,n,r),e.push(o)}for(let t of e){t.setAttribute(`skin`,t.attributes.position);let e=new Float32Array(t.attributes.position.count*3),n=new U(9700103);for(let t=0;t<e.length;t+=3)n.toArray(e,t);t.setAttribute(`color`,new gi(e,3)),_.add(k(t,x.light,!1))}}let I=g.setLamps,L=e.children.find(e=>e.isPointLight);L&&(L.position.z=f.tail+.55),g.setLamps=(e,t)=>{I(e,t),w.z=+!e.dead,w.w=e.braking?6.4:1.49};let[ee,te,ne,re,ie,ae]=[[.97,.55,1.83,.86,2.16,.344],[.83,.74,1.92,1.08,2.12,.57],[.85,.46,1.73,.725,2.03,.335],[.62,.414,2,.658,2.11,.293],[.64,.435,1.72,.81,1.77,.294],[.72,.58,1.82,.87,2.025,.42],[.947,.785,2.08,2.136,2.51,.53],[.858,.61,1.39,1.44,1.89,.41]][n];g.fit={coat:i,hood:__(O,0,-1.6)??void 0,roof:Math.max(__(O,0,0)??0,__(O,.48,.22)??0,f.height*.66),wingZ:ne,deck:re,exhaustZ:ie,bumperY:ae,sill:te,height:f.height,side:ee,nose:f.nose,tail:f.tail},C&&(C.position.set(0,re+.356,ne),C.scale.set(.93,.85,.94)),g.nozzle=ie+.113,id(n,u,r),r?e_(e,n,u,d,a):u.finish(_),r||(g.detail=y_(e,O,T,i)),g.dressed=!0}function y_(e,t,n,r){let{shell:i,wheels:a}=e.userData,o=new W(t,n);o.name=`distant-body`,o.receiveShadow=!0,o.visible=!1;let s=new W(t,new _a({color:new U(r).multiplyScalar(.55),side:2}));return s.name=`reflected-rival`,s.layers.set(2),s.visible=!1,e.add(o,s),(e,t,n=!1)=>{s.visible=t&&!n&&e<38;let r=t&&e>(o.visible?46:52);if(r!==o.visible){o.visible=r,i.visible=!r;for(let e of a)e.visible=!r}for(let e of[o,s])e.visible&&(e.position.copy(i.position),e.quaternion.copy(i.quaternion))}}function b_(e,t,n=null){let r=e.onBeforeCompile,i=e.customProgramCacheKey();return e.customProgramCacheKey=()=>i+`-machine`+(n?`-hot`:``),e.onBeforeCompile=(e,i)=>{r(e,i),e.uniforms.shopMirror={value:t.texture},e.uniforms.shopMix=t.weight,n&&(e.uniforms.barrelHeat=n),e.vertexShader=`varying vec3 toolPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
toolPoint=position;`),e.fragmentShader=`
      varying vec3 toolPoint;
      uniform samplerCube shopMirror;
      uniform float shopMix;
      ${n?`uniform float barrelHeat;`:``}
    `+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
      #include <normal_fragment_begin>
      // Circumferential brushing on the barrel, longitudinal grain on flats.
      vec3 pTool=toolPoint;
      vec2 lathe=vec2(pTool.z*236.,(pTool.y+.42*pTool.x)*314.);
      vec2 footprintTool=fwidth(lathe);
      vec2 fadeTool=1.-smoothstep(vec2(.14),vec2(.68),footprintTool);
      vec2 grainTool=sin(6.283185*lathe+sin(lathe.yx*.07))*fadeTool;
      float baseTool=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
      float rawTool=smoothstep(.04,.39,baseTool);
      float cutTool=grainTool.x*.61+grainTool.y*.39;
      float temper=smoothstep(.84,.995,-pTool.z);
      ${n?`
      metalnessFactor=.43+.48*rawTool;
      roughnessFactor=.382-.194*rawTool;
      float blueing=smoothstep(.67,.85,-pTool.z)*(1.-smoothstep(.975,1.007,-pTool.z));
      diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.53,.66,1.12),vec3(1.18,.77,.49),.5+.5*sin(pTool.z*47.)),blueing*.67);
      `:``}
      roughnessFactor=clamp(roughnessFactor+cutTool*.092,.135,.61);
      diffuseColor.rgb*=1.+cutTool*.12;
      vec3 tangentTool=cross(normal,mat3(viewMatrix)*vec3(.24,.4,.88));
      normal=normalize(normal+tangentTool*(.024*cutTool));
    `).replace(`#include <opaque_fragment>`,`
      {
        vec3 viewTool=normalize(vViewPosition);
        float edgeTool=pow(1.-abs(dot(viewTool,normal)),4.);
        vec3 dirTool=inverseTransformDirection(reflect(-viewTool,normal),viewMatrix);
        float mipTool=clamp(.4+roughnessFactor*5.,1.,3.8);
        vec3 envTool=min(textureLod(shopMirror,dirTool,mipTool).rgb,vec3(5.));
        vec3 sheenTool=mix(vec3(.075),sqrt(max(diffuseColor.rgb,vec3(.003))),metalnessFactor);
        outgoingLight+=envTool*(.24*sheenTool+.15*edgeTool)*shopMix;
        ${n?`
        float hotTool=smoothstep(.46,1.,barrelHeat);
        outgoingLight+=vec3(1.,.113,.009)*hotTool*temper*(.076+.74*(1.-rawTool));
        `:``}
      }
      #include <opaque_fragment>
    `)},e}var x_=new V;function S_(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;x_.copy(t),x_[r]=0,x_.normalize();let l=.5*o/(o+s),u=1-x_.angleTo(e)/c;return Math.sign(x_[n])===1?u*l:s/(o+s)+l+l*(1-u)}var C_=class e extends ta{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=S_(m,c,`z`,`y`,i,n),f[a+1]=1-S_(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-S_(m,c,`z`,`y`,i,n),f[a+1]=1-S_(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-S_(m,c,`x`,`z`,i,e),f[a+1]=S_(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-S_(m,c,`x`,`z`,i,e),f[a+1]=1-S_(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-S_(m,c,`x`,`y`,i,e),f[a+1]=1-S_(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=S_(m,c,`x`,`y`,i,e),f[a+1]=1-S_(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function w_(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new da;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=T_(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=T_(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function T_(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new gi(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var E_=`#0a0e20`,e1=`#fff9df`;function t1(e){function t(t,n,r,i=2){let a=new Path2D(t);r&&(e.strokeStyle=r,e.lineWidth=i,e.stroke(a)),n&&(e.fillStyle=n,e.fill(a))}function n(t,n,r,i,a,o){e.save(),e.translate(t,n),e.rotate(a),e.scale(r,i),o(),e.restore()}return e.lineJoin=`round`,e.lineCap=`round`,{cut:t,dot:function(t,n,r,i){e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill()},blend:function(t,n,r,i,...a){let o=e.createLinearGradient(t,n,r,i);return a.forEach((e,t)=>o.addColorStop(t/(a.length-1),e)),o},place:n,mirror:function(e){for(let t of[-1,1])n(0,0,t,1,0,e)},flash:function(e,r,i,a=e1){n(e,r,i,i,0,()=>t(`M0 -1L.16 -.16 1 0 .16 .16 0 1 -.16 .16 -1 0 -.16 -.16Z`,a))}}}function n1({cut:e,place:t,dot:n},r=!1){for(let i=0;i<5;i++)t(0,0,1,1,i*2*Math.PI/5,()=>{e(`M0 3Q-33 -26 -10 -47L0 -39 9 -47Q32 -28 0 3Z`,r?`#ed176a`:`#ff9ac6`,`#3d1231`,3),e(`M-12 -26L0 -7 13 -30 0 1Z`,r?`#ff97c6`:`#f83875`);for(let t of[-6,0,6])e(`M0 1L`+t+` -19`,null,e1,1.2),n(t,-20,1.9,e1)});n(0,0,8,`#761242`),n(0,0,5,`#ffd24b`)}function r1({cut:e,dot:t}){t(0,0,43,E_),t(0,0,40,`#ff6132`),e(`M-39 5Q-32 -29 -5 -21Q8 -18 9 -3Q-9 -14 -13 5Q-14 30 42 -4Q45 24 11 40Q-38 43 -39 5Z`,`#006fc5`,E_,3),e(`M-39 5Q-35 -23 -14 -24Q8 -28 12 -3L6 -8 5 0 0 -5 -8 1 -5 -7 -14 -3 -21 10 -19 -1 -30 15 -28 3Z`,e1,E_,2),e(`M-22 17Q-5 37 34 9Q4 53 -22 17M-10 6Q3 13 36 -6L24 6 20 3Q4 21 -10 6`,e1);for(let e=0;e<9;e++)t(e*13%36-15,-29+e*7%21,e%3+1,e1)}function i1({cut:e,mirror:t,dot:n,blend:r}){let i=r(0,-42,0,37,e1,`#efffeb`,`#99f21a`);e(`M-9 -35L-47 -49 -38 -15 -44 -21 -29 5 -36 21 -19 26 -13 44 13 44 19 26 36 21 29 5 44 -21 38 -15 47 -49 9 -35Z`,`#99ff0a`,E_,5),e(`M0 -41Q44 -42 29 -1L32 14 17 19 11 39H-11L-17 19 -32 14 -29 -1Q-44 -42 0 -41Z`,i,E_,4),t(()=>{e(`M4 3L29 -10Q25 18 10 11Z M1 8L8 22 1 19Z M10 17L30 10 13 24Z M3 43L5 26 8 43Z`,E_),n(17,3,3.8,`#9fff11`)}),e(`M0 -40L9 -26 3 -22 8 -13 -4 -24 3 -27 -6 -40Z`,E_)}function a1({cut:e,mirror:t,blend:n}){e(`M0 -46Q54 -40 39 2L12 37 0 46 -12 37 -39 2Q-54 -40 0 -46Z`,n(0,-45,0,43,`#bfff5e`,`#04d598`,`#025453`),E_,6),e(`M0 -29L28 -13 16 19 0 45 -16 19 -28 -13Z`,E_,`#ffe269`,2),t(()=>{e(`M8 -33L36 -27 33 -7 24 -12Z`,E_),e(`M9 -26L30 -24 27 -15Z`,`#ffce23`),e(`M21 -28L26 -18 26 -27Z`,E_),e(`M3 0L24 -8 11 26 11 7Z`,e1,`#016955`,2);for(let t=0;t<3;t++)e(`M`+(39-t*6)+` `+(t*9-2)+`l-9 5 -6 12Z`,`#ffda3d`)}),e(`M0 25L3 37 10 47 0 42 -10 47 -3 37Z`,`#ff243e`)}function o1({cut:e,blend:t,dot:n,flash:r}){n(0,0,45,E_),n(0,0,41,t(0,-42,0,32,`#fff567`,`#ff6615`,`#ff007f`,`#6218ce`));for(let t=0;t<5;t++)e(`M-42 `+(t*7-9)+`h84v`+(1+t*.8)+`h-84Z`,E_);e(`M-47 21L-19 -14 -5 0 2 -4 24 -23 47 21 4 42Z`,`#1c1040`,`#24feff`,2),e(`M-42 19L-19 -12 -22 0 -15 -2 -6 15 24 -21 12 4 28 -5 39 16 25 9 2 28 -18 10Z`,`#f82cb4`),e(`M-26 26L0 26 21 18 1 32Z`,`#00f2ff`),r(-1,-24,10),r(-29,15,7)}var s1=[[function({cut:e,blend:t}){let n=`M-5 46C-49 40 -47 0 -24 -18Q-26 0 -18 1C-24 -17 2 -28 -6 -49C20 -38 12 -16 25 -9Q29 -17 25 -26C61 9 31 45 -5 46Z`;e(n,E_,e1,7),e(n,t(0,-43,0,42,`#ffed4a`,`#ff6210`,`#dc0527`,`#770424`),E_,3.8),e(`M-13 39Q-39 28 -29 1Q-26 16 -15 13C-21 -9 9 -15 3 -34C24 -16 4 0 24 10L32 -1Q37 39 -13 39Z`,`#ffb600`),e(`M-4 39Q-22 35 -20 20L-11 24Q-12 11 7 -6C0 16 27 11 14 32L10 19Q7 40 -4 39`,e1),e(`M-38 -15Q-42 -32 -25 -38Q-33 -32 -38 -15M33 -18L39 -31Q44 -22 33 -18`,`#ff9b00`,E_,1.8)},function({cut:e,blend:t,dot:n}){let r=`M-4 3Q54 -7 118 27C193 61 180 -15 283 8C225 7 186 75 276 42C339 19 349 -9 453 7C382 5 364 47 298 57Q270 66 320 67C391 62 414 29 495 40C421 40 404 93 293 79C238 70 214 52 186 67Q160 88 252 87Q188 117 132 76C82 36 68 99 -4 102Z`;e(`M0 4Q121 14 165 27L350 2 283 32 476 0 369 49 495 36 369 83 427 98 232 82 131 99 83 75 0 97Z`,`#16102b`),e(r,E_,e1,7),e(r,t(49,13,74,89,`#ff4922`,`#ffce1d`,`#ff7100`,`#e91327`),E_,3.4),e(`M0 14Q69 7 132 42C184 65 204 10 244 14Q202 29 213 47C224 67 263 56 312 37Q270 65 244 62Q202 45 158 64Q144 70 181 90Q151 82 120 61Q81 32 0 85Z`,`#ffef62`),e(`M0 23Q63 12 99 38Q71 25 0 65M247 55Q337 27 372 14Q334 42 247 55M288 70Q369 80 440 47Q372 85 288 70`,e1),e(`M277 31Q303 14 327 18Q303 30 277 31M398 28Q433 9 472 16Q430 16 398 28M332 91Q373 82 406 87L377 94Z`,`#ff9b00`,E_,2);for(let e=0;e<18;e++)n(124+e*19,13+e*31%73,e%3+1,`#ffdc3b`)}],[function({cut:e,blend:t,mirror:n}){let r=t(0,-44,0,35,`#efffff`,`#23f4ff`,`#0073fe`,`#4513d5`);n(()=>{e(`M0 47C-2 18 28 15 11 -4Q17 15 3 22C16 -10 -11 -14 4 -44Q5 -28 24 -21Q36 -20 30 -41C57 -18 42 9 29 12Q42 6 46 0Q44 28 0 47Z`,r,E_,4),e(`M2 43Q17 19 26 18Q41 11 42 7Q35 27 2 43M19 -17Q35 2 34 -21Q42 -9 31 5Q23 5 19 -17`,e1)}),e(`M0 16Q-18 -4 0 -32Q16 -5 0 16`,`#c6ffff`,E_,2)},function({cut:e,blend:t,place:n}){let r=`M-4 86C88 6 142 -10 243 37C193 24 151 19 117 41Q99 58 149 52C247 43 291 -32 423 11Q349 0 298 38Q337 19 360 31Q307 31 273 66C296 28 250 78 161 81Q71 77 -4 100Z`;e(r,E_,`#c5ffff`,6),e(r,t(35,83,390,10,`#4812ba`,`#174cff`,`#08dbff`,`#f7ffff`),E_,3),e(`M58 66Q116 7 193 28Q141 12 84 61Q76 89 230 52Q153 85 58 66M200 47Q296 10 346 10Q291 24 257 58Q272 34 200 47`,e1),n(503,99,.5,.78,Math.PI,()=>e(r,`#129bff`,E_,4)),e(`M4 12Q66 22 122 13Q72 19 9 57L53 30Z`,`#64f8ff`,E_,3)}],[function({cut:e,mirror:t,blend:n}){t(()=>{e(`M0 43L7 10Q53 -8 47 -46L15 -24 2 -6Z`,E_,e1,3),e(`M4 5L10 -15 46 -43 41 -27 21 -11 39 -20 31 -10 16 -3 28 -6 11 8 2 36Z`,n(8,25,16,-42,`#e5112d`,`#ff7800`,`#ffec67`),E_,2),e(`M11 -11L43 -39 33 -25Z`,e1),e(`M3 46L12 13 26 5 11 26 19 22Z`,`#ff9624`,E_,2)}),e(`M0 28L-11 -8 -4 -19 -14 -32 9 -26 16 -16 8 -18 4 -6 8 -1Z`,`#ffdf56`,E_,3),e(`M-1 -23L9 -22 4 -19Z`,E_)},function({cut:e,place:t,blend:n}){for(let n=0;n<6;n++)t(10+18*n,32+n*11,1-n*.052,1,0,()=>{e(`M0 0L190 -28 134 -4 49 10Z`,n%2?`#ff4a12`:`#ffda3f`,E_,3)});for(let r=0;r<6;r++)t(208+r*7,87-r*6,1-r*.08,1,0,()=>{e(`M0 0Q94 -65 270 -56L195 -34 200 -41 72 -8Z`,n(0,0,240,-50,`#f31727`,`#ff9315`,`#fff884`),E_,4)})}],[function({cut:e,flash:t}){e(`M-34 33L-46 0 -23 -34 22 -39 44 -11 33 24 6 38Z`,`#48169d`,e1,4),e(`M-21 27L-1 0 -38 3 2 -45 31 -45 7 -14 38 -17 -20 48 -10 21Z`,`#14eeff`,E_,7),e(`M-20 -5L4 -40H20L-4 -9 23 -11 -8 30 4 2Z`,e1),t(-35,-25,11),t(33,26,14)},function({cut:e,flash:t}){e(`M1 10L96 28 146 4 212 42 296 8 332 29 486 5 380 48 474 73 370 67 310 94 216 60 135 93 69 45 2 55Z`,`#5522b4`,E_,6),e(`M9 17L142 37 127 18 242 42 202 18 339 51 312 30 490 10 359 45 392 69 252 42 296 76 174 40 196 61 123 45 32 74 99 44Z`,`#edffff`,`#18caff`,7),e(`M132 40L168 73 149 70 211 98 176 78 184 78 147 41M256 43L304 10 292 31 378 1 303 34 308 17 269 49M370 43L429 75 396 68 463 93 424 73 441 74`,e1);for(let[e,n]of[[147,42],[324,44],[246,51],[403,24]])t(e,n,14)}],[function({cut:e,mirror:t,dot:n,blend:r}){e(`M0 -47Q36 -32 43 6L32 29 0 46 -32 29 -43 6Q-36 -32 0 -47Z`,r(0,-40,0,45,`#094477`,`#24cefa`,e1),E_,5),e(`M-35 3Q0 -9 35 3Q21 44 0 43Q-21 44 -35 3Z`,`#c30d30`,E_,3),t(()=>{e(`M2 -37L33 -16 9 -21Z`,e1),e(`M8 -7L38 -21 31 -7 19 -4Z`,E_),n(25,-11,3.6,`#ff5f16`),n(26,-12,1.5,e1),e(`M-1 1L31 5 24 20 21 8 15 26 10 6 6 17Z M0 39L4 25 9 34 14 27 20 31Z`,e1,E_,1.4)})},function({cut:e,place:t,dot:n,blend:r}){e(`M19 58Q105 -25 231 15Q319 29 475 2L384 29 457 27 284 62 355 76 171 92Z`,r(0,5,0,94,`#1148ae`,`#00caff`,e1),E_,5),e(`M45 51Q149 27 246 39Q174 128 45 51Z`,`#eb1437`,E_,5),e(`M74 51L221 44Q163 106 74 51`,E_);for(let n=0;n<10;n++){let r=Math.sin(n*Math.PI/10);t(66+16*n,48-9*r-5*n/10,1,.32+.7*r,0,()=>e(`M0 0L15 -1 8 25Z`,e1,E_,1.4)),t(69+15*n,56+22*r-7*n/10,1,.23+.55*r,0,()=>e(`M0 0L15 -2 6 -19Z`,e1,E_,1.2))}e(`M97 29L198 10 169 28Z`,E_),n(161,22,7,`#ff3a09`),n(163,20,3,e1);for(let n=0;n<4;n++)t(254+n*21,20,1,1-n*.09,0,()=>e(`M0 0Q34 22 2 61Q11 26 0 0`,E_,e1,2))}],[n1,function(e){let{cut:t,place:n}=e;t(`M-1 91Q102 70 180 36L133 7 190 32 250 29 321 43 281 11 331 39 396 36 476 8 413 42 363 48 414 81 345 50 218 39 154 65 94 77 52 100Z`,`#27132d`,`#ffafcc`,2);for(let[t,r,i]of[[54,67,34],[99,58,17],[148,38,26],[197,36,35],[256,37,15],[294,29,27],[335,50,43],[384,68,20],[418,27,31],[455,24,13]])n(t,r,i/50,i/50,t,()=>n1(e,i<28));for(let e=0;e<32;e++)n(20+e*73%460,7+e*43%85,1,1,e*.25,()=>t(`M-6 0Q0 -7 7 0Q0 4 -6 0`,`#ffc5db`,`#a81245`,.8))}],[r1,function(e){let{cut:t,dot:n,place:r}=e;n(312,42,37,`#ff572c`);for(let e=0;e<5;e++)r(0,e*9,1,1,0,()=>t(`M5 44Q97 -18 171 19T319 25Q371 15 478 5Q340 27 305 49T149 34T5 44Z`,[`#071f51`,`#005acb`,`#11bde5`,e1,`#07294a`][e]));for(let[t,n,i]of[[92,45,.74],[190,52,.97],[363,48,.88],[429,29,.47]])r(t,n,i,i,-.08,()=>r1(e))}],[i1,function(e){let{cut:t,dot:n,place:r}=e;t(`M10 33L131 9 213 27 395 4 476 16 338 45 177 61 88 38Z`,`#affd00`,E_,4);for(let e=0;e<41;e++){let i=45+73*e%397;r(i,12+e*31%47,1,(8+e*13%31)/36,0,()=>{t(`M-9 0Q-3 2 -3 30L3 30Q2 3 10 0`,`#acff09`),n(0,30,3.2,`#acff09`)}),n(i+5,11+e*53%78,e%4+1,E_)}r(304,47,1,1,.1,()=>i1(e))}],[a1,function(e){let{cut:t,place:n}=e,r=`M10 66Q115 -9 217 41T384 39Q423 18 492 17Q427 22 371 64Q303 101 198 61T10 66Z`;t(r,E_,`#ffd952`,7),t(r,`#069775`,E_,4);for(let e=0;e<22;e++){let r=e/22;n(65+330*r,48-20*Math.cos((r-.12)*Math.PI*1.9),1,1,.45*Math.sin((r-.12)*Math.PI*1.9),()=>t(`M-7 0L0 -9 7 0 0 8Z`,`#063c46`,`#9eff8c`,1.6))}n(179,47,.94,.94,-.21,()=>a1(e))}],[o1,function(e){let{cut:t,place:n,flash:r}=e;for(let e=0;e<5;e++)n(0,18+e*14,1,1,0,()=>t(`M15 17L161 -7 212 8 347 -10 489 -14 339 1 210 22 161 8Z`,[`#ffea57`,`#ff751e`,`#ff1883`,`#9124ff`,`#0fe6ff`][e],E_,2));n(306,48,1,1,0,()=>o1(e));for(let e=0;e<13;e++)r(36+e*53%425,10+e*29%80,3+e%6)}]],c1=e=>!!s1[e-11];function l1(e,t){let n=t1(e.getContext(`2d`));n.place(e.width/2,e.height/2,e.width/108,e.height/108,0,()=>s1[t-11][0](n))}var u1=[[-1.77,.82,.16,1.03],[-1.64,.96,.29,1.25],[-1.79,.72,.43,1.01],[-1.28,1.18,.99,.74],[-1.48,.68,.3,.84],[-1.39,1.22,.39,.98],[-1.84,.98,.07,1.51],[-1.56,.62,.25,1.02]];function d1(e,t,n){let[r,i]=s1[t-11],[a,o,s,c]=u1[n];e.width=1536,e.height=1024;let l=e.getContext(`2d`),u=t1(l);u.place(18,700,3,3,0,()=>{l.beginPath(),l.rect(-3,-4,506,108),l.clip(),i(u)}),u.place(768,320,3,3,0,()=>{for(let e of[1,-1])l.save(),l.translate(-250,-e*100),l.scale(1,e*.47),l.beginPath(),l.rect(0,0,500,100),l.clip(),i(u),l.restore();n!==5&&u.place(a*100,0,n===3?.4:Math.min(c,o*1.2),o,Math.PI/2,()=>r(u));let e=[1.76,1.8,1.75,1.79,1.69,1.52,1.66,1.56][n];if(n===0)for(let e of[-1,1])u.place(183,e*41,.31,.63,-Math.PI/2,()=>r(u));else u.place(e*100,0,.67,.56,-Math.PI/2,()=>r(u));u.place(s*100,0,c,c,-Math.PI/2,()=>r(u))})}var f1=2107699,p1=725273,m1=5332587,h1=0xb7c4c9,g1=0xb48250;function _1(e,t,n,{box:r,piece:i,bake:a,cylinder:o}){let{fit:s}=e.userData,[,,,,,c,l,u]=lg[t],d=new Er,f=new Er;d.name=`roof-`+n;let p=new U(s.coat).lerp(new U(4741221),.25),m=n===`avenger`?.321:.256;d.scale.setScalar(c),d.position.set(0,l+m*c,u),e.add(d);let h=(e,t,n,r,a,o,s=24)=>{let c=[[r*.711,-a*.35],[r*.731,-a*.5],[r*.94,-a*.5],[r,-a*.29],[r,a*.42],[r*.95,a*.5],[r*.74,a*.5],[r*.711,-a*.35]];i(new fi(c.map(([e,t])=>new Tr(e,t)),s).rotateX(Math.PI/2),e,t,n,o)},g=(e,t,n,r,a,o)=>i(new mi(r,r,a,20,1,!0).rotateX(Math.PI/2),e,t,n,o),_=(e,t,n,r,a,o,s,c)=>i(ad(r,a,o),e,t,n,s,!1,c),v=(e,t,n)=>i(new mi(.018,.018,.015,6).rotateZ(Math.PI*.5),e,t,n,h1),y=[];t===3&&_(0,-m-.063,0,.829,.179,.762,f1);let b=(e,t,n)=>y.push([e*c,d.position.y+t*c,u+n*c]),x=n===`swarm`?.785:n===`prism`?.68:.59;for(let e of[-1,1]){let t=e*x*.76;r(t,-m-.022,.046,.207,.151,.851,p1),r(t,-m+.04,.046,.216,.067,.872,m1);for(let n of[-.24,.32])r(t,-m+.085,n,.165,.077,.133,f1),v(t+e*.085,-m+.074,n);for(let e of[-.31,.368])r(0,-m+.101,e,x*2,.061,.117,f1);let n=new oa([new V(t,-m,.124),new V(e*x,-m+.105,.305),new V(e*x,-m+.155,.564),new V(e*x*.6,-.061,.497)]);i(new wa(n,12,.021,7),0,0,0,p1),i(new wa(n,12,.012,6),0,.029,0,g1)}if(n===`avenger`){o(0,0,.136,.243,.765,f1);for(let e of[-.223,.023,.462])h(0,0,e,.259,.06,m1);for(let e of[-1,1]){let t=.339*e;_(t,-.021,.118,.244,.362,.773,p),_(t,-.018,.506,.201,.267,.049,p1,`grille`),_(t+e*.121,-.018,.128,.027,.238,.522,f1,`armor`);for(let e=-2;e<=2;e++)r(t,e*.041,.534,.172,.013,.022,m1),r(t,.163,.26+e*.073,.211,.032,.032,f1);for(let n of[-.195,.43])v(t+e*.124,-.015,n);r(t,-.165,.532,.126,.024,.02,g1)}o(0,0,.54,.189,.063,m1),o(0,0,.582,.161,.029,p1),o(0,0,.606,.112,.022,g1),o(0,0,.624,.094,.026,f1),o(0,0,.642,.056,.014,0xff551c,!0),_(0,.241,.124,.221,.048,.391,f1,`warning`),a(d),d.add(f);for(let e=0;e<7;e++){let t=e*Math.PI*2/7,n=.142*Math.cos(t),r=.142*Math.sin(t);g(n,r,-.782,.047,1.119,m1),o(n,r,-1.271,.044,.009,p1),h(n,r,-1.35,.054,.079,h1,16),h(n,r,-1.304,.051,.033,g1,16)}for(let e of[-1.171,-.694,-.305]){o(0,0,e,.204,.067,f1),h(0,0,e,.214,.031,m1);for(let t=0;t<7;t++){let n=t*Math.PI*2/7;o(.144*Math.cos(n),.144*Math.sin(n),e-.036,.058,.025,m1)}}o(0,0,-1.25,.058,.115,p1),b(0,0,-1.389),a(f)}else{let e=n===`swarm`,t=e?[-.581,-.198,.198,.581]:[-.436,.436];for(let n of t){let t=Math.sign(n),a=e?.356:.461,s=e?0xff591c:5367039;_(n,0,.025,a,.336,1.09,f1),_(n,.126,.026,a+.013,.112,1.029,p),_(n,.182,.193,a*.75,.014,.257,m1,`warning`);for(let e of[-.39,.419])r(n,.016,e,a+.024,.362,.061,m1),v(n+t*(a/2+.014),.047,e);_(n+t*a*.5,-.013,.023,.018,.18,.661,p1,`grille`);for(let e=-2;e<=2;e++)i(ad(.029,.157,.024).rotateX(-.31),n+t*(a*.5+.016),-.012,e*.085,m1);if(o(n,0,.602,.154,.093,m1),o(n,0,.659,.124,.031,p1),o(n,0,.683,.102,.027,s,!0),o(n,0,.706,.082,.031,f1),o(n,0,.729,.046,.029,s,!0),e)h(n,0,-.544,.164,.083,m1),h(n,0,-.619,.158,.096,f1),o(n,0,-.581,.139,.043,p1),o(n,0,-.611,.082,.011,s,!0),i(new wr(.071,16,8),n,0,-.617,g1),b(n,0,-.689);else{o(n,0,-.763,.112,.547,p1);for(let e=0;e<5;e++)o(n,0,-.562-e*.099,.129,.027,s,!0),h(n,0,-.602-e*.099,.14,.04,m1);for(let e of[-1,1])r(n+e*.143,0,-.758,.051,.132,.589,f1),r(n+e*.146,.058,-.769,.022,.019,.523,h1);h(n,0,-1.051,.135,.067,h1),o(n,0,-1.043,.093,.016,s,!0),o(n,0,-1.055,.052,.019,0xf4ffff,!0),b(n,0,-1.085)}}a(d)}e.userData.roofTips=y,e.userData.accessories=(e,t)=>{d.visible=!e.dead,e.special?.active&&(f.rotation.z+=t*31)}}var v1=[[.62,.78,.82,2.38],[.88,1.1,.79,2.39],[.58,.81,.8,2.44],[.49,.73,.52,2.3],[.63,.86,.57,2.23],[.71,.97,.65,2.34],[1.29,1.98,.89,2.57],[.61,.88,.78,2.1]],y1=`
    // Read both charts with continuous derivatives. Switching UVs at
    // the shoulder before sampling would bleed distant mips across it.
    float sideV=(printFit.x-panel.y)/printFit.y;
    vec2 flank=vec2(768.+750.*zed/printFit.w,850.+300.*clamp(sideV,-.54,.54));
    vec2 top=vec2(768.+300.*zed,320.-300.*panel.x);
    vec4 flankInk=texture2D(vinylMap,flank/vec2(1536.,1024.));
    vec4 roofInk=texture2D(vinylMap,clamp(top,vec2(1.),vec2(1535.,640.))/vec2(1536.,1024.));
    float wrap=smoothstep(printFit.z-.06,printFit.z+.04,lateral);
    float door=wrap*(1.-smoothstep(.45,.54,abs(sideV)));
    vec3 deckColor=mix(diffuseColor.rgb,roofInk.rgb,roofInk.a);
    vec3 doorColor=mix(diffuseColor.rgb,flankInk.rgb,flankInk.a);
    diffuseColor.rgb=mix(deckColor,doorColor,door);
    // Fold a smaller copy of the side art around the two bumper
    // corners. Use the undeformed surface to keep paint on loose parts.
    vec3 area=abs(cross(dFdx(panel),dFdy(panel)));
    float rear=smoothstep(1.42,1.84,zed)*smoothstep(.27,.51,lateral);
    rear*=smoothstep(.34,.85,area.z/max(.000000001,length(area)));
    vec2 tail=vec2(18.+1500.*clamp((1.11-lateral)/.86,0.,1.),850.+300.*clamp(sideV*1.34+.08,-.54,.54));
    vec4 tailInk=texture2D(vinylMap,tail/vec2(1536.,1024.));
    diffuseColor.rgb=mix(diffuseColor.rgb,tailInk.rgb,rear*tailInk.a);
`,b1=`
    if(graphic>0){
     float m=0.,x=panel.x;
     vec2 uv=vec2(zed,lateral>.78?panel.y:x);
     if(graphic==1)m=step(.5,fract((floor(uv.x*5.)+floor(uv.y*5.))*.5))*step(.44,band)*step(band,1.2);
     if(graphic==2)m=smoothstep(.115,.125,lateral)*(1.-smoothstep(.34,.35,lateral));
     if(graphic==3)m=step(band,.83+.14*sin(zed*5.+x)+.075*cos(zed*13.))*step(.4,band);
     if(graphic==4)m=step(.91,max(fract(uv.x*4.),fract(uv.y*4.)));
     if(graphic==5)m=step(.48,fract((zed+band*.84)*3.))*step(abs(zed-.28+band*.6),.66);
     if(graphic==6){vec2 q=uv*6.;q.x+=mod(floor(q.y),2.)*.5;m=step(.35,length(fract(q)-.5))*step(zed,.52);}
     if(graphic==7){vec2 q=vec2(mod(uv.x+.48,.96)-.48,uv.y-.82);m=step(length(q),.22+.095*cos(5.*atan(q.y,q.x))); }
     if(graphic==8)m=step(.77,fract(4.*uv.y+sin(uv.x*3.)));
     if(graphic==9)m=step(.68,fract(zed*1.85+lateral*.75+.18*sin(band*6.+zed*5.)));
     if(graphic==10)m=step(abs(zed+.98),.3)+step(abs(zed-1.3),.14);
     vec3 ink=dot(diffuseColor.rgb,vec3(.21,.71,.08))>.37?vec3(.009,.015,.024):vec3(.99,.86,.61);
     diffuseColor.rgb=mix(diffuseColor.rgb,ink,m*.92);
    }
`;function x1(e,t,n,r=0){let i=t>=8?ae(t):null,a=i?.mode||0;e.metalness=a===3?.94:a===5?.69:a===4?.38:e.metalness,e.roughness=a===3?.133:a===1?.18:a===4?.275:e.roughness,a>=4&&(e.iridescence=a===5?.87:.33,e.iridescenceIOR=1.55);let o=e.onBeforeCompile,s=e.customProgramCacheKey(),c=Sn[n.decal]?.level||0,l;if(c1(c)){let t=document.createElement(`canvas`);d1(t,c,r),l=new yi(t),l.colorSpace=sr,l.anisotropy=4,l.flipY=!1,e.addEventListener(`dispose`,()=>l.dispose())}e.customProgramCacheKey=()=>s+(l?`-vinyl`:`-livery`),e.onBeforeCompile=(e,t)=>{o(e,t),e.uniforms.paintMode={value:a},e.uniforms.tailHue={value:new U(i?.end||0xffffff)},e.uniforms.graphic={value:c},l&&(e.uniforms.vinylMap={value:l},e.uniforms.printFit={value:new Si(...v1[r])},e.fragmentShader=`uniform sampler2D vinylMap; uniform vec4 printFit;
`+e.fragmentShader),e.fragmentShader=`uniform int paintMode,graphic; uniform vec3 tailHue;
`+e.fragmentShader.replace(`// Keep the automotive`,`
    float lateral=abs(panel.x);
    float zed=panel.z,band=panel.y+.09*zed;
    float facing=1.-abs(dot(normalize(vViewPosition),normalize(vNormal)));
    if(paintMode==2)diffuseColor.rgb=mix(diffuseColor.rgb,tailHue,smoothstep(-1.82,1.72,zed)*.96);
    if(paintMode==3)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.91,1.),.38);
    if(paintMode>=4)diffuseColor.rgb=mix(diffuseColor.rgb,tailHue,pow(facing,paintMode==4?2.6:1.25)*.95);
    ${l?y1:b1}
    // Keep the automotive`)}}function S1(e,t,n,r,{box:i,cylinder:a,piece:o,bake:s,detailed:c}){let{wheels:l,shell:u,fit:d}=e.userData,f=r(`spring`),p=r(`engine`),m=r(`armor`),h=r(`turbo`),g=1120288,_=0x9daab6,v=5070184;if(f){let t=[],r=[],a=[0,0xffbb0c,0xfa3432,1498879][f];e.userData.damping=1-f*.11;let p=new V(0,1,0),m=new V;for(let u of l){let{x:l,y:p,z:m}=u.position,h=Math.sign(l),y=n===6&&m>0&&m<1,b=h*(d?Math.max(d.side+.007,Math.abs(l)+.026):Math.max(Math.abs(l)+.115,[1.083,1.11,1.09,.94,.93,.93,1.04,1.09][n])),x=y?-1:-Math.sign(m),S=n===6&&m>1?.58:p+(d?.035:.1),C=new V(b,p*.64,m+x*S),w=new V(b-.076*h,d?Math.min(d.sill+.136,p*1.8+.086):p*1.8+.086,m+x*(S+.17)),T=w.distanceTo(C);r.push({edge:b,side:h,head:w});let E=new Er;E.name=`coilover`,d&&c&&(E.scale.x=E.scale.z=.625),i(-.16*h,.032,0,.39,.072,.11,v),i(-.32*h,.036,-x*.115,.082,.075,.32,g);let D=(e,t,n,r)=>o(new mi(e,e,t,12),0,n,0,r);D(.041,T*.92,T*.5,_),D(.058,T*.4,T*.24,v);for(let e of[.055,.22,.83,.95])D(.083,.036,T*e,e===.22?a:g);let O=5+f,k=[];for(let e=0;e<=O*10;e++){let t=e*Math.PI/5;k.push(new V(.068*Math.cos(t),T*(.24+.57*e/(O*10)),.068*Math.sin(t)))}o(new wa(new oa(k),O*10,.014+f*.001,5,!1),0,0,0,a),s(E),e.add(E),t.push({unit:E,wheel:u,head:w,foot:C,length:T,y:p})}for(let{edge:e,side:t,head:n}of r)i(e-t*.245,n.y,n.z,.57,.1,.17,g),i(e,n.y,n.z,.055,.074,.095,_);e.userData.updateSprings=e=>{for(let{unit:n,wheel:r,head:i,foot:a,length:o,y:s}of t)n.visible=!e&&r.visible,n.position.copy(a),n.position.y+=r.position.y-s,m.copy(i).applyQuaternion(u.quaternion).add(u.position).sub(n.position),n.scale.y=m.length()/o,n.quaternion.setFromUnitVectors(p,m.normalize())},e.userData.updateSprings(!1)}if(p){let t=e.userData.fit?.hood??[.972,1.29,.737,.559,.83,1.265,2.709,1.02][n],r=n===3?.35:.45+p*.087,s=.07+p*.047,l=[0,_,0xe78f20,0xda2825,3573231][p];if(i(0,t-.043,-1.6,r+.055,.18,.62,g),i(0,t+s*.5,-1.58,r,s,.51,v),c){let e=ad(r+.052,.049,.583),n=e.attributes.position;for(let e=0;e<n.count;e++){let t=n.getZ(e)+.292;n.setX(e,n.getX(e)*(1-.25*t)),n.setY(e,n.getY(e)-.059*t)}e.computeVertexNormals(),o(e,0,t+s+.015,-1.59,l),o(new ta(r-.03,s*.73,.024),0,t+s*.55,-1.842,3489608,!1,`grille`),i(0,t+.013,-1.852,r+.006,.027,.069,g)}else i(0,t+s,-1.58,r+.035,.04,.55,l),i(0,t+s*.55,-1.842,r-.03,s*.73,.025,263947);for(let e=0;e<p+1;e++)i(0,t+s+(c?.024+e*.005:.026),-1.385-e*.09,r*.82,.026,.038,g);for(let e of[-1,1])if(i(e*r*.46,t+s*.51,-1.856,.022,s,.032,_),p>=3){let n=e*r*.237;a(n,t+s*.53,-1.861,r*.115,.077,_),a(n,t+s*.53,-1.902,r*.089,.014,g)}}for(let s of[-1,1]){if(m){let r=s*(e.userData.fit?.side??[1,1.034,1,.755,.731,.811,.884,.981][n]),a=d?.sill??[.6,.765,.546,.464,.52,.611,.714,.62][n],l=n===6?1.16:Math.min(1.48,2*(t.axle-t.rim-.38)),u=n===6?-.54:0,f=[0,0xabbac2,5531253,2698808][m];i(r-s*.12,a,u,.35,.3,l,g);for(let e=0;e<m;e++){let t=u-l/2+(e+.5)*l/m;if(c?o(ad(.083,.28+.04*m,l/m-.027),r+s*.066,a,t,f,!1,e===Math.floor(m/2)?`armor`:void 0):i(r+s*.066,a,t,.083,.28+.04*m,l/m-.027,f),i(r+s*.11,a-.075,t,.018,.029,l/m-.077,0xf89521),c){for(let e of[-1,1]){let n=t+e*(.5*l/m-.061);o(new mi(.031,.031,.012,8).rotateZ(Math.PI/2),r+s*.111,a+.108,n,1054235),o(new mi(.021,.021,.018,6).rotateZ(Math.PI/2),r+s*.115,a+.108,n,0x9eaaad)}let n=l/m-.099;i(r+s*.109,a-.028,t,.012,.016,n,1053205),i(r+s*.111,a-.02,t,.012,.005,n,6450812),e!==Math.floor(m/2)&&o(new ta(.013,.069,n),r+s*.109,a+.038,t,4805727,!1,`grille`)}else for(let e of[-1,1])i(r+s*.114,a+.09,t+e*(l/m*.5-.058),.026,.037,.037,_)}}if(h){let[n,i]=t.exhaust,l=s*n,u=Math.min(n*.94,.119+.016*h),f=d?d.exhaustZ-.144:2.19,p=d?Math.max(d.exhaustZ+.142+.033*h,r(`bumper`)?d.tail+.269:0):2.5+.055*h;e.userData.bore=u,e.userData.nozzle=p+.012;let m=[0,0xff8816,2998015,9394431][h];if(c){o(Th(u),l,i,p,null);let e=p-.148-f;a(l,i,f+e/2,u*.97,e,g),a(l,i,p-.128,u*.84,.014,m,!0),a(l,i,p-.115,u*.61,.021,592655);continue}a(l,i,(f+p)/2,u,p-f,g);for(let e=0;e<=h;e++)a(l,i,p-.084-e*.055,u*1.06,.025,e%2?v:_);a(l,i,p-.026,u*1.08,.052,_),a(l,i,p+.002,u*.89,.008,m,!0),a(l,i,p+.009,u*.69,.006,263952)}}}function C1(e,t,n,r,i=!0,a=null){let{shell:o,wheels:s,fit:c}=e.userData,l=e=>Sn[n[e]]?.level||0,u,d,f=new Map,p=1252646,m=6846080,h=0xff6617,g=(e,t,n,r,a,o,s,c=0)=>_((i&&Math.min(r,a,o)>.04?ad(r,a,o):new ta(r,a,o)).rotateZ(c),e,t,n,s);function _(e,t,n,r,a,o=!1,s){if(i&&!o&&ud(e,s),e.translate(t,n,r),a!==null){let t=new U(a),n=new Float32Array(e.attributes.position.count*3);for(let e=0;e<n.length;e+=3)t.toArray(n,e);e.setAttribute(`color`,new gi(n,3))}f.has(o)||f.set(o,[]),f.get(o).push(e)}let v=(e,t,n,r,a,o,s=!1)=>_(new mi(r,r,a,i?r<.039?6:r<.125?12:20:r<.125?7:10).rotateX(Math.PI/2),e,t,n,o,s);function y(e){for(let[t,r]of f){let o=new W(w_(r),t?d??=i?od():new _a({vertexColors:!0}):i?u??=a?b_(sd(ld(me(n))),a):sd(ld(me(n))):new Ti({vertexColors:!0,metalness:.61,roughness:.34}));o.name=t?`equipment-lights`:`equipment`,o.castShadow=!t,o.receiveShadow=!0,e.add(o),r.forEach(e=>e.dispose())}f.clear()}function b(e,t,n,r,i){for(let a=0;a<i;a++){let o=a*2*Math.PI/i;v(e+r*Math.cos(o),t+r*Math.sin(o),n,.015,.016,0xb8c3c7)}}if(c&&i){let a={box:g,cylinder:v,piece:_,bake:y,detailed:i};S1(e,t,r,e=>e===`spring`?l(e):0,a),ug(e,t,r,l,a),n.special&&_1(e,r,n.special,a);return}S1(e,t,r,l,{box:g,cylinder:v,piece:_,bake:y,detailed:i});let x=l(`bumper`),S=l(`wing`),C=l(`neon`);if(x)for(let e of[-1,1]){let t=c?e<0?c.nose-.062:c.tail+.062:e*2.38,n=f.get(!1)?.length??0;g(0,.44,t,2.12,.12+.012*x,.18,p),g(0,.49,t+e*.096,1.95,.034,.018,x%2?h:m);for(let n of[-1,1]){g(n*.78,.44,t-e*.28,.11,.135,.59,p),g(n*.74,.55,t,.106,.28+.032*x,.17,m,n*.032*x);for(let r=0;r<x;r++)g(n*(.12+.075*r),.42,t+e*.098,.033,.145,.02,h,.38)}if(i){for(let n of[-1,1]){_(new ta(.21,.081,.015),n*.606,.421,t+e*.093,5661033,!1,`grille`),g(n*.606,.369,t+e*.095,.23,.013,.028,9673628),g(n*.929,.44,t,.22,.17,.21,4215651,n*.088);for(let r of[.895,.968])v(r*n,.44,t+e*.108,.019,.018,0xbccace)}if(e>0)for(let e of[-.56,-.31,0,.31,.56])_(new ta(.027,.119,.44).rotateX(-.18),e,.325,t-.07,2304051)}if(x>=4&&g(0,.74,t,1.68,.063,.097,m),c)for(let e of f.get(!1).slice(n))e.scale(Math.max(.79,c.side),1,1),e.translate(0,c.bumperY-.44,0)}if(S){let n=e.userData.parts.wing,a=n&&[0,1,2,3,7].includes(r),s=c?c.deck+.23+S*.059:Math.max(t.height*.8+.24+S*.058,a?n.position.y+.04:0),l=c?.wingZ??(a?n.position.z:1.76),u=1.9+S*.09;if(!i&&a)n.scale.x=u/2;else{if(a){y(o);for(let e of n.children)e.geometry?.dispose();n.clear(),n.position.set(0,s,l),n.scale.setScalar(1)}for(let e of[-1,1]){let t=c?s-c.deck+.105:r===7?.29:s*.51;_(ad(.058,t,.164).rotateX(.18),e*.614,s-.47*t,l-.052,p),_(ad(.042,t*.77,.069).rotateX(-.27),e*.615,s-.44*t,l+.04,m),i?eg(e*.614,s,l,{piece:_,box:g}):g(e*.614,s-.056,l,.126,.05,.271,6582137);let n=e*(u*.5-.012),a=ad(.047,.193+.019*S,.483),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getY(e),n=o.getZ(e);o.setY(e,t+n*.24),o.setZ(e,n+.37*t)}a.computeVertexNormals(),_(a,n,s+.036,l+.026,2436149);for(let t=-1;t<=1;t++)_(new ta(.007,.129,.046).rotateX(.56),n+e*.024,s+.036+t*.018,l+.026+t*.078,t===1?0xe1d8c0:h);for(let t of[-1,1]){let r=t*.176;_(new mi(.017,.017,.014,6).rotateZ(Math.PI/2),n+e*.024,s+.039+.23*r,l+.025+r,0xb7bdc1)}}if(_(cd(u,.415,.062,.063),0,s,l,1580841,!1,`wing`),S>3&&_(cd(u,.17,.03,.078),0,s+.076,l+.138,3621708),a){y(n);for(let e of n.children)e.geometry.translate(0,-s,-l)}}}if(l(`tire`))for(let e of s)e.scale.x*=1+.035*l(`tire`);if(C){let t=[0,5295871,0xff770a,9587455,8716032,0xff1154,65470][C];for(let e of[-1,1])_(new ta(.053,.045,2.75),e*(c?c.side-.012:.946),c?Math.max(.128,c.sill-.286):.245,0,t,!0);let n=new W(new cr(4.3,6.8),new tr({transparent:!0,depthWrite:!1,blending:2,uniforms:{ink:{value:new U(t)}},vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform vec3 ink;void main(){vec2 d=abs(v-.5)*2.;gl_FragColor=vec4(ink,.72*(1.-smoothstep(.3,.99,length(d*vec2(1.,.98)))));}`}));n.rotation.x=-Math.PI/2,n.position.y=.077,e.add(n)}if(y(o),!n.special)return;let w=n.special,T=new Er,E=new Er,D=t.height+.32;if(T.scale.x=c?1:1/t.breadth,e.add(T),c){let e=c.roof-.065,t=D-.232;if(t>e)for(let n of[-1,1]){g(n*.455,e,.01,.218,.143,.908,p);for(let r of[-.31,.31])g(n*.455,(t+e)*.5,r,.108,t-e,.128,m),g(n*.455,e+.061,r,.169,.067,.188,h)}}i&&Eh(D,w,{box:g,piece:_,cylinder:v}),g(0,D-.23,0,1.53,.105,1.02,p);for(let e of[-1,1])g(e*.495,D-.395,0,.14,.39,.8,m),i||g(e*.665,D-.17,0,.076,.054,1.01,h);if(w===`avenger`){v(0,D,.25,.28,1.05,p);for(let e of[-.23,.04,.53,.78])v(0,D,e,.29,.051,m);if(v(0,D,.823,.215,.05,h),v(0,D,.86,.133,.05,p),i){v(0,D,.888,.112,.018,m),v(0,D,.901,.087,.015,527630),v(0,D,.911,.044,.015,0xa3acb2),b(0,D,.851,.177,10);for(let e of[-1,1]){g(.39*e,D,.67,.239,.369,.057,p);for(let t=-2;t<=2;t++)g(.39*e,D+t*.052,.704,.194,.019,.025,9147802);_(new ta(.234,.034,.207),.39*e,D+.238,.319,4413028,!1,`warning`),v(.39*e,D-.139,.705,.023,.02,h,!0)}}for(let e of[-1,1]){g(.39*e,D,.3,.29,.42,.71,m);for(let t=0;t<6;t++)g(.39*e,D,.06+t*.09,.303,.438,.031,p)}y(T),E.position.y=D,T.add(E);for(let e=0;e<7;e++){let t=e*Math.PI*2/7,n=Math.cos(t)*.162,r=Math.sin(t)*.162;v(n,r,-.93,.052,1.38,5529967),v(n,r,-1.621,.039,.006,132104),i&&(v(n,r,-1.593,.059,.039,9799542),v(n,r,-1.572,.061,.015,3159876))}for(let e of[-1.48,-.94,-.45])v(0,0,e,.224,.09,p),i&&_(new mi(.226,.226,.021,20,1,!0).rotateX(Math.PI/2),0,0,e-.024,0xb28b64);y(E)}else for(let[e,n,r]of L(t.height,w)){let t=w===`swarm`,a=t?.17:.19;g(e,n,-.018,a*2.05,.39,1.37,p);for(let t=0;t<5;t++)g(e,n,.61-t*.195,a*2.11,.408,.045,m);if(v(e,n,.69,a,.065,m),v(e,n,.735,a*.74,.04,t?0xf16012:2667737,!0),i){b(e,n,.729,a*.869,8),v(e,n,.758,a*.6,.021,p),v(e,n,.774,a*.42,.022,t?8008213:2118501),v(e,n,.791,a*.27,.018,t?0xffab45:9568255,!0);for(let t of[-1,1]){g(e+t*a*.75,n+.202,-.029,.029,.043,1.17,9083810);for(let r=0;r<5;r++)g(e+t*a*1.043,n-.035,-.535+r*.076,.023,.16,.036,5990512,0)}g(e,n+.205,-.021,a*.93,.034,1.18,3489611),_(new ta(a*1.21,.015,.124),e,n+.229,.31,4344923,!1,`warning`),g(e,n+.225,-.27,.036,.012,.42,t?h:2740952),v(e,n,r-.007,a*.41,.023,1317923),v(e,n,r-.02,a*.235,.01,t?0xc73a1c:0xd4ffff,!0)}if(v(e,n,-.72,a,.14,m),v(e,n,-.8,a*.87,.08,p),v(e,n,r+.04,a*.55,.08,t?0xff4a23:8388607,!0),!t){v(e,n,-.985,.112,.47,m);for(let t=0;t<4;t++){let r=-.86-t*.099;v(e,n,r,.14,i?.018:.043,3589887,!0),i&&v(e,n,r+.028,.146,.032,3622485)}}}if(y(T),!i){let n=new Er;if(n.scale.copy(T.scale),n.visible=!1,e.add(n),g(0,D-.24,0,1.48,.15,.97,p),w===`avenger`)g(0,D,.22,.95,.48,1.09,m),v(0,D,-.92,.207,1.39,p);else for(let[e,n,r]of L(t.height,w))g(e,n,0,.34,.39,1.36,p),v(e,n,r*.5,.125,-r,m);y(n),e.userData.rackDetail=(e,t)=>{let r=e>(n.visible?78:94);T.visible=!t&&!r,n.visible=!t&&r}}e.userData.accessories=(e,t)=>{T.visible=!e.dead,e.special?.active&&(E.rotation.z+=t*31)}}function w1(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new yi(r);return i.colorSpace=sr,i.anisotropy=4,i}var T1=Math.PI/2,E1=7567746,e0=1185051,t0=395280,n0=0xc2c7cb;function r0(e,t=0,n=t,r=null,i={},a=null){let{fine:o}=y,s=new Er,c=new Er,l={},u=[];s.add(c);let d=n<8?_t[n]:new U(ae(n).base).getHex(),f=t===0?0xff5309:0xffb819,p=[1,2,4,5].includes(n)?e0:0xffecd2,m={paint:new ea({clearcoat:.96,clearcoatRoughness:.083,map:r,metalness:e===6?.32:.48,roughness:e===6?.354:.248,vertexColors:!0,side:2}),trim:new Ti({metalness:.56,roughness:.369,vertexColors:!0,side:2}),glass:new Ti({metalness:.63,roughness:.058,vertexColors:!0,side:2}),tire:new Ti({metalness:.07,roughness:.88,vertexColors:!0}),light:new _a({vertexColors:!0})},h={value:0};a&&!t&&(m.weapon=b_(m.trim.clone(),a.probe,h));let g={};function _(e,t,n,r,i,a=0,o=0,s=0,c=`trim`){let l=e.index?e.toNonIndexed():e;if(l.rotateX(a),l.rotateY(o),l.rotateZ(s),l.translate(n,r,i),t!=null||!l.attributes.color){let e=new Float32Array(l.attributes.position.count*3),n=new U(t);for(let t=0;t<e.length;t+=3)n.toArray(e,t);l.setAttribute(`color`,new gi(e,3))}if(c===`paint`){let e=l.attributes.position,t=[];for(let n=0;n<e.count;n++)t.push((e.getX(n)+e.getZ(n)*.62)*.26+.5,(e.getY(n)+e.getZ(n)*.19)*.55);l.setAttribute(`uv`,new H(t,2))}else l.deleteAttribute(`uv`);(g[c]??=[]).push(l)}function v(e,n,r,i,a,s,c,l=0,u=`trim`,d=0,f=0,p=0){_(l?new C_(a,s,c,u===`paint`&&!t?o?5:3:o&&!t?2:1,l):new ta(a,s,c),e,n,r,i,d,f,p,u)}function b(e,n,r,i,a,s,c=`x`,l=`trim`,u=24){_(new mi(a,a,s,o?u<10?u:Math.ceil(u*(t?1:a>.12?2.4:1.4)):t?Math.min(14,u):u),e,n,r,i,c===`z`?T1:0,0,c===`x`?T1:0,l)}function x(e,t,n=`paint`){if(n===`glass`&&e.length===4){_(vu(e),t,0,0,0,0,0,0,n);for(let t=0;t<4;t++)C(e[t],e[(t+1)%4],.019,1053724);return}let r=new da,i=[];for(let t=1;t<e.length-1;t++)i.push(...e[0],...e[t],...e[t+1]);r.setAttribute(`position`,new H(i,3)),r.computeVertexNormals(),_(r,t,0,0,0,0,0,0,n)}function S(e,n=0,r=0,i=0){for(let[a,o]of Object.entries(g)){let s=w_(o);a!==`tire`&&s.setAttribute(`skin`,s.attributes.position.clone()),s.translate(-n,-r,-i);let c=new W(s,m[a]);c.castShadow=a!==`light`&&(!t||a!==`trim`),c.receiveShadow=!0,e.add(c)}return e.position.set(n,r,i),g={},e}function C(e,n,r,i){let a=new V(...e),s=new V(...n).sub(a),c=a.clone().addScaledVector(s,.5),l=new mi(r,r,s.length(),o?t?10:16:8);l.applyQuaternion(new nr().setFromUnitVectors(new V(0,1,0),s.normalize())),_(l,i,...c.toArray())}let w=t?String([27,16,88,31,7,44,63,92][t]).padStart(2,`0`):me(i);function T(e){return e.length>2&&!t?w1(768,240,t=>{for(let[e,n]of[[0,`#8c9294`],[4,`#171d22`],[10,`#c5c5b1`],[14,`#101722`]])t.fillStyle=n,t.fillRect(e,e,768-e*2,240-e*2);t.textAlign=`center`,t.font=`bold 31px Arial`,t.fillStyle=`#e5c892`,t.fillText(`R E D   R O C K   C O U N T Y`,384,52,477),t.fillStyle=`#c46a32`,t.fillRect(77,26,54,29),t.fillStyle=`#f1d8a9`,t.fillRect(637,26,54,29),t.font=`900 22px Arial`,t.fillText(`RR`,104,49),t.fillStyle=`#28292b`,t.fillText(`WF`,664,49),t.font=`900 168px Arial`;for(let[n,r]of[[207,`#020407`],[202,`#99958b`],[198,`#f8efdb`]])t.fillStyle=r,t.fillText(e,384,n,580)}):w1(256,112,t=>{let n=e.length>2;t.fillStyle=n?`#101722`:`#ede4c7`,t.fillRect(0,0,256,112),t.fillStyle=n?`#dfc99f`:`#15171d`,t.fillRect(0,0,256,21),t.fillStyle=n?`#212121`:`#f3e6c8`,t.font=`bold 17px Arial`,t.textAlign=`center`,t.fillText(n?`RED ROCK COUNTY`:`WRECKFANG    /    WORKS`,128,16),t.fillStyle=n?`#f9eed0`:`#16191c`,t.font=n?`900 81px Arial`:`italic 900 85px Arial`,t.fillText(e,128,98,224),n||(t.fillStyle=`#f45c18`,t.fillRect(0,21,19,91),t.fillRect(237,21,19,91))})}let E=fn[e];s.scale.x=E.breadth;let D={body:d,stripe:p,accent:f,add:_,box:v,cyl:b,beam:C,finish:S,part:function(e,t,n,r){let i=S(new Er,t,n,r);return i.name=e,c.add(i),l[e]=i,i},shell:c,number:w,plateMap:T,decal:function(e,n,r,i,a,o,s,c=0){let l=T(n),u=new W(new cr(r,i),new Ti({map:l,metalness:.14,roughness:.4,emissiveMap:l,emissive:n.length>2?3290936:7895160}));if(u.position.set(a,o,s),u.rotation.y=c,!t&&n.length>2){u.receiveShadow=!0;let e=u.material;e.bumpMap=l,e.bumpScale=.0011,e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
          vec2 lampDelta=vec2((abs(vMapUv.x-.5)-.255)*3.25,1.-vMapUv.y);
          float width=.18+.32*lampDelta.y;
          float falloff=exp(-pow(abs(lampDelta.x)/width,2.))/(1.+6.*lampDelta.y*lampDelta.y);
          outgoingLight+=diffuseColor.rgb*vec3(.32,.368,.41)*falloff;
          #include <opaque_fragment>`)}}e.add(u)},face:x};a?!t&&e<=1&&fl(e,t,D,!0):[0,1,7].includes(e)?fl(e,t,D):(e===2?bu(D):yu(e,D,!t),ml(e,t,D),pu(e,D)),a||gu(e,{box:v,beam:C,add:_,finish:S,shell:c});let O={};for(let n of[-1,1]){let r=n*E.mount[0];_e(n,!t,{add:_,box:v,cyl:b,fitted:!!a});let i=O[n]=S(new Er);i.position.x=r,i.name=`barrel`,i.position.y=E.mount[1],i.scale.set(e===2?.71:1,e===2?.65:1,E.mount[2]),i.position.z=-2.35+E.mount[2],i.userData.home=i.position.z,c.add(i),ie(i,i)}let A=Sn[i.rim]?.level??0,j=[null,0xcad2e1,0xffb22f,0xf26324,2001407,0xdc1646,0xfdf9ff][A],M=Sn[i.tire]?.level||0,N=[0xefe7c8,6675962,0xffc427,0xff4840,0xb994ff][M],P=o?40:22,F=(e,n,r)=>new ei(e,n,o?t?5:8:t?4:5,t?P:o?80:r);for(let n of[-.945,.945])for(let r of yc(e,E)){let i=Math.sign(n);if(a&&t){let e=new Er;e.position.set(n,E.rim,r),s.add(e),u.push(e);continue}if(_(new fi([[.276,-.164],[.366,-.181],[.4,-.174],[.428,-.15],[.439,-.114],[.442,0],[.439,.114],[.428,.15],[.4,.174],[.366,.181],[.276,.164]].map(e=>new Tr(...e)),t?P:o?88:44),2105379,0,0,0,0,0,T1,`tire`),a&&!t&&_(new ga(.297,28),1579809,-.147*i,0,0,0,-i*T1,0,`tire`),b(a?2763566:4408134,.181*i,0,0,.334,.019),b(t0,.196*i,0,0,.308,.018),b(a?0xa8a6a2:6841187,.199*i,0,0,.245,.013),!t)for(let e of[.127,.169,.202,.235,.245])_(new ti(e-.002,e+.002,36),a?7829114:3158068,i*.207,0,0,0,T1);if(b(t0,i*.209,0,0,.124,.012),_(F(.299,.013,40),t0,.216*i,0,0,0,T1),_(F(.351,.008,42),3421239,.178*i,0,0,0,T1),!t)for(let e=0;e<32;e++){let t=e*Math.PI/16;_(new ga(.009,6),t0,.208*i,.222*Math.sin(t),.222*Math.cos(t),0,i*T1)}_(F(.317,j?.017:.014,40),j??8751241,(j?.218:.212)*i,0,0,0,T1),t&&_(F(.379,.013,38),855568,.172*i,0,0,0,T1);let c=[5,7,6,15,6,5,8,12][e],l=j??[a?0x9a9ea4:6317162,a?8223865:4406840,a?0xb09a78:0xa48662,2106412,0xe1a431,0xb0aba5,7038811,0xe7e5d3][e],d=[1,4,6].includes(e);A&&cc(A,j,i,{add:_,cyl:b},o);for(let n=0;n<c&&!A;n++){let r=n*2*Math.PI/c,a=d?.088:e===5?.069:e===0?.054:.026;for(let n of e===2||e===0?[1,-1]:[1]){let o=r+n*(e===2?.133:.058),s=(e,t,r,a)=>{let s=o+n*t;return[[-.5,-.024],[-.5,-.006],[-.36,0],[.36,0],[.5,-.006],[.5,-.024]].map(([t,n])=>[i*(a+n),e*Math.cos(s)-r*t*Math.sin(s),e*Math.sin(s)+r*t*Math.cos(s)])},c=[s(.063,-.034,a,.24),s(.175,.076,a*.62,.231),s(.302,.139,a*1.07,.244)];for(let e=1;e<c.length;e++){let n=c[e-1],r=c[e];for(let e=0;e<5;e++)t&&e!==2||x([n[e],r[e],r[e+1],n[e+1]],e===2?l:e===0||e===4?e0:n0,`trim`)}}}d&&!A&&(b(3420982,.216*i,0,0,.163,.056),_(F(.29,.022,36),l,.223*i,0,0,0,T1)),b(E1,.226*i,0,0,.081,.048),b(j??f,.25*i,0,0,.052,.016),t||(b(E1,.261*i,0,0,.038,.012,`x`,`trim`,6),b(e0,.268*i,0,0,.024,.003,`x`,`trim`,6),_(new ti(.307,.314,48),n0,.228*i,0,0,0,T1),b(e0,.241*i,.273,.035,.009,.045,`x`,`trim`,8),b(n0,.265*i,.273,.035,.01,.009,`x`,`trim`,8));for(let e=0;e<5;e++)b(n0,.251*i,.066*Math.cos(e*1.257),.066*Math.sin(e*1.257),.01,.016,`x`,`trim`,6);if(!t)for(let e=0;e<24;e++)b(d?n0:e0,(d?.251:.225)*i,.28*Math.cos(e*.262),.28*Math.sin(e*.262),.011,.012,`x`,`trim`,6);if(M){_(new ei(.368,.004,6,56),N,i*.181,0,0,0,T1);for(let e=0;e<2;e++)for(let t=0;t<M;t++){let n=e*Math.PI+1.33+t*.115;v(N,i*.183,.363*Math.cos(n),.363*Math.sin(n),.006,.03,.022,0,`trim`,n)}}if(d&&!M&&o){let e=t?22:34;for(let n=0;n<e*2;n++){let r=n%2?1:-1,i=n*Math.PI/e,a=n%4<2;v(1513498,r*.066,.439*Math.cos(i),.439*Math.sin(i),.118,.03,.041,t?0:.006,`tire`,i,r*.42),v(1381913,r*.158,(a?.428:.433)*Math.cos(i),(a?.428:.433)*Math.sin(i),.062,a?.052:.036,.047,t?0:.006,`tire`,i,r*-.12,r*-.34)}}else if(d&&!M)for(let e=0;e<24;e++){let t=e*Math.PI/12;v(1381913,0,.433*Math.cos(t),.433*Math.sin(t),.374,.031,.073,0,`tire`,t)}let p=S(new Er);for(let e of p.children)e.castShadow=e.material===m.tire;if(!d&&!t){let t=new W(new C_(.048,.169,.079,1,.014),new Ti({color:e===3?0xffb803:0xae2010,metalness:.32,roughness:.29}));t.position.set(.195*i,0,.196),p.add(t),t.name=`caliper`}let h=e===5&&r<0?.371:E.rim,g=[r>0?1.23:1,1.27,1.065,r>0?1.39:1.19,1.146,r>0?1.54:.798,1.39,1.057][e];p.scale.set(g,h/.444,h/.444),p.position.set(E.width*i,h,r),!t&&!m.tire.map&&(m.tire.map=w1(512,512,e=>{e.translate(256,256),e.fillStyle=`#`+N.toString(16).padStart(6,`0`),e.font=`bold 16px Arial`,e.textAlign=`center`;for(let t of[`W R E C K F A N G`,[`R A C I N G   /   R S`,`T O U R I N G`,`S E M I   S L I C K`,`C O M P O U N D`,`U L T R A`][M]]){e.save();for(let n=0;n<t.length;n++)e.save(),e.rotate((n-(t.length-1)/2)*.062),e.fillText(t[n],0,-221),e.restore();e.restore(),e.save(),e.rotate(Math.PI/2),e.fillStyle=`#827e73`,e.font=`bold 9px Arial`;for(let t of`ROTATION  >  WF  •  RADIAL`)e.fillText(t,0,-222),e.rotate(.027);e.restore(),e.rotate(Math.PI)}})),s.add(p),u.push(p)}b(2762533,-.071,0,0,.061,.215),b(5392449,0,0,0,.212,.034),b(9471872,.018,0,0,.202,.008),b(4932930,.025,0,0,.126,.027),b(8549995,.05,0,0,.073,.046);for(let e=0;e<5;e++){let t=e*Math.PI*.4;b(9670016,.054,.098*Math.cos(t),.098*Math.sin(t),.013,.052,`x`,`trim`,6)}v(8597015,.006,.018,.176,.094,.163,.071,.013);let I=S(new Er);I.visible=!1,s.add(I);let L=new Si(0,1,0,0),ee=new Si(0,0,0,0),te;if(m.tire.onBeforeCompile=t=>{t.uniforms.tyreState={value:L},t.uniforms.roadFilm={value:ee},t.uniforms.compound={value:a&&[1,3,4,6].includes(e)&&!M?5:M},t.vertexShader=`varying vec3 tyre;uniform vec4 tyreState;varying float squash;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
         tyre=position;
         // Resolve gravity in the spinning wheel's transverse plane.
         // This also works on banked and inverted sections of the deck.
         vec2 down=-vec2(dot(tyreState.xyz,normalize(modelMatrix[1].xyz)),
                         dot(tyreState.xyz,normalize(modelMatrix[2].xyz)));
         float bottom=dot(tyre.yz,down);
         squash=smoothstep(.307,.43,bottom)*tyreState.w;
         transformed.x+=sign(tyre.x)*squash*.009*smoothstep(.115,.165,abs(tyre.x));
         float flatten=min(.015,max(.442-bottom,0.))*squash;
         transformed.yz+=down*flatten*smoothstep(.417,.441,length(tyre.yz));
         `),t.fragmentShader=`uniform int compound; varying vec3 tyre;varying float squash;uniform vec4 roadFilm;
`+t.fragmentShader.replace(`#include <map_fragment>`,``).replace(`#include <color_fragment>`,`
     #include <color_fragment>
     float tread=smoothstep(.391,.423,length(tyre.yz));
     float tile=atan(tyre.y,tyre.z)*10.186+abs(tyre.x)*3.8;
     float groove=1.-smoothstep(.021,.115,abs(fract(tile)-.5));
     float line=1.-smoothstep(.023,.094,abs(fract(tyre.x*14.)-.5));
     // Road tread: slanted sipes cut the shoulders, four channels circle the
     // tyre and the centre ribs stay continuous.
     if(compound==0){
       float across=abs(tyre.x);
       float slant=atan(tyre.y,tyre.z)*11.141+tyre.x*9.;
       groove=(1.-smoothstep(.03,.075+fwidth(slant),abs(fract(slant)-.5)))*smoothstep(.066,.072,across);
       groove=max(groove,.55*(1.-smoothstep(.02,.05+fwidth(slant),abs(fract(slant*2.)-.5)))*smoothstep(.02,.024,across)*(1.-smoothstep(.05,.054,across)));
       line=max(1.-smoothstep(.004,.0065,abs(across-.061)),1.-smoothstep(.003,.0055,abs(across-.014)));
     }
     if(compound==5){groove=0.;line=.12;}
     if(compound==1) groove=max(groove,1.-smoothstep(.055,.12,abs(fract(tile*2.)-.5)));
     if(compound==2){line=1.-smoothstep(.005,.014,abs(abs(tyre.x)-.078));groove*=smoothstep(.08,.12,abs(tyre.x));}
     if(compound==3){line=1.-smoothstep(.012,.021,abs(tyre.x));groove*=.35;}
     if(compound==4){line=1.-smoothstep(.003,.009,abs(abs(tyre.x)-.113));groove=0.;}
     float treadMask=1.-smoothstep(.16,.65,fwidth(tile));
     float sipes=mix(.12,groove,treadMask);
     float channels=max(line,sipes)*tread;
     float sideRing=length(tyre.yz);
     float rib=1.-smoothstep(.001,.004+fwidth(sideRing),abs(sideRing-.383));
     float mould=1.-smoothstep(.001,.003+fwidth(sideRing),abs(sideRing-.365));
     float ridges=sin(tile*18.84956)*(1.-smoothstep(.06,.19,fwidth(tile)));
     float shoulder=smoothstep(.365,.38,sideRing)*(1.-tread);
     diffuseColor.rgb*=(1.19+.39*tread-1.04*channels+.3*rib-.23*mould+.24*shoulder*ridges);
     float printRelief=0.;
     #ifdef USE_MAP
     vec2 printUv=vec2(-sign(tyre.x)*tyre.z,tyre.y)/.879+.5;
     vec4 ink=texture2D(map,printUv);
     printRelief=ink.a*smoothstep(.149,.172,abs(tyre.x))*smoothstep(.36,.382,sideRing);
     diffuseColor.rgb=mix(diffuseColor.rgb,ink.rgb*.56,printRelief);
     #endif
     // Road dust lodges in tread channels and the lower shoulder.
     float deposit=clamp((.14+.27*channels+.48*shoulder+.11*ridges)*roadFilm.a,0.,.84);
     diffuseColor.rgb=mix(diffuseColor.rgb,roadFilm.rgb,deposit);
     diffuseColor.rgb*=1.-.45*squash;
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.67+.17*channels-.11*rib+.06*tread-.08*shoulder*ridges,.49,.94);
      roughnessFactor=mix(roughnessFactor,.34+.23*channels,clamp(-roadFilm.a,0.,1.));
      `).replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      vec3 tx=dFdx(-vViewPosition),ty=dFdy(-vViewPosition);
      vec3 aRubber=cross(ty,normal),bRubber=cross(normal,tx);
      float relief=.0016*rib-.0048*channels*treadMask+.00082*printRelief;
      float detRubber=dot(tx,aRubber);
      normal=normalize(normal-sign(detRubber)*(dFdx(relief)*aRubber+dFdy(relief)*bRubber)/max(abs(detRubber),1.e-7));
      `)},!a&&e===6&&i0(c),!a){te=wc(e,t,E,D);let n=c.children.find(e=>e.material===m.trim);if(n){let e=n.geometry,t=w_(g.trim);t.setAttribute(`skin`,t.attributes.position.clone()),n.geometry=w_([e,t]),e.dispose(),t.dispose(),g={}}else S(c)}let ne={value:0},re=new Si(0,0,0,0);a&&!t&&!i.decal&&[0,1,3,7].includes(e)&&(m.paint.userData.worksStripe=p),_u(m.glass,e,ne),!t&&r&&(m.trim.onBeforeCompile=e=>{e.uniforms.outlet={value:re},e.fragmentShader=`#define WF_TAILPIPE
uniform vec4 outlet;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
          #include <roughnessmap_fragment>
          vec2 uvTwill=vec2(panel.x+.64*panel.z,panel.y-.58*panel.z);
          vec2 tow=vec2(uvTwill.x+uvTwill.y,uvTwill.x-uvTwill.y)*64.;
          float visibility=1.-smoothstep(.31,1.12,length(fwidth(tow)));
          float graphite=1.-smoothstep(.019,.084,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
          vec2 thread=fract(tow);
          float crossOver=step(2.,mod(floor(tow.x)+floor(tow.y),4.));
          float strand=mix(thread.x,thread.y,crossOver);
          float rib=4.*strand*(1.-strand);
          float weave=(rib-.64)*visibility*graphite;
          float polished=(1.-graphite)*smoothstep(.14,.33,diffuseColor.g);
          // Crossed fibres flash alternately under the sky. Anodised
          // collars pick up a thin blue to straw heat band near the outlets.
          float grain=sin(uvTwill.y*628.+.7*sin(uvTwill.x*45.));
          float satin=(1.-smoothstep(.004,.018,fwidth(uvTwill.y)))*grain;
          float band=sin(panel.z*43.+panel.x*7.);
          float titanium=smoothstep(2.19,2.38,panel.z)*(1.-smoothstep(.29,.52,panel.y))*(1.-graphite);
          diffuseColor.rgb*=1.+weave*.56+.12*polished*satin;
          diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.49,.72,1.19),vec3(1.16,.89,.58),.5+.5*band),titanium);
          roughnessFactor=clamp(roughnessFactor-.132*polished-.11*weave,.17,.56);
          vec2 bore=vec2(abs(panel.x)-outlet.x,panel.y-outlet.y);
          float depthInPipe=outlet.z-panel.z;
          float footprint=length(fwidth(panel));
          if(depthInPipe>.008&&depthInPipe<.074&&abs(length(bore)-outlet.w*.835)<outlet.w*.025){
            // Stagger the punched holes. Fade to average coverage at distance.
            float row=(depthInPipe-.008)/.014;
            float column=atan(bore.y,bore.x)*4.456338+.5*mod(floor(row),2.);
            float dist=length(fract(vec2(column,row))-.5);
            float punched=mix(1.-smoothstep(.22,.35,dist),.255,smoothstep(.002,.011,footprint));
            diffuseColor.rgb*=1.-.94*punched;
            roughnessFactor+=.37*punched;
          }
        `).replace(`#include <metalnessmap_fragment>`,`
          #include <metalnessmap_fragment>
          metalnessFactor=mix(metalnessFactor,.86,polished);
        `)}),r&&(m.paint.onBeforeCompile=n=>{n.uniforms.damage=ne,n.uniforms.gtPanels={value:a&&!t&&e===0},n.uniforms.worksStripe={value:new U(m.paint.userData.worksStripe??0)},n.vertexShader=`varying vec3 vWorldCurve;
`+n.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      // The common shell coordinates keep reflections continuous across
      // panels with different local pivots. Round the painted shoulder.
      float roll=smoothstep(.58,1.08,abs(skin.x));
      float belt=smoothstep(.64,.98,skin.y)*(1.-smoothstep(1.04,1.27,skin.y));
      float haunch=smoothstep(.68,1.83,skin.z)*smoothstep(.53,.98,abs(skin.x));
      float bend=sin(clamp((skin.y-.85)*18.,-3.14,3.14));
      // Flared shoulders and a recessed sill bend the reflected
      // skyline along the stamped belt line, even on straight panels.
      float flank=roll*(1.-smoothstep(1.65,2.32,abs(skin.z)));
      float lower=smoothstep(.26,.51,skin.y)*(1.-smoothstep(.51,.84,skin.y));
      vec3 crease=vec3(sign(skin.x)*.069,bend*.138,.049)*haunch;
      crease+=vec3(sign(skin.x)*.079*lower, .155*bend*belt-.123*lower,skin.z*.042)*flank;
      // Give the tail a convex return below the lip. Use continuous
      // body coordinates so the stripes follow the same reflection.
      float tail=smoothstep(1.9,2.37,skin.z)*smoothstep(.44,.86,skin.y);
      crease+=tail*vec3(.156*skin.x,.19*sin(clamp((skin.y-.94)*12.,-1.57,1.57)),0.);
      // The die leaves a shallow crown along each shoulder. Use shell
      // coordinates to keep it continuous across doors and rear wings.
      float ridge=skin.y-.99-.054*skin.z;
      float returnLip=exp(-ridge*ridge*42.)*smoothstep(.67,1.02,abs(skin.x));
      crease+=vec3(.053*skin.x,-.75*ridge,.019*skin.z)*returnLip;
      vWorldCurve=mat3(modelMatrix)*(vec3(skin.x*(.069+.117*roll*belt),.033*roll*belt,skin.z*.034)+crease);`),n.fragmentShader=`varying vec3 vWorldCurve;
`+n.fragmentShader,n.fragmentShader=`uniform float damage; uniform vec3 worksStripe; uniform bool gtPanels;
`+n.fragmentShader.replace(`#include <color_fragment>`,`
 #include <color_fragment>
 // The scratched plate belongs to worn panels. Factory enamel is even, so
 // show its scuffs only as the shell takes damage.
 vec3 scuffed=max(vec3(.05),texture2D(map,vMapUv).rgb);
 diffuseColor.rgb*=mix(vec3(.8)/scuffed,vec3(1.),smoothstep(0.,.5,damage));
 // The original twin bands follow the sprung body, even on the new
 // individual panels. An equipped decal replaces the factory graphic.
 if(worksStripe.r>0.){
   float lateralBand=abs(panel.x);
   float aa=max(.001,fwidth(lateralBand));
   float coverageBand=1.-smoothstep(.082-aa,.082+aa,abs(lateralBand-.145));
   float pin=1.-smoothstep(.004-aa,.004+aa,abs(lateralBand-.246));
   float paintMask=smoothstep(.45,.59,panel.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,worksStripe,paintMask*max(coverageBand,.71*pin));
 }
 // Keep the automotive colour underneath a distinct, much smoother clear layer.
 vec2 sampleCell=floor(vMapUv*761.);
 vec2 flakeSeed=fract(sampleCell*vec2(.1031,.11369));
 flakeSeed+=dot(flakeSeed,flakeSeed.yx+33.33);
 float flake=fract((flakeSeed.x+flakeSeed.y)*flakeSeed.x);
 float detailFade=1.-smoothstep(.00068,.0024,length(fwidth(vMapUv)));
 diffuseColor.rgb*=.966+(.05*flake-.025)*detailFade;
 if(gtPanels){
   // The bonnet shuts just inboard of the two swept fender peaks.
   float fender=abs(panel.x)-(.492+.138*(panel.z+1.51));
   float aa=max(.0012,.68*fwidth(fender));
   float closure=(1.-smoothstep(.002-aa,.003+aa,abs(fender)))*min(1.,.004/aa);
   float line=smoothstep(.505,.65,panel.y)*smoothstep(-2.12,-1.99,panel.z)*(1.-smoothstep(-1.03,-.814,panel.z));
   diffuseColor.rgb*=1.-.91*line*closure;
   float mount=length((abs(panel.xz)-vec2(.739,1.09))*vec2(5.1,3.5));
   diffuseColor.rgb*=.56+.44*smoothstep(.16,1.,mount);
 }
 // Damage is uniform for each car, so intact paint skips both reads
 // without introducing a derivative discontinuity at the chip edges.
 float exposed=0.,ash=0.;
 if(damage>0.){
   float patina=texture2D(map,vMapUv*1.65).r;
   ash=damage*smoothstep(.31,.91,1.-patina)*.16;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.023,.014,.011),ash);
   if(damage>.35){
     float stain=texture2D(map,vMapUv*.68+.22).g;
     float chips=1.-smoothstep(.02,.165,patina-.115*damage);
     exposed=.21*chips*smoothstep(.35,.97,damage);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.092,.073,.063)*stain,exposed*.92);
     diffuseColor.rgb+=vec3(.27,.21,.16)*smoothstep(.785,.88,stain)*exposed*damage;
   }
 }
 `),n.fragmentShader=n.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        float polishBand=smoothstep(.25,.88,panel.y);
        roughnessFactor=clamp(roughnessFactor+.48*exposed+.09*(flake-.5)*detailFade+.07-.118*polishBand-.044*rain,.115,.93);
      `).replace(`#include <clearcoat_normal_fragment_maps>`,`
        #include <clearcoat_normal_fragment_maps>
        #ifdef USE_CLEARCOAT
        vec2 peel=texture2D(map,vMapUv*12.).rg-.5;
        // Bind microtexture to the stamped panel. Transform surface slopes
        // through the local tangent frame so highlights turn with the car.
        vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
        vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv);
        vec3 alongY=cross(py,normal),alongX=cross(normal,px);
        vec3 tu=alongY*ux.x+alongX*uy.x;
        vec3 tv=alongY*ux.y+alongX*uy.y;
        float invSpan=inversesqrt(max(1.e-21,max(dot(tu,tu),dot(tv,tv))));
        vec3 orangePeel=(tu*peel.x+tv*peel.y)*invSpan;
        vec3 bent=mat3(viewMatrix)*vWorldCurve;
        clearcoatNormal=normalize(clearcoatNormal+orangePeel*.006+bent*.81);
        normal=normalize(normal+bent*.74);
        // Angle-dependent pigment under the clear coat. Break up highlights
        // at flake scale only inside the camera's sampling limit.
        float grazingCoat=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
        float intactCoat=1.-max(exposed,ash);
        // Dark pigment at face-on angles, cooler reflected light on the shoulder.
        diffuseColor.rgb*=mix(vec3(.92,.92,.93),vec3(.84,1.06,1.36),grazingCoat*intactCoat);
        float shoulder=smoothstep(.62,.89,abs(panel.x))*(1.-smoothstep(.81,1.32,panel.y));
        diffuseColor.rgb*=1.+.138*polishBand-.20*(1.-polishBand)-.135*shoulder;
        // Metallic flakes return light through the pigment twice. Keep
        // the tint on the base layer and let the clear layer reflect white.
        float flop=smoothstep(.06,.81,grazingCoat)*intactCoat*polishBand;
        diffuseColor.rgb*=1.-.32*flop;
        diffuseColor.rgb+=sqrt(diffuseColor.rgb)*vec3(.022,.026,.03)*flop;
        float coverage=1.-smoothstep(.33,1.62,720.*length(abs(ux)+abs(uy)));
        // A linear hash lines the flakes up in rows that read as ripples.
        vec3 grainId=fract(floor(vMapUv*720.).xyx*vec3(.1031,.103,.0973));
        grainId+=dot(grainId,grainId.yzx+33.33);
        vec2 scatter=fract((grainId.xx+grainId.yz)*grainId.zy)-.5;
        float sparkle=coverage*intactCoat*smoothstep(.015,.18,dot(scatter,scatter));
        normal=normalize(normal+invSpan*(tu*scatter.x+tv*scatter.y)*(.032*sparkle));
        roughnessFactor=clamp(roughnessFactor+.024*(1.-coverage)-.024*sparkle,.105,.96);
        // Saturated colour under a transparent top coat. Preserve white
        // decals and bare metal even on the edge facing away from the sun.
        float chroma=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
        float pigment=clamp(intactCoat*smoothstep(.02,.23,chroma),0.,1.);
        // Saturated base coats absorb stray light on both passes through
        // the binder. Keep the dielectric clear layer and vinyl neutral.
        vec3 tintRoot=sqrt(max(diffuseColor.rgb,vec3(0.)));
        diffuseColor.rgb*=mix(vec3(1.),.3+.58*tintRoot,pigment);
        roughnessFactor=mix(roughnessFactor,max(roughnessFactor,.234),pigment*.73);
        #endif
      `)});function ie(e,t){t.updateMatrix();for(let n of e.children)m.weapon&&n.material===m.trim&&(n.material=m.weapon),n.geometry.attributes.skin.applyMatrix4(t.matrix)}let oe=-1;function se(e){if(oe!==e){for(let n of[-1,1]){let r=O[n],i=r.getObjectByName(`muzzle`);i&&(i.removeFromParent(),i.traverse(e=>e.geometry?.dispose()));let a=st(e,n,{box:v,cyl:b,finish:S,add:_,detail:!t,group:new Er});a.name=`muzzle`,ie(a,r),r.add(a)}oe=e}}return s.userData={tyreState:L,roadFilm:ee,outlet:re,heat:h,nozzle:te,knuckle:I,guns:O,parts:l,wheels:u,shell:c,mats:m,wear:ne,equip:se},fu(s,e,t===0),!t&&r&&x1(m.paint,n,i,e),s.userData.finish=lu(m,r,!t,u),a||Ec(c,m,Cn[e]?.[(o?2:0)+ +!!t]),se(E.weapon),a&&v_(s,a,{kit:e,player:!t,coat:d,tools:D,spec:E,equipped:i,wear:r,probe:a.probe,rim:j,stripe:M?N:0}),(!t||Object.keys(i).length)&&C1(s,E,i,e,!t,a?.probe),a&&!t&&mc(s,e,d),!t&&!k&&gc(s.userData),s}function i0(e){let t=new V;e.traverse(e=>{if(!e.isMesh||e.geometry.type===`PlaneGeometry`||e.parent.name===`barrel`)return;let{position:n,normal:r}=e.geometry.attributes,i=e.parent.position,a=(e,t,n)=>G.smoothstep(e,t,n);for(let o=0;o<n.count;o++){t.fromBufferAttribute(n,o).add(i);let{x:s,y:c,z:l}=t,u=Math.abs(s),d=Math.abs(l),f=a(u,.29,1.14),p=a(d,1.55,2.452),m=a(c,1.98,2.74),h=Math.exp(-((d-1.45)**2)/.19),g=.32;t.x*=1+g*(.057*h-.047*p-.072*m),t.z-=Math.sign(l)*g*f*p*(l>0?.122:.194),t.y+=g*(h*f*.064-m*u*u*.122-(l<0?.071:.035)*p),e.geometry.attributes.skin?.setXYZ(o,t.x,t.y,t.z),t.sub(i),n.setXYZ(o,t.x,t.y,t.z),t.fromBufferAttribute(r,o),t.x+=g*Math.sign(s)*(.185*f*p*Math.abs(t.z)+m*u*.2*t.y),t.normalize(),r.setXYZ(o,t.x,t.y,t.z)}e.geometry.computeBoundingSphere()})}var a0={weapon:[`무기`,0xffaf37],shield:[`실드`,4443391],repair:[`수리`,6684576],emp:[`EMP`,0xc58aff]};nn(a0,[0]);function o0(e){let t=`#`+a0[e][1].toString(16);return w1(352,352,n=>{n.scale(2,2),n.lineJoin=`round`,n.lineCap=`round`,n.lineWidth=9,n.strokeStyle=t;let r=n.createLinearGradient(0,20,24,173);r.addColorStop(0,`#36495b`),r.addColorStop(.46,`#101d29`),r.addColorStop(.49,`#0a121d`),r.addColorStop(1,`#182536`),n.fillStyle=r;let i=new Path2D(`M88 7 L164 50 V126 L88 169 L12 126 V50 Z`);n.fill(i),n.lineWidth=5,n.stroke(i),n.save(),n.clip(i),n.fillStyle=`#0004`;for(let e=8;e<172;e+=5)n.fillRect(8,e,159,1.24);for(let e=0;e<6;e++){let t=e*Math.PI/3,r=88+68*Math.sin(t),i=88+68*Math.cos(t);n.beginPath(),n.arc(r,i,4.15,0,Math.PI*2),n.fillStyle=`#030a12`,n.fill(),n.beginPath(),n.arc(r,i-.65,2.33,0,Math.PI*2),n.fillStyle=`#909fa8`,n.fill()}let a=n.createLinearGradient(30,12,109,142);a.addColorStop(0,`#c9e5ff6b`),a.addColorStop(.29,`#accbe518`),a.addColorStop(.3,`#abc9ea05`),a.addColorStop(1,`#00000017`),n.fillStyle=a,n.fillRect(0,0,176,176),n.restore(),n.shadowColor=t,n.shadowBlur=8,n.lineWidth=9,n.fillStyle=t;let o=new Path2D({weapon:`M45 118 V68 L56 48 L67 68 V118 Z M76 118 V55 L88 34 L100 55 V118 Z M109 118 V68 L120 48 L131 68 V118 Z M45 126 H131 V136 H45Z`,shield:`M88 39 L126 55 Q126 113 88 137 Q50 113 50 55 Z`,repair:`M74 43 H102 V74 H133 V102 H102 V133 H74 V102 H43 V74 H74Z`,emp:`M106 31 L52 97 H86 L70 145 L129 79 H94 Z`}[e]);e===`shield`?n.stroke(o):n.fill(o)})}function s0(e,t){let n=new cr(4.56,6.84);n.rotateX(-Math.PI/2),n.translate(0,0,1.14);let r=new tr({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{cycle:t,ink:{value:new U(e)},footprint:{value:new Si(1,0,1,1.35)}},vertexShader:`
      varying vec2 road;
      void main(){
        road=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 road;
      uniform float cycle;
      uniform vec3 ink;
      uniform vec4 footprint;
      void main(){
        float r=length(road);
        float aa=clamp(fwidth(r),.01,.15);
        float lit=1.-smoothstep(.045,.09+aa,abs(r-1.09));
        float fade=1.-smoothstep(1.78,2.21,r);
        float pulse=1.-smoothstep(.016,.062+aa,abs(r-1.16-cycle*.96));
        float x=abs(road.x);
        float z=road.y-.66*x;
        float stripe=1.-smoothstep(.053,.124+aa,abs(mod(z-.8+.53,1.06)-.53));
        float marks=stripe*smoothstep(1.08,1.22,x)*(1.-smoothstep(1.79,1.93,x))*
          smoothstep(.43,.58,z)*(1.-smoothstep(3.16,3.27,z));
        float beam=max(lit,max(marks*.91,pulse*(1.-cycle)*fade*.71));
        float glow=fade*(.09+.2/(1.+42.*(r-1.09)*(r-1.09)));
        // The physical projector stays put while the case pivots and
        // lowers into it. Keep the occlusion beneath the current housing.
        vec2 local=mat2(footprint.x,footprint.y,-footprint.y,footprint.x)*road;
        float h=footprint.w;
        vec2 size=footprint.z*vec2(.86,.29)+h*vec2(.23,.42);
        float contact=(.76-.18*h)*(1.-smoothstep(.14,1.,length(local/size)));
        // Recessed dark lip around the annular light, with short lens
        // segments that merge to a continuous ring in the distance.
        float lens=1.-smoothstep(.008,.025+aa,abs(r-.936));
        float angle=atan(road.x,road.y+.0001);
        float segment=smoothstep(-.24,.18,cos(angle*36.));
        beam=max(beam,lens*segment*.77*(1.-smoothstep(.022,.108,aa)));
        float seat=1.-smoothstep(.09,.18+aa,abs(r-1.03));
        contact+=.4*seat*(1.-lit);
        float alpha=clamp(beam*.83+glow+contact,0.,.95);
        gl_FragColor=vec4(ink*(beam*.94+glow*.84)/max(alpha,.01),alpha);
        #include <colorspace_fragment>
      }`});return new W(n,r)}function c0(e,t,n,r=new V(0,1,0)){let i={value:0},a=Object.fromEntries(Object.keys(a0).map(e=>[e,o0(e)])),o=new Set,s=Es(),c=new Ti({vertexColors:!0,metalness:.7,roughness:.31}),l=new ei(.945,.016,5,6),u=new cr(1.98,1.98),d=t.pads.map(n=>{let r=a0[n.type][1],d=new Er,f=s0(r,i),p=new W(u,new Ti({emissiveMap:a[n.type],emissive:0xffffff,emissiveIntensity:.87,roughness:.32,color:7634314,metalness:.13,map:a[n.type],forceSinglePass:!0,transparent:!0,side:2,depthWrite:!1}));d.position.copy(t.track.point(n.s,n.x,.067)),d.quaternion.copy(t.track.at(n.s).q);let m=new Er,h=new W(s,c);h.castShadow=!0;let g=new _a({color:r}),_=new W(l,g),v;if(_.rotation.z=Math.PI/6,_.position.z=.273,p.position.z=.288,m.add(h,_,p),d.add(m,f),n.type===`weapon`){let e=e=>{e.clearRect(0,0,320,88*t.laps),e.textAlign=`center`,e.font=`900 53px KR, sans-serif`;for(let r=0;r<t.laps;r++){e.save(),e.translate(0,88*r),e.beginPath(),e.moveTo(3,20);for(let[t,n]of[[19,5],[301,5],[317,20],[317,68],[301,83],[19,83],[3,68]])e.lineTo(t,n);e.closePath();let i=e.createLinearGradient(0,5,0,83);i.addColorStop(0,`#442f22`),i.addColorStop(.46,`#191714`),i.addColorStop(1,`#0d0c0a`),e.fillStyle=i,e.fill(),e.strokeStyle=`#d59951`,e.lineWidth=2.5,e.stroke(),e.fillStyle=`#ffc465`,e.fillRect(9,30,4,28),e.fillRect(307,30,4,28),e.fillText(ht[t.crate(t.player,n,r+1)].name,160,63,280),e.restore()}},r=w1(320,88*t.laps,e);d.userData.refreshLabel=()=>{e(r.image.getContext(`2d`)),r.needsUpdate=!0},r.repeat.y=1/t.laps,v=new W(new cr(3.5,.96),new _a({map:r,forceSinglePass:!0,transparent:!0,depthWrite:!1,side:2})),v.position.y=1.51,m.add(v)}return o.has(n.type)||(o.add(n.type),d.traverse(e=>{e.isMesh&&(e.userData.launchDraw=!0)})),e.add(d),{group:d,dock:m,p:n,plate:v,footprint:f.material.uniforms.footprint.value}}),f=new wr(1,40,24),p=new ti(.74,1,80),m=n.map((t,n)=>{let i=tc(f,r),{bubble:a}=i,o=nc(p);return n||(a.userData.launchDraw=o.userData.launchDraw=!0),o.rotation.x=-Math.PI/2,t.add(a),e.add(o),{...i,wave:o,life:0}});return{refreshLabels(){for(let{group:e}of d)e.userData.refreshLabel?.()},block(e,n,r){let i=n??(r&&r!==e?t.pos(r):t.pos(e).addScaledVector(t.track.at(e.s).r,e.x<0?-1:1));m[e.id].block(t.pos(e,0),i,t.t)},activate(e,n){let r=m[e.id];r.life=n===`emp`?.48:.32,r.type=n,n===`shield`&&r.arm(t.t),r.wave.quaternion.copy(t.track.at(e.s).q),r.wave.rotateX(-Math.PI/2),r.wave.position.copy(t.pos(e,.64)),r.wave.material.uniforms.hue.value.set(a0[n][1])},update(e){i.value=t.t*1.38%1;for(let{group:e,dock:n,p:r,plate:i,footprint:a}of d){let o=ge(r.s-t.player.s+t.track.length/2,t.track.length)-t.track.length/2;if(e.visible=!t.player.finish&&(r.type===`weapon`?r.taken[0]!==t.player.lap:r.ready===0||t.t>=r.ready)&&Math.abs(o)<186,!e.visible)continue;let s=t.t*2.4+r.s,c=ec(o,r.x-t.player.x);i&&(i.material.map.offset.y=1-t.player.lap/t.laps,i.material.opacity=G.smoothstep(c,.18,.84),i.visible=i.material.opacity>.01),n.scale.setScalar(.42+.58*c),n.position.y=.48+c*(.87+.14*Math.sin(s)),n.rotation.y=.48*Math.sin(s*.67),n.rotation.x=-.15+.052*Math.cos(s),a.set(Math.cos(n.rotation.y),Math.sin(n.rotation.y),n.scale.x,n.position.y)}m.forEach((r,i)=>{let{wave:a}=r;if(r.update(t.cars[i],t.t,n[i].userData.fade>.28),r.life=Math.max(0,r.life-e),a.visible=!!r.life,r.life){let e=r.life/(r.type===`emp`?.48:.32);a.scale.setScalar((1-e)*(r.type===`emp`?22:4)),a.material.uniforms.life.value=e}})}}}var l0=new WeakMap;function u0(e){let t=l0.get(e);if(t)return t;let n=e.attributes.position;t=[];let r=new V;for(let e=0;e<n.count;e+=144){let i=Math.min(n.count,e+144),a=new ma;for(let t=e;t<i;t++)a.expandByPoint(r.fromBufferAttribute(n,t));t.push({box:a,start:e,end:i})}return l0.set(e,t),t}function d0(e){e.traverse(e=>{e.isMesh&&e.geometry.attributes.skin&&!e.geometry.index&&u0(e.geometry)})}function f0(e,t,n){let r=n.clone().sub(t).normalize();if(!r.lengthSq())return t;let i=new wi(t.clone().addScaledVector(r,-.86),r),a=new wi,o=new bi,s=new V,c=new V,l=new V,u=new V,d=new V,f=1/0;return e.traverseVisible(e=>{if(!e.isMesh||!e.geometry.attributes.skin||e.parent.name===`factory-panels`||e.userData.impactProxy===!1)return;if(e.userData.impactProxy){let t=new W(e.userData.impactProxy,e.material);t.matrixWorld.copy(e.matrixWorld);let n=new hi(i.origin,r,0,3.6).intersectObject(t)[0];n&&n.distance<f&&(f=n.distance,d.copy(n.point));return}let t=e.geometry;if(t.index){let t=new hi(i.origin,r,0,3.6).intersectObject(e,!1)[0];t&&t.distance<f&&(f=t.distance,d.copy(t.point));return}a.copy(i).applyMatrix4(o.copy(e.matrixWorld).invert());let n=t.attributes.position,p=e.material.side;for(let{box:r,start:o,end:m}of u0(t))if(a.intersectsBox(r))for(let t=o;t<m;t+=3){if(c.fromBufferAttribute(n,t),l.fromBufferAttribute(n,t+1),u.fromBufferAttribute(n,t+2),!(p===1?a.intersectTriangle(u,l,c,!0,s):a.intersectTriangle(c,l,u,p!==2,s)))continue;let r=s.applyMatrix4(e.matrixWorld).distanceTo(i.origin);r<=3.6&&r<f&&(f=r,d.copy(s))}}),f<1/0?d:t}function p0(e,t,n,r,i=`contact`,a=null){let o=e.userData.shell.worldToLocal(t.clone()),s=new V(r===`right`?-1:+(r===`left`),r===`hood`?-1:.085,r===`rear`?-1:+(r===`front`)),c=i===`contact`?`contact`:[`rocket`,`blast`,`shell`].includes(i)?`blast`:`round`,l=G.clamp(n/48,0,1),u=c===`round`?i===`rail`?.37:.18:c===`blast`?.73+.36*l:.47+.62*l;r===`wing`&&s.set(0,-.67,-.57);let{shell:d,parts:f}=e.userData,p=f[r];for(let r of p?.visible?[...d.children,...p.children]:d.children){if(!r.isMesh||!r.geometry.attributes.color||r.material===e.userData.mats?.glass&&c===`round`)continue;let i={mesh:r,localHit:r.parent===d?o:r.parent.worldToLocal(t.clone()),dir:s,radius:u,amount:n,impactType:c,list:u0(r.geometry),next:0};a?a.add(e,i):h0(i,0,i.list.length)}let m=e.userData.parts[r];if(m&&m.visible){let e=c===`round`?.001:.009+.045*l;m.rotation.x=G.clamp(m.rotation.x+(o.z>0?1:-1)*e,-.128,.128),m.rotation.y=G.clamp(m.rotation.y+e*o.x*.55,-.12,.12)}}function m0(){let e=[];return{add(t,n){e.length<96&&e.push({obj:t,job:n})},reset(t){e=e.filter(e=>e.obj!==t)},draw(t){if(!e.length)return;let n=performance.now()+t;do{let{job:t}=e[0],n=Math.min(t.list.length,t.next+8);h0(t,t.next,n),t.next=n,n===t.list.length&&e.shift()}while(e.length&&performance.now()<n)}}}function h0({mesh:e,localHit:t,dir:n,radius:r,amount:i,impactType:a,list:o},s,c){let{position:l,color:u,normal:d}=e.geometry.attributes,f=e.userData,p=new V,m=new V,h=(a===`round`?.0016:a===`blast`?.0041:.0031)*Math.min(49,i),g=Math.abs(n.x)>.5,_=g?n.x:n.z,v=g?t.z:t.x,y=.13+.24*Math.sin(v*4.7+_),b=g?.157:.22,x=l.array,S=l.count,C=-1;for(let e=s;e<c;e++){let{box:i,start:s,end:c}=o[e];if(!(i.distanceToPoint(t)>=r))for(let e=s;e<c;e++){let o=e*3,s=x[o],c=x[o+1],_=x[o+2],v=s-t.x,w=c-t.y,T=_-t.z,E=g?T:v,D=v*v+w*w*(a===`contact`?2.35:1.18)+T*T;if(D>=r*r)continue;let O=Math.sqrt(D),k=1-O/r;f.initial||(f.initial=l.array.slice(),f.rgb=u.array.slice(),f.normals=d.array.slice()),S=Math.min(S,e),C=e;let A=k*k*(3-2*k),j=(w+E*y)/r,M=Math.exp(-34*j*j),N=h*A*(.79+.21*M);m.fromBufferAttribute(d,e);let P=h*6*k*(1-k)*m.dot(n)/(r*(O||1)),F=h*A*M*j*9/r;m.set(m.x+v*P,m.y+w*P+F,m.z+T*P).normalize(),d.setXYZ(e,m.x,m.y,m.z);let I=N,L=f.initial;p.set(G.clamp(s+n.x*I,L[o]-b,L[o]+b),G.clamp(c+n.y*I+j*N*.21,L[o+1]-.234,L[o+1]+.234),G.clamp(_+n.z*I,L[o+2]-.234,L[o+2]+.234)),l.setXYZ(e,p.x,p.y,p.z),i.expandByPoint(p);let ee=1-.22*A;u.setXYZ(e,u.getX(e)*ee,u.getY(e)*ee,u.getZ(e)*ee)}}if(!(C<0))for(let e of[l,d,u])e.updateRanges.length<8?e.addUpdateRange(3*S,3*(C-S+1)):(e.clearUpdateRanges(),e.addUpdateRange(0,e.array.length)),e.needsUpdate=!0}function g0(e){e.userData.knuckle&&(e.userData.knuckle.visible=!1),e.userData.shell.traverse(e=>{let{initial:t,rgb:n}=e.userData;if(!t)return;let{position:r,color:i,normal:a}=e.geometry.attributes;for(let e of[r,i,a])e.clearUpdateRanges(),e.addUpdateRange(0,e.array.length);a.array.set(e.userData.normals),a.needsUpdate=!0,r.array.set(t),i.array.set(n),r.needsUpdate=i.needsUpdate=!0});for(let t of Object.values(e.userData.parts))t.visible=!0,t.rotation.set(0,0,0),t.userData.buckled=!1;for(let t of e.userData.wheels)t.visible=!0,t.rotation.z=0,t.userData.bend=0}function _0(e,t,n,r=0){let i=e.player,a=e.muzzle(i,r),o=n.kind===`flame`?n.speed:n.speed+i.v*.79,s=n.kind===`rail`||n.kind===`laser`,c=0,l;for(let n=0;n<3&&(l=e.track.point(t.s+c*t.v,t.x+c*t.side,(t.height+.08)/2),l.y+=t.air||0,!s);n++)c=l.distanceTo(a)/o;return l}function v0(e,t=!1){let n=e.player;return t?Tt:n.special?.selected?n.special.weapon:ht[n.weapon]}function y0(e,t=null,n=()=>!0){let r=e.player;if(r.dead||r.finish||r.ghost||r.jam||e.t<0)return null;let i=v0(e),a=Math.min(120,Math.max(i.range,r.rockets?90:45)),o=e.track.at(r.s).f,s=[];for(let c of e.vehicles){if(c===r||c.dead||c.finish||c.ghost)continue;let l=e.gap(r,c);if(l<3||l>a)continue;let u=_0(e,c,i);n(u)&&(u.clone().sub(e.muzzle(r,0)).normalize().dot(o)<.5||s.push({target:c,point:u,score:l*(c===t?.72:1)}))}s.sort((e,t)=>e.score-t.score);for(let{target:t}of s.slice(0,4)){let n=_0(e,t,Tt);if(e.sight(n.sub(e.muzzle(r,0)),!0))return t}return null}function b0(e){let t=en.filter(t=>t.slot===e);return e===`decal`&&t.sort((e,t)=>Number(c1(t.level))-Number(c1(e.level))),t}var x0=e=>e.toLocaleString(`ko-KR`)+` G`;function S0(e,t,n,r,i,o){let s=``,c=r.kit,l=!1,u=e=>C(n.owned,e);function d(e){c=e,u(e)&&(r.kit=e,r.color=n.garage[e].color,m=r.color<8?0:ae(r.color).mode,n.equipped=n.garage[e].equipped,i())}let f=!1,p=`kit`,m=r.color<8?0:ae(r.color).mode,g=`decal`,_,v=!1,y={kit:B(`차량`),color:B(`도색`),style:B(`외관`),tune:B(`성능`),special:B(`특수 무기`)};e.innerHTML=`<section class="shop"><header><h2>${B(`상점`)}</h2><strong data-gold></strong><button data-go="back">${B(`나가기 ↗`)}</button></header><nav></nav><div class="shelf"></div><footer></footer></section><div class="inspect"><b></b><span>${B(`드래그하여 회전`)}</span></div>`;let b=e.querySelector(`.shop`),x=b.querySelector(`nav`),S=b.querySelector(`.shelf`),w=b.querySelector(`footer`),T=(e,t)=>e===t?` aria-pressed="true"`:` aria-pressed="false"`;function E(e){_=Sn[e]||null,f=!1}function D(i=!1){let a=i?0:S.scrollTop,o=p===`kit`?c:r.kit,d=n.garage[o],v={...d.equipped};_&&!f&&(v[_.slot]=_.id);let C=F(v),D=nt[o],O=JSON.stringify([o,d.color,v]);s!==O&&(t.garage(o,d.color,v),s=O),e.querySelector(`.inspect b`).textContent=o!==r.kit||_&&!f&&n.equipped[_.slot]!==_.id?B(`미리보기`):D[0],b.querySelector(`[data-gold]`).textContent=x0(n.gold),x.innerHTML=Object.entries(y).map(([e,t])=>`<button data-tab="${e}"${T(p,e)}>${t}</button>`).join(``);let k=``,A=``,j=D[0],M=D[1],N=``;if(p===`kit`){let e=nt.filter((e,t)=>u(t)).length;k=`<div class="swatches"><button data-filter="all"${T(l,!1)}>${B(`전체 차량`)}</button><button data-filter="mine"${T(l,!0)}>${B(`내 차량 ·`)} ${e}</button></div><div class="cars">`+nt.map(([e],t)=>{if(l&&!u(t))return``;let n=u(t)?t===r.kit?B(`선택 중`):B(t<2?`기본 · 불러오기`:`보유 · 불러오기`):x0(se[t]);return`<button data-go="kit${t}" data-car="${t}"${T(o,t)}><small>0${t+1}</small>${e}<em class="${u(t)?`saved`:`price`}">${n}</em></button>`}).join(``)+`</div>`;let t=se[o];N=ht[fn[o].weapon].name+`　/　`+(Sn[v.special]?.name||B(`특수 무기 미장착`)),u(o)?l&&(M=le[d.color<8?0:ae(d.color).mode]+` `+(d.color<8?d.color+1:(d.color-8)%72+1)+B(` · 장착 `)+Object.keys(v).length+B(`종 · 자동 저장`)):A=`<div class="checkout"><button data-action="buy" ${n.gold<t?`disabled`:``}>${n.gold<t?x0(t-n.gold)+B(` 부족`):x0(t)+B(` 구매 · 탑승`)}</button></div>`}else if(p===`color`)j=le[m],M=B(`도색 무료 · 선택 즉시 적용`),k=`<div class="swatches">`+le.map((e,t)=>`<button data-mode="${t}"${T(m,t)}>${e}</button>`).join(``)+`</div><div class="spectrum `+(m?``:`stock`)+`">`+Array.from({length:m?72:8},(e,t)=>{let n=m?(m-1)*72+t+8:t,i=n<8?`#`+_t[n].toString(16).padStart(6,`0`):ae(n).preview;return`<button aria-label="${le[m]} ${t+1}" data-go="color${n}" data-color="${n}" style="background:${i}"${T(n,r.color)}></button>`}).join(``)+`</div>`;else{let e=p===`special`?de:b0(g);p!==`special`&&(k=`<div class="swatches">`+Object.entries(h).filter(([e],t)=>p===`style`?t<5:t>=5).map(([e,[t]])=>`<button data-slot="${e}"${T(e,g)}>${t}</button>`).join(``)+`</div>`),_||E(n.equipped[g]||e[0].id),k+=`<div class="wares">`+e.map((e,t)=>{let r=n.owned.includes(e.id),i=n.equipped[g]===e.id,a=g===`decal`?`#`+me({decal:e.id}):String(t+1).padStart(2,`0`),o=g===`decal`&&c1(e.level)?`<canvas aria-hidden="true" width="128" height="128" data-crest="${e.level}"></canvas>`:``;return`<button data-choice="${e.id}"${T(_.id,e.id)}>${o}<small>${a}</small><span>${e.name}<em>${e.duration===void 0?e.info:(e.id===`swarm`?B(`4발 × 3회`):e.duration+B(`초 연속`))+B(` · 위력 ×`)+e.mult+B(` · 대기 30초`)}</em></span><b>${i?B(`장착 중`):r?B(`보유`):x0(e.price)}</b></button>`}).join(``)+`</div>`,j=_.name,M=_.info+(p===`special`?B(` · 반동 감속 {percent}%`).replace(`{percent}`,10):``);let t=n.owned.includes(_.id),r=n.equipped[g]===_.id,i=r?`remove`:t?`equip`:`buy`;A=`<div class="checkout">${p===`special`?B(`<button data-listen>소리 듣기</button>`):``}<button data-action="${i}" ${!t&&n.gold<_.price?`disabled`:``}>${r?B(`장착 해제`):t?B(`장착하기`):n.gold<_.price?x0(_.price-n.gold)+B(` 부족`):x0(_.price)+B(` 구매 · 장착`)}</button></div>`}S.innerHTML=k;for(let e of S.querySelectorAll(`canvas[data-crest]`))l1(e,Number(e.dataset.crest));S.scrollTop=a,i&&S.querySelector(`[aria-pressed=true][data-choice]`)?.scrollIntoView({block:`nearest`}),w.innerHTML=`<b class="chosen">${j}</b><p role="status">${M}</p>${N?`<p>`+N+`</p>`:``}<div class="performance"><span>${Math.round(D[2]*3.6*C.speed)} km/h</span><span>HP ${D[5]+C.hp}</span><span>${B(`접지 +`)}${Math.round((C.grip-1)*100)}%</span><span>${B(`니트로 +`)}${Math.round((C.boost-1)*100)}%</span></div>${A}`}function O(e){p=e,c=r.kit,g=p===`style`?`decal`:p===`tune`?`engine`:`special`,E(p===`kit`||p===`color`?null:n.equipped[g]||(g===`special`?de[0]:b0(g)[0]).id)}b.onclick=async e=>{let s=e.target.closest(`button`);if(!s||s.dataset.go===`back`||(e.stopPropagation(),v))return;let u=s.dataset;if(o.unlock(),(`tab`in u||`choice`in u)&&o.sample?.src.stop(),`listen`in u)o.preview(_.id);else{if(o.event(`select`),u.tab)O(u.tab);else if(u.filter)l=u.filter===`mine`,c=r.kit;else if(u.slot)g=u.slot,E(n.equipped[g]||b0(g)[0].id);else if(u.choice)E(u.choice);else if(u.mode)m=+u.mode;else if(u.car||u.color)u.car?d(+u.car):(n.garage[r.kit].color=r.color=+u.color,i());else if(u.action){v=!0,b.inert=!0;try{if(!await So())throw Error(`sync`);let e=p===`kit`,t=e?c:r.kit;Object.assign(n,await co(n.handle,e?a(t):_.id,u.action,t)),e&&d(t),f=u.action===`remove`,o.event(`repair`)}catch(e){w.querySelector(`p`).textContent=e.status===402?B(`골드가 부족합니다.`):B(`저장에 실패했습니다. 연결을 확인하세요.`);return}finally{v=!1,b.inert=!1}}if(b.isConnected&&(D(!!(u.tab||u.slot||u.mode||u.filter)),u.slot||u.tab||u.choice)){let e={decal:2.27,engine:2.51,tire:1.26,spring:1.7,armor:1.62,turbo:.48,wing:.67,rim:1.43,bumper:2.74}[g];e!==void 0&&_&&(t.orbit=e,t.lift=g===`decal`?.42:g===`engine`?.26:.12,t.inspectTime=2.3)}}},D()}var C0={twin:[.048,.59],twinHit:[.686,.47],scatter:[1.204,.83],scatterHit:[2.082,.76],flame:[2.89,1.34],flameHit:[4.278,1.39],shell0:[5.716,.4],burst0:[6.164,.49],shell1:[6.702,.41],shell2:[7.16,1.23],burst2:[8.438,1.78],swarm:[10.266,.67],swarmBurst0:[10.984,.49],swarmBurst2:[11.522,1.57],pulse0:[13.14,.24],pulseHit0:[13.428,.24],pulse1:[13.716,.24],pulseHit1:[14.004,.24],pulse2:[14.292,.57],pulseHit2:[14.91,.81],gun0:[15.768,.58],gunHit0:[16.396,.29],gun1:[16.734,.28],gunHit1:[17.062,.29],gun2:[17.4,.28],gunHit2:[17.728,.55],gun3:[18.326,.28],gunHit3:[18.654,.29],gun4:[18.992,.58],gunHit4:[19.62,.29],gun5:[19.958,.28],gunHit5:[20.286,.29],gun6:[20.624,.28],gunHit6:[20.952,.29],gun7:[21.29,.58],gunHit7:[21.918,.29],gun8:[22.256,.58],gunHit8:[22.884,.55],rocket:[23.482,1.84],rocketHit:[25.37,2.61]};function w0(e,t){if(t.numberOfChannels!==2||Object.values(C0).some(([e,n])=>e+n>t.duration))return;let n=t.sampleRate,r={};for(let[i,[a,o]]of Object.entries(C0)){let s=Math.round(a*n),c=e.createBuffer(2,Math.round(o*n),n);for(let e=0;e<2;e++){let r=c.getChannelData(e);if(r.set(t.getChannelData(e).subarray(s,s+r.length)),i===`flame`||i===`flameHit`){let e=Math.round(n*.32),t=Math.round(n*.91),i=Math.round(n*.062);for(let n=0;n<i;n++){let a=n/i;r[t-i+n]=r[t-i+n]*Math.sqrt(1-a)+r[e-i+n]*Math.sqrt(a)}}}r[`cue-`+i]=c}return r}function T0(e,t,n,r,i,a=e){let o=e.jets??=new WeakMap,s=o.get(a);s||o.set(a,s={});let c=s[t],l=c&&n<c.until?c:e.play(`cue-`+t,0,1,!0,n,e.fx,i);l&&(l!==c&&(l.src.loopStart=.32,l.src.loopEnd=.91,s[t]=l),l.until=n+.14,l.gain.cancelScheduledValues(n),l.gain.setTargetAtTime(r,n,.006),l.gain.setTargetAtTime(0,l.until,.066),l.src.stop(l.until+.36))}function E0(e,t){let n=e[t]??0;return e[t]=(n+1)%9,n}function ev(e,t,n,r){if(!e.buffers?.[`cue-twin`])return!1;let i=t.special||t.kind;if(![`twin`,`shell`,`scatter`,`flame`,`swarm`,`pulse`,`gun`,`rocket`].includes(i))return!1;if(i===`swarm`&&t.socket||i===`twin`&&t.side===-1)return!0;let a=e.ac.currentTime+n/343,o=.23/(1+.052*n);return i===`flame`?T0(e,i,a,o*.48,r,t.owner):i===`gun`?e.play(`cue-gun`+E0(e,`rivalReport`),o,1,!1,a,e.fx,r):e.play(`cue-`+i+(i===`shell`||i===`pulse`?t.pulseIndex??0:``),o,.965,!1,a,e.fx,r),!0}function tv(e,t,n,r,i){if(!e.buffers?.[`cue-twin`])return!1;let a=(t,n,i=0,a=0,o=1)=>e.play(`cue-`+t,n,o,!1,r+a,e.fx,i);switch(t){case`gun`:return!n?.special&&(a(`gun`+E0(e,`gunReport`),.87),!0);case`rocket`:return!n?.special&&(a(`rocket`,.61),!0);case`twin`:return n.side!==-1&&a(`twin`,.92,0,0,1+(i-1)*.45),!0;case`scatter`:return a(`scatter`,1.16,0,0,1+(i-1)*.36),!0;case`pulse`:return a(`pulse`+(n.pulseIndex??0),.91,0,0,1+(i-1)*.12),!0;case`shell`:return a(`shell`+(n.pulseIndex??2),1.18,(n.side||0)*.09,0,1+(i-1)*.23),!0;case`flame`:return T0(e,`flame`,r,.59,0),!0;case`swarm`:return a(`swarm`,1.11,0,0,1+(i-1)*.41),!0;case`strike`:{let t=n.distance||0,o=t/343,s=Math.min(.78,Math.max(-.78,(n.lateral||0)*.1+(n.impactX||0)*.11)),c=1/(1+t*.013);if(n.kind===`gun`&&!n.special)return a(`gunHit`+E0(e,`gunContact`),.67*c,s,o),!0;if(n.kind===`rocket`&&!n.special)return!0;if(n.kind===`pulse`)return a(`pulseHit`+(n.pulseIndex??0),.7*c,s,o,1+(i-1)*.16),!0;if(n.kind===`flame`)return T0(e,`flameHit`,r+o,.415*c,s),!0;if(n.kind!==`twin`&&n.kind!==`scatter`)return!1;let l=e.cueHits??=new WeakMap,u=l.get(n.c);if(u?.kind===n.kind&&r-u.time<.075)return!0;l.set(n.c,{time:r,kind:n.kind});let d=n.part===`rear`?.97:n.part===`hood`?1.055:1;return a(n.kind+`Hit`,c*(n.kind===`twin`?.75:.92),s,o,d*(1+(i-1)*.36)),!0}case`detonate`:{let t=n.special===`swarm`,o=n.kind===`rocket`&&!n.special;if(!t&&!o&&n.kind!==`shell`)return!1;let s=n.dist||0;if(s>120)return!0;let c=Math.max(-.84,Math.min(.84,(n.lateral||0)/Math.max(6,s*.38))),l=1.27/(1+.026*s);if(o)return a(`rocketHit`,l,c,s/343),!0;let u=(n.pulseIndex??2)===2;if(t){let t=r-(e.swarmImpact??-1)<.115;t?l*=.23:e.swarmImpact=r,u&&=!t}return a((t?`swarmBurst`:`burst`)+(u?2:0),l,c,s/343,1+(i-1)*.28),!0}default:return!1}}var nv=[{url:new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/nitro-overdrive-1-B6rmfkqZ.mp3`,``+import.meta.url).href,gain:1.059},{url:new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/nitro-overdrive-2-BI0WV-M1.mp3`,``+import.meta.url).href,gain:1.096},{url:new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/grand-prix-eurobeat-DKEeDU5B.mp3`,``+import.meta.url).href,gain:1.109},{url:new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/turbo-horizon-1-cgj4woyu.mp3`,``+import.meta.url).href,gain:1.096},{url:new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/turbo-horizon-2-Df5QDS_N.mp3`,``+import.meta.url).href,gain:1.084}];function rv(e,t=nv,n=Math.random){let r=[],i,a,o,s=new Set,c=!1;function l(t){c=t;let n=(c?.7:.45)*i.gain;e.volume!==n&&(e.volume=n)}function u(t){e.src=t,e.play().catch(()=>{})}function d(){if(!r.length){if(r=t.filter(e=>!s.has(e)),!r.length)return;for(let e=r.length-1;e>0;--e){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}if(r.length>1&&r[0]===a){let e=1+Math.floor(n()*(r.length-1));[r[0],r[e]]=[r[e],r[0]]}}i=r.shift(),l(c),o=i.url.replace(/^https:\/\/cdn\.jsdelivr\.net\/gh\/fdx5\/wreckfang@/,`https://raw.githubusercontent.com/fdx5/wreckfang/`),u(i.url)}return e.addEventListener(`ended`,()=>{a=i,s.clear(),d()}),e.addEventListener(`error`,()=>{if(o!==i.url){let e=o;o=i.url,u(e)}else s.add(i),d()}),e.loop=!1,e.preload=`auto`,d(),l}var{PI:iv,sin:av,cos:ov,tan:sv,exp:cv,tanh:lv,min:uv,max:dv}=Math,fv=2*iv,pv=e=>dv(0,uv(1,e)),mv=e=>pv(e)**2*(3-2*pv(e));function hv(e){let t=0,n=0;return(r,i,a)=>{let o=sv(iv*uv(i,e*.45)/e),s=(r-(o+1/a)*t-n)/(1+o*(o+1/a)),c=o*s+t;t=o*s+c;let l=o*c+n;return n=o*c+l,{low:l,band:c/a}}}function gv(e,t){let n=911+t*77,r=()=>(n=Math.imul(1664525,n)+0x3c6ef35f>>>0)/0x80000000-1,[i,a,o,s,c,l]=Array.from({length:6},()=>hv(e));return e=>{let n=r(),u=1.1*av(fv*(105*e+5*(1-cv(-26*e))))*cv(-11*e)+1.5*a(n,900,.8).band*cv(-24*e),d=mv(e/.3),f=(e>.015?1-cv((.015-e)/.035):0)*(.35+.65*cv(-2.3*dv(0,e-.12)))*(1-mv((e-.9)/.8)),p=380+1500*d-900*mv((e-.35)/1.1),m=(1.7*s(n,p,.9).band+1.25*c(n,p*.42,1).band)*(1+2.52*o(r(),38,.7).low),h=e-.24-.1*t,g=.75*l(n,3600-1900*mv((e-.2)/.7),.6).band/(1+22*h*h);return .398*(u+1.25*i(f*(1.5*m+.8*g),2600+1600*d-2200*mv((e-.4)/.9),.75).low)}}function _v(e){let t=uv(32e3,e.sampleRate),n=73311;function r(r,i,a=!1,o=!1){let s=Math.round(r*t),c=e.createBuffer(a?2:1,s,t),l=o?Math.round(.086*t):0;for(let e=0;e<c.numberOfChannels;e++){let r=c.getChannelData(e),a=0,u=0,d=0;for(let c=0;c<s+l;c++){n=Math.imul(1664525,n)+0x3c6ef35f>>>0;let f=n/0x80000000-1;a+=.021*(f-a),u+=.102*(f-u),d+=.45*(f-d);let p=.94*lv(i(c/t,a,u-a,d-u,f-d,e));if(!o)r[c]=p*uv(1,c/24,(s-1-c)/124);else if(c<s)r[c]=p;else{let e=c-s,t=iv*.5*e/l;r[e]=ov(t)*p+av(t)*r[e]}}}return c}let i,a=(e,t,n,r)=>fv*(t*e+(n-t)*(1-cv(-r*e))/r);return{unload:r(.46,(e,t,n,r,i)=>.74*av(a(e,82,196,30))*cv(-21*e)+(.62*r+.29*i)*cv(-34*e)+(.29*av(1298*e)+n)*cv(-17*e)+(4.5*t+1.65*n+.33*r)*(1-cv(-25*e))*cv(-7*e)),strut:r(.68,(e,t,n,r)=>{let i=a(e,47,135,33);return(1.43*av(i)+.67*av(i*2.07)+.22*av(1332*e))*cv(-9.8*e)+(5.8*t+2*n)*cv(-12*e)+(r*2.9+.72*av(2894*e))*cv(-53*e)}),bite:r(.31,(e,t,n,r,i)=>{let o=av(a(e,516,1160,16)+n*.85);return(2.63*n+1.85*r+.56*i)*cv(-19*e)+o*(1-cv(-65*e))*cv(-18*e)*.51+av(932*e)*.47*cv(-18*e)}),grit:r(.55,(e,t,n,r,i)=>{let a=dv(0,av(354*e+5*av(97*e))+.37*ov(720*e));return(3.7*n+(2.1*r+.94*i)*a+3.1*t)*cv(-8.8*e)}),rushAir:r(1.24,(e,t,n,r,i,a)=>(4.25*t+1.23*n+.32*r+.036*i)*(.82+.14*av(14*e+a)+.08*ov(31*e)),!0,!0),surge:r(1.7,(e,n,r,a,o,s)=>(e===0&&(i=gv(t,s)),i(e)),!0),slab:r(1.35,(e,t,n,r)=>1.7*av(a(e,31,92,16))*cv(-4.4*e)+.5*av(fv*61*e)*cv(-3.1*e)+.24*av(fv*173*e)*cv(-5.2*e)+(6.2*t+2.1*n)*cv(-7*e)+2.4*r*cv(-44*e)),girder:r(.39,(e,t,n,r)=>{let i=e=>e<0?0:(.53*av(492*e)+.42*av(977*e)+.32*av(1914*e)+.21*av(3276*e))*cv(-19*e);return i(e)+.69*i(e-.043)+(n*2.1+r*1.44)*cv(-35*e)+t*3.2*cv(-12*e)}),overTop:r(.84,(e,t,n,r,i,o)=>{let s=e-.114-.057*o,c=1/(1+86*s*s);return(1-cv(-37*e))*c*(t*4.7+n*1.49+r*.64+.26*av(a(e,87,370,7.1)))+.59*cv(-5*e)*av(a(e,52,145,10))})}}function vv(e,t,{c:n,impact:r,dirt:i,mega:a}){let o=e.ac.currentTime,s=dv(.68,uv(1.9,n.mass)),c=pv(n.v/87),l=(.93+.13*c)/s**.23,u=(t,n,r,i=0,a=0)=>e.play(t,n,r,!1,o+i,e.fx,a);if(t===`booster`)u(`surge`,.74,.93+.12*c);else if(t===`trick`)u(`overTop`,.7,1.22);else if(t===`land`&&a&&u(`slab`,.95,1.04/s**.2),t===`land`){let e=.27+.73*r;u(`strut`,.93*e,l),u(i?`grit`:`bite`,e*.61,l*1.03,.003,-.43),u(`strut`,.48*e,.82*l,.034+.035*(1-c),.22),u(i?`grit`:`bite`,e*.4,.81*l,.084,.51)}else t===`launch`?(u(`unload`,.51+.28*c,l),a&&(u(`overTop`,.9,.72,.03),u(`surge`,.5,1.06))):t===`loop`?(u(`girder`,.77,l),u(`unload`,.44,l*.78,.056)):t===`inverted`?u(`overTop`,.86,.84+.33*c):t===`loopExit`&&(u(`strut`,.46,l*.96),u(`bite`,.31,l,.035),u(`unload`,.34,l*1.19,.092))}function yv(e,t,n,r){let i=t?.player,a=n&&i.flight&&!i.flight.miss,o=i?.act?.type,s=o===`loop`||o===`roll`||o===`invert`,c=n&&i.inLoop&&(s||t.track.stunt?.span);if(!a&&!c){e.rushBed&&=(e.rushBed.gain.setTargetAtTime(0,r,.025),e.rushBed.src.stop(r+.16),null),e.lastBeam=-1;return}let l=pv(i.v/90);e.rushBed||=e.play(`rushAir`,0,1,!0,r);let u=e.rushBed,d,f;if(c){let n=s?{start:t.track.sky.start+i.act.start,span:i.act.end-i.act.start}:t.track.stunt,a=dv(0,uv(n.span,i.s%t.track.length-n.start)),o=fv*(i.act?.turns??1)*a/n.span,c=Math.floor(a/12),u=.5+.5*ov(o),p=.5-.5*av(o);d=.12+.11*u+.19*l+.08*p,f=.53+.55*l+.25*p,c!==e.lastBeam&&c>0&&a<n.span-3&&e.play(`girder`,(.08+.28*u)*(.55+.65*l),.63+.46*l,!1,r,e.fx,c%2?.52:-.52),e.lastBeam=c}else{let e=pv(-i.flight.vy/19);d=.25+.29*l+.16*e,f=.7+.43*l+.18*e}u.gain.setTargetAtTime(d,r,.051),u.src.playbackRate.setTargetAtTime(f,r,.064)}function bv(e){let{sin:t,exp:n,tanh:r,PI:i}=Math,a=i*2,o=20868;function s(t,i){let s=e.sampleRate,c=e.createBuffer(1,Math.round(s*t),s),l=c.getChannelData(0),u=0,d=0,f=1-n(-a*410/s),p=1-n(-a*3100/s);for(let e=0;e<l.length;e++){o=Math.imul(o,1664525)+0x3c6ef35f>>>0;let t=o/0x80000000-1;u+=(t-u)*f,d+=(t-d)*p;let a=e/s;l[e]=.91*r(i(a,u,d-u,t-d))*(1-n(-a*2600))*Math.min(1,(l.length-1-e)/96)}return c}let c=(e,t,r,i)=>a*(t*e+r*(1-n(-i*e))/i);return{pulseLaunch:s(.31,(e,r,i,a)=>{let o=c(e,73,233,68),s=(1.36*t(o)+.54*t(o*2.01)+.34*t(o*3.013))*n(-e*21),l=c(e,302,1770,39),u=t(l+1.31*t(l*.49)*n(-e*22))+.44*t(l*1.51),d=(a*.92+i*1.42)*n(-e*147);return s+u*.68*n(-e*31)+d+(r*3.8+i*.74)*n(-e*19)}),pulseTail:s(.54,(e,r,i)=>{let a=c(e,53,68,26),o=t(a)+.38*t(2.02*a)+.23*t(3.06*a);return(1-n(-e*89))*((o+r*1.83)*n(-e*9)+i*.57*n(-e*15))}),pulseImpact:s(.26,(e,r,i,o)=>{let s=c(e,123,328,69),l=1.26*t(s)+.59*t(s*2.04)+1.38*i,u=t(a*1743*e+.8*o)+.7*t(a*2749*e)+o;return(l+r*2.7)*n(-e*24)+u*.61*n(-e*67)}),railLaunch:s(.82,(e,r,i,a)=>{let o=c(e,54,182,53),s=t(o)+.59*t(o*2.008)+.38*t(o*3.03),l=(1.84*i+.53*a+1.16*t(c(e,351,1950,158)))*n(-e*103),u=Math.max(0,e-.042),d=(1-n(-u*290))*n(-u*34)*(t(c(u,143,338,75))+1.49*i);return l+s*1.45*n(-e*12)+.81*d+(r*5.8+i*1.13)*n(-e*12.8)+r*1.74*n(-e*5.4)}),railEcho:s(1.24,(e,r,i)=>(1-n(-e*57))*n(-e*4.7)*(.72*(t(c(e,41,49,13))+.41*t(a*91*e))+4.9*r+i*.63)*(1+.21*t(e*49))),railImpact:s(.43,(e,r,i,o)=>{let s=c(e,86,402,67),l=t(a*417*e+.68*i)+.49*t(a*751*e)+.32*o;return(1.42*t(s)+4.65*r+1.82*i)*n(-e*17)+l*.86*n(-e*31)})}}var xv=[[`crossplane`,840,3120,6240,6950,.056,365,0,0,.95],[`pickup`,720,2400,4800,5380,.087,249,0,0,.4],[`flatplane`,1080,4080,7800,8660,.036,764,1,.85,.67],[`formula`,2040,6600,12720,14900,.022,1220,0,0,.35],[`triple`,1320,3960,8040,9050,.039,598,0,0,.68],[`blower`,960,3e3,5760,6690,.069,407,.62,0,1.34],[`diesel`,600,1440,2400,2660,.128,202,.87,.38,0],[`boxer`,960,3600,6720,7850,.045,476,1.1,1,1.22]].map(([e,t,n,r,i,a,o,s,c,l])=>({family:e,idle:t,mid:n,high:r,limit:i,inertia:a,intake:o,compressor:s,relief:c,overrun:l})),Sv=[new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/bank-0-Bv8Z0pqH.mp3`,``+import.meta.url).href,new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/bank-1-DoMP5w8l.mp3`,``+import.meta.url).href,new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/bank-2-fdT3OoN6.mp3`,``+import.meta.url).href,new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/bank-3-pL_dksfT.mp3`,``+import.meta.url).href,new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/bank-4-C2fBUJO7.mp3`,``+import.meta.url).href,new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/bank-5-C-7mQ2PF.mp3`,``+import.meta.url).href,new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/bank-6-hjt-bVzv.mp3`,``+import.meta.url).href,new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/bank-7-CusMr4d-.mp3`,``+import.meta.url).href,new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/tyres-B5YdIq7x.mp3`,``+import.meta.url).href],Cv=e=>Math.max(0,Math.min(1,e)),wv=(e,t,n,r)=>e+(t-e)*-Math.expm1(-n/r),Tv=e=>Math.sin(1.57079633*Cv(e));function Ev(e,t){return e.banks=[],Promise.all(Sv.map(async(n,r)=>{try{let i=await e.ac.decodeAudioData(await t(n)),a=r===8?3:5;if(i.duration<a*2.2-.065)return;let o=i.duration-a*2.2>.025?.033:0;e.banks[r]=Array.from({length:a},(t,n)=>{let r=e.ac.createBuffer(1,2*i.sampleRate,i.sampleRate),a=Math.round((.1+2.2*n+o)*i.sampleRate),s=r.getChannelData(0);s.set(i.getChannelData(0).subarray(a,a+s.length));let c=s[0]-s[s.length-1];for(let e=0;e<48;e++)s[s.length-1-e]+=c*(1-e/48)**2;return r})}catch{}}))}function ey(e,t,n,r=0){let{idle:i,limit:a}=t,o=e.braking?0:e.throttle,s=Cv((e.rev-.115)/.885),c=e.flight?o*.17*(1-Math.exp(-e.flight.elapsed*9)):0,l=e.impactTime>0?.067*e.landingLoad*Math.exp(-12*(.4-e.impactTime)):0,u=Cv((n<0?.19+.08*Math.sin(8*n):s)+c-l+.067*r);return i+(a-i)*u}function ty(e,t,n,r){let i=e.createBufferSource(),a=e.createGain();return i.buffer=t,i.loop=!0,a.gain.value=0,i.connect(a),a.connect(n),i.start(r),{src:i,amp:a.gain}}function ny(e,t,n,r,i=.027){e.amp.setTargetAtTime(t,r,i),e.src.playbackRate.setTargetAtTime(Math.max(.26,Math.min(2.4,n)),r,.013)}function ry(e,t){for(let n of e)n.amp.setTargetAtTime(0,t,.032),n.src.stop(t+.19)}function iy(e,t,n){let r=e.ac,i=xv[t.kit],a=r.createBiquadFilter();a.type=`lowpass`,a.Q.value=-2,a.frequency.value=4200;let o=r.createBiquadFilter();o.type=`peaking`,o.Q.value=1.35,o.frequency.value=i.intake,a.connect(o),o.connect(e.fx);let s=e.banks[t.kit].map(e=>ty(r,e,a,n));if(i.compressor){let t=r.createBiquadFilter();t.type=`bandpass`,t.Q.value=4.3,t.connect(e.fx);let i=ty(r,e.buffers.jet,t,n),a=r.createOscillator(),o=r.createGain();a.type=`sine`,o.gain.value=0,a.connect(o),o.connect(e.fx),a.start(n),s.push(i,{src:a,amp:o.gain,air:t})}return{kit:t.kit,profile:i,layers:s,exhaust:a,inlet:o,rpm:ey(t,i,0),pressure:0,load:0,previous:n,release:n+.21}}function ay(e,t,n,r){let i=t&&e.banks?.[t.kit];if(e.voice&&(!i||e.voice.kit!==t.kit)&&(ry(e.voice.layers,r),e.voice=null),!i)return!1;let a=e.voice??=iy(e,t,r),{profile:o,layers:s}=a,c=Math.min(.12,Math.max(0,r-a.previous));a.previous=r;let l=t.braking?0:t.throttle,u=t.shift/.19,d=u>0&&!t.upswing?Math.sin(u*Math.PI):0,f=u>0&&t.upswing?Math.sin(u*Math.PI)**1.2:0,p=ey(t,o,n,d);a.rpm=wv(a.rpm,p,c,t.shift?.021:o.inertia*(p>a.rpm?1:1.48));let m=o.family===`diesel`?.09:o.family===`formula`?.48:.265,h=n<0?.4:Math.max(l,d*m);a.load=wv(a.load,h,c,h>a.load?.037:.058),a.pressure=wv(a.pressure,a.load*Cv(a.rpm/o.mid-.22),c,a.load>.4?.32:.18);let g=a.rpm*(1+.0034*Math.sin(45*r)+.012*Math.sin(23*r)*Cv(2-a.rpm/o.idle)),_=Cv((g-o.idle)/(o.limit-o.idle)),v=a.load*(1-.78*f),y=Cv((g-o.idle*1.05)/(o.mid*.82-o.idle)),b=Cv((g-o.mid*.99)/(o.high*.89-o.mid*.99)),x=[.82,.87,.75,.59,.73,.82,.82,.78][t.kit],S=Tv(y)*(1-.25*f)*x,C=(.46+.29*_+.09*t.thrust)*Tv(v)*S,w=Tv(1-v)*S*(t.braking?.49:.429)*(o.family===`diesel`?1.12:1);if(ny(s[0],(.38+.15*v)*Tv(1-y),g/o.idle,r),ny(s[1],C*Tv(1-b),g/o.mid,r),ny(s[2],C*Tv(b),g/o.high,r),ny(s[3],w*Tv(1-b),g/o.mid,r),ny(s[4],w*Tv(b),g/o.high,r),a.exhaust.frequency.setTargetAtTime(1150+1950*_+v*(3300+1.44*o.intake)+d*1510,r,.036),a.inlet.frequency.setTargetAtTime(o.intake*(.64+.6*_),r,.041),a.inlet.gain.setTargetAtTime(.8+2.1*v,r,.047),o.compressor){let e=o.family===`blower`,t=e?_:a.pressure,n=e?310+g*.175:o.family===`diesel`?432+920*t:940+1490*t,i=o.compressor*t*(.52+.48*v);ny(s[5],.112*i,.64+.51*t,r),s[6].air.frequency.setTargetAtTime(n*1.38,r,.061),s[6].src.frequency.setTargetAtTime(n+4*Math.sin(79*r),r,.039),s[6].amp.setTargetAtTime((e?.023:.012)*i,r,.039)}if(l>.67)a.armed=!0;else if(l<.24&&a.armed&&(a.armed=!1,_>.28&&r>a.release)){if(a.release=r+.36,o.relief){let t=e.play(`jet`,.245*o.relief*a.pressure,1.34,!1,r);t.src.playbackRate.exponentialRampToValueAtTime(.41,r+.22),t.gain.exponentialRampToValueAtTime(1e-4,r+.32),t.src.stop(r+.33)}if(o.overrun){let t=_*o.overrun;e.play(`crackle`,.136*t,.68+.39*_,!1,r+.048,e.fx,-.2),t>.56&&e.play(`bark`,.086*t,.64+.12*_,!1,r+.13,e.fx,.15)}}return!0}function oy(e,t,n,r,i){let a=e.banks?.[8];if(!a)return;if(t&&n===2&&e.ac.createStereoPanner&&(e.sprayLeft||e.sprayRight||e.spray)){e.spray??=[-.82,.82].map(t=>{let n=e.ac.createStereoPanner();n.pan.value=t,n.connect(e.fx);let r=e.ac.createBiquadFilter();return r.type=`highpass`,r.frequency.value=680,r.Q.value=-3,r.connect(n),ty(e.ac,a[1],r,i)});let n=1.05+.38*Cv(t.v/83);ny(e.spray[0],.32*e.sprayLeft,n,i,.084),ny(e.spray[1],.32*e.sprayRight,n*1.087,i,.084)}else e.spray&&=(ry(e.spray,i),null);if(!t){e.tyres&&ry(e.tyres,i),e.tyres=null;return}let[o,s,c]=e.tyres??=a.map(t=>ty(e.ac,t,e.fx,i)),l=Cv(t.v/83),u=t.flight||r?0:Math.sqrt(l),d=n===2;ny(o,u*Cv((t.scrub-.09)*1.3)**1.25*(d?.13:.24),.74+.19*l+.11*t.scrub,i,.049),ny(s,d?.222*u*(.52+l):0,.72+.34*l,i,.12),ny(c,u*(d?.054:n===3?.062:.104),.63+.62*l,i,.078)}function sy(e,t,n){let r=t.x-e.x,i=Math.hypot(n,r,1.25),a=(n*(t.v-e.v)+r*(t.side-e.side))/i,o=343/(343+Math.max(-46,Math.min(46,a))),s=.96*r/i,c=Math.abs(t.v),l=Math.max(0,Math.min(1,(c-(t.gear-1)*13)/13)),u=t.spec?t.spec.heavy?.68:.94:fn[t.kit].engine;return{pan:s,pitch:(.31+.33*l+.0045*c)*u*o,volume:Math.max(0,1-i/58)**2*(.053+.14*Math.min(1,c/35))*(t.shift>.09?.62:t.turbo?1.21:.85)/(1+.063*i),doppler:o}}function cy(e,t){let n=e.c,r=e.impactX??-(n.hitSide||0),i=Math.max(-1,Math.min(1,r/(n.halfWidth||1))),a=n.id?Math.max(-.78,Math.min(.78,(e.lateral||0)*.1+i*.11)):i*.72,o=Math.max(.7,Math.min(2.1,n.mass||1)),s=(e.part===`rear`?112:e.part===`hood`?168:e.part===`front`?127:191)*(1+.22*Math.abs(i))/Math.sqrt(o),c=1-.55*Math.exp(-Math.max(0,t)/.126);return{pan:a,frequency:s,energy:Math.min(1,Math.sqrt((e.amount||4)/17)),recovery:c}}function ly(e,t,n=e.at(t)){let r=(t%e.length+e.length)%e.length;return n.cave?.59:e.id===2&&r>=610&&r<2440&&r%610<72?.36:M[e.id].some(([e,t])=>r>=e&&r<t)?.088:e.id===4?.124:.036}function uy(e,t,n){let r=e.createGain(),i=e.createBiquadFilter();r.gain.value=0,i.type=`lowpass`,i.frequency.value=3440,i.Q.value=.31,t.connect(r),r.connect(i);let a=[];for(let[t,r,o]of[[.037,-.71,.56],[.067,.78,.48],[.121,-.36,.3],[.192,.45,.19],[.284,-.11,.118]]){let s=e.createDelay(.32),c=e.createGain();if(s.delayTime.value=t,c.gain.value=o,a.length<2&&a.push({delay:s.delayTime,volume:c.gain,level:o}),i.connect(s),s.connect(c),e.createStereoPanner){let t=e.createStereoPanner();t.pan.value=r,c.connect(t),t.connect(n)}else c.connect(n)}return{gain:r.gain,early:a,tone:i.frequency}}function dy(e,t,n){let r=Math.max(1.35,n-e*t);return{lag:Math.min(.25,2*r/343),gain:Math.min(1.32,13/(r+3))}}function fy(e,t,n){if(e<-1||e>29||n<=8)return 0;let r=t/(1.65+.132*e);return Math.min(1,(n-8)/51)*Math.min(1,(e+1)/3)*(1-e/29)**2/(1+r**4)}function py(e,t,n,r,i){let a=t?.player,o=e.room,s=n?ly(t.track,a.s,i):0;if(o.gain.setTargetAtTime(s,r,.103),n){let e=(s>.4?11.6:s>.1?14:19)+(i?.widthDelta||0);for(let t=0;t<2;t++){let{lag:n,gain:i}=dy(a.x??0,t?1:-1,e),s=o.early[t];s.delay.setTargetAtTime(n,r,.116),s.volume.setTargetAtTime(i*s.level,r,.088)}o.tone.setTargetAtTime(s>.4?3850:t.track.id===3?1620:2770,r,.1)}let c=n&&t.track.id===2&&!i?.dirt&&!a.flight;e.sprayLeft=e.sprayRight=0;for(let i=1;i<Math.max(t?.vehicles.length||0,e.traffic.length);i++){let o=t?.vehicles[i],s=n&&o?t.gap(a,o):1/0,l=e.traffic[i];if(!o||Math.abs(s)>58||o.dead||o.ghost||o.finish&&o.runout>=8){l&&(l.gain.setTargetAtTime(0,r,.042),l.src.stop(r+.22),e.traffic[i]=null);continue}let u=sy(a,o,s);if(c&&!o.flight&&s>-1&&s<29&&!t.track.at(o.s).dirt){let t=o.x-a.x;e.sprayLeft=Math.max(e.sprayLeft,fy(s,t+1.12,o.v)),e.sprayRight=Math.max(e.sprayRight,fy(s,t-1.12,o.v))}let d=!o.spec&&e.banks?.[o.kit],f=d?`drive`+o.kit:o.mass>1.2?`power`:i%2?`engine`:`rev`;if(d&&(e.buffers[f]=d[1]),l&&(l.key!==f||l.fallback&&e.buffers[f])&&(l.gain.setTargetAtTime(0,r,.04),l.src.stop(r+.19),l=null),!l){let t=e.buffers[f]?f:`motor`,n=e.ac.createStereoPanner?.();n?.connect(e.fx);let r=d?1:{power:1,engine:1.82,rev:1.78,motor:2.15}[t];l=e.traffic[i]={...e.play(t,0,u.pitch*r,!0,0,n||e.fx),rate:r,key:f,fallback:t===`motor`,pan:n,z:s,next:0}}l.pan?.pan.setTargetAtTime(u.pan,r,.035);let p=d&&xv[o.kit],m=p?ey(o,p,t.t)/p.mid*u.doppler:u.pitch*l.rate,h=p?u.volume*(.62+.45*o.throttle):u.volume;l.gain.setTargetAtTime(h,r,.054),l.src.playbackRate.setTargetAtTime(m,r,.048);let g=Math.abs(o.v-a.v);if(l.z>0!=s>0&&Math.abs(l.z-s)<8&&g>5&&r>l.next&&Math.abs(o.x-a.x)<8){l.next=r+1.3;let t=e.play(`wind`,0,2.19,!1,r,e.fx,u.pan);t.gain.linearRampToValueAtTime(.24+Math.min(.43,g*.017),r+.051),t.gain.exponentialRampToValueAtTime(1e-4,r+.418),t.src.playbackRate.exponentialRampToValueAtTime(.76,r+.33),t.src.stop(r+.44)}l.z=s}}var my={events:new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@cb126262defa4afd9df8dc7a60b6b583f0733b0d/assets/weapon-events-DPTm3IxJ.mp3`,``+import.meta.url).href,phantom:new URL(new URL(`phantom-beam-C0XasCCT.wav`,import.meta.url).href,``+import.meta.url).href,siege:new URL(new URL(`goliath-siege-DZIolObI.wav`,import.meta.url).href,``+import.meta.url).href,ion:new URL(new URL(`ion-contact-CvSfIV2j.wav`,import.meta.url).href,``+import.meta.url).href};async function hy(e){let t=async e=>{let t=await fetch(e,{signal:AbortSignal.timeout?.(12e3)});if(!t.ok)throw Error(`Shot unavailable`);return t.arrayBuffer()};try{return await t(e)}catch(n){let r=e.replace(`cdn.jsdelivr.net`,`fastly.jsdelivr.net`);if(r===e)throw n;return t(r)}}var gy=Math.PI*2,_y=class{constructor(e){this.s=e}loadSamples(){this.samples??=[...Object.keys(my),`avenger`,`swarm`,`prism`,`power`,`coast`,`coil`,`vent`,`breach`,`hammer`,`blastwave`,`flash`,`boom`,`whip`,`engine`,`idle`,`rev`,`load`,`wreck`,`cannon`,`blast`,`sub`,`smash`,`shards`,`rip`,`bark`,`smack`,`rupture`,`pulse`,`punch`,`crackle`,`slug`,`report`].map(async t=>{try{return my[t]?[t,await hy(my[t])]:[t,await e(`audio/`+t+`.wav`)]}catch{}})}unlock(){if(!this.disabled)try{this.startAudio()}catch{this.disabled=!0;let e=this.ac;this.ac=null,this.song?.pause(),e?.close?.()?.catch(()=>{})}}startAudio(){if(this.ac){this.ac.state!==`running`&&this.ac.resume().catch(()=>{}),this.song?.paused&&!this.song.error&&!this.song.ended&&this.song.play().catch(()=>{});return}let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;let t=this.ac=new e,n=t.createDynamicsCompressor();n.threshold.value=-13,n.knee.value=8,n.ratio.value=5,n.attack.value=.004,n.release.value=.2,n.connect(t.destination),this.master=t.createGain(),this.master.connect(n),this.music=t.createGain(),this.pocket=t.createBiquadFilter(),this.pocket.type=`peaking`,this.pocket.frequency.value=320,this.pocket.Q.value=.74,this.music.connect(this.pocket),this.pocket.connect(this.master),this.fx=t.createGain();let r=t.createBiquadFilter();r.type=`highpass`,r.frequency.value=24,r.Q.value=-3.01,this.fx.connect(r),r.connect(this.master),this.apply();let i=(e,n)=>{let r=t.createBuffer(1,Math.floor(t.sampleRate*e),t.sampleRate),i=r.getChannelData(0),a=0,o=0;for(let e=0;e<i.length;e++){let r=Math.random()*2-1;a+=(r-a)*.023,o+=(r-o)*.27,i[e]=n(e/t.sampleRate,r,a,o,e/i.length)*Math.min(1,(i.length-e)/80)}return r},{exp:a,sin:o,tanh:s}=Math;this.buffers={laser:i(.62,(e,t,n,r)=>{let i=gy*(156*e+118*(1-a(-e*13.8))),c=1-a(-e*680),l=o(i+.58*o(i*2.01)*a(-e*15)),u=o(i*1.018+.45*o(e*68)),d=o(gy*(77*e+14*(1-a(-e*64))));return c*s((l+.36*u+.22*o(i*1.502))*a(-e*7.9)+.88*d*a(-e*20)+.54*(t-r)*a(-e*85)+(r-n)*.36*a(-e*9))}),pingPlate:i(.37,(e,t,n,r)=>{let i=gy*e;return s((o(908*i)+.6*o(1722*i)+.48*o(2751*i))*a(-e*25)*.425+(t-r)*a(-e*135)*1.6+o(i*206)*a(-e*33)+r*2.7*a(-e*37))}),bolt:i(.32,(e,t,n,r)=>{let i=gy*(84*e+12*(1-a(-e*51)));return s(o(i)*1.32*a(-17*e)+(r-n)*a(-e*26)*3.4+(t-r)*a(-e*154))}),...bv(t),..._v(t),torchRoar:i(1.5,(e,t,n,r)=>{let i=.73+.12*o(e*gy*19)+.1*o(e*gy*7);return s((n*5.7+.36*r+.12*o(e*gy*66))*i)}),arc:i(.34,(e,t,n,r)=>{let i=o(gy*(630*e+29*(1-a(-e*57)))+1.35*r);return(1-a(-e*850))*s((r-n)*2.1*a(-e*13)+i*.54*a(-e*23)+(t-r)*.45*a(-e*21))}),motor:i(2,(e,t,n,r,i)=>{let a=e*gy*23;return s(.42*o(2*a)+.55*o(a*4+.3*o(2*a))+.31*o(8*a)+.2*o(12*a)+.16*o(9*a)+.07*o(17*a)+.53*r*(.7+o(4*a))+.65*n)*Math.min(1,i*300)}),gravel:i(5.71,(e,t,n,r,i)=>(1.53*n+.17*r)*Math.min(1,i*520)),sand:i(3.17,(e,t,n,r,i)=>(.68*(r-n)+.08*t)*Math.min(1,i*340)),skid:i(3.8,(e,t,n,r,i)=>(1.55*n+.31*r)*(.88+.07*o(31*e)+.053*o(57*e))*Math.min(1,i*40,(1-i)*40)),jet:i(3.6,(e,t,n,r,i)=>s(4.7*n+.52*r+.067*t)*(.84+.106*o(38*e)+.05*o(17*e))*Math.min(1,i*89,(1-i)*89)),wind:i(3,(e,t,n,r,i)=>(n+.16*r+.018*t)*Math.min(1,i*9,(1-i)*9)),gun:i(.32,(e,t,n,r)=>s(2.4*(r+t*.33)*a(-27*e)+o(gy*(85*e+1.4*(1-a(-75*e))))*a(-22*e)+1.35*n*a(-10*e))),metal:i(.17,(e,t,n,r)=>(t*.33+r+.4*o(21317*e)+.23*o(13441*e))*a(-46*e)),blast:i(2.1,(e,t,n,r)=>s((6*n+1.4*r*a(-6*e)+t*.4*a(-14*e)+.65*o(gy*(32*e+2.7*(1-a(-26*e))))*a(-4*e))*a(-2.45*e))*Math.min(1,e*850)),boost:i(1.4,(e,t,n,r)=>(r*.53+n*2+o(gy*(43*e+145*e*e))*.15)*Math.min(1,e*12)*a(-2.9*e)),kick:i(.5,e=>s(2*o(gy*(46*e+1.8*(1-a(-42*e))))*a(-9*e))),snare:i(.34,(e,t,n,r)=>(t*.55+r+.6*o(gy*167*e))*a(-14*e)),hat:i(.13,(e,t,n,r)=>(t-r)*a(-42*e)),bass:i(.46,e=>{let t=gy*41.2*e;return s(2.4*o(t)+o(t*2)+.6*o(t*3.009)+.36*o(t*6.02))*a(-5*e)*Math.min(1,e*170)}),lead:i(.69,e=>{let t=gy*329.6*e+.52*o(30*e);return(o(t)+.6*o(2*t)+.32*o(t*.501))*a(-5*e)*Math.min(1,e*120)}),riff:i(.55,e=>{let t=gy*82.4*e;return(s(3*o(t)+o(t*1.5)+o(t*2.001))+s(3*o(t*.995)+o(t*1.496)+o(t*2.02)))*.5*a(-4.9*e)*Math.min(e*160,1)})},this.buffers.shiftDog=i(.162,(e,t,n,r)=>{let i=Math.sin(gy*128*e)+.38*Math.sin(gy*326*e),a=e<.034?0:Math.exp(-73*(e-.034));return Math.tanh((i+.57*r)*Math.exp(-41*e)+a*(.6*Math.sin(gy*890*e)+1.24*r))}),this.engineReady=Ev(this,hy),this.wind=this.play(`wind`,0,1,!0,0,this.fx,-.72),this.windRight=this.play(`wind`,0,1,!0,0,this.fx,.72),this.gravel=this.play(`gravel`,0,1,!0),this.sandFilter=t.createBiquadFilter(),this.sandFilter.type=`lowpass`,this.sandFilter.Q.value=.36,this.sandFilter.connect(this.fx),this.sand=this.play(`sand`,0,1,!0,0,this.sandFilter),this.nextSand=0,this.grain=1,this.tyreFilter=t.createBiquadFilter(),this.tyreFilter.type=`lowpass`,this.tyreFilter.Q.value=.24,this.tyreFilter.connect(this.fx),this.skid=this.play(`skid`,0,1,!0,0,this.tyreFilter),this.room=uy(t,r,this.master),this.traffic=[];let c=this.song=new window.Audio;c.crossOrigin=`anonymous`,t.createMediaElementSource(c).connect(this.music),this.setMusicLevel=rv(c),this.jet=this.play(`jet`,0,1,!0),this.torch=this.play(`torchRoar`,0,1,!0),this.fireUntil=0,this.beat=0,this.next=0,this.loadSamples();for(let e of this.samples)e.then(async e=>{if(!e)return;let[n,r]=e,i=await t.decodeAudioData(r);n===`events`?Object.assign(this.buffers,w0(t,i)):this.buffers[n]=i}).catch(()=>{})}apply(){this.ac&&(this.master.gain.setTargetAtTime(this.s.mute?0:.69,this.ac.currentTime,.02),this.music.gain.setTargetAtTime(this.s.music/121,this.ac.currentTime,.02),this.fx.gain.setTargetAtTime(this.s.sfx/100,this.ac.currentTime,.02))}play(e,t,n=1,r=!1,i=0,a=this.fx,o=0){if(!this.ac)return;let s=this.ac.createBufferSource(),c=this.ac.createGain();if(this.buffers[e]){if(s.buffer=this.buffers[e],s.loop=r,s.playbackRate.value=n,c.gain.value=t,s.connect(c),o&&this.ac.createStereoPanner){let e=this.ac.createStereoPanner();e.pan.value=o,c.connect(e),e.connect(a)}else c.connect(a);return s.start(i),{src:s,gain:c.gain}}}preview(e){this.sample?.src.stop();for(let e of this.salvo??[])e.src.stop();if(this.salvo=[],e===`swarm`&&this.buffers?.[`cue-swarm`]){this.sample=null;for(let e=0;e<3;e++)this.salvo.push(this.play(`cue-swarm`,1.11,1,!1,this.ac.currentTime+e/3))}else this.sample=this.play(e,.86),this.sample&&this.sample.src.stop(this.ac.currentTime+2.5),this.play(e===`swarm`?`slug`:e===`avenger`?`hammer`:`flash`,.48,.84)}ping(e,t=.11,n=0,r=.12){if(!this.ac)return;let i=this.ac.currentTime+n,a=this.ac.createOscillator(),o=this.ac.createGain();a.type=`triangle`,a.frequency.value=e,a.connect(o),o.connect(this.fx),o.gain.setValueAtTime(t,i),o.gain.exponentialRampToValueAtTime(1e-4,i+r),a.start(i),a.stop(i+r)}stunt(e,t){this.ac&&vv(this,e,t)}event(e,t){if(!this.ac)return;let n=this.ac.currentTime,r=.914+Math.random()*.166;if(tv(this,e,t,n,r))return;let i=(e,t,r,i=0,a=0,o=.24)=>{let s=n+i,c=this.play(e,t,r,!1,s,this.fx,a);c&&(c.gain.setValueAtTime(t,s+o*.35),c.gain.exponentialRampToValueAtTime(1e-4,s+o),c.src.stop(s+o+.01))};switch(e){case`overtake`:i(`vent`,.19,1.28,0,t.side*.48,.34),this.ping(660,.046,0,.116),this.ping(990,.049,.087,.22);break;case`shift`:if(this.banks?.[t.c.kit]){let e=xv[t.c.kit],n=(.64+.66*Math.sqrt(e.limit/9800))*(.94+.017*t.c.gear+.48*(r-1));i(`shiftDog`,t.up?.125+.097*t.c.throttle:.096+.061*t.c.rev,n,.01,0,.154),t.up&&t.c.throttle>.5&&e.overrun&&i(`crackle`,.058*e.overrun,n,.047,-.15,.124);break}this.blip=n+(t.up?.072:.179),t.up||(i(`coast`,.39,.77*fn[t.c.kit].engine,.025,-.06,.36),i(`smack`,.13,.72)),this.play(`smack`,t.up?.21:.16,t.up?.85:.66),t.up&&t.c.throttle>.5?this.play(`crackle`,.073,1.31):t.up||this.play(`report`,.055,.86);break;case`flame`:n>this.fireUntil&&(i(`flash`,.37,.7),i(`vent`,.37,.71,0,0,.48),i(`bolt`,.39,.45)),i(`jet`,.14,.73*r,0,t.side*.18,.15),this.fireUntil=n+.12;break;case`laser`:{let e=1+(r-1)*.32;this.buffers.phantom?this.play(`phantom`,1.07,e,!1,n,this.fx,(t.side||0)*.11):this.play(`laser`,.94,e);break}case`rail`:i(`railLaunch`,1.05,.995+.29*(r-1)+t.side*.024,0,t.side*.13,.81),i(`railEcho`,.59,.96,.056,-t.side*.34,1.27),i(`railEcho`,.34,1.09,.129,t.side*.61,1.14);break;case`pulse`:{let e=t.pulseIndex??0,n=(t.side||0)*.21,a=[1.04,1.13,.91][e]*(1+.12*(r-1));i(`pulseLaunch`,e===2?.96:.85,a,0,n,.24),e===2&&i(`pulseTail`,.67,.94,.017,-n,.52);break}case`scatter`:i(`report`,.82,.74,0,0,.5),i(`cannon`,.57,.94,.014,-.2,.32),i(`bolt`,.74,.53,.02,.16,.5),i(`breach`,.37,1.26,.29,-.27,.16),i(`hammer`,.41,1.6,.417,-.24,.13);break;case`twin`:i(`slug`,.51,r*.82,t.side<0?.034:0,t.side*.54,.29),i(`bolt`,.56,r*.85,t.side<0?.034:0,t.side*.47,.22),i(`hammer`,.18,1.67,.107,-t.side*.3,.11);break;case`shell`:if(this.buffers.siege){if(this.play(`siege`,(t.pulseIndex??2)<2?.86:1.11,.996+(r-1)*.38,!1,n,this.fx,(t.side||0)*.09),(t.pulseIndex??2)<2)break;i(`breach`,.29,.81,.468,-.19,.32),i(`hammer`,.21,.88,.657,.17,.19);break}i(`cannon`,.8,.64,0,0,.81),i(`slug`,.77,.6,.015,0,.74),i(`sub`,.79,.75,0,0,.72),i(`vent`,.23,.94,.17,.27,.51),(t.pulseIndex??2)===2&&i(`breach`,.29,.75,.41);break;case`strike`:{let e=t.distance||0,a=this.previousStrike??=new WeakMap,{pan:o,frequency:s,energy:c,recovery:l}=cy(t,n-(a.get(t.c)??-1)),u=t.c.id?.93/(1+e*.013):1,d=(t,n,a,s=0,c=.28)=>i(t,n*u,r*a,s+e/343,o,c);if(t.kind===`flame`){if(n-this.lastScorch<.14)return;this.lastScorch=n,d(`crackle`,.38,1.46),d(`torchRoar`,.29,.74,.01,.23);break}if(t.kind===`scatter`){if(n-this.scatterHit<.075)return;this.scatterHit=n;for(let e=0;e<4;e++)i(`pingPlate`,.29*u,r*(.69+.26*e),e*.019,o+.18*(e%2?1:-1),.15);d(`smash`,.41,.88)}else if(t.kind===`laser`)d(this.buffers.ion?`ion`:`arc`,.76,1,t.c.id?.058:0,.37),d(`pingPlate`,.17,1.54,.092,.14);else if(t.kind===`rail`)d(`railImpact`,.94,.97,t.c.id?.046:0,.42),d(`rip`,.41,.72,.082,.34);else if(t.kind===`pulse`)d(`pulseImpact`,.77,.94,.004,.22),d(`arc`,.36,1.22,.019,.18);else if(t.kind===`shell`||t.kind===`rocket`||t.kind===`blast`)d(`shards`,.34,.91,.09),d(`rip`,.34,.81,.03);else{let e=t.kind===`twin`,i=(.54+.46*c)*l,u=Math.sqrt(s/159);if(!t.c.id&&l>.54){let e=this.ac.createStereoPanner?.();e&&(e.pan.value=o*.84,e.connect(this.fx));for(let[a,o,c]of[[1,.182,.051],[2.63,.066,.029]]){let l=n+.004,u=this.ac.createOscillator(),d=this.ac.createGain(),f=s*a*r;u.frequency.setValueAtTime(f*1.08,l),u.frequency.exponentialRampToValueAtTime(f,l+.019),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(o*i,l+.002),d.gain.setTargetAtTime(0,l+.002,t.breach?c*.42:c),u.connect(d),d.connect(e||this.fx),u.start(l),u.stop(l+.36)}}a.set(t.c,n),d(`pingPlate`,(e?.28:.18)*i,(e?.56:.95)*u,.012,e?.24:.147),d(e?`breach`:`hammer`,(e?.37:.24)*i,(e?.91:1.14)*u,0,.16),d(`smack`,(e?.37:.26)*i,1.02*u,.012,.115),t.c.id||d(`shiftDog`,(e?.31:.19)*i,t.part===`rear`?.61:.87,.016,.17)}if(n-(this.lastPanel??-1)>.052){this.lastPanel=n;let r=t.amount>=19,a=t.part===`hood`?1.23:t.part===`rear`?.88:1.06;d(`smash`,r?.46:.19,a*(r?.74:1.29),.017,r?.29:.136),(r||t.breach)&&d(`sub`,.36,.92,.028,.28),i(`metal`,.11*u,a*1.4,.064+e/343,-o*.77,.12)}t.breach&&d(`shards`,.24,1.22,.09);break}case`shed`:this.play(`rip`,t.c.id?.23:.48,r*.82),this.play(`shards`,t.c.id?.18:.37,r*.72,!1,this.ac.currentTime+.084);break;case`jam`:case`activate`:this.play(`pulse`,t.type===`emp`?.63:.36,t.type===`emp`?1:1.73);break;case`block`:this.play(`smash`,.26,1.73),this.ping(638,.15,0,.14);break;case`pickup`:case`clean`:this.ping(745,.23),this.ping(1120,.18,.084);break;case`gun`:{let e=t.side*.36;i(t.side>0?`bark`:`punch`,.68,r*.89,0,e,.179),i(`flash`,.18,r*1.33,0,e,.122),i(`bolt`,.63,r*1.17,0,e,.158),i(`hammer`,.168,r*1.91,.051,e*1.9,.091),i(`punch`,.098,r*.81,.117,-e,.17);break}case`metal`:case`damage`:{let e=t?.part===`left`?-1:+(t?.part===`right`),n=Math.min(1,(t?.amount||5)/32),a=e*.68,o=r*(1.14-.41*n);i(`metal`,.19+.37*n,o,0,a,.19+n*.22),i(`smash`,.13+.62*n,o*.81,.012,a,.36),e&&i(`rip`,.12+.21*n,o*1.24,.043,a*.89,.19+.24*n),n>.29&&(i(`sub`,.57*n,.81,.019,a*.33,.33),i(`shards`,.36*n,r*1.08,.094,-a*.37,.41));break}case`blast`:case`detonate`:{let n=t.dist||0;if(n>120)break;let a=Math.max(-.84,Math.min(.84,(t.lateral||0)/Math.max(6,n*.38))),o=n/343,s=1/(1+.026*n),c=e===`blast`,l=r*(t.tanker?.64:t.kind===`shell`?.78:c?.89:1),u=(e,t,n,r,c,u=a)=>i(e,t*s,l*n,o+r,u,c);u(c?`slug`:`blastwave`,.84,.95,0,.84),u(c?`blast`:`boom`,.79,.93,.017,1.24),u(`rupture`,.66,.85,.078,.85),u(`shards`,.54,.91,.217,.62,-a*.45),c&&(u(`sub`,.75,.92,.03,.92,a*.26),u(`wreck`,.67,.91,.127,1.26),t.tanker&&u(`boom`,.72,.91,.31,1.32));break}case`boost`:i(`vent`,.59,1.04,0,0,.46),i(`boom`,.59,1.43,0,0,.45),i(`jet`,.43,1.24,.065,0,.68);break;case`swarm`:this.preview(`swarm`);break;case`rocket`:i(`bolt`,.66,.54,0,0,.34);let a=this.play(`torchRoar`,.63,.76);a.src.playbackRate.exponentialRampToValueAtTime(2.48,n+.45),a.gain.exponentialRampToValueAtTime(.001,n+.91),a.src.stop(n+.92),i(`blastwave`,.45,1.32,.015,0,.31),i(`jet`,.39,1.23,.024,0,.81),i(`vent`,.46,.82,.053,0,.68);break;case`warning`:this.ping(970,.24),this.ping(720,.21,.12);break;case`repair`:case`pit`:[440,660,880].forEach((e,t)=>this.ping(e,.23,.09*t,.38));break;case`select`:this.play(`metal`,.18,.79),this.ping(350,.18),this.ping(660,.1,.05)}}update(e,t){if(!this.ac)return;let n=this.ac.currentTime,r=e?.player,i=t&&!r.dead,a=i&&r.special?.active&&r.special.spec.id!==`swarm`?r.special.spec.id:null;if(this.specialLoop&&this.specialLoop.id!==a){let{src:e,gain:t,id:r}=this.specialLoop;t.setTargetAtTime(0,n,.043),e.stop(n+.22),i&&this.play(r===`avenger`?`vent`:`coil`,.36,.76),this.specialLoop=null}a&&!this.specialLoop&&this.buffers[a]&&(this.specialLoop={id:a,...this.play(a,.82,1,!0)},this.play(a===`avenger`?`hammer`:`flash`,.6,.78));let o=i&&!!r.flight;yv(this,e,i,n);let s=i?e.track.at(r.s):null,c=!o&&s?.dirt;py(this,e,i,n,s);let l=e?.track.id;oy(this,i?r:null,l,c,n);let u=l===3,d=l===4,f=l===5,p=i&&!o?r.scrub:0,m=c?Math.min(1,r.v/64):0;m&&n>=this.nextSand&&(this.nextSand=n+.42+Math.random()*1.09,this.grain=.82+Math.random()*.36),this.gravel.gain.setTargetAtTime((u?.017:f?.051:d?.113:.15)*Math.sqrt(m),n,o?.023:.14),this.gravel.src.playbackRate.setTargetAtTime((u?.29:d?.46:.59)+.39*m+.1*this.grain,n,.24),this.sandFilter.frequency.setTargetAtTime((u?1710+1630*p:f?510+850*m:d?750+1160*p:820+1280*m+620*p)*this.grain,n,.22),this.sand.gain.setTargetAtTime(m*((u?.142:f?.126:.068)+.086*p)*this.grain,n,o?.023:.15),this.sand.src.playbackRate.setTargetAtTime(.52+.31*m+.32/this.grain,n,.26),this.tyreFilter.frequency.setTargetAtTime(540+p*765,n,.09),this.skid.gain.setTargetAtTime(c?0:.179*p**1.18,n,.071),this.skid.src.playbackRate.setTargetAtTime(.68+.29*p+(i?r.v/420:0),n,.13);let h=(i?r.v:0)/85,g=ay(this,i?r:null,e?.t,n),_=i&&this.s.sfx>0?Math.min(1,this.s.sfx/72)*(.26+.51*r.throttle+.23*r.rev):0;this.pocket.gain.setTargetAtTime(-4.4*_,n,.12),this.pocket.frequency.setTargetAtTime(g?this.voice.profile.intake*.78:320,n,.19);let v=i?r.throttle*+!r.braking:0,y=i?r.thrust:0,b=(e,t,r,a=.056)=>{e&&(e.gain.setTargetAtTime(i?t:0,n,a),e.src.playbackRate.setTargetAtTime(r,n,a))};if(i&&!g){let t=i?e.t<0?.28+.18*Math.sin(n*9):Math.max(0,(r.rev-.115)/.885):0,a=i?fn[r.kit].engine:1,s=i&&r.braking,c=this.blip>n?Math.max(0,this.blip-n):0,l=a*(.257+(.425-.174*h)*t+.329*h+.092*v+(o?v*.14*(1-Math.exp(-r.flight.elapsed*9)):i&&r.impactTime>0?-.09*r.landingLoad*Math.exp(-12*(.4-r.impactTime)):0)+.057*p+(s?c*.78:0));this.spin=(this.spin??l)+(l-(this.spin??l))*(1-Math.exp(-Math.min(.1,n-(this.lastMix??n))*(v>.65?20:9))),this.lastMix=n;let u=this.spin,d=o?.58:i&&r.shift>.09?.49:1,f=Math.min(1,h*6),m=this.fallback??={},g=(e,t,n,r)=>b(m[e]??=this.play(e,0,n,!0),t,n,r);g(`idle`,.25*(1-f),u*1.93),g(`power`,(.083+.38*v+.074*y)*d*f,u,.039),g(`coast`,(s?.49:.397)*(1-v)*f*d,u*.925,.048),g(`engine`,.149*(1-.49*h),u*1.82),g(`load`,.148*v*d,u*1.64),g(`rev`,.134*h*(v+.12),u*1.78),g(`motor`,.046,u*2.15)}else if(this.fallback){for(let e of Object.values(this.fallback))e&&(e.gain.setTargetAtTime(0,n,.025),e.src.stop(n+.16));this.fallback=null,this.spin=this.lastMix=void 0}b(this.jet,y*.36,.81+h*.58,.066),b(this.torch,n<this.fireUntil?.44:r?.burn?.119:0,.713+.028*Math.sin(n*15),.051);let x=(r?.draft?.197:.318)*Math.min(1.5,h**2),S=Math.max(-.41,Math.min(.41,(r?.side||0)/32));if(b(this.wind,x*(1-S),.72+h*.72,.108),b(this.windRight,x*(1+S),.79+h*.69,.114),!g&&i&&r.v>27&&this.drive>.73&&v<=.73){this.play(`crackle`,.177,.742,!1,n+.051);let e=this.play(`jet`,.189,.83,!1,n);e&&(e.src.playbackRate.exponentialRampToValueAtTime(.37,n+.381),e.gain.exponentialRampToValueAtTime(1e-4,n+.391),e.src.stop(n+.414)),this.play(`bark`,.081,.73,!1,n+.145)}if(this.drive=v,this.song&&!this.song.error)this.setMusicLevel(t);else if(!(document.hidden||this.s.mute||!this.s.music))for(this.next<n&&(this.next=n+.01);this.next<n+.09;){let e=this.beat++%64,n=e%16,r=2**(([0,0,3,-2][Math.floor(e/16)]+(n===14?7:n===11?3:0))/12),i=(e,t,n=1)=>this.play(e,t,n,!1,this.next,this.music);[0,6,8,11].includes(n)&&i(`kick`,t?.68:.44),n%8==4&&i(`snare`,.32),(n%2==0||t&&n>11)&&i(`hat`,n%4==2?.18:.087,1+Math.random()*.14),[0,3,6,8,10,11,14].includes(n)&&i(`bass`,.46,r),([0,6,8,14].includes(n)||t&&n%2==0)&&i(`riff`,t?.24:.12,r),t&&[0,3,6,10,14].includes(n)&&i(`lead`,.115,2**([0,7,12,10,7,0,7,14,12,10,3,7,10,12,15,5,3,2,-2,2][Math.floor(e/16)*5+[0,3,6,10,14].indexOf(n)]/12)),this.next+=15/(t?141:102)}}};function vy(e,t){let{shell:n,mats:r,wheels:i}=e.userData,a=[];e.updateWorldMatrix(!0,!0);let o=e.matrixWorld.clone().invert(),s=new bi,c=new ma;n.traverseVisible(e=>{if(!e.isMesh||e.isInstancedMesh||e.parent.name===`factory-panels`||e.material!==r.paint&&e.material!==r.trim&&e.material!==r.glass||(e.geometry.boundingBox||e.geometry.computeBoundingBox(),c.copy(e.geometry.boundingBox).applyMatrix4(s.multiplyMatrices(o,e.matrixWorld)),c.isEmpty()))return;let n=Math.min(c.max.y,t.height*1.05);if(n<.08)return;let i=Math.min(Math.max(Math.abs(c.min.x),Math.abs(c.max.x)),t.halfWidth+.15),l=Math.max(-i,c.min.x),u=Math.min(i,c.max.x);if(l>u)return;let d=Math.min(n,t.height*.61),f=Math.max(.62,i*.71);a.push([l,d],[u,d],[Math.max(l,-f),n],[Math.min(u,f),n])});for(let e of i){if(!e.visible)continue;let t=e.userData.radius||e.position.y,n=e.position.x+Math.sign(e.position.x)*.13;a.push([n,t],[e.position.x,0],[e.position.x,2*t])}return a.length||a.push([0,0],[-t.halfWidth,t.height*.49],[t.halfWidth,t.height*.49],[0,t.height]),a}function yy(e,t){let n=e.userData,r=n.contactShadow,i=t.wreck,a=t.hitSide*i.roll*Math.PI,o=Math.sin(a),s=Math.cos(a),c=n.rollProfile??=vy(e,t),l=0;for(let[e,t]of c)l=Math.max(l,-o*e-s*t);let u=Math.max(0,i.air-t.air),d=o*t.height*.46,f=l+u;e.translateX(d),e.translateY(f),e.rotateZ(a);let p=f-(r.userData.rest??=.057);r.position.set(-s*d-o*p,o*d-s*p,0),r.rotation.set(-Math.PI/2,0,-a,`ZXY`),r.userData.tumble.set(i.roll,u)}function by(e,t){let n=e.userData,r=n.contactShadow;n.rollProfile&&(n.rollProfile=null,n.impactPhase=0,r.rotation.set(-Math.PI/2,0,0,`XYZ`),r.userData.tumble.set(0,0)),r.position.set(0,(r.userData.rest??=r.position.y)-t,0)}function xy(e,t,n,r,i){let a=e.userData,o=t.wreck,s=o.roll>=.975?2:+(o.roll>=1/1.95);if(s<=(a.impactPhase||0)||(a.impactPhase=s,!e.visible||t.flight||t.air>.12||o.air>.29))return;let c=n.at(o.s);if(c.gap)return;let l=n.id===3&&!c.sky,u=c.dirt&&!c.sky,d=n.id===2,f=n.point(o.s,o.x,.089),p=t.hitSide,m=c.r.clone().multiplyScalar(p*Math.cos(o.yaw)).addScaledVector(c.f,-p*Math.sin(o.yaw)),h=c.f.clone().multiplyScalar(Math.cos(o.yaw)).addScaledVector(c.r,Math.sin(o.yaw));if(l||d||u)for(let e=-1;e<=1;e++)i.puff(f.clone().addScaledVector(h,.94*e),m.clone().multiplyScalar(-1.58).addScaledVector(c.u,1.31).addScaledVector(h,e*2.3),s===1?1.42:1.12,d?.19:.35,l?0xe3eeff:d?0xadc0ce:0xbc9571,d?.38:.52);let g=l||u?0:d?7:s===1?19:12;for(let e=0;e<g;e++){let t=(e*.61803+s*.29)%1,n=2*t-1,i=h.clone().multiplyScalar(n*(7.58+3.5*Math.cos(e*4.1))).addScaledVector(m,-1.76-3.6*Math.sin(e*1.73)).addScaledVector(c.u,.52+1.81*(.5+.5*Math.cos(e*3.72)));r.chip(f.clone().addScaledVector(h,n*1.42),i,o.s,`spark`,.16+.24*t,void 0,t)}}function Sy(e){let{shell:t,mats:n,wheels:r}=e.userData;e.updateWorldMatrix(!0,!0);let i=t.matrixWorld.clone().invert(),a=new bi,o=[],s=[],c=[],l=new Map,u=new V;function d(e,t,n){let r=t.attributes.position,i=t.index?.array,a=i?i.length:r.count;function d(e){u.fromBufferAttribute(r,i?i[e]:e).applyMatrix4(n);let t=(Math.round(u.x*58)*2048+Math.round(u.y*58))*2048+Math.round(u.z*58),a=l.get(t);return a===void 0&&(a=o.length/3,l.set(t,a),o.push(u.x,u.y,u.z)),a}let f=s.length;for(let e=0;e<a;e+=3){let t=d(e),n=d(e+1);if(t===n)continue;let r=d(e+2);t!==r&&n!==r&&s.push(t,n,r)}c.push({object:e,start:f,end:s.length})}e.traverse(e=>{e.isMesh&&e.name===`equipment`&&d(e,e.geometry,a.multiplyMatrices(i,e.matrixWorld))}),t.traverse(e=>{e.isMesh&&e.parent.name!==`factory-panels`&&(e.material===n.paint||e.material===n.trim||e.material===n.glass)&&d(e,e.geometry,a.multiplyMatrices(i,e.matrixWorld))});let f=new mi(.438,.438,.317,16).rotateZ(Math.PI/2);for(let e of r)e.updateWorldMatrix(!0,!1),d(e,f,a.multiplyMatrices(i,e.matrixWorld));f.dispose();let p=new da;p.setAttribute(`position`,new H(o,3)),p.setIndex(s);let m=p.index.array.slice();return p.index.setUsage(or),p.userData.syncPanels=()=>{let t=0;for(let{object:n,start:r,end:i}of c){let a=n;for(;a&&a!==e&&a.visible;)a=a.parent;a===e&&(p.index.array.set(m.subarray(r,i),t),t+=i-r)}p.setDrawRange(0,t),p.index.needsUpdate=!0},p.userData.syncPanels(),p}function Cy(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey();e.customProgramCacheKey=()=>i+`-chassis-sun`,e.onBeforeCompile=(e,i)=>{r(e,i),Object.assign(e.uniforms,t),e.vertexShader=`uniform mat4 carLight;varying vec3 carTexel;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      carTexel=(carLight*(modelMatrix*vec4(transformed,1.))).xyz*.5+.5;`),e.fragmentShader=`
    uniform highp sampler2DShadow carDepth;
    uniform float carShade;
    varying vec3 carTexel;
    float chassisOcclusion(float bias){
      vec3 p=carTexel;
      if(carShade<=0. || any(greaterThan(abs(p-.5),vec3(.499))))return 0.;
      p.z-=bias;
      vec2 r=vec2(.84/384.,.36/384.);
      float lit=texture(carDepth,p+vec3(r,0.))+texture(carDepth,p-vec3(r,0.))
        +texture(carDepth,p+vec3(-r.y,r.x,0.))+texture(carDepth,p+vec3(r.y,-r.x,0.));
      return (1.-.25*lit)*carShade;
    }
`+e.fragmentShader,e.fragmentShader=n?e.fragmentShader.replace(`vec3 eye=normalize(vViewPosition);`,`outgoingLight*=1.-vec3(.78,.73,.64)*chassisOcclusion(.001);
         vec3 eye=normalize(vViewPosition);`):e.fragmentShader.replace(`#include <lights_fragment_begin>`,Tn.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
          { float carFacing=abs(dot(normalize(vNormal),directLight.direction));
          directLight.color*=1.-.91*chassisOcclusion(.00063+.00158*(1.-carFacing)); }`))}}function wy(e,t,n){let{shell:r,mats:i}=e.userData,a=new ri(384,384,pi);a.compareFunction=515,a.minFilter=a.magFilter=Ci;let o=new la(384,384,{format:ya,depthTexture:a});n.initRenderTarget(o);let s=new aa,c=new ar(-3.45,3.45,3.45,-3.45,.1,25),l=new W(Sy(e),new xi({side:2,colorWrite:!1}));s.add(l);let u={carLight:{value:new bi},carDepth:{value:a},carShade:{value:0}},d=new Set([i.paint,i.glass,i.trim,i.tire,t]);e.traverse(e=>{e.isMesh&&e.name===`equipment`&&d.add(e.material)});for(let e of d)Cy(e,u,e===t);let f=new V,p=new V,m=new V(0,.89,0),h=new bi,g=new bi,_=-1,v;return{update(t,n,i,a){if(u.carShade.value=i,!i)return!1;r.updateWorldMatrix(!0,!1),h.copy(r.matrixWorld).invert(),p.copy(n).transformDirection(h),(a.parts.length!==_||a.weapon!==v)&&(_!==-1&&v!==a.weapon?(l.geometry.dispose(),l.geometry=Sy(e)):l.geometry.userData.syncPanels(),_=a.parts.length,v=a.weapon,f.setScalar(0));let d=f.distanceToSquared(p)>115e-6;if(d){c.position.copy(m).addScaledVector(p,9),c.lookAt(m),c.updateMatrixWorld(!0),g.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let e=t.getRenderTarget();try{t.setRenderTarget(o),t.render(s,c),f.copy(p)}finally{t.setRenderTarget(e)}}return u.carLight.value.multiplyMatrices(g,h),d},dispose(){l.geometry.dispose(),l.material.dispose(),o.dispose()}}}var Ty=256,Ey=8,e2=4,t2=`
 const float side = ${Ty}.;
 const vec2 tiles = vec2(${Ey}.,${e2}.);
 const vec2 originXZ = vec2(298.,-123.);
 vec2 planUV(vec3 p){return (p.xz-originXZ)*vec2(1.,-1.)/1024.+.5;}
`;function n2(e,t,n,r){let i=new la(Ty*Ey,Ty*e2,{depthBuffer:!1,generateMipmaps:!1,minFilter:Ci,magFilter:Ci}),a=new aa,o=new cr(2,2),s=new tr({uniforms:{relief:{value:t.height},sunDepth:{value:t.shadow},toLight:{value:t.matrix},sun:{value:n},key:{value:new U([0xffc893,0xffb36b,0xdce8ff,0xd3eaff,0xffdfa1,0xfff4da][r])}},vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform sampler2D relief;
      uniform highp sampler2DShadow sunDepth;
      uniform mat4 toLight;
      uniform vec3 sun,key;
      ${t2}
      void main(){
        vec2 cell=floor(gl_FragCoord.xy/side);
        vec2 uv=fract(gl_FragCoord.xy/side);
        float h=(cell.x+tiles.x*cell.y)*4.-16.;
        vec2 xz=originXZ+vec2(1.,-1.)*(uv-.5)*1024.;
        float blocked=0.;
        vec3 indirect=vec3(0.);
        vec2 dir=vec2(.965926,.258819);
        for(int i=0;i<12;i++){
          float horizon=0.;
          float radius=3.;
          for(int j=0;j<4;j++){
            vec2 offset=dir*radius;
            vec2 q=uv+offset*vec2(1.,-1.)/1024.;
            vec4 field=textureLod(relief,q,float(j)+.35);
            float top=191.25*field.r-48.;
            float rise=top-h-.57;
            float elev=max(rise,0.)*inversesqrt(rise*rise+radius*radius);
            float visible=max(0.,elev*elev-horizon);
            if(visible>.003){
              vec3 p=vec3(xz.x+offset.x,top,xz.y+offset.y);
              vec3 coord=(toLight*vec4(p,1.)).xyz*.5+.5;
              coord.z-=.00087;
              float lit=textureLod(sunDepth,coord,0.);
              float facing=max(0.,-dot(sun.xz,dir));
              vec3 pigment=field.gba*field.gba;
              indirect+=visible*pigment*(.13+key*lit*(.23+.94*facing));
            }
            horizon=max(horizon,elev*elev);
            radius*=2.57;
          }
          blocked+=horizon;
          dir=mat2(.8660254,.5,-.5,.8660254)*dir;
        }
        float sky=1.-blocked/12.;
        gl_FragColor=vec4(sqrt(clamp(indirect/12.,0.,1.)),sky);
      }`}),c=e.getRenderTarget();try{return a.add(new W(o,s)),e.setRenderTarget(i),e.render(a,new ar(-1,1,1,-1,0,1)),i}catch(e){throw i.dispose(),e}finally{e.setRenderTarget(c),o.dispose(),s.dispose()}}var r2=`
  uniform sampler2D wfVolume;
  varying vec4 wfIncident;
  ${t2}
  vec2 tileUV(vec2 xy,float layer){
    return (vec2(mod(layer,tiles.x),floor(layer/tiles.x))+xy)/tiles;
  }
  vec4 lookupSky(vec3 p){
    vec2 uv=planUV(p);
    float boundary=max(abs(uv.x-.5),abs(uv.y-.5));
    float fade=1.-smoothstep(.447,.494,boundary);
    fade*=1.-smoothstep(96.,108.,p.y);
    if(fade<=0.)return vec4(0.,0.,0.,1.);
    float slice=clamp((p.y+16.)*.25,0.,31.);
    float a=floor(slice);
    vec4 lo=textureLod(wfVolume,tileUV(uv,a),0.);
    vec4 hi=textureLod(wfVolume,tileUV(uv,min(a+1.,31.)),0.);
    vec4 data=mix(lo,hi,fract(slice));
    data.rgb*=data.rgb;
    return mix(vec4(0.,0.,0.,1.),data,fade);
  }
`,i2=[[1.26,1,.7],[1.12,1,.88],[1.06,1,.92],[1.1,1,.91],[1.08,1,.9],[1.12,1,.84]];function a2(e,t,n,r){let i={value:new V(...i2[r]??[1,1,1])},a=new Map,o={value:t.texture},s={value:n.shadow},c={value:n.matrix};return e.traverse(e=>{let t=e.material;if(!t||a.has(t)||!(t.isMeshStandardMaterial||t.isMeshLambertMaterial||t.isMeshPhongMaterial))return;a.set(t,[t.onBeforeCompile,t.customProgramCacheKey]);let n=t.onBeforeCompile,r=t.customProgramCacheKey(),l=!!t.userData.lightRoad,u=!!t.userData.leaf;t.customProgramCacheKey=()=>r+`-valleyLight`+(l?`-pavement`:``)+(u?`-leaf`:``),t.onBeforeCompile=function(e,t){n.call(this,e,t),e.uniforms.wfVolume=o,e.uniforms.wfLight=c,e.uniforms.wfStatic=s,e.uniforms.wfBalance=i,e.vertexShader=r2+e.vertexShader.replace(`#include <project_vertex>`,`
        #include <project_vertex>
        wfIncident=lookupSky(cameraPosition+transpose(mat3(viewMatrix))*mvPosition.xyz);
      `),e.fragmentShader=`
       ${l?`#define WF_ROAD`:``}
       varying vec4 wfIncident;
       uniform mat4 wfLight;
       uniform vec3 wfBalance;
       uniform highp sampler2DShadow wfStatic;
       `+(u?e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
       // Living leaves reflect more red and blue than drawn ones.
       float wfLeaf=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
       diffuseColor.rgb=.86*mix(vec3(wfLeaf)*vec3(1.,1.,.72),diffuseColor.rgb,.46);
       #include <normal_fragment_begin>`):e.fragmentShader).replace(`#include <lights_fragment_end>`,`
       #include <lights_fragment_end>
       vec3 wfN=transpose(mat3(viewMatrix))*normal;
       // Asphalt already uses its own sun mask in road coordinates.
       #ifndef WF_ROAD
       vec3 wfP=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
       float wfD=length(vViewPosition);
       // Local PCF supplies the tyres and fine silhouettes. Beyond its
       // frustum the static sun capture replaces the direct term only.
       float wfBlend=smoothstep(19.,41.,wfD)*(1.-smoothstep(260.,465.,wfD));
       vec3 wfUV=(wfLight*vec4(wfP+wfN*.24,1.)).xyz*.5+.5;
       if(wfBlend>0. && max(abs(wfUV.x-.5),abs(wfUV.y-.5))<.498){
         wfUV.z-=.00032;
         vec2 wfTap=vec2(.000179,.00035);
         float wfSun=.5*(texture(wfStatic,wfUV+vec3(wfTap,0.))+texture(wfStatic,wfUV-vec3(wfTap,0.)));
         float wfDirect=1.-wfBlend*(1.-wfSun)*.95;
         reflectedLight.directDiffuse*=wfDirect;
         reflectedLight.directSpecular*=wfDirect;
       }
       #endif
       float wfShelter=1.-wfIncident.a;
       reflectedLight.indirectDiffuse*=vec3(1.07,1.088,1.12)-wfShelter*vec3(.91,.92,.89);
       reflectedLight.indirectSpecular*=1.-.72*wfShelter;
       reflectedLight.indirectDiffuse*=wfBalance;
       reflectedLight.indirectSpecular*=mix(vec3(1.),wfBalance,.8);
       vec3 wfBounce=wfIncident.rgb*diffuseColor.rgb*(1.17-.48*wfN.y);
       #ifdef STANDARD
         wfBounce*=1.-metalnessFactor;
       #endif
       reflectedLight.indirectDiffuse+=wfBounce;
       `)}}),()=>{for(let[e,[t,n]]of a)e.onBeforeCompile=t,e.customProgramCacheKey=n;a.clear()}}var{smoothstep:o2,clamp:s2}=G;function c2(e,t,n,r,i,a,o){let s=e.stunt,c,l,u,d,f,p;if(!s)return null;if(t.flight&&!t.flight.miss){let e=t.flight,r=Math.max(0,t.v*n.f.y-e.vy),i=Math.max(0,t.air)/Math.max(1,r),a=r>0?o2(i,.044,.41):1;c=o2(e.elapsed,0,.43)*a*o2(t.air,.14,2.32),l=(s.gap?1:-1)*4.1,u=7.28,d=2.05+.44*Math.max(0,e.vy/14),f=l*.016,p=-10}else if(s.span&&t.inLoop){let n=s2((t.s%e.length-s.start)/s.span,0,1);c=o2(n,0,.33)*(1-o2(n,.65,.97)),l=4.85,u=7.91,d=2.47,f=.245*Math.sin(Math.PI*n),p=-7.8}else if(t.impactTime>0){let e=.4-t.impactTime,r=t.landingLoad*Math.exp(-11*e)*Math.sin(30*e);return i.addScaledVector(n.u,-.41*r),a.addScaledVector(n.u,.13*r),null}else return null;if(c<1e-4)return null;c*=s2(o*.93,.44,1);let m=s2(t.x+l,-7.32,7.32)-t.x,h=r.clone().addScaledVector(n.f,-u).addScaledVector(n.r,m).addScaledVector(n.u,d+Math.max(0,t.height-1.6)),g=r.clone().addScaledVector(n.f,1.23).addScaledVector(n.u,t.height*.52);return i.lerp(h,c),a.lerp(g,c),{roll:f*c,zoom:p*c}}var{smoothstep:l2,clamp:u2,lerp:d2}=G,{sin:f2,cos:p2,PI:m2,exp:h2,sign:g2,max:_2,abs:v2}=Math;function y2(e,t,n,r,i,a,o){let{sky:s}=e;if(!s||!n.sky)return null;let c=n.station+(t.s-Math.floor(t.s)),l=_2(0,t.height-1.6),u=u2(o*.93,.5,1),d=0,f=0,p=0,m=n,h=(e,t,n,o,s,c)=>{if(e<1e-4)return;let u=r.clone().addScaledVector(m.f,-t).addScaledVector(m.r,n).addScaledVector(m.u,o+l),d=r.clone().addScaledVector(m.f,s).addScaledVector(m.u,c);i.lerp(u,e),a.lerp(d,e),p=_2(p,e)};if(t.flight?.guided){let i=t.flight,a=u2(i.x/i.distance,0,1),o=n.f.clone().setY(0).normalize().clone().multiplyScalar(p2(i.angle));o.y=f2(i.angle),m={f:o,r:n.r,u:n.r.clone().cross(o).normalize()};let s=(298-r.x)*n.r.x+(-123-r.z)*n.r.z,c=i.lens??=s>0?-1:1,l=i.style??=((t.jumps??1)-1+e.id)%3,[p,g,_,v]=[[1.72,8.1,3.3,-9],[2.55,8.8,.7,-6],[.62,12.5,8.6,-4]][l],y=l2(a,.05,.3)*(1-l2(a,.6,.86))*u,b=p*y,x=d2(6.3,g+2.6*i.kick,y);return h(1,x*p2(b),c*x*f2(b),d2(1.9,_,y)-.7*l2(a,.86,1),d2(9,l===2?3.5:.4,y),d2(.2,t.height*.42,y)),d=c*(.075+.05*i.kick)*y,f=d2(6+5*i.kick,v,y),{roll:d,zoom:f,fixed:!0}}let g=l2(c,s.jump.start-150,s.jump.start-40);if(c<s.jump.start&&g&&(h(g*.85,5.3,t.x>0?-.7:.7,1.35,12,1.15),f+=9*g),t.impactTime>0){let e=.55-t.impactTime,r=t.landingLoad*h2(-7.5*e)*f2(26*e);i.addScaledVector(n.u,-.62*r),a.addScaledVector(n.u,.2*r),d+=.02*r}for(let e of s.sections){if(c<e.start-40||c>e.end+40)continue;let n=u2((c-e.start)/(e.end-e.start),0,1);if(e.type===`tower`){let t=l2(c,e.start-38,e.start+10)*(1-l2(c,e.start+50,e.start+110)),n=l2(c,e.start+50,e.start+120)*(1-l2(c,e.end-110,e.end-30));h(t*.8,6.4,0,1.15,15,3.4),h(n*.8,6.6,-1.7,2.3,11,.7),f+=9*t+13*n,d+=.05*n*f2(c*.012)}else if(e.type===`dive`){let t=l2(c,e.start-34,e.start+18)*(1-l2(c,e.start+60,e.start+120)),n=l2(c,e.start+24,e.start+80)*(1-l2(c,e.end-40,e.end+16));h(t*.8,7.2,0,3.7,17,-4.2),h(n*.75,5.6,0,1.9,15,.3),f+=6*t+17*n}else if(e.type===`loop`)for(let[n,r]of e.rings.entries()){let e=u2((c-r.start)/(r.end-r.start),0,1);if(c<r.start-20||c>r.end+20)continue;let i=l2(c,r.start-14,r.start+34)*(1-l2(c,r.end-38,r.end+10))*u,a=n%2?-1:1;h(i,6.2,a*2.9,2,2.6,t.height*.5),d+=a*.2*f2(m2*e)*i,f-=3*i}else if(e.type===`roll`){let t=l2(n,0,.14)*(1-l2(n,.84,1));h(t*.7,6.1,0,1.75,9,.8),f+=11*t,d+=(e.turns>1?.16:.32)*f2(2*m2*n)*t*g2(e.side)}else if(e.type===`invert`){let e=l2(n,.06,.3)*(1-l2(n,.7,.96));h(e*.75,6.3,t.x>0?-1.3:1.3,1.55,14,1.5),f+=9*e}else if(e.type===`sweep`){let t=l2(c,e.start-6,e.start+50)*(1-l2(c,e.end-60,e.end+6));h(t*.66,6.4,e.dir*-2.1*p2(m2*n),2.15,11,.9),f+=9*t}else if(e.type===`funnel`){let t=l2(c,e.start+10,e.start+90)*(1-l2(c,e.end-90,e.end-10));h(t*.7,7.6,e.dir*-1.9,3.1,12,e.down?-.4:1.6),f+=8*t}else if(e.type===`wall`){let t=l2(c,e.start-6,e.start+40)*(1-l2(c,e.end-40,e.end+6));h(t*.62,6,e.dir*-1.5,1.95,10,.6),f+=6*t}}return{roll:d,zoom:f,weight:p}}var b2=V,{PI:x2,sin:S2,cos:C2,abs:w2,max:T2,min:E2,round:e4,sqrt:t4,hypot:n4}=Math,r4=(e,t=0,n=1)=>T2(t,E2(n,e)),i4=e=>e*e*(3-2*e),a4=new b2(0,1,0),o4=[{deck:2281414,joint:0xd9692a,lamp:6288639,steel:3093558},{deck:0xf5b50f,joint:1842464,lamp:0xffb02e,steel:3814189},{deck:0xa63cf0,joint:1489368,lamp:6808831,steel:2764346},{deck:0xdf2331,joint:0xe9eef2,lamp:0xffa04a,steel:3884366},{deck:0xff7d10,joint:1874507,lamp:9305962,steel:2764587},{deck:0xff4f7e,joint:0xf2f4f2,lamp:4649215,steel:0xb9c0c2}];function s4(e){let{frames:t}=e,n=new Map,r=(e,t)=>Math.floor(e/12)*8192+Math.floor(t/12);t.forEach((t,i)=>{if(i%3||t.gap&&i!==e.jump.start)return;let a=r(t.p.x,t.p.z);n.has(a)||n.set(a,[]),n.get(a).push(i)});let i=new b2;return(e,a,o,s=0,c=14,l=-1)=>{let u=Math.ceil((10+s)/12);for(let d=-u;d<=u;d++)for(let f=-u;f<=u;f++)for(let u of n.get(r(e.x+12*d,e.z+12*f))??[]){if(E2(u,t.length-u)<c)continue;let n=t[u];if(n.u.y<l)continue;i.copy(e).sub(n.p);let r=i.dot(n.u);if(r>a&&r<o&&w2(i.dot(n.r))<9.3+n.widthDelta+s&&w2(i.dot(n.f))<2+s)return!0}return!1}}function c4(e,t,n){let r=s4(t.sky),i=new bi,a=new b2,o=[new b2,new b2,new b2],s=/^(evergreen|timber|fern|grass|outcrop|district)$/,c=new Set,l=new Map,u=(e,t)=>e*8192+t;for(let e of t.sky.frames){let t=Math.floor(e.p.x/12),n=Math.floor(e.p.z/12);for(let r=-2;r<=2;r++)for(let i=-2;i<=2;i++){let a=u(t+r,n+i),o=l.get(a);o?(e.p.y<o[0]&&(o[0]=e.p.y),e.p.y>o[1]&&(o[1]=e.p.y)):l.set(a,[e.p.y,e.p.y])}}let d=(e,t,n,r=14)=>{let i=E2(e.y,t.y,n.y),a=T2(e.y,t.y,n.y),o=Math.floor(T2(e.x,t.x,n.x)/12),s=Math.floor(T2(e.z,t.z,n.z)/12);for(let c=Math.floor(E2(e.x,t.x,n.x)/12);c<=o;c++)for(let o=Math.floor(E2(e.z,t.z,n.z)/12);o<=s;o++){let e=l.get(u(c,o));if(e&&a>e[0]-14&&i<e[1]+r)return!1}return!0};e.updateMatrixWorld(!0);function f(e,t){let{index:n,attributes:i}=t;if(!n||c.has(t))return;c.add(t),t.boundingSphere||t.computeBoundingSphere();let s=[];for(let t=0;t<n.count;t+=3){o.forEach((r,a)=>r.fromBufferAttribute(i.position,n.getX(t+a)).applyMatrix4(e.matrixWorld));let[c,l,u]=o;if(d(c,l,u)){s.push(n.getX(t),n.getX(t+1),n.getX(t+2));continue}let f=r4(Math.ceil(T2(c.distanceTo(l),l.distanceTo(u),u.distanceTo(c))/1.6),1,24),p=!1;for(let e=0;e<=f&&!p;e++)for(let t=0;t<=f-e&&!p;t++)a.set(0,0,0).addScaledVector(c,e/f).addScaledVector(l,t/f).addScaledVector(u,1-(e+t)/f),p=r(a,.04,8,.4);p||s.push(n.getX(t),n.getX(t+1),n.getX(t+2))}s.length<n.count&&t.setIndex(s)}function p(e){let{index:t,attributes:n}=e.geometry,{position:i,offset:o}=n,s=[];for(let e=0;e<t.count;e+=6){let n=t.getX(e),c=0,l=0;for(let e=0;e<4;e++)l=T2(l,w2(o.getX(n+e))),c=T2(c,o.getY(n+e));if(a.fromBufferAttribute(i,n),!r(a,-1.15*c-1,9,E2(12,l+.2*c),0))for(let n=0;n<6;n++)s.push(t.getX(e+n))}s.length<t.count&&e.geometry.setIndex(s)}let m=[],h=[],g=[];e.traverse(e=>{e.isMesh&&e.material!==n&&(e.userData.hillside||e.userData.rangeCells||e.name===`valley-floor`?g.push(e):e.isInstancedMesh?s.test(e.name)&&m.push(e):(e.material.isMeshStandardMaterial||e.material.isMeshLambertMaterial||e.material.isMeshPhongMaterial||e.material.isMeshBasicMaterial&&e.geometry.index)&&h.push(e))}),m.forEach(function(e){e.geometry.boundingBox||e.geometry.computeBoundingBox();let n=e.geometry.boundingBox,o=T2(n.max.x,-n.min.x,n.max.z,-n.min.z),s=0;for(let c=0;c<e.count;c++){e.getMatrixAt(c,i),a.setFromMatrixPosition(i).applyMatrix4(e.matrixWorld);let l=i.getMaxScaleOnAxis();if(t.sky.bowls.some(e=>e.radii&&n4(a.x-e.centre[0],a.z-e.centre[1])<T2(...e.radii)+8))continue;let u=n.max.y*l;if(!r(a,-1.2*u-1,9,E2(12,o*l+.2*u),0)){if(s!==c&&(e.setMatrixAt(s,i),e.instanceColor))for(let t=0;t<3;t++)e.instanceColor.array[3*s+t]=e.instanceColor.array[3*c+t];s++}}e.userData.planted=s,s!==e.count&&(e.count=s,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),s||e.removeFromParent())}),function(e){let t=(e,t)=>Math.round(e*16)+`:`+Math.round(t*16),n=new Map,i=new Set;for(let r of e){let{position:e}=r.geometry.attributes;for(let i=0;i<e.count;i++){a.fromBufferAttribute(e,i);let o=Math.floor(a.x/12),s=Math.floor(a.z/12),c=!1;for(let e=-4;e<=4&&!c;e+=2)for(let t=-4;t<=4&&!c;t+=2)c=l.has(u(o+e,s+t));if(!c)continue;let d=t(a.x,a.z);n.has(d)||n.set(d,[]),n.get(d).push([r,i])}}let s=[];for(let n of e){let{index:e,attributes:r}=n.geometry;for(let i=0;i<e.count;i+=3){if(o.forEach((t,n)=>t.fromBufferAttribute(r.position,e.getX(i+n))),d(...o,90))continue;let a=o.map(e=>t(e.x,e.z));s.push([n,i,a])}}let c=n;for(let e=0;e<24;e++){let e=new Set;for(let[t,n,i]of s){if(!i.some(e=>c.has(e))||i.every(t=>e.has(t)))continue;let{index:s,attributes:l}=t.geometry;if(o.forEach((e,t)=>e.fromBufferAttribute(l.position,s.getX(n+t))),d(...o,90))continue;let[u,f,p]=o,m=r4(Math.ceil(T2(u.distanceTo(f),f.distanceTo(p),p.distanceTo(u))/2.4),1,24),h=!1;for(let e=0;e<=m&&!h;e++)for(let t=0;t<=m-e&&!h;t++)a.set(0,0,0).addScaledVector(u,e/m).addScaledVector(f,t/m).addScaledVector(p,1-(e+t)/m),h=r(a,-1.6,80,.8,14,.3);h&&i.forEach(t=>e.add(t))}if(!e.size)break;c=e;for(let t of e)for(let[e,r]of n.get(t)??[]){let{position:t}=e.geometry.attributes;t.setY(r,t.getY(r)-4),t.needsUpdate=!0,i.add(e)}}for(let e of i){e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere();for(let t of e.userData.rangeCells??[])t.min.y-=96}}(g);for(let e of h)if(e.geometry.attributes.offset?.itemSize===4)p(e);else{f(e,e.geometry);for(let t of Object.values(e.userData.lod??{}))t.isBufferGeometry&&f(e,t)}}var l4=[-52,-28,-52,-14,-52,-14];function u4(e){let t=document.createElement(`canvas`);t.width=1024,t.height=512;let n=t.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,1024,512),n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`italic 900 176px Anton, Impact, sans-serif`,n.fillText(`WRECKFANG`,512,132,960),n.font=`italic 900 150px Anton, Impact, sans-serif`,n.fillText(`SKYWAY 0`+(e+1),512,382,900),n.fillStyle=`#000`;for(let e=0;e<26;e++)n.fillRect(24+e*39.5,0,3.4,512);let r=new yi(t);return r.anisotropy=8,r}function d4(e,t,n){t&&(e.uniforms.wfBurners=t.pairs,e.uniforms.wfBurnerCount=t.count,e.fragmentShader=`uniform vec2 wfBurners[8];uniform int wfBurnerCount;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
    #include <emissivemap_fragment>
    if(wfBurnerCount>0){
      float clearance=${n?`1.29-.55*clamp(lane.x,0.,1.)`:`9.93-abs(lane.x)`};
      float irradiance=0.;
      for(int i=0;i<8;i++){
        if(i>=wfBurnerCount)break;
        float alongJet=lane.y-wfBurners[i].x;
        float r2=alongJet*alongJet+clearance*clearance;
        irradiance+=wfBurners[i].y*max(0.,1.-r2*.009)/(3.2+r2);
      }
      vec3 warm=vec3(1.,.268,.042)*(vec3(.075)+diffuseColor.rgb*.88);
      totalEmissiveRadiance+=warm*irradiance*${n?`13.`:`17.`};
    }`))}function f4(e,t,n,r){let{deck:i,joint:a,lamp:o}=o4[e],s=!k&&R.paving,c=s||R.concrete||R.rocks_ground_05,l=u4(e),u=new ea({color:i,roughness:.5,metalness:0,specularIntensity:.55,clearcoat:k?0:.16,clearcoatRoughness:.34,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return u.defines={...u.defines,REGION:e,PAVED:+!!s,CHIP_BED:s&&R.chips?1:0},u.customProgramCacheKey=()=>`skyway-deck-`+e,u.onBeforeCompile=e=>{e.uniforms.grain={value:t},e.uniforms.plate={value:c.normalMap},s&&(e.uniforms.aggregate={value:s.map}),R.chips&&(e.uniforms.chipsMap={value:R.chips.map}),e.uniforms.jointTint={value:new U(a)},e.uniforms.lampTint={value:new U(o)},e.uniforms.seconds=n,e.uniforms.letters={value:l},e.vertexShader=`attribute vec3 deck;varying vec3 lane;varying vec3 along;varying vec3 across;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
lane=deck;`),e.fragmentShader=`varying vec3 lane;uniform sampler2D grain,plate,letters,aggregate,chipsMap;uniform vec3 jointTint,lampTint;uniform float seconds;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float x=lane.x,z=lane.y;
      float px=max(fwidth(z),.0008),pw=max(fwidth(x),.0008);
      float near=1.-smoothstep(.02,.16,px);
      vec3 broad=texture2D(grain,vec2(x*.031,z*.0137)).rgb;
      vec3 fine=texture2D(grain,vec2(x*.27,z*.083)).rgb;
      vec3 grit=texture2D(grain,vec2(x*.93,z*.71)).rgb;
      float mottled=broad.g*1.7+fine.r*.6;
      // Sun-bleached lacquer over a darker primer coat.
      diffuseColor.rgb*=.4+.5*mottled;
      // Every plate was sprayed on another day and has weathered since.
      float batch=fract(sin(floor((z+6.)/12.)*91.17+floor((x+13.86)/4.62)*37.3)*4375.5);
      diffuseColor.rgb*=.8+.34*batch;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),.12*broad.r);
      // Years of sun take the purity out of a pigment before its hue.
      diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.25,.6,.15))),diffuseColor.rgb,.74);
      vec3 weather=texture2D(grain,vec2(x*.071,z*.0061)).rgb;
      float grime=smoothstep(.2,.52,weather.g+.35*fine.b);
      diffuseColor.rgb*=mix(1.,.62,grime*.7);
      // The coloured coat survives on the flanks. Traffic has worn the lanes
      // down to dark asphalt, with the pigment left between the stones.
      vec3 stones=texture2D(grain,vec2(x*2.3,z*2.1)).rgb;
      float chip=mix(.5,smoothstep(.12,.42,stones.g),near);
      vec3 tarmac=vec3(.074,.072,.072)*(.5+.75*mottled)*(.62+.8*chip);
      float used=1.-smoothstep(4.6,6.3,abs(x)+4.*(broad.g-.2));
      used*=.86+.13*smoothstep(.1,.34,weather.g*.8+.45*fine.g);
      used=max(used,.3*smoothstep(.3,.5,fine.g+.3*weather.b));
      // Keep the livery along the shoulders. The exposed lane centre is
      // neutral bitumen, even on a deck painted bright orange or violet.
      used=mix(used,1.,.76*(1.-smoothstep(3.9,6.1,abs(x))));
      diffuseColor.rgb=mix(diffuseColor.rgb,tarmac+diffuseColor.rgb*(.009+.027*(1.-chip)),used);
      // Racing graphics: broken lane lines, flank bands and lettering.
      float flake=smoothstep(.14,.3,fine.g+.5*grit.r*near);
      float dash=step(fract(z/12.),.42);
      float lanes=(1.-smoothstep(.07,.075+pw,abs(abs(x)-2.75)))*dash;
      float band=smoothstep(6.02-pw,6.02+pw,abs(x))*(1.-smoothstep(6.62-pw,6.62+pw,abs(x)));
      float slash=step(.5,fract((z-abs(x)*1.1)/5.));
      vec2 page=vec2((x+5.2)/10.4,fract(z/180.)*180./11.);
      float text=page.y<1.&&abs(page.x-.5)<.5&&lane.z<=.001
        ?smoothstep(.3,.7,texture2D(letters,vec2(page.x,page.y*.5+(mod(floor(z/180.),2.)<.5?.5:0.))).r):0.;
      vec3 chalk=vec3(.74,.72,.66)*(.6+.5*mottled);
      diffuseColor.rgb=mix(diffuseColor.rgb,chalk,(lanes*.85+text*.8)*(.3+.7*flake));
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(jointTint*.8,jointTint*.45,slash),band*smoothstep(.1,.145,fine.g+.35*grit.r*near)*step(.25,fract(z/60.)));
      // Rubber is laid down in two wheel paths that wander with traffic.
      float wander=.85*sin(z*.0131)+.42*sin(z*.041+1.3);
      float path=min(abs(x-wander-.92),abs(x-wander+.92));
      float second=min(abs(x+3.1-.6*wander-.92),abs(x+3.1-.6*wander+.92));
      float rubber=exp(-path*path*3.1)*(.5+.9*fine.g)+.55*exp(-second*second*3.7)*smoothstep(.16,.42,broad.r+.2*fine.b);
      float offset=(x-wander)*.33;
      rubber+=.34*exp(-offset*offset);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.028,.026,.026),clamp(rubber*.74,0.,.83));
      // Anti-slip aggregate and long scratches that show the primer.
      diffuseColor.rgb*=mix(1.,.76+.62*grit.g,near);
      float scratch=smoothstep(.985,1.,sin(x*37.+11.*sin(z*.09)+fine.r*8.))*smoothstep(.22,.4,fine.b)*near;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.32,.3),scratch*.5);
      // Twelve-metre deck plates: recessed joint, seal and bolt rows.
      float bay=abs(mod(z+6.,12.)-6.);
      float seam=1.-smoothstep(.018,.034+px,bay);
      float strap=(1.-smoothstep(.18,.21+px,bay))*(1.-smoothstep(.09,.46,px));
      float rib=1.-smoothstep(.01,.022+pw,abs(abs(x)-4.62));
      vec2 stud=vec2(bay-.13,mod(x+.2,.4)-.2);
      float bolt=(1.-smoothstep(.024,.036+px,length(stud)))*.036/(.036+px)*near;
      float washer=(1.-smoothstep(.04,.055+px,length(stud)))*near;
      float groove=max(seam*.046/(.046+px),rib*.031/(.031+pw));
      // Rolled expansion plates with a black seal and countersunk fasteners.
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.102,.102,.098)*(.58+fine.r+grit.g),strap*.85);
      diffuseColor.rgb*=1.-.69*washer;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009),groove);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.34,.31),bolt);
      // Painted edge line, worn off where tyres ride over it.
      float wear=smoothstep(.09,.3,fine.g+.35*grit.r-.12);
      float line=(1.-smoothstep(.085,.09+pw,abs(abs(x)-7.95)))*(.35+.65*wear);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.77,.72),line*.9);
      float shoulder=smoothstep(8.2,8.26,abs(x));
      diffuseColor.rgb=mix(diffuseColor.rgb,jointTint*(.5+.7*mottled),shoulder*.92);
      // Dust, leaves and grit collect against the kerb.
      float silt=smoothstep(7.1,9.2,abs(x)+1.5*(broad.r-.3))*(.35+.8*fine.b);
      vec3 dust=REGION==0?vec3(.33,.17,.1):REGION==1?vec3(.17,.13,.1):REGION==5?vec3(.55,.47,.33):vec3(.14,.13,.1);
      float gateLight=0.;
      #if REGION==3
        float rime=smoothstep(.3,.62,.62*abs(x)/9.+broad.g*.9+.25*fine.r-.18*rubber);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.81,.88)*(.7+.5*grit.g),rime*.82);
      #else
        diffuseColor.rgb=mix(diffuseColor.rgb,dust,silt*.52);
      #endif
      // Kerb blocks mark the banked turns.
      float turning=smoothstep(.0,.5,-lane.z);
      float block=step(.5,fract(z/6.));
      float kerb=smoothstep(8.2,8.26,abs(x))*turning;
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.72,.71,.67),jointTint,block)*(.6+.6*mottled),kerb*.92);
      #if PAVED
        // Aggregate in plate coordinates, with a slower diagonal layer for
        // uneven binder coverage. Keep the bare expansion steel separate.
        vec2 chipUV=lane.xy*.4;
        float meanChip=max(.001,textureLod(aggregate,chipUV,9.).g);
        float mineral=clamp(texture2D(aggregate,chipUV).g/meanChip,.32,2.1);
        vec2 rollUV=mat2(.108,.023,-.023,.108)*lane.xy;
        float patchTone=clamp(texture2D(aggregate,rollUV).g/meanChip,.57,1.59);
        float gritWeight=(1.-strap)*(.37+.63*used);
        float wornRubber=clamp(rubber,0.,1.);
        diffuseColor.rgb*=1.+gritWeight*((mineral-1.)*.89+(patchTone-1.)*.52);
        diffuseColor.rgb*=1.-.29*wornRubber*(1.-strap);
        #if CHIP_BED
          vec3 chips=texture2D(chipsMap,lane.xy*.625+.14*broad.xy).rgb;
          float porous=near*gritWeight*(.95-.57*wornRubber);
          diffuseColor.rgb*=1.+porous*clamp((chips.b-.452)*2.7,-.8,1.);
        #endif
      #endif
      // Less sky reaches the toe of the rail.
      diffuseColor.rgb*=1.-.47*smoothstep(8.27,9.03,abs(x));
      // Fixed glass modules over the running lamps. Only the wave
      // travels. The steel lips and gaskets stay locked to the deck.
      float glazing=0.,rail=0.,rimSlope=0.;
      if(lane.z>.001){
        float edge=abs(x);
        float frame=abs(edge-6.17);
        float spread=min(.52,px+.72*pw);
        float panel=lane.z*(1.-smoothstep(5.98-pw,5.98+pw,edge));
        rail=lane.z*(1.-smoothstep(.14-pw,.14+pw,frame));
        float slot=abs(mod(x+.75,1.5)-.75);
        float crossbar=abs(mod(z+.625,1.25)-.625);
        float vertical=(1.-smoothstep(.018,.028+pw,slot))*.034/(pw+.034);
        float horizontal=(1.-smoothstep(.021,.032+px,crossbar))*.04/(px+.04);
        float joint=max(max(vertical,horizontal),strap*.75);
        float scuff=clamp(.94+.58*grit.g-.27*rubber-.18*grime,.56,1.2);
        glazing=panel*(1.-joint);
        vec3 glass=vec3(.025,.034,.048)*scuff;
        diffuseColor.rgb=mix(diffuseColor.rgb,glass,panel*.89);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.007,.009,.012),panel*joint);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.235,.25,.26)*scuff,rail*.9);
        rimSlope=rail*sign(edge-6.17)*smoothstep(.065,.12,frame)*sign(x);
        float phase=mod(z+edge*.72-seconds*21.+1.35,4.4)-2.2;
        float bandEdge=abs(phase);
        float beam=1.-smoothstep(.53-spread,.64+spread,bandEdge);
        float core=1.-smoothstep(.16-spread,.27+spread,bandEdge);
        float fall=1.-smoothstep(.27,1.42,bandEdge);
        float strip=1.-smoothstep(.018,.03+pw,frame);
        gateLight=(.58*beam+.39*core+.11*fall)*glazing*scuff
          +.082*panel*fall+.31*strip*rail*.046/(.046+pw);
      }
      `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.44+.22*used+.34*fine.g+.3*clamp(rubber,0.,1.)+.2*silt-.08*broad.r,.2,.95);
      #if PAVED
        roughnessFactor=clamp(roughnessFactor-.32*wornRubber+.16*(mineral-1.),.34,.91);
      #endif
      roughnessFactor=mix(roughnessFactor,.38+.33*grit.g,strap);
      #if REGION==2
        float film=smoothstep(.065,.24,broad.g*.9+.3*fine.r+.032)*(1.-.29*clamp(rubber,0.,1.));
        roughnessFactor=mix(roughnessFactor,.07,film*.85);
        diffuseColor.rgb*=1.-.36*film;
      #elif REGION==3
        roughnessFactor=mix(roughnessFactor,.72,rime);
      #endif
      roughnessFactor=mix(roughnessFactor,.29+.13*grit.g+.16*clamp(rubber,0.,1.),glazing);
      roughnessFactor=mix(roughnessFactor,.29+.19*grit.g,rail);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
      metalnessFactor=mix(metalnessFactor,.68,max(rail,strap*(1.-groove)));`).replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      {
        #if PAVED
          vec2 tilt=texture2D(plate,chipUV).rg*2.-1.;
          tilt*=mix(.14,1.65,gritWeight)*(1.-.32*wornRubber);
          #if CHIP_BED
            tilt+=(chips.xy*2.-1.)*porous*.66;
          #endif
          #if REGION==2
            tilt*=1.-.85*film;
          #endif
        #else
          vec2 tilt=(texture2D(plate,lane.xy*.31).rg*2.-1.)*.16;
        #endif
        vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);
        vec2 s0=dFdx(lane.xy),s1=dFdy(lane.xy);
        vec3 tx=q0*s1.y-q1*s0.y,tz=q1*s0.x-q0*s1.x;
        float unitLength=inversesqrt(max(1e-9,max(dot(tx,tx),dot(tz,tz))));
        float bevel=(seam*.46-.17*(1.-smoothstep(.0,.026+px,abs(bay-.19))))*sign(mod(z+6.,12.)-6.);
        tilt+=vec2(stud.y,stud.x*sign(mod(z+6.,12.)-6.))*(bolt*15.);
        tilt*=1.-.82*glazing;
        tilt.x+=.52*rimSlope;
        tilt.y+=bevel;
        normal=normalize(normal+(tx*tilt.x+tz*tilt.y)*sign(s0.x*s1.y-s1.x*s0.y)*unitLength*near);
      }`).replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      totalEmissiveRadiance+=lampTint*gateLight*3.4;`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
          #if REGION==2 && PAVED
            // Continue the road film across the suspended sections.
            // Shed water on steep banks, vertical loops and boost pads.
            float level=dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
            gl_FragColor.a=1.-.74*film*smoothstep(.66,.96,level)*(1.-clamp(gateLight,0.,1.));
          #endif`),d4(e,r,!1)},u}function p4(e,t,n){let r=!k&&R.formed?.map,i=new ea({vertexColors:!0,roughness:.38,clearcoat:k?0:.5,clearcoatRoughness:.2,side:2});return i.customProgramCacheKey=()=>`skyway-shell-`+(e===3?`ice`:`dry`)+(r?`-formed`:``),i.onBeforeCompile=e=>{r&&(e.uniforms.stamping={value:r}),e.uniforms.grain={value:t},e.vertexShader=`attribute vec3 deck;varying vec3 lane;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
lane=deck;`),e.fragmentShader=(r?`uniform sampler2D stamping;
`:``)+`varying vec3 lane;uniform sampler2D grain;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float z=lane.y,v=lane.x;
      float px=max(fwidth(z),.001);
      vec3 broad=texture2D(grain,vec2(v*.09,z*.021)).rgb;
      vec3 fine=texture2D(grain,vec2(v*.61,z*.17)).rgb;
      diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.25,.6,.15))),diffuseColor.rgb,.78);
      diffuseColor.rgb*=.62+1.15*broad.g+.3*fine.r;
      // Rain streaks and road film run down from the lip.
      float streak=smoothstep(.2,.42,texture2D(grain,vec2(z*.33,v*.04)).g);
      diffuseColor.rgb*=1.-.34*streak*(1.-lane.z);
      float seam=abs(mod(z+6.,12.)-6.);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013),(1.-smoothstep(.02,.035+px,seam))*(1.-smoothstep(.1,.5,px)));
      // Tyres and body panels scuff the inner face of the rail.
      float scuff=lane.z*smoothstep(.3,.5,texture2D(grain,vec2(z*.047,v*1.7)).r+.3*fine.b);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03),scuff*.6);
      // Both inner faces use height above the deck, even on inverted loops.
      float h=lane.x;
      float mount=abs(mod(z+1.5,3.)-1.5);
      float close=lane.z*(1.-smoothstep(.18,.56,px));
      float post=close*(1.-smoothstep(.063,.076+px,mount));
      float socket=length(vec2(mount,abs(h-.43)-.23));
      float nut=close*(1.-smoothstep(.025,.041+px,socket));
      diffuseColor.rgb*=1.-.46*lane.z*(1.-smoothstep(.04,.38,h));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.095,.098,.102),post*.87);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.46,.42),nut);
      float skid=close*smoothstep(.11,.23,fine.r+.16*broad.r)*(1.-smoothstep(.0,.074,abs(h-.34+.053*broad.r)));
      diffuseColor.rgb*=1.-.56*skid;
      ${r?`
      // The joint is centred on the supporting upright. Sample once for
      // material, ambient occlusion and the pressed profile on both faces.
      vec3 plate=texture2D(stamping,vec2(z/3.+.5,h+.073)).rgb;
      float panel=lane.z*(1.-smoothstep(.24,1.3,px));
      float fastener=panel*smoothstep(.72,.88,plate.b);
      float channel=panel*(1.-smoothstep(.24,.57,plate.b));
      diffuseColor.rgb*=mix(1.,clamp(plate.b*1.58,.16,1.),panel);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.038,.042,.047),channel*.65);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.398,.368),fastener);
      // Long abrasions expose the primer at tyre and door height.
      vec3 rub=texture2D(grain,vec2(z*.031,.7+h*4.3)).rgb;
      float graze=panel*smoothstep(.21,.45,rub.r+.39*broad.b+.17*fine.r)
        *(1.-smoothstep(.028,.094,abs(h-.48-.038*streak)));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.128,.129,.125),.78*graze);
      diffuseColor.rgb*=1.-panel*.26*streak*(1.-h);
      `:``}`).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.32+.5*fine.g+.4*scuff+.17*skid-.16*nut,.16,.9);
      ${r?`roughnessFactor=clamp(roughnessFactor+.17*graze-.18*fastener,.18,.87);`:``}`),r&&(e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
        #include <metalnessmap_fragment>
        metalnessFactor=max(metalnessFactor,.77*fastener+.16*channel+.19*graze);`).replace(`#include <normal_fragment_maps>`,`
        #include <normal_fragment_maps>
        // Derive a tangent frame in metres. The left and right rail UVs
        // have opposite winding and the road can be fully inverted.
        vec3 dpdx=dFdx(-vViewPosition),dpdy=dFdy(-vViewPosition);
        vec2 dsdx=dFdx(lane.yx),dsdy=dFdy(lane.yx);
        vec3 ax=cross(dpdy,normal),ay=cross(normal,dpdx);
        vec3 along=ax*dsdx.x+ay*dsdy.x,upRail=ax*dsdx.y+ay*dsdy.y;
        vec2 emboss=plate.rg*2.-1.;
        float norm=inversesqrt(max(1.e-12,max(dot(along,along),dot(upRail,upRail))));
        normal=normalize(normal+norm*panel*1.35*(along*emboss.x+upRail*emboss.y));`).replace(`#include <clearcoat_normal_fragment_begin>`,`
        #include <clearcoat_normal_fragment_begin>
        #ifdef USE_CLEARCOAT
        clearcoatNormal=normal;
        #endif`)),d4(e,n,!0)},i}function m4(e,t,n){let r=e===5,i=new ea({color:r?880518:3752026,roughness:r?.22:.8,clearcoat:r&&!k?.6:0,clearcoatRoughness:.12,side:2});return i.defines={...i.defines,WET:+!!r},i.customProgramCacheKey=()=>`skyway-vortex-`+(r?`sea`:`storm`),i.onBeforeCompile=t=>{t.uniforms.grain={value:lt()},t.uniforms.seconds=n,t.uniforms.lampTint={value:new U(o4[e].lamp)},t.vertexShader=`attribute vec3 swirl;varying vec3 wind;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
wind=swirl;`),t.fragmentShader=`varying vec3 wind;uniform sampler2D grain;uniform float seconds;uniform vec3 lampTint;
vec3 film(vec2 p){vec3 w=texture2D(grain,p).rgb;return clamp(vec3(.5+(w.r-.5)*1.3,.5+(w.b-.5)*1.55,.5+(w.g-.5)*1.3),0.,1.);}
`+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // wind: turns around the axis, metres down the wall, share of the drop.
      // Whole repeats around the axis keep the texture free of a seam.
      float lean=wind.y*.011;
      float t=seconds*(.05+.09*wind.z);
      vec3 far=film(vec2(wind.x*2.+lean-t,wind.y*.0042));
      // Large billows fold the smaller ones, as in a real shear layer.
      vec2 fold=(far.rb-.5)*.34;
      vec3 mid=film(vec2(wind.x*5.+lean*2.6-t*2.1,wind.y*.0125+.3)+fold);
      vec3 fine=film(vec2(wind.x*17.+lean*9.-t*5.,wind.y*.047)+fold*2.+(mid.rb-.5)*.3);
      // Spray finer than a pixel would only glitter. Let it blur into mist.
      #if WET==1
      float blur=smoothstep(.04,.26,fwidth(wind.y));
      #else
      // Cloud has no glitter, so its billows can stay legible further out.
      float blur=smoothstep(.12,.9,fwidth(wind.y));
      #endif
      fine=mix(fine,vec3(.45),.55+.45*blur);mid=mix(mid,vec3(.45),.3+.4*blur);
      // Long arms wind down into the throat, torn up by the noise.
      float arm=.5+.5*sin(6.28318*(5.*wind.x+wind.y*.019-t*3.)+3.4*far.g+1.8*mid.r);
      float strand=.5+.5*sin(6.28318*(13.*wind.x+wind.y*.06-t*7.)+3.6*mid.g+.8*fine.r);
      float crest=smoothstep(.62,.98,arm*.72+.42*mid.g)*(.68+.32*fine.g);
      crest=max(crest,smoothstep(.86,1.,strand)*(.25+.5*mid.b));
      // Sample the unwarped chart separately. Derivatives of a folded
      // chart otherwise average out all small waves on the far wall.
      vec3 chop=film(vec2(wind.x*19.+lean*3.-t*1.8,wind.y*.059-t*.47));
      float churn=.48*chop.g+.34*mid.g+.18*far.g;
      #if WET==1
        // Deep water between the arms, light through the thin crests and
        // foam that tears into strands and bubbles.
        float sheet=.5*far.g+.32*mid.g+.18*fine.g;
        diffuseColor.rgb=mix(vec3(.004,.045,.066),vec3(.03,.27,.29),smoothstep(.3,.74,sheet));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.42,.4),smoothstep(.35,.9,arm)*.45*sheet);
        vec3 froth=film(vec2(wind.x*41.+lean*14.-t*7.,wind.y*.13)+(fine.rb-.5)*.5);
        float strands=smoothstep(.3,.72,froth.g*.55+fine.g*.45);
        float lacy=mix(.19+.81*strands,.56,smoothstep(.3,.9,blur));
        float breaker=smoothstep(.48,.71,churn+.21*crest+.08*(chop.r-.5));
        float foam=clamp(crest*lacy*.54+breaker*(.33+.56*strands),0.,.95);
        diffuseColor.rgb*=vec3(.56,.66,.78)*(.54+.86*churn);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.82,.83),foam);
        diffuseColor.rgb+=vec3(.02,.05,.05)*strands*(1.-crest)*mid.g;
      #else
        // Heavy vapour: slate in the folds, pale where a billow turns outwards.
        float dense=.38*far.g+.27*mid.g+.12*fine.g+.23*chop.g;
        float lobe=smoothstep(.3,.92,dense+.42*(mid.b-.5)+.24*(fine.b-.5));
        diffuseColor.rgb=mix(vec3(.026,.031,.042),vec3(.3,.325,.37),lobe*lobe*(.55+.45*lobe));
        diffuseColor.rgb*=(.72+.56*smoothstep(.2,.9,arm))*(.68+.62*churn);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.47,.52),crest*lobe*.4);
      #endif
      diffuseColor.rgb*=1.-.45*wind.z*wind.z;`).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      #if WET==1
        roughnessFactor=mix(.17,.79,foam);
      #endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
          #if WET==1
            // Slopes in the chart's circumferential and downhill directions.
            vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
            vec3 tangent=cross(up,normal);
            tangent*=inversesqrt(max(1.e-6,dot(tangent,tangent)));
            vec2 slope=(chop.rb-.5)*.84+(far.rb-.5)*.58;
            normal=normalize(normal+(tangent*slope.x+cross(tangent,normal)*slope.y)*(1.-.68*foam));
          #endif`).replace(`#include <clearcoat_normal_fragment_maps>`,`#include <clearcoat_normal_fragment_maps>
          #ifdef USE_CLEARCOAT
          clearcoatNormal=normal;
          #endif`).replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      #if WET==0
        // Lightning travels inside the cloud, never as a full flash.
        float cell=floor(seconds*1.7);
        float spot=fract(sin(cell*43.7)*917.3),beat=fract(seconds*1.7);
        float strike=step(.45,fract(sin(cell*17.1)*431.7))*exp(-beat*5.)*(.6+.4*sin(beat*46.));
        float around=abs(fract(wind.x-spot+.5)-.5);
        totalEmissiveRadiance+=lampTint*strike*exp(-around*around*90.)*(.1+1.5*mid.g*mid.g)*1.5;
      #endif`)},i}var h4=[[8.98,0,0,1],[9.24,.1,0,1],[9.36,.82,0,1],[9.48,.98,1,0],[9.76,.98,1,0],[9.88,.82,0,0],[9.88,-.42,0,0],[9.5,-.86,2,0],[6.6,-1.02,2,0]],g4=[...h4,...h4.map(([e,t,n,r])=>[-e,t,n,r]).reverse()];function _4(e,t){let n=document.createElement(`canvas`);n.width=1024,n.height=256;let r=n.getContext(`2d`);r.fillStyle=`#0a0d11`,r.fillRect(0,0,1024,256);for(let e=0;e<1024;e+=8)r.fillStyle=e%16?`#0d1116`:`#080a0d`,r.fillRect(e,0,4,256);r.fillStyle=t;for(let e=0;e<4;e++)for(let t of[0,1]){let n=t?998-e*34:26+e*34;r.beginPath(),r.moveTo(n-14,176),r.lineTo(n,80),r.lineTo(n+14,176),r.lineTo(n,146),r.fill()}r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=`#fff6e6`,r.font=`italic 900 118px Arial Black, Arial, sans-serif`,r.fillText(e[0],512,104,690),r.fillStyle=t,r.font=`700 54px Arial, sans-serif`,r.fillText(e[1],512,206,690);let i=new yi(n);return i.colorSpace=sr,i.anisotropy=4,i}function v4(e,t){let{sky:n,id:r}=e,{frames:i}=n,a=i.length,o=new Er;o.name=`skyway`;let s={value:0},l=o4[r],u=k?null:{count:{value:0},pairs:{value:Array.from({length:8},()=>new Tr)}},d=f4(r,t,s,u),f=p4(r,t,u),p=function(e){let t=new _a({vertexColors:!0,side:2});return t.customProgramCacheKey=()=>`skyway-lamp`,t.onBeforeCompile=t=>{t.uniforms.seconds=e,t.vertexShader=`attribute vec2 pulse;varying vec2 beat;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
beat=pulse;`),t.fragmentShader=`varying vec2 beat;uniform float seconds;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Lamps chase in the driving direction; gates pulse together.
      float run=.5+.5*sin(beat.x*.21-seconds*9.);
      diffuseColor.rgb*=mix(.75+1.7*run*run*run,2.4+.9*sin(seconds*11.+beat.x),beat.y);`)},t}(s),m=[new U(l.deck),new U(l.joint),new U(2303788)],h=new U(l.lamp),g=l4[r],_=e=>i[r4(e4(e),0,a-1)],v=(e,t,n)=>{let r=_(e);return r.p.clone().addScaledVector(r.r,t).addScaledVector(r.u,n)},y=[];e.ground.frames.forEach((e,t)=>t%5==0&&y.push([e.p,-1])),i.forEach((e,t)=>t%5==0&&!e.gap&&y.push([e.p,t]));let b=(e,t,n,r=15)=>y.some(([i,a])=>(a<0||w2(a-t)>30)&&i.y<n+1&&(i.x-e.x)**2+(i.z-e.z)**2<r*r),x=()=>({pos:[],color:[],pulse:[],index:[]}),S=(e,t,n,r,i,a,o=0,s=1)=>{let c=e.pos.length/3;for(let c of[t,n,r,i])e.pos.push(c.x,c.y,c.z),e.color.push(h.r*s,h.g*s,h.b*s),e.pulse.push(a,o);e.index.push(c,c+1,c+2,c,c+2,c+3)},C=(e,t=!0)=>(e.castShadow=t,e.receiveShadow=t,e.matrixAutoUpdate=!1,e.userData.movingScenery=!0,e.userData.skyway=!0,t&&e.layers.enable(2),o.add(e),e),w=s4(n),T=new b2,E=(e,t)=>{let n=Math.ceil(e.distanceTo(t)/1.4);for(let r=0;r<=n;r++)if(w(T.copy(e).lerp(t,r/T2(1,n)),.35,5.4,-.35,0))return!1;return!0},D=()=>{let e=c();return{...e,bar:(t,n,...r)=>E(t,n)&&e.bar(t,n,...r),tube:(t,...n)=>E(t[0],t.at(-1))&&e.tube(t,...n)}},O=e=>[i4(r4((E2(e,a-1-e)-2)/26)),1+_(e).widthDelta/9.3],A=e=>{for(let t of n.boosters)if(e>=t.s-1&&e<=t.s+t.length+1)return i4(r4(E2(e-t.s+1,t.s+t.length+1-e)/3));return 0};for(let e=0;e<a-1;e+=120){let t=E2(a-1,e+120),r={pos:[],normal:[],deck:[],index:[]},i={pos:[],color:[],deck:[],index:[]},o=x(),s=D(),c=0,u=!1,p=!1;n.jump.end-n.jump.start;for(let a=e;a<=t;a+=1){let s=_(a);if(s.gap&&a!==n.jump.start){p=!1;continue}let l=s.loop||s.roll||w2(s.bend)>.003?2:4;if((a-e)%l&&a!==t&&a!==n.jump.start&&a!==n.jump.end)continue;let[d,f]=O(a),h=r.pos.length/3;for(let e=0;e<=8;e++){let t=(e/8-.5)*17.98*f,n=v(a,t,.012);r.pos.push(n.x,n.y,n.z),r.normal.push(s.u.x,s.u.y,s.u.z),r.deck.push((e/8-.5)*17.98,a,A(a)||-r4((w2(s.bend)-.0025)*260))}let g=i.pos.length/3;for(let e=0;e<g4.length;e++){let t=g4[(e+1)%g4.length],n=g4[e];for(let[r,o]of[n,t].entries()){let s=o[1]>0?o[1]*d:o[1]*(.25+.75*d),c=v(a,o[0]*f,s);i.pos.push(c.x,c.y,c.z);let l=n[2]===1&&t[2]===1,u=m[n[2]===2||t[2]===2?2:+!!l];i.color.push(u.r,u.g,u.b);let p=n[3]&&t[3];i.deck.push(p?s:e+r+s,a,+!!p)}}if(p){let e=h-8-1;for(let t=0;t<8;t++)r.index.push(e+t,e+t+1,h+t+1,e+t,h+t+1,h+t);let t=g4.length*2,n=g-t;for(let e=0;e<t;e+=2)e!==t-2&&i.index.push(n+e,g+e,n+e+1,n+e+1,g+e,g+e+1);let s=p;for(let e of[-1,1]){let[t,n]=O(s),r=(t,n,r)=>v(t,e*(9.27*n+.02*r-.03),r);S(o,r(s,n,.46*t),r(a,f,.46*d),r(a,f,.56*d),r(s,n,.56*t),a,0,.8)}}p=a||.001,u=!0,c++}if(u&&c>1){let e=new da;e.setAttribute(`position`,new H(r.pos,3)),e.setAttribute(`normal`,new H(r.normal,3)),e.setAttribute(`deck`,new H(r.deck,3)),e.setIndex(r.index),C(new W(e,d)).name=`sky-deck`;let t=new da;t.setAttribute(`position`,new H(i.pos,3)),t.setAttribute(`color`,new H(i.color,3)),t.setAttribute(`deck`,new H(i.deck,3)),t.setIndex(i.index),t.computeVertexNormals(),C(new W(t,f)).name=`sky-shell`}let{bar:h,tube:y}=s,E=l.steel,M=new U(l.steel).lerp(new U(9080722),.4).getHex(),N=e=>e>=0&&e<a&&!_(e).gap,P=e=>_(e).p.y-g>6&&E2(e,a-e)>34;for(let n=e;n<t;n++){let e=_(n);if(!N(n))continue;let t=e.loop||e.roll;if(n%6==0&&P(n)&&h(v(n,-9.4,-1.22),v(n,9.4,-1.22),.34,.46,E,`girder`,e.u),n%6==0&&N(n+6)&&P(n))for(let r of t?[-8.6,8.6]:[-6.2,6.2])h(v(n,r,-1.52),v(n+6,r,-1.52),.52,.82,M,`girder`,e.u);if(n%12==0&&N(n+12)&&P(n)&&!e.roll&&!_(n+12).roll&&!k&&h(v(n,-6.2,-1.62),v(n+12,6.2,-1.62),.2,.2,E,`bar`,e.u),n%24==0&&E2(n,a-n)>30)for(let t of[-1,1])h(v(n-.9,t*10.02,.1),v(n+.9,t*10.02,.1),.34,1.7,l.joint,`column`,e.u),h(v(n-.6,t*10.24,.1),v(n+.6,t*10.24,.1),.2,1,0xd8d6cc,`bar`,e.u)}let F=(e,t,n,r,i,a=1)=>{let o=Math.ceil((t.y-e.y)/1.5),s=0;for(let c of[-1,1])for(let l of[-1,1])for(let u=0;u<=o;u++){let d=(n+(r-n)*u/o)/2;T.copy(e).lerp(t,u/o),T.x+=c*d,T.z+=l*d;let f=i*(a+(1-a)*u/o);w(T,-1.6,6,1+f*.85,0)&&s++}return s},I=(e,t,n,r=0)=>{let i=1+(r4(r/90,1,1.8)-1)*n,a=t+1.2*n;return[T2(e*(1+.25*n)*i,a),a,a*(.13+.2*n),i**.7]},L=(e,t,n,r)=>{let i=t.y-e.y;if(i<1)return;let a=T2(1,e4(i/(13*r4(i/90,1,1.7)))),o,s=1/0;for(let a of[1,.75,.5,.25]){let c=I(n,r,a,i),l=F(e,t,...c);if(l<s&&([o,s]=[c,l]),!l)break}let[c,l,u,d]=o,f=(n,r,i)=>{let a=(c+(l-c)*n)/2;return e.clone().lerp(t,n).add(new b2(r*a,0,i*a))},p=[[1,1],[1,-1],[-1,-1],[-1,1]];for(let e=0;e<a;e++){let n=e/a,r=(e+1)/a,i=u*(d+(1-d)*n);p.forEach(([a,o],s)=>{let[c,l]=p[(s+1)%4],u=f(n,a,o),d=f(r,a,o);h(u,d,i,i,M,`column`,a4,t),h(d,f(r,c,l),i*.55,i*.62,E,`bar`,a4,t),(!k||e%2)&&h(u,f(r,c,l),i*.42,i*.42,E,`bar`,a4,t),k||h(f(n,c,l),d,i*.42,i*.42,E,`bar`,a4,t);let m=1.5/u.distanceTo(d);h(d.clone().lerp(u,m),d.clone().lerp(u,-m*.4),i*1.24,i*1.24,M,`column`,a4,t)})}};for(let n=e;n<t;n++){if(n%66!=33||!N(n))continue;let e=n,t=e=>{let t=_(e);return!N(e)||!N(e-6)||t.loop||t.roll||t.u.y<.5||t.p.y-g<16||E2(e,a-e)<110?!1:!b(t.p,e,t.p.y-6)};for(let r of[0,8,-8,16,-16,24,-24])if(t(n+r)){e=n+r;break}if(!t(e))continue;let r=_(e),i=v(e,0,-2.1),s=Math.sqrt(1-E2(1,r.u.y)**2)/r.u.y,c=new b2(i.x,i.y-4-1.5*s,i.z),u=c.y-g;L(new b2(c.x,g,c.z),c,E2(11,4.2+u*.045),3.6);for(let t of[-1,1])h(c,v(e,t*7.4,-1.9),1.5,1.5,M,`column`),h(c,v(e+7,t*6.2,-1.9),.95,.95,E),h(c,v(e-7,t*6.2,-1.9),.95,.95,E);if((n-33)/66%2||u<70||w2(r.bend)>.004||b(r.p,e,r.p.y+34,26))continue;let d=(t,n)=>v(e,t*11.1,0).add(new b2(0,n,0));for(let t of[-1,1]){h(d(t,-2.4),d(t,27),1.35,1.35,l.joint,`column`,r.f),h(v(e,t*7.4,-1.9),d(t,-2.2),.7,.7,M,`column`);for(let n of[-44,-31,-18,18,31,44])N(e+n)&&y([d(t,26-(44-w2(n))*.24),v(e+n,t*10,-.2)],.055,0xb9bcbd,5);S(o,d(t,27.1).addScaledVector(r.r,-.5),d(t,27.1).addScaledVector(r.r,.5),d(t,28).addScaledVector(r.r,.5),d(t,28).addScaledVector(r.r,-.5),0,1)}h(d(-1,20),d(1,20),.7,.9,l.joint,`girder`),h(d(-1,24.4),d(1,24.4),.5,.6,M,`girder`)}for(let r of n.boosters)if(!(r.s<e||r.s>=t))for(let e of[1,13,25]){let t=r.s+e,n=_(t);if(!N(t))continue;let i=(e,r,i=0)=>v(t,e,r).addScaledVector(n.f,i),a=[[-10.5,-1],[-10.7,4.4],[-8.6,7.4],[8.6,7.4],[10.7,4.4],[10.5,-1]];for(let t=0;t<5;t++){let[r,s]=a[t],[c,l]=a[t+1];h(i(r,s),i(c,l),.85,.62,E,`column`,n.f);let u=(e,t)=>[e*.957,t>5?t-.45:t],[d,f]=u(r,s),[p,m]=u(c,l);for(let t of[-.24,.24])S(o,i(d,f,t-.07),i(p,m,t-.07),i(p,m,t+.07),i(d,f,t+.07),e*.4,1)}for(let t of[-1,1])h(i(t*10.6,1),i(t*10.6,1,e===25?-2.4:2.4),1.1,1.9,l.joint,`column`,n.u)}for(let r of n.rolls)for(let n=r.start,i=T2(7,e4((r.end-r.start)/36));n<=r.end;n+=(r.end-r.start)/i){if(n<e||n>=t)continue;let r=_(n),i=r.p.clone().addScaledVector(r.u,8.4),a=r.f.clone().cross(a4).normalize(),s=a.clone().cross(r.f),c=(e,t=15.2,n=0)=>i.clone().addScaledVector(a,t*C2(e*x2/12)).addScaledVector(s,t*S2(e*x2/12)).addScaledVector(r.f,n);for(let e=0;e<24;e++)h(c(e),c(e+1),.8,.62,e%6<1?l.joint:E,`column`,r.f),S(o,c(e,14.75,-.1),c(e+1,14.75,-.1),c(e+1,14.75,.1),c(e,14.75,.1),n,1,.8);for(let e of[14,22]){let t=c(e);b(t,n,t.y)||L(new b2(t.x,g,t.z),t,4.4,2)}for(let e of[-1,1]){let t=v(n,e*9.4,-1.3),r=t.clone().sub(i).normalize();h(t,i.clone().addScaledVector(r,15.1),.5,.5,M)}}for(let r of n.bowls)if(r.type===`sweep`)for(let n=T2(e,r.start+12);n<E2(t,r.end-12);n++){if((n-r.start)%44!=12)continue;let e=_(n),t=e.u.clone().setY(0).normalize().negate(),i=e.p.clone().addScaledVector(t,11);if(!b(i,n,e.p.y-14)){i.y+=9,L(new b2(i.x,g,i.z),i,6.4,3.2);for(let e of[-7,0,7])for(let t of[-6,6])h(new b2(i.x,E2(i.y,v(n,e,0).y),i.z),v(n+t,e,-1.6),1.05,1.05,M,`column`)}}for(let r of n.loops){if(r.start<e||r.start>=t)continue;let n=_(r.start-4).f.clone().setY(0).normalize(),i=n.clone().cross(a4),a=new b2,o=r.end-r.start;for(let e=0;e<o;e++)a.addScaledVector(_(r.start+e).p,1/o);let s=r.radius,c=s+7,u=_(r.start).p.y,d=11.5*r.turns+13,f=(e,t,r)=>new b2(a.x,u+r,a.z).addScaledVector(n,e*c).addScaledVector(i,t*d),p=2*s+6,m=()=>{let e=0;for(let t of[-1,1])for(let n of[-1,1]){let r=f(t,n,p);e+=F(new b2(r.x,g,r.z),r,...I(6.5,3.4,1,r.y-g))}return e},y=d,b=1/0;for(let e=d+10;d<=e&&b;d++){let e=m();e<b&&([y,b]=[d,e])}d=y;for(let e of[-1,1])for(let t of[-1,1]){let n=f(e,t,p);L(new b2(n.x,g,n.z),n,6.5,3.4)}for(let e of[-1,1]){h(f(-1,e,p),f(1,e,p),1.2,1.7,l.joint,`girder`),h(f(-1,e,p-6),f(1,e,p-6),.6,.8,M,`girder`);for(let t=-4;t<4;t++)h(f(t/4,e,t%2?p:p-6),f((t+1)/4,e,t%2?p-6:p),.32,.32,E)}for(let e of[-1,-.34,.34,1])h(f(e,-1,p),f(e,1,p),.9,1.3,M,`girder`);for(let e=0;e<r.turns;e++){let t=r.start+(e+.5)*o/r.turns;for(let e of[-13,13])for(let n of[-8,8]){let r=v(t+e,n,-1.5);h(r,new b2(r.x,u+p,r.z),.46,.46,M)}for(let t of[.25,.75]){let n=r.start+(e+t)*o/r.turns,c=t<.5?1:-1;for(let e of[-8,8]){let t=v(n,e,-1.5);h(t,f(c,r4(t.clone().sub(a).dot(i)/d,-1,1),s),.42,.42,M)}h(f(c,-1,s),f(c,1,s),.8,1.1,M,`girder`)}}}if(s.count()){let e=C(s.finish());e.name=`sky-steel`}j(o)}function j(e){if(!e.index.length)return;let t=new da;t.setAttribute(`position`,new H(e.pos,3)),t.setAttribute(`color`,new H(e.color,3)),t.setAttribute(`pulse`,new H(e.pulse,2)),t.setIndex(e.index);let n=C(new W(t,p),!1);n.layers.enable(2),n.name=`sky-lamps`}for(let e of n.bowls){if(e.type!==`funnel`)continue;let[n,i]=e.radii,[a,o]=e.levels,c=E2(n,i),l=T2(n,i),u=E2(a,o),d=w2(o-a)/(l-c),f=1.5/C2(Math.atan(d)),p=[];for(let e=0;e<=22;e++){let t=l-3-(l-c+5)*e/22;p.push([t,u+(t-c)*d-f])}let[m,h]=p.at(-1);for(let e=1;e<=9;e++){let t=e/9;p.push([m*(1-.62*(1-(1-t)**2)),h-t*(h-g-1)])}let _=[],v=[],y=[],b=0;p.forEach(([t,n],r)=>{r&&(b+=n4(t-p[r-1][0],n-p[r-1][1]));for(let i=0;i<=144;i++){let a=i/144*2*x2;_.push(e.centre[0]+t*C2(a),n,e.centre[1]+t*S2(a)),v.push(e.dir*i/144,b,r/(p.length-1))}});let x=new b2,S=p.flatMap((e,t)=>Array.from({length:145},(e,n)=>(x.fromArray(_,3*(t*145+n)),w(x,-.6,7.5,.8,0))));for(let e=0;e<p.length-1;e++)for(let t=0;t<144;t++){let n=e*145+t,r=n+144+1;S[n]||S[n+1]||S[r]||S[r+1]||y.push(n,n+1,r,r,n+1,r+1)}let T=new da;T.setAttribute(`position`,new H(_,3)),T.setAttribute(`swirl`,new H(v,3)),T.setIndex(y),T.computeVertexNormals();let E=C(new W(T,m4(r,t,s)),!1);E.receiveShadow=r===5,E.layers.enable(2),E.name=`sky-vortex`}for(let e of n.bowls){if(e.type!==`sweep`)continue;let t=_(e.start+30),n=_(e4((e.start+e.end)/2)),r=e=>e.u.clone().setY(0).normalize(),i=r(t),a=r(n),o=i.x*a.z-i.z*a.x,s=n.p.x-t.p.x,u=n.p.z-t.p.z,d=(s*a.z-u*a.x)/o,f=new b2(t.p.x+i.x*d,g,t.p.z+i.z*d),p=_(e.end).p.y+34;if(b(f,-99,p,19))continue;let m=c(),h=x(),v=e=>9.4-3.6*r4((e-g)/(p-g))**.7,y=(e,t,n=v(t))=>new b2(f.x+n*C2(e*2*x2/12),t,f.z+n*S2(e*2*x2/12)),w=e4((p-g)/13);for(let e=0;e<w;e++){let t=g+(p-g)*e/w,n=g+(p-g)*(e+1)/w;for(let r=0;r<12;r++)m.bar(y(r,t),y(r,n),.7,.7,l.steel,`column`),m.bar(y(r,n),y(r+1,n),.6,.8,e%3?l.steel:l.joint,`girder`),(r+e)%2&&m.bar(y(r,t),y(r+1,n),.3,.3,7896448),e%2&&S(h,y(r,n+.5,v(n)+.7),y(r+1,n+.5,v(n)+.7),y(r+1,n+1.3,v(n)+.7),y(r,n+1.3,v(n)+.7),r*2+e*5,1)}C(m.finish()).name=`sky-tower`,j(h)}let{jump:M}=n,N=c(),P=x(),F={pos:[],corner:[],seed:[],index:[]};for(let[e,t]of n.rings.entries()){let n=t.i,r=_(n).f.clone().setY(0).normalize();r.y=t.slope,r.normalize();let i={r:_(n).r,f:r,u:_(n).r.clone().cross(r)},a=_(n).p.clone().setY(t.y),o=t.radius,s=(e,t,n=0)=>a.clone().addScaledVector(i.r,t*C2(e*x2/18)).addScaledVector(i.u,t*S2(e*x2/18)).addScaledVector(i.f,n);for(let t=0;t<36;t++){N.bar(s(t,o,-.6),s(t+1,o,-.6),.42,.42,l.steel,`column`,i.f),N.bar(s(t,o,.6),s(t+1,o,.6),.42,.42,l.steel,`column`,i.f),N.bar(s(t,o,-.6),s(t+1,o,.6),.16,.16,l.joint),S(P,s(t,o-.35,-.2),s(t+1,o-.35,-.2),s(t+1,o-.35,.2),s(t,o-.35,.2),t*2,1);let n=F.pos.length/3,r=s(t+.5,o+.1),a=s(t+.5,o+1).sub(r).normalize().clone().multiplyScalar(.45).add(a4).normalize(),c=i.f.clone().cross(a).normalize();for(let[n,i]of[[-1,0],[1,0],[1,1],[-1,1]]){let o=r.clone().addScaledVector(c,n*1.7).addScaledVector(a,i*4.6-.4);F.pos.push(o.x,o.y,o.z),F.corner.push(n,i),F.seed.push(t*.37+e*9)}F.index.push(n,n+1,n+2,n,n+2,n+3)}let c=s(27,o+.4);if(n<M.end-40&&!b(c,n,c.y)){let e=new b2(c.x,g,c.z),t=c.clone(),n=e4((t.y-e.y)/12);for(let r=0;r<n;r++){let i=e.y+(t.y-e.y)*r/n,a=e.y+(t.y-e.y)*(r+1)/n,o=(e,t,n)=>new b2(c.x+t*1.5,e,c.z+n*1.5),s=[[1,1],[1,-1],[-1,-1],[-1,1]];s.forEach(([e,t],n)=>{let[c,l]=s[(n+1)%4];N.bar(o(i,e,t),o(a,e,t),.3,.3,r%2?0xd9d6cc:0xc8371a),N.bar(o(i,e,t),o(a,c,l),.15,.15,9146e3)})}}}C(N.finish()).name=`sky-rings`,j(P);let I=new da;I.setAttribute(`position`,new H(F.pos,3)),I.setAttribute(`corner`,new H(F.corner,2)),I.setAttribute(`seed`,new H(F.seed,1)),I.setIndex(F.index);let L=new W(I,new tr({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{grain:{value:t},seconds:s},vertexShader:`attribute vec2 corner;attribute float seed;varying vec2 c;varying float id;
      void main(){c=corner;id=seed;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 c;varying float id;uniform sampler2D grain;uniform float seconds;
      void main(){
        float t=seconds*.62+id;
        float a=texture2D(grain,vec2(c.x*.11+id*.31,c.y*.2-t)).g;
        float b=texture2D(grain,vec2(c.x*.23-id*.17,c.y*.41-t*1.9)).r;
        float turb=a*1.5+b*.9;
        float width=(1.-c.y)*(.55+.45*turb);
        float body=smoothstep(width,width*.25,abs(c.x+.5*(a-.25)*c.y*2.));
        float tip=1.-smoothstep(.25,1.,c.y+.55*(.5-turb));
        float heat=body*tip*smoothstep(0.,.05,c.y);
        vec3 glow=mix(vec3(1.,.16,.02),vec3(1.,.72,.3),heat*heat);
        gl_FragColor=vec4(glow*heat*2.6,1.);
      }`}));L.renderOrder=12,L.matrixAutoUpdate=!1,L.userData.movingScenery=!0,L.frustumCulled=!0,o.add(L);let ee={climb:()=>[`SKYWAY`,e4(i[M.start].p.y-i[0].p.y)+` M CLIMB`],sweep:e=>[`CAROUSEL`,e4(e.turns*360)+`° WALL SWEEP`],funnel:e=>e.down?[`WHIRLPOOL`,`DOWN THE FUNNEL`]:[`TORNADO`,`UP THE FUNNEL`],invert:()=>[`UPSIDE DOWN`,`KEEP YOUR SPEED`],tower:e=>[e.angle+`° WALL`,e.height+` M STRAIGHT UP`],jump:()=>[`MEGA JUMP`,`SPEED = DISTANCE`],dive:e=>[`FREEFALL`,e.angle+`° · `+e.height+` M DROP`],loop:e=>[e.turns+`× 360°`,`LOOP · FULL THROTTLE`],roll:e=>[e.turns>1?e.turns+`× CORKSCREW`:`CORKSCREW`,e.turns>1?e.turns*360+`° WITHOUT A BREAK`:`BARREL ROLL AHEAD`]},te=D();for(let e of n.sections){if(!ee[e.type])continue;let t=e.type===`climb`?74:e.type===`dive`||e.type===`tower`?e.start-26:e.start-142,n=_(t);if(t<40||n.gap||n.loop||n.roll||_(t).u.y<.8||e.type===`climb`&&e.start>60)continue;let r=_4(ee[e.type](e),`#`+h.getHexString()),i=new W(new cr(15.2,3.8),new Ti({map:r,emissiveMap:r,emissive:0xffffff,emissiveIntensity:1.15,roughness:.5}));i.position.copy(v(t,0,9.6)),i.quaternion.setFromRotationMatrix(new bi().makeBasis(n.r,n.u,n.f.clone().negate())),i.updateMatrix(),C(i,!1).name=`sky-board`;for(let e of[-1,1])te.bar(v(t+.5,e*10.7,-1.4),v(t+.5,e*10.7,12.2),.7,.7,l.steel,`column`,n.f),te.bar(v(t+.5,e*10.7,12),v(t+.5,e*7,12),.5,.5,l.joint);for(let e of[7.5,11.8])te.bar(v(t+.5,-10.7,e),v(t+.5,10.7,e),.42,.42,l.steel,`girder`,n.u);for(let e=-4;e<4;e++)te.bar(v(t+.7,e*2.6,e%2?7.5:11.8),v(t+.7,(e+1)*2.6,e%2?11.8:7.5),.16,.16,7764862)}return te.count()&&(C(te.finish()).name=`sky-gantries`),o.updateMatrixWorld(!0),{group:o,spill:u,update(e){s.value=e}}}var{sin:y4,cos:b4,PI:x4}=Math,S4=e=>Math.abs(y4(e*7.233+4.274)*7832.575)%1,C4=`
   if(panelSize.x>5. && panelSize.y>5. && vertical>.7){
     vec2 metres=tex*panelSize;
     vec2 bays=max(vec2(1.),floor(panelSize/vec2(5.6,6.4)));
     vec2 grid=tex*bays,cell=floor(grid),bay=panelSize/bays;
     vec2 local=(fract(grid)-.5)*bay;
     vec2 opening=bay*.5-vec2(.85,1.2);
     vec2 mx=dFdx(metres),my=dFdy(metres);
     float pixel=max(length(mx),length(my));
     vec3 masonry=texture2D(brickMap,metres*.31).rgb;
     float mean=dot(masonry,vec3(.3,.59,.11));
     // Soot settles below the sills and rain washes the parapets pale.
     float tone=fract(sin(dot(floor(site.xz*.021),vec2(12.99,78.23)))*4375.5);
     masonry=mix(vec3(mean),masonry,.55+.3*tone)*mix(vec3(.62,.6,.6),vec3(1.05,.98,.92),tone);
     float grime=texture2D(weatherMap,vec2(metres.x*.09,metres.y*.012)).r;
     vec3 wall=masonry*(.55+1.1*smoothstep(.05,.5,grime));
     vec3 slabs=texture2D(concrete,metres*.16).rgb;
     float floorBand=1.-smoothstep(.24,.24+pixel,bay.y*.5-abs(local.y));
     float pier=1.-smoothstep(.34,.34+pixel,bay.x*.5-abs(local.x));
     wall=mix(wall,wall*1.18,pier*(1.-floorBand));
     wall=mix(wall,slabs*(.75+.6*grime),floorBand);
     vec2 inset=opening-abs(local);
     float sill=(1.-smoothstep(.0,.16+pixel,abs(local.y+opening.y+.1)))*step(abs(local.x),opening.x+.2);
     wall=mix(wall,slabs*1.15,sill*.8);
     float streak=smoothstep(-opening.y,-bay.y*.5,local.y)*smoothstep(.3,.7,grime+.2*sin(metres.x*7.));
     wall*=1.-.35*streak;
     float glazed=smoothstep(-.5*pixel,.5*pixel+.01,min(inset.x,inset.y));
     vec2 scale=vec2(.8,.465)/(2.*opening);
     vec2 pane=local*scale+vec2(.4,.2475);
     vec3 frame=textureGrad(sashMap,pane,mx*scale,my*scale).rgb;
     float steel=smoothstep(.08,.24,dot(frame,vec3(.333)));
     vec2 light=floor(pane/vec2(.0727,.1163));
     float id=fract(sin(dot(light+cell*17.,vec2(41.3,289.1)))*9173.1);
     // Old panes tilt slightly, so each one mirrors another part of the sky.
     vec3 mirror=mix(vec3(.035,.042,.05),vec3(.33,.37,.41),smoothstep(.35,1.,id)*(.45+.55*fract(grid.y)));
     float lamp=step(.955,fract(sin(dot(cell,vec2(7.7,3.1))+tone*50.)*931.7));
     mirror=mix(mirror,vec3(.95,.6,.28)*(.5+.5*id),lamp*.75);
     vec3 sashColour=frame*1.1*daylight;
     vec3 glass=mirror*(.55+.45*id)+frame*.5*daylight;
     // The wall is half a metre thick; its reveal shades the head and a jamb.
     float reveal=smoothstep(0.,.42,opening.y-local.y)*smoothstep(0.,.3,local.x+opening.x);
     vec3 window=mix(glass,sashColour,steel)*(.35+.65*reveal);
     outgoingLight=mix(wall*daylight,window,glazed);
     outgoingLight*=.6+.4*smoothstep(0.,6.,metres.y);
   }`;function w4(e,t,n,r,i,a=!1){let o=t.id===5;if(!o&&t.id!==1)return;let s=[[],[],[],[]],c=[],l=new fa,{brick:u,sash:d}=!a&&!o?hn(t.id):{},f=!!(u&&d);l.onBeforeCompile=e=>{f&&(e.uniforms.brickMap={value:u.map},e.uniforms.sashMap={value:d.map}),e.uniforms.weatherMap={value:i},e.uniforms.concrete={value:(R.concrete||R.rocks_ground_05).map},e.uniforms.localTime=n,e.vertexShader=`varying vec3 site; varying vec2 panelSize; varying vec2 tex;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
  #include <begin_vertex>
  site=(instanceMatrix*vec4(position,1.)).xyz;
  panelSize=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
  ${f?`if(abs(normal.x)>.5)panelSize.x=length(instanceMatrix[2].xyz);`:``}
  tex=uv;
 `),e.fragmentShader=(f?`uniform sampler2D brickMap,sashMap;
`:``)+`varying vec3 site; varying vec2 panelSize; varying vec2 tex;uniform sampler2D weatherMap,concrete;uniform float localTime;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
   float rust=texture2D(weatherMap,vec2(dot(site.xz,vec2(.123,.086)),site.y*.033)).r;
   float vertical=1.-abs(inverseTransformDirection(normal,viewMatrix).y);
   ${f?`vec3 daylight=outgoingLight/max(diffuseColor.rgb,vec3(.02));`:``}
   outgoingLight*=.58+.57*smoothstep(.04,.32,rust)+.28*smoothstep(.1,.83,tex.y);
   float span=max(fwidth(site.y),.001);
   ${f?C4:``}
   if(${o||f?`false`:`true`} && panelSize.x>5. && panelSize.y>5. && vertical>.7){
      vec2 q=tex*max(vec2(1.),floor(panelSize/vec2(2.28,3.51)));
      vec2 frame=abs(fract(q)-.5);
      float intensity=fract(37.23*fract(dot(floor(q),vec2(.31,.156))));
      float border=max(frame.x,frame.y*1.5);
      outgoingLight*=.73+.27*smoothstep(.26,.38,border);
      outgoingLight*=.81+.19*smoothstep(.026,.088,fract(tex.y*panelSize.y*.289));
      float window=(1.-smoothstep(.265,.315,border))*(1.-smoothstep(.48,1.9,span));
      vec3 slab=texture2D(concrete,tex*panelSize*.18).rgb;
      outgoingLight*=.4+3.6*slab;
      float panes=smoothstep(.018,.059,min(abs(fract(q.x*4.)-.5),abs(fract(q.y*3.)-.5)));
      // By day a pane mirrors the sky at a slightly different angle in each
      // sash. A handful of offices still have their lights on.
      float warmth=step(.94,intensity)*(.72+.44*rust);
      vec3 glazing=mix(vec3(.022,.028,.034),vec3(.2,.235,.27),smoothstep(.2,.9,fract(q.y)*.5+intensity*.62));
      glazing=mix(glazing,vec3(.62,.36,.17),warmth);
      outgoingLight=mix(outgoingLight,glazing*(.18+.82*panes),window);
      outgoingLight*=.52+.48*smoothstep(.0,.082,abs(fract(q.x)-.164));
   }
   if(panelSize.y>11. && panelSize.x<5.){
     float seam=abs(fract(site.y*.32)-.5);
     outgoingLight*=1.-.52*(1.-smoothstep(.018,.052,seam))*(1.-smoothstep(.1,.7,span));
   }
   if(vColor.r>.96&&vColor.g<.24)outgoingLight+=vec3(4.,.29,.025)*smoothstep(-.48,.12,sin(localTime*3.9+site.x*.21));
   #include <opaque_fragment>
 `)};let p=new Sa;function h(e,t,n,r,i,a,o,c,l=0,u=0){p.position.set(t,n,r),p.rotation.set(0,l,u,`YXZ`),p.scale.set(i,a,o),p.updateMatrix(),s[e].push([p.matrix.clone(),new U(c)])}let g=(e,t,n,r,i,a)=>h(1,e,t,n,r,i,r,a),_=(e,t,n,r,i,a,o,s=0)=>h(0,e,t,n,r,i,a,o,s),v=4869460,y=9733750;function b(e,t,n,r){let i=0xe79831,o=(i,a,o,s,c,l,u=0,d=0)=>h(0,e+i*b4(r)+d*y4(r),t+a,n-i*y4(r)+d*b4(r),o,s,c,l,r,u);function s(e,t,n,r,i,a,s=0){o((e+n)*.5,(t+r)*.5,Math.hypot(n-e,r-t),i,i,a,Math.atan2(r-t,n-e),s)}for(let e of[-1,1]){for(let t of[-1,1])o(t,-25,.26,54,.26,i,0,e);let t=a?8:4;for(let n=a?-48:-52;n<0;n+=t)s(-1,n,1,n+t,.16,i,e),s(1,n,-1,n+t,.16,i,e),o(0,n,2.12,.18,.18,v,0,e);o(12,0,54,.21,.21,i,0,e);for(let t=-15;t<39;t+=3)s(t,0,t+1.5,1.65,.13,i,e),s(t+1.5,1.65,t+3,0,.13,i,e);s(e*1.65,1,0,9,.27,i)}o(12,1.65,54,.22,1.92,i);for(let e of[-14,19,38])s(0,9,e,1.65,.105,v);o(-12,.7,5.1,3,2.6,v),o(2,-1.3,2.9,2.3,2.7,i),o(2,-1.1,3,1.34,2.78,2508378);for(let e of[21.7,22.3])o(e,-5.6,.079,11,.079,v);o(22,-11.33,1.04,1.12,.81,i);for(let e of[-15,39])o(e,2.06,.5,.54,.56,0xff340d)}let x=(o?47:24)*(a?2:1);for(let e=0;e<t.length;e+=x)for(let n of[-1,1]){if(t.at(e).deck)continue;let i=e+n*322,s=t.roadside(e,n*(o?65+S4(i)*96:44+S4(i)*105)),{x:l,z:u}=s,d=1/0;for(let e=0;e<t.length;e+=8){let n=t.frames[e].p;d=Math.min(d,(n.x-l)**2+(n.z-u)**2)}if(d<1444||c.some(e=>(l-e.x)**2+(u-e.z)**2<(o?47:25)**2))continue;c.push(s);let f=t.at(e).p.y,p=S4(i+9)*x4;if(!o&&c.length%9==1&&b(l,f+35+11*S4(i+63),u,p),o){if(S4(i+4)<.46)continue;let e=6+S4(i+20)*21;for(let t=0;t<(a?3:7);t++){let n=e*(1-t*.112),r=10+S4(i+t)*11;h(3,l+y4(t*2.4)*t*2.3,-6,u+b4(t*2.4)*t*2.3,r/2.51,(n+6)/1.872,r*.41,0xe5dbcb,p+t)}if(c.length%3==0){h(2,l,e+3,u,6,18,6,0xfaf4db),g(l,e-2.3,u,6.12,.92,8550507),g(l,e-1.72,u,5.95,.32,0xbcb098);for(let t=0;t<4;t++){let n=.12+t*3.42,r=3-1.62*(n+6)/18;for(let t=0;t<4;t++){let i=t*x4/2,a=r-.054;_(l+a*y4(i),e+n,u+a*b4(i),.55,1.32,.26,2109499,i),_(l+a*y4(i),e+n-.67,u+a*b4(i),.81,.14,.52,0xc6c0ac,i)}}g(l,e+8,u,4.1,2.1,0xc63519),g(l,e+11.46,u,3.94,.55,0xfaf4db);for(let t=0;t<12;t++){let n=t*x4/6,r=(t,r,i,a,o,s=n)=>_(l+t*y4(s),e+r,u+t*b4(s),i,a,.095,o,s);r(1.55,13.08,.107,1.86,v),r(2.53,12.86,.091,1.26,v);for(let e of[12.85,13.48])r(2.45,e,1.34,.068,v,n+x4/12)}g(l,e+12,u,5.4,.55,v),g(l,e+13,u,3.1,1.6,2307915),h(2,l,e+14.5,u,4.8,1.5,4.8,0xc63519),g(l,e+15.46,u,.62,.42,v),g(l,e+15.78,u,.48,.38,0xff4517),g(l,e+16.81,u,.083,1.72,v)}continue}let m=f+8+S4(i+7)*21,x=[6906718,9395784,4670788,6841449][c.length%4];if(_(l,m-4-(m+39)*.5,u,16+5*S4(i),m+39,17,x,p),_(l,m-4,u,21,.56,18,v,p),!a)for(let e of[-1,1]){let t=e*8.79*y4(p),n=e*8.79*b4(p);for(let e of[m-3.61,m-2.99,m-2.48])_(l+t,e,u+n,21,.094,.1,y,p);for(let e=-5;e<=5;e++){let r=l+t+2*e*b4(p),i=u+n-2*e*y4(p);_(r,m-3.05,i,.082,1.32,.089,v,p),e%4==0&&g(r,m-17,i,.22,27,y)}}for(let e=-1;e<=1;e++){let t=l+b4(p)*e*6,n=u-y4(p)*e*6,o=m+S4(i+e*9)*23;if(g(t,(m+o)*.5-2,n,2.5,o-m+4,e?y:x),!a)for(let e of[0,2.8,5.6])g(t,o-e,n,3.26,.45,v);e||(g(t,o-1.45,n,2.56,1.96,0xca4c28),g(t,o+.37,n,.68,.49,0xff3811),c.length%3==1&&r.push(new V(t,o+.75,n)))}let S=10.1*(S4(i+11)>.5?1:-1),C=(e,t,n,r,i,a)=>{h(1,l+b4(p)*e+y4(p)*S,m+t,u-y4(p)*e+b4(p)*S,n,r,n,a,p,i?x4*.5:0)},w=-6.7-3.2*S4(i+84);for(let e of[-1,1]){let t=e<0?0xa55529:y,n=w+1.15*e;C(0,n,.97,17.9,!0,t),C(e*8.65,n-6.6,1.02,13.7,!1,t),C(e*8.65,n-.93,1.24,.32,!1,v),C(e*8.65,n-12.96,1.24,.43,!1,v);let r=e*8.65,i=S*.81;h(1,l+b4(p)*r+y4(p)*i,m+n-13.19,u-y4(p)*r+b4(p)*i,1.04,4.5,1.04,t,p-x4*.5,x4*.5)}if(!a)for(let e of[-1,1]){let t=e*11.2*y4(p),n=e*11.2*b4(p);h(1,l+t,m-7,u+n,1.1,26,1.1,0x9f522d,p,x4*.5);for(let e of[-1,1])_(l+t+e*9*b4(p),m/2-19,u+n-e*9*y4(p),.6,m+31,.62,v,p)}}if(!o&&(_(298,-33,-120,1970,2,1970,7031606),!a)){let e=[-126,75,258,460,658],t=-212,n=(e,t,n,r=v)=>{let i=new V(...e),a=new V(...t);p.position.lerpVectors(i,a,.5),p.scale.set(n,i.distanceTo(a),n),p.quaternion.setFromUnitVectors(p.up,a.sub(i).normalize()),p.updateMatrix(),s[0].push([p.matrix.clone(),new U(r)])};for(let[r,i]of e.entries()){let a=(e,n)=>{let r=1.26+5.2*((64-e)/92)**2;return[i+(n%4<2?r:-r),e,t+(n%3==0?r:-r)]};for(let e=-28;e<64;e+=11.5)for(let t=0;t<4;t++){let r=(t+1)%4;n(a(e,t),a(e+11.5,t),.38),n(a(e,t),a(e+11.5,r),.185),n(a(e,r),a(e+11.5,t),.185),n(a(e,t),a(e,r),.235)}for(let a of[49,61]){let o=a===61?8:11;_(i,a,t,.82,.51,2*o,y);for(let s of[-1,1]){let c=t+o*s;if(n([i,a+3,t],[i,a,c],.23,y),g(i,a-1.44,c,.51,2.88,3496022),!r)continue;let l=i-e[r-1],u=e=>[i-e*l,a-2.88-33*e*(1-e),c];for(let e=0;e<12;e++)n(u(e/12),u((e+1)/12),.116,2368554)}}_(i,64,t,3,.43,3,y),g(i,64.6,t,.62,1.04,0xff2b0a)}}let C=[new ta,new mi(.5,.5,1,a?6:9),new mi(.23,.5,1,8)];s.forEach((t,n)=>{if(!t.length){C[n]?.dispose();return}n===3&&(C[n]=a?m(`granite`,S.granite):S.granite.clone());let r=!a&&R.vault,i=n===3?fe(`granite`,0xc2a788,.82,1.35):l;n===3&&(i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 rockPos;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
rockPos=(instanceMatrix*vec4(position,1.)).xyz;`),r?(e.uniforms.cliff={value:r.map},e.uniforms.cliffBump={value:r.normalMap},e.fragmentShader=`varying vec3 rockPos;uniform sampler2D cliff,cliffBump;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
       // Weathered limestone in metres, bedded towards the water, with scrub
       // rooted on the shelves and a dark, wet tide line.
       vec3 facing=inverseTransformDirection(normalize(vNormal),viewMatrix);
       vec3 w=facing*facing;w*=w;w/=max(.001,w.x+w.y+w.z);
       vec3 q=rockPos*vec3(.071,.054,.071);
       vec3 face=w.x*texture2D(cliff,q.zy).rgb+w.y*texture2D(cliff,q.xz).rgb+w.z*texture2D(cliff,q.xy).rgb;
       float broad=texture2D(cliff,rockPos.xz*.013+rockPos.y*.009).g;
       float grit=dot(face,vec3(.3,.59,.11));
       float bed=rockPos.y*.55+2.4*broad+1.2*grit;
       float joint=1.-smoothstep(.03,.16+fwidth(bed),abs(fract(bed)-.5));
       vec3 lime=mix(vec3(grit),face,.45)*vec3(1.12,1.04,.92);
       lime*=(.62+1.2*broad)*(1.-.35*joint);
       float shelf=smoothstep(.3,.62,facing.y+.9*(broad-.2)+.5*(grit-.2));
       vec3 scrub=mix(vec3(.022,.041,.012),vec3(.082,.098,.03),smoothstep(.1,.4,grit+.4*broad))*(.55+1.7*grit);
       diffuseColor.rgb=mix(lime,scrub,shelf*smoothstep(-1.,3.5,rockPos.y+2.*broad)*.92);
       diffuseColor.rgb*=mix(vec3(.3,.33,.31),vec3(1.),smoothstep(-3.4,-.6,rockPos.y+grit*2.));
     `).replace(`#include <normal_fragment_maps>`,`
       vec2 bx=texture2D(cliffBump,q.zy).rg*2.-1.,by=texture2D(cliffBump,q.xz).rg*2.-1.,bz=texture2D(cliffBump,q.xy).rg*2.-1.;
       vec3 relief=w.x*vec3(0.,bx.y,bx.x)+w.y*vec3(by.x,0.,by.y)+w.z*vec3(bz,0.);
       normal=normalize(normal+mat3(viewMatrix)*relief*(1.1-.5*shelf));
     `)):e.fragmentShader=`varying vec3 rockPos;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
       #include <map_fragment>
       vec3 mottling=texture2D(map,rockPos.xz*.131+rockPos.y*.074).rgb;
       float ledge=inverseTransformDirection(normalize(vNormal),viewMatrix).y;
       diffuseColor.rgb*=.51+1.63*mottling;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.12,.037)*(.53+mottling.r*2.),smoothstep(.24,.77,ledge+.41*mottling.r)*smoothstep(-1.,4.,rockPos.y));
       diffuseColor.rgb*=.41+.59*smoothstep(-2.8,-.84,rockPos.y+mottling.g*.81);
     `)});let o=new vr(C[n],i,t.length);t.forEach(([e,t],n)=>{o.setMatrixAt(n,e),o.setColorAt(n,t)}),o.name=`district`,o.userData.skipProbe=a,e.add(o)})}function T4(e,t,n,r,i,a=-5){let o=t.id===3,s=t.id===5;if(t.id<2)return;let c=at(),l=[],u=[],d=[],f=[],p=new V,m=new V,h=new V;for(let e=0;e<r.length;e+=3){if(S4(e+7)>(o?.53:.83))continue;p.fromArray(n,r[e]*3),m.fromArray(n,r[e+1]*3),h.fromArray(n,r[e+2]*3);let t=p.clone().lerp(m,S4(e+1)).lerp(h,S4(e+9)*.75);if(t.y<(s?.4:a)||t.y>(o?42:s?84:106))continue;let i=new V().crossVectors(m.sub(p),h.sub(p));if(i.y<(s?.28:.36)*i.length()||i.y<6*S4(e+83))continue;let g=.5+.3*y4(.071*t.x+.035*t.z)+.2*y4(t.z*.13);if(S4(e+29)>.4+g)continue;let _=1+Math.min(3,Math.floor(i.y*g/(s?41:73)));for(let n=0;n<_;n++){let r=e+17971*n;if(n){let e=Math.sqrt(S4(r+57)),n=S4(r+29);if(t.copy(p).addScaledVector(m,e*(1-n)).addScaledVector(h,e*n),t.y<(s?.4:a))continue}let i=(s?4.1:6)*(.69+1.34*S4(r+20)+.54*g)*(n?.72:1)*(c?s?1.35:o?1.72:1.5:1),_=s||!o&&S4(e+27)>.89,v=S4(r+71),y=c?gt[s?v>.72?2:3:o||v<.72?0:1]:null,b=y?y[1]*(.88+.3*S4(r+47))*(o?.74:1):(_?.85:.43)+S4(r+47)*.32,x=l.length/3;for(let[e,n]of[[0,0],[1,0],[1,1],[0,1]]){l.push(t.x,t.y-i*.135,t.z);let a=S4(r)>.5?1-e:e;y?u.push((y[0]+.012+a*.976)/4,n):u.push((_?830+a*420:441+a*349)/1254,1-(414-n*411)/1254),d.push((e-.5)*i*b,n*i,n,S4(r+13))}f.push(x,x+1,x+2,x,x+2,x+3)}}let g=new da;g.setIndex(f);for(let[e,t,n]of[[`position`,l,3],[`uv`,u,2],[`offset`,d,4]])g.setAttribute(e,new H(t,n));let _=new _a({map:c||i,alphaTest:c?.3:.4,alphaToCoverage:!0,side:2});c&&(_.customProgramCacheKey=()=>`crowns-`+t.id),_.onBeforeCompile=e=>{e.uniforms.sunAxis={value:new V(...ee[t.id]).normalize()},e.vertexShader=`uniform vec3 sunAxis;attribute vec4 offset;varying vec3 tones;varying vec3 place;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   vec3 right=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
   vec3 transformed=position+right*offset.x+vec3(0.,offset.y,0.);
   // Light the crown on the side facing the actual sun, even as the
   // cutout turns to face the driver. Let deep stands share a shadow.
   float side=dot(right,sunAxis)*offset.x;
   float key=smoothstep(-2.,3.,side+1.9*offset.z+sin(dot(position.xz,vec2(.17,.061))));
   float back=max(0.,dot(normalize(position-cameraPosition),sunAxis));
   tones=vec3(offset.zw,key+.26*back*back*offset.z);place=transformed;
   `),e.fragmentShader=`varying vec3 tones;varying vec3 place;
`+e.fragmentShader.replace(`#include <map_fragment>`,c?`
   #include <map_fragment>
   // The chart already holds sky occlusion between the leaves. Add only
   // the course sun, the shade of the stand and slight species drift.
   float key=clamp(tones.z,0.,1.25);
   ${o?`float texel=diffuseColor.g;`:``}
   diffuseColor.rgb*=mix(vec3(.4,.48,.6),vec3(1.62,1.5,1.2),key)*(.42+.58*tones.x)*(.72+.5*tones.y);
   ${s?`float glade=.5+.5*sin(place.x*.031+1.7*sin(place.z*.023))*sin(place.z*.037+tones.y);diffuseColor.rgb*=mix(vec3(1.05,1.12,1.),vec3(1.95,1.7,1.12),glade*(.35+.65*tones.y));`:``}
   ${o?`// Snow lies on the upper side of the boughs. The needles below it stay
   // dark, so each tree keeps its own outline within the stand.
   float bough=smoothstep(.025,.095,texel);
   diffuseColor.rgb*=vec3(.42,.56,.5)*mix(.45,1.,smoothstep(.0,.6,tones.x));
   float load=bough*smoothstep(.1,.75,tones.x+.3*tones.y)*(.26+.64*tones.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6,.68,.78)*(.3+.66*key),clamp(load,0.,.8));`:``}
   `:`
   #include <map_fragment>
   float top=tones.x;
   diffuseColor.rgb*=mix(vec3(.13,.23,.32),vec3(1.09,1.12,.97),top)*(.56+tones.y*.86);
   diffuseColor.rgb*=mix(vec3(.26,.4,.58),vec3(1.31,1.14,.84),tones.z);
   float colour=smoothstep(-1.,1.,sin(place.x*.106+place.z*.24)+.44*tones.y);
   diffuseColor.rgb*=mix(vec3(.72,.94,1.07),vec3(1.24,1.03,.72),colour);
   ${o?`diffuseColor.rgb+=vec3(.45,.63,.84)*top*smoothstep(.016,.074,diffuseColor.g);`:``}
   `),un(e)};let v=new W(g,xn(_));v.layers.enable(2),v.renderOrder=4,e.add(v)}var{sin:E4,cos:e3,abs:t3,PI:n3}=Math,r3=e=>Math.abs(E4(e*47.271+2.017)*27123.456)%1;function i3(e){let t=k?90:200,n=new cr(1620,1620,t,t);n.rotateX(-Math.PI/2),n.translate(298,-24,-123);let r=n.attributes.position;for(let t=0;t<r.count;t++){let n=r.getX(t),i=r.getZ(t),a=-26+1.7*Math.cos(.038*n)*Math.sin(.023*i)+(k?1.1:.35)*r3(t),o=Math.hypot(n-298,i+123),s=G.smoothstep(o,400,560);if(s>0){let t=o3(n*.7+60,i*.7-210),r=o3(n*.21-90,i*.21+40),c=G.smoothstep(r+.35*t,.5,.68),l=G.smoothstep(o,480,780),u=5+26*t+22*c+l*(16+34*t),d=1/0,f=0;for(let t=0;t<e.length;t+=8){let r=e.frames[t].p,a=(r.x-n)**2+(r.z-i)**2;a<d&&(d=a,f=r.y)}u*=G.smoothstep(Math.sqrt(d),40,130),a+=s*u,d<3600&&(a=Math.min(a,f-6))}r.setY(t,a)}n.computeVertexNormals();let i=new fa({color:8484981});i.onBeforeCompile=e=>{e.uniforms.yardMap={value:(R.concrete||R.rocks_ground_05).map},e.uniforms.cragMap={value:(R.local||R.rocks_ground_05).map},e.vertexShader=`varying vec3 yard,lie;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
yard=position;lie=normal;`),e.fragmentShader=`varying vec3 yard,lie; uniform sampler2D yardMap,cragMap;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
  vec2 yardUV=mat2(.8,.6,-.6,.8)*yard.xz;
  vec2 parcel=abs(fract(yardUV/vec2(74.,53.))-.5);
  float lane=smoothstep(.406,.474,max(parcel.x,parcel.y));
  float dust=texture2D(yardMap,yardUV*.061).g;
  float stain=texture2D(yardMap,yardUV*.012).r;
  float wide=texture2D(yardMap,yardUV*.0031+.17).g;
  // Each lot has its own surface: slab, ballast, scrub or oily earth.
  vec2 lot=floor(yardUV/vec2(74.,53.));
  float draw=fract(sin(dot(lot,vec2(12.9898,78.233)))*43758.5453);
  vec3 ground=draw<.3?vec3(.8,.78,.74):draw<.55?vec3(.62,.56,.5):draw<.8?vec3(.5,.53,.38):vec3(.52,.46,.41);
  vec3 soil=vec3(.114,.091,.072)+dust*.85+stain*.41;
  diffuseColor.rgb*=soil*mix(ground*(.7+.6*wide),vec3(.34,.345,.36),lane);
  // Two-lane service roads with a kerb and a broken centre line.
  vec2 toRoad=(.5-parcel)*vec2(74.,53.);
  float kerbLine=1.-smoothstep(.1,.35,abs(min(toRoad.x,toRoad.y)-3.4));
  float centreLine=(1.-smoothstep(.06,.2,min(toRoad.x,toRoad.y)))*step(.5,fract((toRoad.x<toRoad.y?yardUV.y:yardUV.x)*.12));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.33,.3),kerbLine*.55+centreLine*.6);
  // Rails and storage rows cross the freight lots.
  vec2 inside=fract(yardUV/vec2(74.,53.))*vec2(74.,53.);
  float seen=1.-smoothstep(.15,1.6,fwidth(inside.y));
  float track=abs(mod(inside.y,9.)-4.5);
  float rail=(1.-smoothstep(.06,.16,abs(track-.72)))*(1.-lane)*step(.3,draw)*step(draw,.55)*seen;
  float tie=step(.5,fract(inside.x*1.4))*step(track,1.25)*(1.-lane)*step(.3,draw)*step(draw,.55)*seen;
  diffuseColor.rgb*=1.-.38*tie;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.2,.18),rail);
  // Stacked containers and parked trailers, with the shade they throw.
  vec2 bay=inside/vec2(7.2,4.1),box=floor(bay),at=fract(bay);
  float pick=fract(sin(dot(box+lot*17.,vec2(41.3,289.1)))*2731.7);
  float full=step(.55,draw)*step(.38,pick)*(1.-lane)*step(6.,min(toRoad.x,toRoad.y));
  float roof=step(.08,at.x)*step(at.x,.92)*step(.2,at.y)*step(at.y,.8);
  float shade=step(.16,at.x)*step(.05,at.y)*step(at.y,.8);
  vec3 livery=pick<.5?vec3(.28,.075,.035):pick<.62?vec3(.05,.12,.2):pick<.74?vec3(.3,.29,.27):pick<.87?vec3(.1,.17,.12):vec3(.36,.2,.05);
  float ribs=.86+.14*step(.5,fract(inside.x*1.9))*seen;
  diffuseColor.rgb*=1.-.62*full*shade*(1.-roof);
  diffuseColor.rgb=mix(diffuseColor.rgb,livery*(.55+dust)*ribs,full*roof);
  // The plant ends where the slopes of the basin begin.
  float edge=length(yard.xz-vec2(298.,-123.))+130.*(wide-.4)+40.*(stain-.4);
  float open=smoothstep(395.,520.,edge);
  // Nobody paves or parks on a hillside, however close it is to the works.
  open=max(open,smoothstep(.02,.07,1.-normalize(lie).y+.03*(wide-.4)));
  open=max(open,smoothstep(-21.,-14.,yard.y+5.*(wide-.4)));
  if(open>0.){
    // Banded rock on the slopes, wash and scrub on the flats.
    float steep=1.-normalize(lie).y;
    vec3 near=texture2D(cragMap,yard.xz*.021).rgb,wide2=texture2D(cragMap,yard.zx*.0047+.3).rgb;
    vec3 cliff=texture2D(cragMap,vec2(dot(yard.xz,vec2(.013,.011)),yard.y*.045)).rgb;
    // Beds follow the height, but their thickness and tone come from the
    // scan. An even sine wrapped every hill in the same painted stripes.
    vec3 course=texture2D(cragMap,vec2(dot(yard.xz,vec2(.0013,.0011))+.05*wide2.g,yard.y*.021+.22*wide2.g+.05*near.r)).rgb;
    float beds=smoothstep(.06,.42,course.g+.18*(cliff.g-.2));
    float chute=smoothstep(.07,.25,texture2D(cragMap,vec2(dot(yard.xz,vec2(.021,-.018)),yard.y*.004)+.08*near.rg).g);
    vec3 plain=mix(vec3(.34,.2,.125),vec3(.5,.34,.225),smoothstep(.1,.5,wide2.g+.3*near.g))*(.5+1.5*near.g);
    vec3 face=mix(vec3(.23,.135,.095),vec3(.44,.28,.18),beds)*(.4+1.9*cliff.g)*mix(.55,1.1,chute);
    vec3 wild=mix(plain,face,smoothstep(.05,.24,steep+.12*(near.r-.3)));
    float brush=smoothstep(.44,.62,texture2D(yardMap,yard.xz*.043+.21).g+.35*wide2.r)*(1.-smoothstep(.05,.2,steep));
    wild=mix(wild,vec3(.075,.085,.04)*(.6+near.g*1.6),brush*.72);
    float wash=1.-smoothstep(.0,.06,abs(texture2D(yardMap,yard.xz*.0019).r-.42));
    wild=mix(wild,vec3(.58,.44,.32)*(.7+.6*near.g),wash*.45*(1.-smoothstep(.04,.16,steep)));
    diffuseColor.rgb=mix(diffuseColor.rgb,wild*1.7,open);
  }
  `)};let a=new W(n,i);return a.renderOrder=4,a}function a3(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=(e,t)=>{let n=E4(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};return(c(n,r)*(1-o)+c(n+1,r)*o)*(1-s)+(c(n,r+1)*(1-o)+c(n+1,r+1)*o)*s}function o3(e,t){let n=e+19*(a3(e*.021,t*.021)-.5),r=t+19*(a3(e*.021+7.3,t*.021+2.9)-.5),i=0,a=.56,o=.017,s=1;for(let e=0;e<5;e++){let t=1-t3(2*a3(n*o+e*5.7,r*o-e*3.1)-1),c=t*t*s;i+=c*a,s=Math.min(1,c*1.7+.12),a*=.52,o*=2.07}return Math.min(1,i*1.18)}function s3(e,t){let n=new Er;if(e.id===1)return n.add(i3(e)),n;let r=e.id===5,i=e.id===0,a=e.id===3,o=[],s=[],c=[],l=new Map,u=!k&&!!R.range,d=u?Array.from({length:31},(e,t)=>1-t/30):i?[1,.91,.77,.68,.53,.42,.393,.39,.358,.34,.302,0]:[1,.95,.87,.82,.71,.62,.56,.51,.39,.34,.22,0],f=i?[4927522,9986889]:a?[2702934,9812438]:r?[5524543,3171143]:[2108720,3428665];for(let t=0;t<e.length;t+=R.range?54:36){let n=r3(t+34)>.47?1:-1;if(r&&n<0&&r3(t+5)<.6)continue;let s=e.roadside(t,n*(78+r3(t)*108)),p=1/0;for(let t=0;t<e.length;t+=6){let n=e.frames[t].p;p=Math.min(p,(s.x-n.x)**2+(s.z-n.z)**2)}let m=Math.min(53+r3(t+2)*56,Math.sqrt(p)-27);if(m<27)continue;let h=r?-6:a?-13:-49,g=r?7+m*(.13+r3(t+31)*.41):s.y-h+m*(.21+r3(t+21)*(i?.81:a?1.17:.82));if(R.range){let e=.5+.5*E4(t*.017+n*1.7),o=r?.49:i?.62:a?.59:.63;g=(r?-h:s.y-h)+m*(.048+e*e*o)*(.61+.6*r3(t+21))}let _=Math.floor(s.x/270)+`,`+Math.floor(s.z/270);l.has(_)||l.set(_,{faces:[],distant:[]});let{faces:v,distant:y}=l.get(_),b=o.length/3,x=u?96:R.range?48:64,S=r3(t+18)*n3,C=.45+.38*r3(t+21),w=e3(S),T=E4(S),E=r3(t+55)*.54-.27,D=new U(f[0]),O=new U(f[1]),k=.23+r3(t+93)*.64;for(let e=0;e<d.length;e++){let n=e/(d.length-1),l=D.clone().lerp(O,G.smoothstep(n,.25,.86));for(let f=0;f<x;f++){let p=f*2*n3/x,_=E4(5*p+t*.27)+.58*E4(11*p+S)+.31*e3(16*p),y=Math.abs(E4(13*p+S+.21*n)+.48*e3(23*p+t)+.24*E4(39*p)),b=.78+.121*E4(3*p+t)+.097*_+.042*r3(t*9+f+17*e)-.068*y,D=Math.sin(2*p+S)*.12+.071*Math.cos(7*p+t),O=E4(p-S),A=e3(p-S),j=t3(E4(6*p+S+.74*n)+.47*E4(13*p+t+.6*n)),M=Math.min(1,4*n,6*(1-n)),N=m*d[e]*Math.min(1,b+D*n),P=N*A+m*E*n,F=N*O*C,I=.056*_+.083*e3(2*p+t)+.046*r3(t+e+f),L=R.range?.67:1,ee=M*(.085*j+.062*y),te=(.174*t3(A)-.072+.084*A)*M,ne=Math.min(1,11*(1-n))*Math.max(0,(n-.54)*2.25),re=(.055*_-.132*j+.073*A)*ne,ie=h+g*(n+L*(I*(i?.38:.81)+D*k-.063*y)*Math.min(1,n*3,(1-n)*8))+m*(te-ee+re)*(i?.49:a?1.16:.9),ae=u?s.x+e3(p)*m*d[e]*(.9+.1*E4(3*p+t)):s.x+w*P-T*F,oe=u?s.z+E4(p)*m*d[e]*(.9+.1*E4(3*p+t)):s.z+T*P+w*F,se=u?o3(ae,oe):0,ce=1-d[e]*d[e],le=(.56+.47*n)*(.84+.22*_+.26*r3(t+e));o.push(ae,u?h+(r?.72*g:g+m*(i?.1:.2))*ce*(.42+.58*ce**.35*se):ie,oe);let ue=u?.62+.55*se:le*(1-.98*ee);c.push(l.r*ue,l.g*ue,l.b*ue);let de=o.length/3-1,fe=f===x-1?de-f:de+1;e&&(v.push(de-x,de,fe-x),e!==d.length-1&&v.push(fe-x,de,fe))}}if(u){for(let e=2;e<d.length;e+=2)for(let t=0;t<x;t+=2){let n=b+(e-2)*x,r=b+e*x,i=(t+2)%x;y.push(n+t,r+t,n+i),e!==d.length-1&&y.push(n+i,r+t,r+i)}continue}let A=[0,4,7,9,10,11];for(let e=0;e<x;e+=2){let t=e+1,n=(e+2)%x;for(let r=1;r<A.length;r++){let i=b+A[r-1]*x,a=b+A[r]*x;r<=2?y.push(i+e,a+e,i+n,i+n,a+e,a+n):r===3?y.push(i+e,a+e,a+t,i+e,a+t,i+n,i+n,a+t,a+n):(y.push(i+e,a+e,i+t,i+t,a+t,i+n),r!==A.length-1&&y.push(i+t,a+e,a+t,i+n,a+t,a+n))}}}let p=new Ti({vertexColors:!0,roughness:.91}),m=!a&&!i;p.customProgramCacheKey=()=>`foothills-`+e.id,p.onBeforeCompile=t=>{t.uniforms.stone={value:(R.vault||R.rocks_ground_05).map},t.uniforms.reliefMap={value:(R.vault||R.rocks_ground_05).normalMap},t.uniforms.cliff={value:(R.local||R.rocks_ground_05).map},t.vertexShader=`varying vec3 place;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
place=position;`),t.fragmentShader=`uniform sampler2D stone,cliff,reliefMap; varying vec3 place;
`+(m?pn:``)+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec3 w=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
      w*=w;w*=w;
      w/=max(.001,w.x+w.y+w.z);
      vec3 p=place*.034;
      vec3 erosion=texture2D(stone,vec2(dot(place.xz,vec2(.007,.009)),place.y*.017)).rgb;
      p+=erosion.gbr*.106;
      vec3 strata=w.x*texture2D(stone,p.zy).rgb+w.y*texture2D(stone,p.xz).rgb+w.z*texture2D(stone,p.xy).rgb;
      float stoneValue=dot(strata,vec3(.28,.59,.13));
      float face=texture2D(stone,place.xz*.039+place.y*.042).r;
      float shelf=smoothstep(.28,.72,w.y+.41*stoneValue);
      vec2 fault=place.xz*.031+place.y*vec2(.0014,.0031);
      vec2 detail=texture2D(cliff,fault+stoneValue*.047).rg;
      float vein=texture2D(cliff,vec2(dot(place.xz,vec2(.046,.033)),place.y*.01+detail.g*.095)).r;
      float relief=smoothstep(.065,.45,detail.r*.5+vein*.71+face*.34);
      diffuseColor.rgb*=(.44+stoneValue*1.41+.56*face)*(.43+relief*.83);
      diffuseColor.rgb+=vec3(.019,.018,.017)*shelf*relief;
      ${a?`float drift=smoothstep(.31,.76,w.y+.14*face+.29*stoneValue+.14*relief+.11*sin(place.y*.49+vein*7.));
          vec3 slate=vec3(.079,.104,.136)*(.28+1.8*stoneValue+.91*face);
          float scour=texture2D(stone,place.xz*.012+vec2(.01,.04)*place.y).r;
          vec3 powder=vec3(.69,.8,.9)*(.46+.45*stoneValue+.29*scour+.24*relief);
          float chute=smoothstep(.077,.34,vein+.47*stoneValue-.18*scour);
          slate*=.46+.91*chute+.82*face;
          // Steep faces shed their snow. Bedded rock shows through, with
          // white ledges along the strata and streaks below the summits.
          float bedding=texture2D(stone,vec2(dot(place.xz,vec2(.011,.008)),place.y*.061+.22*vein)).g;
          float ledge=smoothstep(.16,.42,bedding+.3*w.y);
          float sheer=smoothstep(.62,.2,w.y+.35*(scour-.25));
          drift*=mix(1.,.1+.9*ledge*smoothstep(.12,.36,vein+.4*face),sheer);
          vec3 rockTone=mix(vec3(.05,.058,.07),vec3(.2,.2,.205),smoothstep(.08,.5,stoneValue+.5*bedding))*(.34+1.5*face);
          // Joints and overhangs hold shadow; runoff leaves dark stains.
          float joint=texture2D(stone,vec2(dot(place.xz,vec2(.071,-.052)),place.y*.021)).r;
          rockTone*=mix(.34,1.3,smoothstep(.07,.34,joint+.25*bedding));
          rockTone*=mix(vec3(.62,.66,.74),vec3(1.12,1.06,.98),smoothstep(.1,.45,texture2D(stone,vec2(dot(place.xz,vec2(.023,.031)),place.y*.0045)).g));
          slate=mix(slate,rockTone,sheer*.88);
          diffuseColor.rgb=mix(slate,powder,drift*(.68+.32*chute));`:i?`float shale=place.y+.6*sin(place.x*.14)+1.4*sin(place.z*.077)+face*.72;
      float mineral=texture2D(stone,vec2(place.x*.013+place.z*.016,shale*.047+erosion.r*.18)).g;
      float layer=smoothstep(.04,.31,mineral+.37*stoneValue);
      diffuseColor.rgb=mix(diffuseColor.rgb,strata*vec3(.97,.71,.59),.54);
      // Beds pinch out and weather back. Even stripes all round a hill read
      // as paint, so the contrast comes and goes along the slope.
      float exposed=smoothstep(.1,.3,texture2D(stone,place.xz*.0083+place.y*.004).g);
      diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11)))*vec3(1.16,.98,.82),diffuseColor.rgb,.6);
      diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.5,.5,.52),vec3(1.06,1.01,.98),layer),.3+.55*exposed)+.13*shelf;
      // Gullies cut down through the beds and carry darker debris.
      float gully=texture2D(stone,vec2(dot(place.xz,vec2(.0163,-.0149)),place.y*.0029)+erosion.rg*.07).g;
      diffuseColor.rgb*=mix(.58,1.12,smoothstep(.06,.24,gully));
      diffuseColor.rgb+=shelf*vec3(.039,.026,.016);`:`diffuseColor.rgb=mix(diffuseColor.rgb,strata*vec3(.29,.34,.37),.45);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.032,.081,.023)*(.24+2.3*stoneValue),shelf);
      diffuseColor.rgb*=.69+.77*smoothstep(.09,.31,face);`}
      ${r?`
        float headland=smoothstep(.02,.48,w.y+.38*relief+.28*face-.18*vein);
        vec3 scrub=mix(vec3(.008,.033,.017),vec3(.078,.136,.038),relief)*(.46+1.5*stoneValue);
        diffuseColor.rgb=mix(diffuseColor.rgb,scrub,headland*smoothstep(-.5,3.,place.y));
        // Dry sand above the tide, darker where the last wave ran out.
        float dune=place.y+1.7*(face-.3)+1.1*(relief-.5);
        vec3 grains=texture2D(cliff,place.xz*.093).rgb;
        vec3 shoreSand=grains*mix(vec3(.52,.47,.4),vec3(1.12,1.04,.9),smoothstep(-2.9,-1.7,dune));
        diffuseColor.rgb=mix(shoreSand,diffuseColor.rgb,smoothstep(-.7,1.1,dune));`:``}
      ${m?`vec2 stand=place.xz/${r?`4.7`:`5.4`}+(strata.rg-.3)*1.5+(vec2(face,relief)-.4)*.9;
        float clump=texture2D(stone,place.xz*.31+face*.2).g;
        float pixel=max(length(dFdx(place.xz)),length(dFdy(place.xz)))*.2;
        float leafy=smoothstep(.5,.78,w.y+.3*(face-.3)${r?`)*smoothstep(1.2,3.4,place.y+2.*(face-.3))`:`)`};
        vec4 crown=leafy>0.?crownsAt(stand):vec4(0.);
        crown=mix(vec4(0.,0.,.5,.5),crown,1.-smoothstep(.28,.8,pixel));
        vec3 leaf=mix(vec3(.019,.041,.013),vec3(.086,.112,.03),crown.w*.7+.3*relief);
        leaf*=mix(.2,1.05,crown.z)*(.32+2.1*clump)*(.7+.8*face);
        diffuseColor.rgb=mix(diffuseColor.rgb,leaf*${e.id===2?`vec3(.8,.86,.84)`:`vec3(1.)`},leafy);`:``}
    `),t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      vec2 a=texture2D(reliefMap,p.zy).rg*2.-1.;
      vec2 b=texture2D(reliefMap,p.xz).rg*2.-1.;
      vec2 c=texture2D(reliefMap,p.xy).rg*2.-1.;
      vec3 crags=w.x*vec3(0.,a.y,a.x)+w.y*vec3(b.x,0.,b.y)+w.z*vec3(c,0.);
      ${m?`crags=mix(crags,vec3(crown.x,0.,crown.y)*.62+crags*.8,leafy);`:``}
      normal=normalize(normal+mat3(viewMatrix)*crags*1.28);
      diffuseColor.rgb*=.63+.54*smoothstep(.036,.24,erosion.r+stoneValue*.24);
      ${a&&!k?`// Buttresses and gullies twenty metres wide give a bare wall its
      // form at the distance it is raced past. Snow lodges between them.
      float bare=1.-smoothstep(.55,.85,w.y);
      vec3 qx=dFdx(place),qy=dFdy(place);
      float level=max(0.,.5*log2(max(dot(qx,qx),dot(qy,qy))*.00011)+log2(float(textureSize(stone,0).x))-.6);
      if(bare>0.){
        vec3 q=place*.0105+erosion.gbr*.03,buttress=vec3(0.);
        float mean=max(textureLod(stone,vec2(.5),12.).g,.01),mass=0.;
        vec3 v=max(vec3(0.),w-.06);v/=v.x+v.y+v.z;
        if(v.x>0.){vec2 n=textureLod(reliefMap,q.zy,level).rg*2.-1.;
          buttress+=v.x*vec3(0.,n.yx);mass+=v.x*textureLod(stone,q.zy,level).g;}
        if(v.y>0.){vec2 n=textureLod(reliefMap,q.xz,level).rg*2.-1.;
          buttress+=v.y*vec3(n.x,0.,n.y);mass+=v.y*textureLod(stone,q.xz,level).g;}
        if(v.z>0.){vec2 n=textureLod(reliefMap,q.xy,level).rg*2.-1.;
          buttress+=v.z*vec3(n,0.);mass+=v.z*textureLod(stone,q.xy,level).g;}
        mass/=mean;
        normal=normalize(normal+mat3(viewMatrix)*buttress*(1.3*bare));
        float pillar=textureLod(stone,vec2(dot(place.xz,vec2(.0151,-.0143)),place.y*.0034)+erosion.rg*.04,2.).g/mean;
        float split=1.-smoothstep(.03,.2,abs(pillar-.95));
        vec3 wall=vec3(.16,.162,.165)*clamp(mass*mass,.3,1.9)*(1.-.62*split)*(.55+1.5*stoneValue);
        diffuseColor.rgb=mix(diffuseColor.rgb,wall,bare*.72*(1.-.6*drift));
        float lodged=smoothstep(.34,.66,w.y+.75*buttress.y+.3*(1.-mass)+.2*face);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.86),lodged*bare*.85);
      }`:``}
    `),un(t)};for(let{faces:e,distant:t}of l.values()){let r=new Map,i=[],a=[],l=[];for(let t of e){if(s.push(t),!r.has(t)){r.set(t,r.size);let e=t*3;i.push(o[e],o[e+1],o[e+2]),a.push(c[e],c[e+1],c[e+2])}l.push(r.get(t))}let u=new da;u.setAttribute(`position`,new H(i,3)),u.setAttribute(`color`,new H(a,3)),u.setIndex(l),u.computeVertexNormals();let d=new W(u,p);d.renderOrder=4;let f=new da;for(let[e,t]of Object.entries(u.attributes))f.setAttribute(e,t);f.setIndex(t.map(e=>r.get(e))),u.computeBoundingBox(),d.userData.lod={near:u,far:f},d.userData.hillside=!0,d.layers.enable(2),n.add(d)}return T4(n,e,o,s,t),n}function c3(e,t,n,r){if(!t.length)return;let i=new pr().copy(new cr(2,2)),a=[];for(let[e,n]of t.entries())for(let t=0;t<16;t++)a.push(...n.toArray(),t/16+r3(e));i.setAttribute(`source`,new ci(new Float32Array(a),4)),i.instanceCount=a.length/4;let o=new tr({transparent:!0,depthWrite:!1,uniforms:{seconds:n,noiseMap:{value:r}},vertexShader:`
      uniform float seconds;
      attribute vec4 source;
      varying vec2 coord;
      varying float alpha,phase;
      void main(){
        float t=fract(seconds*.095+source.w);
        float id=source.w*54.;
        vec3 center=source.xyz+vec3(t*t*37.+t*sin(id)*3.,t*29.,t*cos(id)*4.);
        vec4 mv=viewMatrix*vec4(center,1.);
        coord=position.xy;
        phase=t+source.w;
        float radius=1.65+t*10.;
        mv.xy+=coord*radius;
        alpha=(1.-smoothstep(135.,275.,-mv.z))*smoothstep(0.,.074,t)*(1.-t)*.33;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec2 coord;
      varying float alpha,phase;
      uniform sampler2D noiseMap;
      void main(){
        float f=texture2D(noiseMap,.17*coord+vec2(phase*.13,-phase*.31)).r;
        float cloud=1.-smoothstep(.12,.89,dot(coord,coord)+.23-f*1.5);
        gl_FragColor=vec4(mix(vec3(.087,.064,.059),vec3(.62,.47,.35),clamp(.45+.41*coord.y+f,0.,1.)),cloud*alpha);
        #include <colorspace_fragment>
      }`}),s=new W(i,o);s.frustumCulled=!1,e.add(s)}var{sin:l3,cos:u3,abs:d3,max:f3,min:p3,sqrt:m3,hypot:h3,PI:g3}=Math,_3=(e,t=0,n=1)=>f3(t,p3(n,e)),v3=e=>e*e*(3-2*e),y3=[298,-123],b3={0:[[-330,-330],[-170,-262],[8,-262],[110,-210],[215,-120],[300,-40],[330,60],[250,60]],2:[[-330,-230],[-150,-190],[22,-196],[120,-190],[230,-250],[330,-300],[340,-380]],4:[[120,-30],[190,-90],[300,-60],[380,-20],[430,-60]]},x3={0:-45,2:-44,4:-43};function S3(e,t,n){let r=1/0;for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i],l=s-a,u=c-o,d=_3(((t-a)*l+(n-o)*u)/(l*l+u*u));r=p3(r,h3(t-a-d*l,n-o-d*u))}return r}function C3(e,t){let n=b3[e.id];if(!n)return null;let r=k?92:190,i=e.frames.filter((e,t)=>t%6==0).map(e=>e.p),a=[],o=[],s=[],c=[],l=new U([5978662,0,2503466,0,2766887][e.id]),u=new U([0xa06a4b,0,4938312,0,5071168][e.id]),d=new U([0xb98c66,0,6252127,0,6974034][e.id]),f=new U,p=1352/r;for(let m=0;m<=r;m++)for(let h=0;h<=r;h++){let g=y3[0]-676+h*p,_=y3[1]-676+m*p,v=1/0,y=0;for(let e of i){let t=(e.x-g)**2+(e.z-_)**2;t<v&&(v=t,y=e.y)}v=m3(v);let b=h3(g-y3[0],_-y3[1]),x=t(g*.8+41,_*.8-17),S=t(g*.23+300,_*.23+90),C=-40+20*S+25*x*x,w=v3(_3((b-400)/230));C+=w*(24+26*x)-90*v3(_3((b-640)/40));let T=y-23-9*x,E=1-v3(_3((v-34)/74));C+=(p3(T,f3(C,T-16))-C)*E,v<40&&(C=p3(C,y-27));let D=1-v3(_3((S3(n,g,_)+9*l3(g*.043)+7*u3(_*.051)-15)/46));C+=(p3(C,x3[e.id]-5)-C)*D,a.push(g,C,_);let O=D*(1-D)*4;f.copy(l).lerp(u,_3(x*1.1+.25*S)).lerp(d,_3(O*.85));let k=.62+.6*x;if(o.push(f.r*k,f.g*k,f.b*k),h&&m){let t=a.length/3-1,n=t-1,i=t-r-1,o=i-1;if(!(h3(g-p/2-y3[0],_-p/2-y3[1])<676))continue;let l=d3(a[t*3+1]-a[o*3+1])<d3(a[n*3+1]-a[i*3+1])?[o,n,t,o,t,i]:[o,n,i,i,n,t];s.push(...l),e.id&&D<.05&&v>42&&b<600&&c.push(...l)}}let m=new da;return m.setAttribute(`position`,new H(a,3)),m.setAttribute(`color`,new H(o,3)),m.setIndex(s),m.computeVertexNormals(),{geometry:m,pos:a,wood:c}}function w3(e,t,n){let r=x3[e.id];if(r===void 0)return null;let i=bt({kind:`river`,clock:t,...n,bottom:R.rocks_ground_05.map,...{0:{key:[1.45,1.05,.72],sky:[.3,.29,.31],tint:[1.5,1,.8]},2:{key:[.42,.47,.54],sky:[.3,.34,.38],tint:[.7,1,1.2]},4:{key:[1.15,1.02,.8],sky:[.28,.33,.36],tint:[.62,.72,.5]}}[e.id]}),a=new W(new cr(1240,1240),i);return a.rotation.x=-g3/2,a.position.set(y3[0],r,y3[1]),a.renderOrder=4,a.name=`valley-river`,a.layers.enable(2),a.updateMatrix(),a.matrixAutoUpdate=!1,a}function T3(e,t,n){let{sky:r}=e,i=t=>d3(l3(t*91.7+e.id*13.1)*43758.5)%1,a=k?14:34,o=[0,1,2,3,0,4,1,0,3,2,0,1,4,0,3,2],s=o.map((e,t)=>t).sort((e,t)=>i(e+51)-i(t+51)),c=[];for(let e=0;e<a;e++){let t=r.jump.start-420+(r.jump.end-r.jump.start+640)*e/a,n=r.frames[Math.round(_3(t,0,r.length-1))],l=s[e%16],[u,d,f,p]=[[38,92,-86,6],[58,124,-104,-34],[44,88,-78,4],[24,52,-50,34],[30,64,-18,58]][o[l]],m=u+(d-u)*i(e+11)**1.4,h=(e%2?1:-1)*(46+m*1.1+230*i(e+3)**1.2);c.push([n.p.clone().addScaledVector(n.r,h).add(new V(0,f+(p-f)*i(e+7)+m*.3,0)),m,l,(i(e+29)>.5?1:-1)*(.78+.44*i(e+41))])}let l=new Float32Array(a*12),u=new Float32Array(a*8),d=new Float32Array(a*12),f=[];for(let e=0;e<a;e++){let t=e*4;f.push(t,t+1,t+2,t,t+2,t+3)}let p=new da,m=new gi(l,3).setUsage(or),h=new gi(u,2),g=new gi(d,3).setUsage(or);p.setAttribute(`position`,m),p.setAttribute(`corner`,h),p.setAttribute(`size`,g),p.setIndex(f);for(let e=0;e<a;e++)u.set([-1,0,1,0,1,1,-1,1],e*8);let[_,v]=[[0xfff0dc,0x9c969b],[0xffeedd,9933722],[0xaab3ba,5068898],[0xfafdff,8361908],[0xfaf9f0,7767951],[0xffffff,8692162]][e.id];n.colorSpace=``,n.generateMipmaps=!0,n.minFilter=ua;let y=new tr({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{atlas:{value:n},bright:{value:new U(_)},shade:{value:new U(v)},sun:{value:t},veil:{value:[0,.2,.75,.25,.45,0][e.id]}},vertexShader:`attribute vec2 corner;attribute vec3 size;uniform vec3 sun;
    varying vec2 page;varying float fade;varying vec3 beam;varying float high;
    void main(){
      vec3 away=position-cameraPosition;
      float d=length(away);
      fade=smoothstep(26.,96.,d)*(1.-smoothstep(640.,960.,d));
      // Stand upright in the world; the horizon may roll, the cloud does not.
      vec3 right=normalize(cross(away,vec3(0.,1.,0.)));
      vec3 up=normalize(mix(vec3(0.,1.,0.),cross(right,away/d),.55));
      vec3 p=position+right*corner.x*size.x+up*(corner.y-.48)*size.x*1.25*abs(size.z);
      float turn=sign(size.z);
      vec2 uv=vec2(corner.x*turn*.5+.5,corner.y);
      page=(vec2(mod(size.y,4.),3.-floor(size.y*.25))+mix(vec2(.004),vec2(.996),uv))/4.;
      beam=vec3(dot(sun,right)*turn,sun.y,dot(sun,away/d));
      high=corner.y;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec2 page;varying float fade;varying vec3 beam;varying float high;
    uniform sampler2D atlas;uniform vec3 bright,shade;uniform float veil;
    void main(){
      vec4 field=texture2D(atlas,page);
      float a=field.a*fade;
      if(a<.004)discard;
      float side=smoothstep(-.7,.7,beam.x);
      float key=mix(field.r,field.g,side);
      // Looking into the sun, the body falls into shade and the rim lights up.
      float back=max(0.,beam.z);
      key=mix(key,key*.8+.2,back);
      // Under a closed sky the light comes from all of it, not one side.
      key=mix(key,.12+.8*field.b,veil);
      // Ease into the shade. A hard floor painted whole hollows one flat grey.
      float lift=(key-.3)*1.35+.22*(field.b-.5);
      float light=min(1.,.5*(lift+sqrt(lift*lift+.03)));
      vec3 tone=mix(shade*(.72+.56*field.b),bright,light*light*(3.-2.*light));
      tone+=bright*pow(back,4.)*(1.-field.a)*.7;
      gl_FragColor=vec4(tone,a*.96);
      #include <colorspace_fragment>
    }`}),b=new W(p,y);b.frustumCulled=!1,b.renderOrder=13,b.name=`skyway-clouds`,b.userData.skipProbe=!0,b.userData.movingScenery=!0;let x=1;return b.userData.sort=(e,t=0)=>{if(!((x+=t)<.12)){x=0;for(let t of c)t[4]=t[0].distanceToSquared(e);c.sort((e,t)=>t[4]-e[4]),c.forEach(([e,t,n,r],i)=>{for(let a=0;a<4;a++)e.toArray(l,(i*4+a)*3),d[(i*4+a)*3]=t,d[(i*4+a)*3+1]=n,d[(i*4+a)*3+2]=r}),m.needsUpdate=g.needsUpdate=!0}},b.userData.sort(r.frames[0].p),b}function E3(e,t,n,r,i,a,o){let s=C3(t,o3);if(!s)return;let c=n.children.find(e=>e.userData.hillside);if(!c)return;let l=new W(s.geometry,c.material);l.name=`valley-floor`,l.renderOrder=4,l.layers.enable(2),e.add(l);let u=w3(t,r,{sun:a,horizon:o,fog:e.fog});u&&e.add(u),t.id!==0&&T4(n,t,s.pos,s.wood,i,x3[t.id])}var e6=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@0a6979bc267cf45639b6602891ab59acad6981ca/assets/cumulus-CFq095Pj.webp`,{max:t6,min:n6,exp:r6,abs:i6}=Math,a6=e=>t6(0,n6(1,e));function o6(e,t,n=!1){let r=n?220:620,i=new pr,a=new Float32Array(r*4),o=977;for(let e=0;e<a.length;e++)o=Math.imul(o,1664525)+0x3c6ef35f>>>0,a[e]=o/4294967296;i.setAttribute(`spot`,new ci(a,4)),i.setAttribute(`position`,new H([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),i.setIndex([0,1,2,2,1,3]),i.instanceCount=r;let s={travel:{value:new V},velocity:{value:new V},power:{value:0},tone:{value:new U([0xffd9b0,0xffd2a0,0xcfe2f2,0xeaf7ff,0xf2f3d8,0xf4fdff][t.id])}},c=new tr({uniforms:s,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2,vertexShader:`
    attribute vec4 spot;uniform vec3 velocity;uniform float power;
    varying float glow,edge;
    void main(){
      vec3 rel=mod(spot.xyz*64.-cameraPosition+32.,64.)-32.;
      vec3 head=(viewMatrix*vec4(cameraPosition+rel,1.)).xyz;
      vec3 trail=mat3(viewMatrix)*velocity*(.010+.016*power);
      vec3 tail=head+trail;
      float off=length(head.xy);
      // Keep a clear tunnel around the car and the driving line.
      float ring=smoothstep(2.6,8.,off)*(1.-smoothstep(17.,30.,length(rel)));
      vec3 eye=mix(head,tail,position.y);
      vec2 way=head.xy/max(.4,-head.z)-tail.xy/max(.4,-tail.z);
      way=length(way)<1e-5?vec2(0.,1.):normalize(way);
      float width=max(.006+.012*spot.w,-eye.z*.0009);
      eye.xy+=vec2(way.y,-way.x)*position.x*width;
      glow=ring*(.35+.65*spot.w)*power;edge=position.y;
      if(glow<.002||head.z>-.8||tail.z>-.8){gl_Position=vec4(2.,2.,2.,1.);return;}
      gl_Position=projectionMatrix*vec4(eye,1.);
    }`,fragmentShader:`
    varying float glow,edge;uniform vec3 tone;
    void main(){gl_FragColor=vec4(tone*glow*.42*sin(edge*3.1416),1.);}`}),l=new W(i,c);l.name=`slipstream`,l.frustumCulled=!1,l.renderOrder=14,l.userData.skipProbe=!0,e.add(l);let u=0;return{get level(){return u},update(e,t,n,r){let i=a6((e.v-52)/58),a=r?0:i*i*.8+(e.thrust||0)*.3;u+=(n6(1.2,a)-u)*(1-r6(-n*6)),s.power.value=u,s.velocity.value.copy(t.f).multiplyScalar(e.v).addScaledVector(t.r,i6(e.side)>.01?e.side:0),l.visible=u>.015}}}var s6=class{constructor(e,t){this.step=t/(e-1),this.history=Array.from({length:e},()=>new V),this.power=new Float32Array(e),this.reset()}reset(){this.fresh=!0,this.time=this.strength=0,this.power.fill(0)}push(e,t,n){let{history:r,power:i,step:a}=this;if(this.fresh||n>.16||r[0].distanceToSquared(e)>400){this.reset();for(let t of r)t.copy(e);this.fresh=!1,this.strength=i[0]=t*-Math.expm1(-n*12);return}let o=this.strength;this.strength+=(t-o)*-Math.expm1(-n*12);let s=this.time+n,c=Math.floor(s/a+1e-7);if(this.time=Math.max(0,s-c*a),c){let t=r.length-1;for(let s=t;s>=1;s--){let t=this.time+(s-1)*a;if(s>c)r[s].copy(r[s-c]),i[s]=i[s-c];else{let a=Math.max(0,1-t/n);r[s].lerpVectors(r[0],e,a),i[s]=o+(this.strength-o)*a}}}r[0].copy(e),i[0]=this.strength}};function c6(e,t,n,r){let{lensAnchors:i,finish:a,shell:o}=e.userData;i?r.fromBufferAttribute(i,4+8*n):r.set((n?1:-1)*(t.halfWidth??.95)*.8,t.height*.5,2.18),r.applyMatrix4((o??e).matrixWorld);let s=a?.glow?.[2+n]??0,c=1-G.smoothstep(s,9,29);if(i){let e=Math.abs(i.getX(12)-i.getX(4));if(e<.18)return c*(1-.5*(1-G.smoothstep(a?.glow?.[3-n]??0,9,29))*(1-G.smoothstep(e,0,.18)))}return c}var l6=new WeakMap;function u6(e){if(l6.has(e))return l6.get(e);let t=new ma,n=new bi,r=new ma;e.updateWorldMatrix(!0,!0);let i=e.matrixWorld.clone().invert();e.traverseVisible(e=>{e.geometry&&(e.geometry.boundingBox||e.geometry.computeBoundingBox(),n.multiplyMatrices(i,e.matrixWorld),t.union(r.copy(e.geometry.boundingBox).applyMatrix4(n)))});let a=t.isEmpty()?null:t;return l6.set(e,a),a}function d6(e,t,n,r){let{parts:i,shell:a}=e.userData,o=i?.wing;if(o&&!o.visible)return!1;let s=o&&u6(o);return s?(n||o.updateWorldMatrix(!1,!1),r.set(n?s.max.x:s.min.x,s.max.y-.044,s.max.z-.022).applyMatrix4(o.matrixWorld)):r.set((n?1:-1)*(t.halfWidth??.95)*.94,t.height*.78,1.96).applyMatrix4((a??e).matrixWorld),!0}var f6=`
attribute vec4 foot,axis;
attribute float lit;
uniform float now;
varying vec3 offset, nozzle, lift;
varying float age, id, height;
void main(){
  age=now-lit;
  if(age<=0.||age>=1.35){gl_Position=vec4(2.,2.,2.,1.);return;}
  id=axis.w;
  vec3 toward=cameraPosition-foot.xyz;
  vec3 lateral=cross(axis.xyz,toward);
  lateral*=inversesqrt(max(dot(lateral,lateral),.00001));
  float pressure=.91+.073*sin(id*19.+now*8.3)+.047*sin(id*11.+now*17.);
  height=(.34+.66*smoothstep(0.,.22,age))*pressure;
  lift=axis.xyz;
  offset=lift*(position.y*1.27*height-.035)+lateral*position.x*.46;
  nozzle=toward/foot.w;
  gl_Position=projectionMatrix*viewMatrix*vec4(foot.xyz+offset*foot.w,1.);
}`,p6=`
uniform highp sampler3D curl;
uniform float now;
varying vec3 offset, nozzle, lift;
varying float age,id,height;
float noiseAt(vec3 p){return textureLod(curl,p,0.).r;}
void main(){
  vec3 ray=normalize(offset-nozzle);
  vec3 planar=ray-lift*dot(ray,lift);
  float slope=max(length(planar),.21);
  vec3 oblique=offset-lift*dot(offset,lift);
  float radius=length(oblique);
  if(radius>.41) discard;
  float path=sqrt(max(.00001,.41*.41-radius*radius))/slope;
  float power=smoothstep(0.,.085,age)*(1.-smoothstep(.73,1.35,age));
  float phase=now*.68+id;
  vec3 flow=vec3(id,.34*id,-id*.63)-lift*phase*.27;
  vec3 col=vec3(0.);
  float transmission=1.;
  const int count=12;
  // Fixed slice centres stay coherent as the player drives past.
  for(int i=0;i<count;i++){
    float stepRay=(2.*(float(i)+.5)/float(count)-1.)*path;
    vec3 pos=offset+stepRay*ray;
    float y=dot(pos,lift)/height;
    if(y<0.||y>1.17)continue;
    vec3 across=pos-dot(pos,lift)*lift;
    float spread=.037+.14*y+.07*smoothstep(.56,.93,y);
    vec3 q=flow+.182*across+lift*(.115*y+.12*y*y);
    float swirl=noiseAt(q);
    float ridge=noiseAt(q*2.31+vec3(swirl*.05,-.03*swirl,0.));
    vec3 drift=vec3(swirl-.5,0.,ridge-.5)*(.042+.22*y*y);
    float r=length(across-drift)/spread;
    if(r>1.68)continue;
    float small=noiseAt(q*5.17+vec3(.1*ridge,.061*swirl,-.04*ridge));
    float micro=noiseAt(q*11.19+.061*small);
    float gas=dot(vec4(swirl,ridge,small,micro),vec4(.38,.31,.21,.10));
    float edge=1.-smoothstep(.51,1.13,r-(gas-.5)*1.62);
    float cap=1.-smoothstep(.67,1.06,y+.51*(.5-gas));
    float density=edge*cap*power;
    float heat=clamp(1.15-.59*y-.29*r+1.81*(gas-.5)+.39*(small-.5)-.34*smoothstep(.42,1.18,age),0.,1.);
    float soot=smoothstep(.4,.96,y)*(1.-smoothstep(.09,.42,heat));
    vec3 source=vec3(.085,.051,.033)+vec3(3.63,1.46,.29)*pow(vec3(heat),vec3(1.14,2.38,4.1));
    source=mix(source,vec3(.061,.047,.04)*(.63+gas),soot);
    source+=vec3(4.3,3.46,1.99)*smoothstep(.68,1.,heat)*(1.-y*.75);
    float alpha=1.-exp(-density*path*(1.72+1.5*(1.-y)+4.*exp(-y*12.)));
    col+=transmission*source*alpha;
    transmission*=1.-alpha;
    if(transmission<.022)break;
  }
  gl_FragColor=vec4(col,1.-transmission);
  #include <colorspace_fragment>
}`,m6=`
varying vec3 surface,eye,state;
void main() {
  state=instanceColor;
  surface=position;
  mat3 axis=mat3(instanceMatrix);
  vec3 delta=cameraPosition-instanceMatrix[3].xyz;
  eye=vec3(dot(axis[0],delta),dot(axis[1],delta),dot(axis[2],delta))/
    vec3(dot(axis[0],axis[0]),dot(axis[1],axis[1]),dot(axis[2],axis[2]));
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
}`,h6=`
uniform highp sampler3D volume;
varying vec3 surface,eye,state;
void main(){
  float t=state.x;
  vec3 ray=normalize(surface-eye);
  vec3 mid=eye-ray*dot(eye,ray);
  float reach=sqrt(max(.0001,1.-dot(mid,mid)));
  vec3 light=vec3(0.);
  float clear=1.;
  // Bound work even when a blast fills the windscreen.
  for(int i=0;i<7;i++){
    vec3 p=mid+ray*reach*((float(i)+.5)*(2./7.)-1.);
    vec3 xyz=p*.093+vec3(state.y,-.195*t,state.y*.25);
    float warp=textureLod(volume,xyz,0.).r;
    float cell=textureLod(volume,xyz*2.11+.084*warp,0.).r;
    float edge=textureLod(volume,xyz*5.21+.095*cell,0.).r;
    float mixGas=.49*warp+.32*cell+.19*edge;
    float r=dot(p,p);
    float rho=(1.-smoothstep(.27,.89,r+1.13*(.5-mixGas)))*(1.-smoothstep(.52,1.,t));
    float heat=clamp(1.29-1.46*t-.34*r-.18*p.y+2.58*(mixGas-.5),0.,1.);
    vec3 smoke=vec3(.041,.033,.029)*(.88+.66*p.y+.49*mixGas);
    vec3 fire=smoke+vec3(4.25,1.41,.27)*pow(vec3(heat),vec3(1.37,2.61,4.8));
    fire+=vec3(2.2,2.1,1.6)*smoothstep(.78,1.,heat);
    vec3 ion=smoke+vec3(2.37,3.78,5.19)*pow(vec3(heat),vec3(3.2,2.,1.17));
    float alpha=1.-exp(-rho*reach*.87);
    light+=clear*mix(fire,ion,state.z)*alpha;
    clear*=1.-alpha;
    if(clear<.035) break;
  }
  gl_FragColor=vec4(light,1.-clear);
  #include <colorspace_fragment>
}`;function g6(){let e=new Uint8Array(32**3),t=337;for(let n=0;n<e.length;n++)t=Math.imul(t,1664525)+0x3c6ef35f>>>0,e[n]=t>>>24;let n=new va(e,32,32,32);return n.format=ya,n.minFilter=n.magFilter=Ci,n.wrapS=n.wrapT=n.wrapR=vi,n.needsUpdate=!0,n}function _6(e){let t=g6(),n=new tr({transparent:!0,depthWrite:!1,uniforms:{volume:{value:t}},vertexShader:`
    varying vec3 coord, norm, state;
    void main(){
      coord=position;
      state=instanceColor;
      mat3 m=mat3(instanceMatrix);
      norm=normalMatrix*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
      vec3 p=position*vec3(8.,6.,9.)+vec3(state.y,-state.x*7.,0.);
      float r=1.+.138*sin(p.x)*cos(p.y+p.z)+.097*sin(p.z*1.69-p.y)*cos(p.x*2.4);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position*r,1.);
    }`,fragmentShader:`
    uniform highp sampler3D volume;
    varying vec3 coord, norm, state;
    void main(){
      float life=state.x;
      vec3 p=coord*.096+vec3(state.y,-life*.18,0.);
      float swirl=texture(volume,p).r;
      p+=.061*vec3(swirl-.5,abs(swirl-.5),-swirl);
      float cloud=.42*swirl+.31*texture(volume,p*2.03).r+
        .178*texture(volume,p*4.17).r+.092*texture(volume,p*9.5).r;
      float face=abs(normalize(norm).z);
      float edge=smoothstep(.15,.86,face+1.45*(cloud-.48));
      float heat=clamp(3.15*(cloud-.5)+1.32-life*1.58-.21*coord.y+.12*face,0.,1.);
      vec3 soot=mix(vec3(.018,.013,.012),vec3(.13,.107,.087),cloud*max(0.,coord.y+.43));
      vec3 fire=mix(soot,vec3(.84,.052,.003),smoothstep(.26,.52,heat));
      fire=mix(fire,vec3(3.85,.88,.038),smoothstep(.46,.81,heat));
      fire=mix(fire,vec3(5.1,2.41,.57),smoothstep(.8,1.,heat));
      vec3 arc=mix(soot,vec3(.07,.52,2.63),smoothstep(.26,.72,heat));
      arc=mix(arc,vec3(2.6,3.97,5.8),smoothstep(.65,.99,heat));
      gl_FragColor=vec4(mix(fire,arc,state.z),edge*smoothstep(.13,.36,cloud)*(1.-smoothstep(.56,1.,life)));
      #include <colorspace_fragment>
    }`});k||(n.vertexShader=m6,n.fragmentShader=h6,n.premultipliedAlpha=!0),n.addEventListener(`dispose`,()=>t.dispose());let r=e(new wr(1,24,16),n,52);r.renderOrder=1,r.setColorAt(0,new U);let i=Array.from({length:52},(e,t)=>({seed:t*.618034%1,center:new V})),a=[],o=new bi,s=new U,c=0;return{emit(e){i[c++%i.length].fx=e},draw(e,t){a.length=0;for(let n of i){let r=n.fx;if(!r)continue;let i=(r.age+=e)/r.duration;if(i>=1){n.fx=null;continue}if(i<=0)continue;let o=n.center.copy(r.p).addScaledVector(r.dir,r.size*Math.sqrt(i)*1.37);r.drift&&o.addScaledVector(r.drift,i*(1-i*.43)),r.flow&&o.addScaledVector(r.flow,r.age),o.y+=i*i*(r.flow?.04:1.63),n.depth=t.distanceToSquared(o),a.push(n)}a.sort((e,t)=>t.depth-e.depth),r.count=a.length,r.visible=r.count>0,r.visible&&(a.forEach(({fx:e,seed:t,center:n},i)=>{let a=e.age/e.duration,c=e.size*(.23+Math.sqrt(a)),l=e.rise??1;o.makeScale(c*(1.24-.31*a),c*(.64+.79*a)*l,c*(1.1-.15*a)),r.setMatrixAt(i,o.setPosition(n)),r.setColorAt(i,s.setRGB(a,t,e.arc||0))}),r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0)}}}var v6=V,{max:y6,min:b6,floor:x6,random:S6}=Math,C6=e=>y6(0,b6(1,e)),w6=-1e3;function T6(e){let{sky:t}=e;if(!t)return[];let n=[],r=(e,r,i)=>{let a=t.frames[e];if(!(!a||a.gap||a.loop||a.roll||a.u.y<.35))for(let a of[-1,1])n.push({s:t.start+e,side:a,reach:r,height:i})};for(let e=t.jump.start-96;e<t.jump.start-2;e+=13)r(e,52,8.5);for(let e=t.jump.end+16;e<t.jump.end+90;e+=18)r(e,60,7);for(let e of[...t.loops,...t.rolls])for(let t of[10,24,38])r(e.end+t,48,6);return n}function E6(e,t,n,r=!1,i){let a=new U(o4[t.id].lamp),o={value:0},s=new Er;s.name=`spectacle`,e.add(s);let c=(e,t,n,r)=>new tr({uniforms:{now:o,...e},vertexShader:t,fragmentShader:n,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2,...r}),l=(e,t,n,r=13)=>{let i=new W(e,t);return i.name=n,i.frustumCulled=!1,i.renderOrder=r,i.userData.skipProbe=!0,i.userData.movingScenery=!0,i.visible=!1,s.add(i),i},u=e=>{let t=new pr;return t.setAttribute(`position`,new H([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,2,1,3]),t.instanceCount=e,t},d=(e,t,n,r)=>{let i=new ci(new Float32Array(n*r),r);return i.setUsage(or),e.setAttribute(t,i),i},f=T6(t),p=u(f.length),m=d(p,`foot`,f.length,4),h=d(p,`axis`,f.length,4),g=d(p,`lit`,f.length,1);f.forEach((e,n)=>{let r=t.at(e.s),i=r.p.clone().addScaledVector(r.r,e.side*(9.9+(r.widthDelta||0))).addScaledVector(r.u,.5);m.setXYZW(n,i.x,i.y,i.z,e.height);let a=r.u.clone().addScaledVector(r.r,e.side*.16).normalize();h.setXYZW(n,a.x,a.y,a.z,n*.618),g.setX(n,w6)});let _=l(p,c({},`attribute vec4 foot,axis;attribute float lit;uniform float now;
      varying vec2 c;varying float id,power,age;
      void main(){
        age=now-lit;
        power=smoothstep(0.,.07,age)*(1.-smoothstep(.75,1.35,age));
        if(power<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
        float pressure=.92+.085*sin(axis.w*17.+now*8.3)+.046*sin(axis.w*9.+now*17.);
        float rise=foot.w*(.35+.65*smoothstep(0.,.22,age))*pressure;
        vec3 side=normalize(cross(axis.xyz,cameraPosition-foot.xyz));
        vec3 p=foot.xyz+axis.xyz*position.y*rise+side*position.x*foot.w*.4;
        c=position.xy;id=axis.w;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,`uniform float now;varying vec2 c;varying float id,power,age;
      float hash(vec2 p){p=fract(p*vec2(.1031,.1030)+id*.013);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
      float cell(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
      float billow(vec2 p){float v=0.,k=.5;for(int i=0;i<4;i++){v+=k*(1.-abs(2.*cell(p)-1.));p=p*2.03+vec2(1.7,9.2);k*=.5;}return v;}
      void main(){
        // Gas leaves the nozzle fast, slows, and rolls up into a ball.
        float y=c.y;
        float t=now*3.1+id*7.;
        vec2 q=vec2(c.x*(1.5-.45*y)+id*5.,y*(1.8+.9*y)-t);
        vec2 curl=vec2(cell(q*1.3+3.1),cell(q*1.3+17.))-.5;
        float n=billow(q+curl*1.1);
        float ball=.1+.56*pow(y,.62)*(1.-.35*smoothstep(.75,1.,y));
        float d=abs(c.x+curl.x*.55*y)/ball;
        float shape=1.-d*d*.92-smoothstep(.62,1.06,y)*1.05;
        float mass=clamp(shape*1.15+(n-.62)*(1.1+1.1*y),0.,1.);
        // Burning gas thins out towards its edge. A hard rim looks cut out.
        float cover=smoothstep(.03,.52,mass)*power*(1.-smoothstep(.86,1.,y));
        if(cover<.004)discard;
        // Temperature follows the folds: bright gas inside, soot outside.
        float folds=billow(q*2.7+curl*2.4+n);
        float heat=clamp(mass*.5+(n-.52)*1.25+(folds-.5)*.95+.12-.3*y-.2*smoothstep(.45,1.2,age),0.,1.);
        // Fine tongues stretched along the jet break up the large folds.
        float licks=billow(vec2(q.x*5.3,q.y*2.1-t*.7)+curl*3.1+folds);
        heat=clamp(heat+(licks-.55)*.42,0.,1.);
        // Red fades first as gas cools, so each channel falls at its own rate.
        vec3 tone=vec3(3.1*pow(heat,1.15),1.55*pow(heat,2.1),.52*pow(heat,3.9));
        tone+=vec3(1.7,1.35,.72)*smoothstep(.66,1.,heat)*(1.-.6*y);
        // Only the cooled crown turns to smoke, and only late in the burst.
        float soot=(1.-smoothstep(.08,.34,heat))*smoothstep(.35,.95,y)*smoothstep(.3,.9,age);
        // A narrow, fuel-rich core and a cooler rim break up the plume
        // against bright sky. Wind carries soot away as pressure drops.
        float core=exp(-d*d*5.-y*6.)*(1.-smoothstep(.52,1.14,age));
        tone+=core*vec3(3.8,3.34,2.27);
        float opacity=1.-exp(-mass*(2.4+1.9*folds));
        tone=mix(tone+vec3(.19,.022,.002),vec3(.052,.043,.039)*(.46+folds),soot);
        gl_FragColor=vec4(tone*cover*opacity,cover*opacity*mix(.87,.65,soot));
      }`,{blending:5,blendSrc:201,blendDst:205}),`flame-jets`),v=w6;if(!r){let e=g6();_.material.uniforms.curl={value:e},_.material.vertexShader=f6,_.material.fragmentShader=p6,_.material.addEventListener(`dispose`,()=>e.dispose())}let y=r?420:1500,b=u(y),x=d(b,`origin`,y,4),S=d(b,`push`,y,4),C=d(b,`tone`,y,4);for(let e=0;e<y;e++)x.setW(e,w6);let w=`attribute vec4 origin,push,tone;uniform float now;
    varying vec4 paint;varying vec2 c;varying float shine;
    vec3 path(float t){
      float drag=tone.w>.5?1.9:.75;
      vec3 p=origin.xyz+push.xyz*(1.-exp(-drag*t))/drag;
      p.y-=(tone.w>.5?1.7:7.4)*t*t/(1.+(tone.w>.5?.55:0.)*t);
      return p;
    }`,T=l(b,c({},w+`void main(){
        float age=now-origin.w;
        if(age<0.||age>push.w||tone.w>.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        float fade=1.-age/push.w;
        vec3 a=(viewMatrix*vec4(path(age),1.)).xyz;
        vec3 b=(viewMatrix*vec4(path(max(0.,age-.021)),1.)).xyz;
        if(a.z>-.4||b.z>-.4){gl_Position=vec4(2.,2.,2.,1.);return;}
        vec2 way=a.xy/-a.z-b.xy/-b.z;
        way=length(way)<1e-5?vec2(0.,1.):normalize(way);
        vec3 p=mix(b,a,position.y);
        p.xy+=vec2(way.y,-way.x)*position.x*max(.013,-p.z*.0011);
        c=position.xy;shine=1.;
        paint=vec4(mix(vec3(.9,.13,.01),tone.rgb,fade),fade*(.2+.8*position.y)*smoothstep(1.5,7.,-p.z));
        gl_Position=projectionMatrix*vec4(p,1.);
      }`,`varying vec4 paint;varying vec2 c;varying float shine;
      void main(){gl_FragColor=vec4(paint.rgb*paint.a*(1.-c.x*c.x)*5.*shine,1.);}`),`spark-streaks`),E=l(b,c({sun:{value:new v6(.4,.8,.3)}},w+`uniform vec3 sun;void main(){
        float age=now-origin.w;
        if(age<0.||age>push.w||tone.w<.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        float spin=age*(5.+7.*fract(tone.w*7.3))+tone.w*40.;
        vec3 u=vec3(cos(spin),sin(spin*.7),sin(spin));
        vec3 v=normalize(cross(u,vec3(sin(spin*.31),1.,cos(spin*.23))));
        u=normalize(u);
        vec3 p=path(age);
        p+=vec3(sin(age*2.3+tone.w*30.),0.,cos(age*1.9+tone.w*50.))*.5*min(age,1.);
        vec3 eye=normalize(cameraPosition-p),n=cross(u,v);
        n*=sign(dot(n,eye));
        shine=.34+.66*max(0.,dot(n,normalize(sun)))+2.6*pow(max(0.,dot(n,normalize(sun+eye))),36.);
        p+=(u*position.x*.5+v*(position.y-.5)*.62)*.17;
        c=position.xy;paint=vec4(tone.rgb,1.-smoothstep(.8,1.,age/push.w));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,`varying vec4 paint;varying vec2 c;varying float shine;
      void main(){gl_FragColor=vec4(paint.rgb*shine,paint.a);}`,{blending:1}),`foil`,11),D=0,O=w6,k=w6,A=!1,j=[new U(1,.62,.22),new U(1,.84,.55)],M=[new U(o4[t.id].deck),new U(o4[t.id].joint),a,new U(0xffc93a),new U(0xf2f4f6)];function N(e,t,n,r){let i=D++%y,a=(r?M:j)[x6(S6()*(r?M.length:j.length))];x.setXYZW(i,e.x,e.y,e.z,o.value),S.setXYZW(i,t.x,t.y,t.z,n),C.setXYZW(i,a.r,a.g,a.b,r?.55+S6()*.45:0),r?k=y6(k,o.value+n):O=y6(O,o.value+n),A=!0}let P=u(8),F=d(P,`centre`,8,4),I=d(P,`across`,8,4),L=d(P,`along`,8,4),ee=d(P,`tint`,8,4),te=d(P,`drift`,8,3);for(let e=0;e<8;e++)F.setW(e,w6);let ne=l(P,c({grain:{value:n}},`attribute vec4 centre,across,along,tint;attribute vec3 drift;uniform float now;
      varying vec2 c;varying float q,seed;varying vec4 paint;
      void main(){
        float age=now-centre.w;q=age/across.w;
        if(q<0.||q>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
        c=vec2(position.x,position.y*2.-1.);paint=tint;seed=centre.w;
        float size=along.w*(1.-pow(1.-q,2.4));
        vec3 p=centre.xyz+drift*age+(across.xyz*c.x+along.xyz*c.y)*size;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,`uniform sampler2D grain;varying vec2 c;varying float q,seed;varying vec4 paint;
      void main(){
        float r=length(c);if(r>1.)discard;
        float turn=atan(c.y,c.x)*.1591549;
        float a=texture2D(grain,vec2(turn*3.+seed,r*.6-q*.5)).g;
        float fade=(1.-q)*(1.-q);
        float value;
        if(paint.w<.5){
          // Energy: a hard bright rim with filaments trailing inwards.
          float rim=exp(-pow((r-.93)*26.,2.));
          float haze=smoothstep(.45,.93,r)*(1.-smoothstep(.93,1.,r));
          value=rim*2.6+haze*haze*pow(a,3.)*2.4;
        }else{
          // Vapour or dust: a torn, soft annulus.
          float edge=.8+.16*(a-.5);
          value=smoothstep(edge-.42,edge,r)*(1.-smoothstep(edge,edge+.12,r))*(.25+a)*.62;
        }
        gl_FragColor=vec4(paint.rgb*value*fade,1.);
      }`),`pressure-fronts`),re=0,ie=w6;function ae(e,t,n,r,i,a,s,c){let l=re++%8;F.setXYZW(l,e.x,e.y,e.z,o.value),I.setXYZW(l,t.x,t.y,t.z,i),L.setXYZW(l,n.x,n.y,n.z,r),ee.setXYZW(l,a.r,a.g,a.b,+!!s),te.setXYZ(l,c.x,c.y,c.z);for(let e of[F,I,L,ee,te])e.needsUpdate=!0;ie=y6(ie,o.value+i)}let oe=r?4:9,se=new pr;{let e=[],t=[];for(let t=0;t<13;t++)e.push(-1,t/12,0,1,t/12,0);for(let e=0;e<12;e++){let n=e*2;t.push(n,n+1,n+2,n+2,n+1,n+3)}se.setAttribute(`position`,new H(e,3)),se.setIndex(t),se.instanceCount=oe}let ce=d(se,`source`,oe,4),le=d(se,`target`,oe,3),ue={value:0},de=l(se,c({charge:ue,tone:{value:a}},`attribute vec4 source;attribute vec3 target;uniform float now,charge;varying float c,live;
      float h(float x){return fract(sin(x*91.7)*4375.85)-.5;}
      vec3 bolt(float t){
        float beat=floor(now*34.)+source.w*61.;
        float k=floor(t*12.+.5);
        vec3 n=vec3(h(k+beat),h(k*1.7+beat+9.),h(k*2.3+beat+21.));
        return mix(source.xyz,target,t)+n*.19*sin(3.1416*t);
      }
      void main(){
        float t=position.y;
        vec3 a=(viewMatrix*vec4(bolt(t),1.)).xyz,b=(viewMatrix*vec4(bolt(t<.99?t+.084:t-.084),1.)).xyz;
        vec2 way=normalize(a.xy-b.xy+1e-5);
        live=charge*step(.38,h(floor(now*34.)+source.w*17.)+.75);
        if(live<.01||a.z>-.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        a.xy+=vec2(way.y,-way.x)*position.x*max(.022,-a.z*.0018);
        c=position.x;gl_Position=projectionMatrix*vec4(a,1.);
      }`,`uniform vec3 tone;varying float c,live;
      void main(){float d=abs(c);float core=1.-smoothstep(.08,.24,d);float halo=pow(1.-d,3.);
        gl_FragColor=vec4((vec3(1.)*core*2.4+tone*halo*1.5)*live,1.);}`),`discharges`),fe=r?1:8,pe=fe*2+2,R=r?18:30,me=new da,he=new Float32Array(pe*R*6),ge=new Float32Array(pe*R*6),_e=new Float32Array(pe*R*8);{let e=[];for(let t=0;t<pe;t++)for(let n=0;n<R;n++){let r=(t*R+n)*2;_e[r*4]=-1,_e[r*4+4]=1,_e[r*4+1]=_e[r*4+5]=n/(R-1),_e[r*4+3]=_e[r*4+7]=+(t>=fe*2),n<R-1&&e.push(r,r+1,r+2,r+2,r+1,r+3)}me.setIndex(e)}let ve=(e,t,n)=>{let r=new gi(t,n).setUsage(or);return me.setAttribute(e,r),r},ye=ve(`position`,he,3),be=ve(`ahead`,ge,3),xe=ve(`style`,_e,4),Se=l(me,c({},`attribute vec3 ahead;attribute vec4 style;varying float c,age,kind,power;
      void main(){
        vec3 a=(viewMatrix*vec4(position,1.)).xyz,b=(viewMatrix*vec4(ahead,1.)).xyz;
        c=style.x;age=style.y;power=style.z;kind=style.w;
        // Thin out before the lens instead of ending in a flat band.
        power*=smoothstep(1.2,5.5,-a.z);
        vec3 side=cross(b-a,a);
        side/=max(1e-5,length(side));
        float width=kind>.5?.019+.21*age:.066*(1.-.76*age);
        power*=min(1.,width/max(.001,-a.z*.0011));
        a+=side*c*max(width,-a.z*.0011);
        gl_Position=projectionMatrix*vec4(a,1.);
      }`,`varying float c,age,kind,power;
      void main(){
        float d=max(0.,1.-c*c);
        float fade=pow(max(0.,1.-age),2.45);
        vec3 tone;
        if(kind>.5){
          // A fine filament rolls up into a broader mist behind each tip.
          float thread=exp(-c*c*16.)*(1.-smoothstep(.04,.47,age));
          tone=vec3(.68,.78,.88)*(.28*d*d+.32*thread)*smoothstep(0.,.10,age);
        }else {
          float core=exp(-c*c*17.);
          tone=vec3(1.,.022,.007)*(.53*d*d+.89*core)*smoothstep(0.,.042,age);
        }
        gl_FragColor=vec4(tone*fade*power,1.);
      }`),`light-trails`),Ce=Array.from({length:pe},(e,t)=>new s6(R,t>=fe*2?.31:.071)),we=new v6,Te=new v6,z=new v6,Ee=new v6;function et(e,t,n,r,i,a){let s=Ce[e],c=e*R*2;if(i){if(!s.fresh){s.reset();for(let e=c;e<c+R*2;e++)_e[e*4+2]=0}return!1}s.push(t,n,r);let l=!1;for(let t=0;t<R;t++){let n=s.history[t],r=c+t*2,i=t===0?0:(t-1+s.time/s.step)/(R-1);if(Ee.copy(n),a){let t=e%2?1:-1,n=o.value*13-i*7+t*.52;Ee.addScaledVector(a.r,t*i*(.24+.08*Math.sin(n))).addScaledVector(a.u,i*(.14+.11*Math.cos(n)))}for(let e=r;e<r+2;e++)ye.setXYZ(e,Ee.x,Ee.y,Ee.z),_e[e*4+1]=i,_e[e*4+2]=s.power[t];s.power[t]>.004&&(l=!0)}for(let e=0;e<R;e++){let t=c+2*e,n=e===0?t:t-2,r=e===R-1?t:t+2;for(let e=0;e<3;e++)ge[t*3+e]=ge[(t+1)*3+e]=he[t*3+e]+(he[r*3+e]-he[n*3+e])}return l}let tt=(e,n,r,i,a)=>{let o=t.at(e.s);for(let s=0;s<n;s++){let n=S6()*2-1;we.copy(t.point(e.s-1.8+S6()*3.4,e.x+n*.95,.1)),Te.copy(o.f).multiplyScalar(e.v*(.5+.55*S6())).addScaledVector(o.r,n*r*(.4+S6())).addScaledVector(o.u,i*S6()**2+.8),N(we,Te,a*(.35+.65*S6()),!1)}},nt=(e,n,r)=>{let i=e.s+n,a=t.at(i);for(let e=0;e<r;e++){let n=e%2?1:-1;we.copy(t.point(i+S6()*5,n*9.4,.8)),Te.copy(a.u).multiplyScalar(9+16*S6()).addScaledVector(a.r,-n*(3+15*S6())).addScaledVector(a.f,(S6()-.3)*16),N(we,Te,2.2+1.9*S6(),!0)}},rt=new U(.62,.7,.78),it=new U(.7,.58,.45),at=r?.4:1;return{warm(e){for(let t of s.children)t.visible=e},stunt(e,{c:n,mega:r},i){let o=t.at(n.s);if(e===`launch`&&r){if(tt(n,(i?120:34)*at,5,5,.95),!i)return;Te.copy(o.f).multiplyScalar(n.v*.55),we.copy(t.point(n.s+1,n.x,1)),ae(we,o.r,o.u,8.5,.9,rt.clone().multiplyScalar(2.2),!0,Te),ae(we,o.r,o.u,13,1.25,rt,!0,Te.multiplyScalar(.6))}else if(e===`land`&&r){if(tt(n,(i?300:60)*at,15,11,1.35),!i)return;we.copy(t.point(n.s+2,n.x,.22)),Te.copy(o.f).multiplyScalar(n.v*.6),ae(we,o.r,o.f,15,.8,it,!0,Te),nt(n,62,260*at),nt(n,108,260*at)}else e===`loopExit`?tt(n,(i?110:24)*at,7,4,.8):e===`trick`&&i&&(we.copy(t.point(n.s,n.x,n.air+.9)),Te.copy(o.f).multiplyScalar(n.v*.92),ae(we,o.r,o.u,6.5,.55,a,!1,Te))},finish(e){nt(e,34,330*at),nt(e,66,330*at)},update(e,n,r,a,s=!1){o.value+=a;let c=o.value,l=e.player;E.material.uniforms.sun.value.copy(r);let u=!1;for(let n of e.cars){if(n.dead||e.t<=0)continue;let r=n.s%t.length;for(let e=0;e<f.length;e++){let t=f[e].s-r;t<0||t>f[e].reach||c-g.getX(e)<1.6||(g.setX(e,c),v=c,u=!0)}}if(u&&(g.needsUpdate=!0),_.visible=c-v<1.4,i){let e=0;if(_.visible)for(let n=0;n<f.length&&e<i.pairs.value.length;n+=2){let r=c-g.getX(n),a=f[n].s-l.s%t.length;if(r>=1.35||a<-22||a>156)continue;let o=C6(r/.085)*C6((1.35-r)/.62),s=.91+.1*Math.sin(c*22+n)+.066*Math.sin(c*38-n);i.pairs.value[e++].set(f[n].s-t.sky.start,o*s)}i.count.value=e}let d=l.dead?0:C6((l.launcher||0)/.4);if(ue.value=d*.42,de.visible=d>.02,de.visible){let e=t.at(l.s);for(let e=0;e<oe;e++){let n=e%2?1:-1,r=e/oe,i=l.halfWidth??.95,a=l.s-1.86+2.7*r;we.copy(t.point(a-.28,l.x+n*(i+.28),.05)),z.copy(t.point(a,l.x+n*i,.21)),ce.setXYZW(e,we.x,we.y,we.z,r+.13),le.setXYZ(e,z.x,z.y,z.z)}if(ce.needsUpdate=le.needsUpdate=!0,a>0&&S6()<a*60*at){let n=S6()<.5?-1:1;we.copy(t.point(l.s-1.5,l.x+n*.9,.15)),Te.copy(e.f).multiplyScalar(l.v*.6).addScaledVector(e.r,n*4*S6()).addScaledVector(e.u,3*S6()),N(we,Te,.5,!1)}}if(a>0){let r=!1;for(let i=0;i<fe;i++){let o=e.cars[i],c=n[o?.id];if(!c)continue;let u=!!(s||o.dead||!c.visible),{shell:d,fade:f=0}=c.userData;(d??c).updateWorldMatrix(!0,!1);let p=C6((o.v-58)/42),m=(1-f)*p*(o.braking?1.32:.24+.32*C6((o.launcher||0)*2+o.thrust));for(let e of[0,1]){let n=c6(c,o,e,we);if(et(o.id*2+e,we,m*n,a,u||n<=.001)&&(r=!0),o!==l)continue;let i=t.at(o.s),s=C6((o.v-78)/25)*.61+(o.flight?.75:0)+C6(-i.f.y*1.3)*.49,d=[.39,.54,1,.88,.92,.73][t.id],f=d6(c,o,e,we);et(fe*2+e,we,b6(1,s)*d,a,u||!f,i)&&(r=!0)}}Se.visible=r,r&&(ye.needsUpdate=be.needsUpdate=xe.needsUpdate=!0)}T.visible=c<O,E.visible=c<k,ne.visible=c<ie,A&&=(x.needsUpdate=S.needsUpdate=C.needsUpdate=!0,!1)}}}var eb=new V,tb=new V;function nb(e,t,n,r,i){eb.set(i.x,0,i.z).applyQuaternion(t.quaternion),tb.set(0,1,0).applyQuaternion(t.quaternion);let a=e.point(r.s+eb.dot(n.f),r.x+eb.dot(n.r));return Math.max(-.3,Math.min(.3,a.sub(t.position).dot(tb)))}function rb(e,t,n,r,i,a){let o=G.clamp((n+3.6)/3.1,0,1),s=G.smootherstep(o,.32,1),c=2.63*(1-G.smootherstep(.16+o*.84,0,1)),l=G.clamp(1.28-r,0,.8),u=t.height,d=5.8+.35*(u-1.46)+.48*o,f=(t.x<0?-1:1)*Math.min(8.54,Math.abs(t.x)+d*Math.sin(c)),p=e.point(t.s-d*Math.cos(c),f,u*(.41+.32*o)+.06),m=e.point(t.s-.16*o,t.x,u*.49);return i.lerp(p,1-s),a.lerp(m,1-s*s),{weight:1-s,fov:45+3*o+47*l+3*Math.max(0,u-1.5),focus:p.distanceTo(m)}}function ib(e){let t=new bi,n=new br,r=e.userData.lod?.near||e.geometry;r.boundingSphere||r.computeBoundingSphere(),r.boundingBox||r.computeBoundingBox();let i=[],a=e.count,o=[],s=Uint32Array.from({length:a},(e,t)=>t),c=e.instanceMatrix.array.slice(),l=e.instanceColor?.array.slice();e.updateWorldMatrix(!0,!1),e.computeBoundingSphere();for(let s=0;s<a;s++)e.getMatrixAt(s,t),n.copy(r.boundingSphere).applyMatrix4(t).applyMatrix4(e.matrixWorld),n.radius+=2,o.push(n.clone()),i.push(r.boundingBox.clone().applyMatrix4(t).applyMatrix4(e.matrixWorld).expandByScalar(2));e.name===`outcrop`&&(e.userData.rockBounds=i);let u=new Uint32Array(a);function d(e,t){for(;t&&!e.intersectsBox(i[s[t-1]]);)t--;return t}let f=a,p=a;return e.onBeforeShadow=()=>{e.count=p},e.onAfterShadow=()=>{e.count=f},(t,n,r,m,h)=>{let g=0,_=a,v=-1;function y(t){if(s[g]!==t){s[g]=t,_=Math.min(_,g),v=g;for(let n=0;n<16;n++)e.instanceMatrix.array[16*g+n]=c[16*t+n];if(l)for(let n=0;n<3;n++)e.instanceColor.array[3*g+n]=l[3*t+n]}g++}let b=0,x=a;for(let e=0;e<a;e++){let a=o[e];t.intersectsBox(i[e])||r&&a.center.distanceToSquared(n)<=(r+a.radius)**2?y(e):h?.intersectsBox(i[e])?u[b++]=e:m?.intersectsBox(i[e])&&(u[--x]=e)}f=g;for(let e=0;e<b;e++)y(u[e]);p=h&&!b?d(h,g):g;for(let e=a-1;e>=x;e--)y(u[e]);return v>=_&&(ab(e.instanceMatrix,_,v),l&&ab(e.instanceColor,_,v)),e.count=m?x===a?d(m,g):g:f,e.userData.caster&&(e.userData.caster.count=p),f}}function ab(e,t,n){let r=e.itemSize;e.updateRanges.length>=4?(e.clearUpdateRanges(),e.addUpdateRange(0,e.array.length)):e.addUpdateRange(t*r,(n-t+1)*r),e.needsUpdate=!0}function ob(e,t){for(let n=0;n<4;n++){let{normal:r,constant:i}=t[n];if(r.x*(r.x>=0?e.max.x:e.min.x)+r.y*(r.y>=0?e.max.y:e.min.y)+r.z*(r.z>=0?e.max.z:e.min.z)+i<0)return!1}return!0}function sb(e){let t=e.index.array,n=e.attributes.position,r=[],i=new V;for(let e=0;e<t.length;e+=384){let a=new ma,o=Math.min(e+384,t.length);for(let r=e;r<o;r++)a.expandByPoint(i.fromBufferAttribute(n,t[r]));r.push(a.expandByScalar(.15))}return(n,i,a)=>{if(a){e.setDrawRange(0,t.length);return}let o=0,s=r.length;for(;o<s&&!n.intersectsBox(r[o])&&!i?.intersectsBox(r[o]);)o++;for(;s>o&&!n.intersectsBox(r[s-1])&&!i?.intersectsBox(r[s-1]);)s--;let c=Math.min(t.length,o*384);e.setDrawRange(c,Math.min(s*384,t.length)-c)}}function cb(e){let t=e.count,n=[],r=new V,i=new bi;e.updateWorldMatrix(!0,!1),e.computeBoundingSphere();for(let a=0;a<t;a+=32){let o=new ma,s=0;for(let n=a;n<Math.min(a+32,t);n++)e.getMatrixAt(n,i),r.setFromMatrixPosition(i),o.expandByPoint(r),s=Math.max(s,i.getMaxScaleOnAxis());n.push(o.expandByScalar(s+.25).applyMatrix4(e.matrixWorld))}return r=>{let i=n.length;for(;i&&!r.intersectsBox(n[i-1]);)i--;e.count=Math.min(t,i*32)}}function lb(e,t){let n=[],r=[],i=[],a=[],o=new bi,s=new dr,c=new dr;e.traverse(e=>{if(e.userData.rangeCells&&r.push(e),e.isInstancedMesh&&e.name===`loose-gravel`&&i.push([e,cb(e)]),e.userData.hillside||e.userData.trackStrip&&e.geometry.index.count>768){let r=e.userData.lod,i=r?.near||e.geometry,a=r?.far||i,o=sb(i),s=a===i?o:sb(a),c=0,l=1/0;if(e.castShadow&&t){let t,n;e.onBeforeShadow=()=>{let r=e.geometry;t=r.drawRange.start,n=r.drawRange.count,r.setDrawRange(c,l)},e.onAfterShadow=()=>e.geometry.setDrawRange(t,n)}n.push([e,(t,n,r)=>{let a=e.geometry===i?o:s;n&&(a(n,null,!1),c=e.geometry.drawRange.start,l=e.geometry.drawRange.count),a(t,null,r)},a,s])}e.isInstancedMesh&&(e.name.startsWith(`site-`)||[`district`,`outcrop`,`evergreen`,`timber`,`fern`,`grass`].includes(e.name))&&a.push({mesh:e,update:ib(e),visible:e.count})});let l=new dr,u=[],d=[],f=0;function p(e){let t=u[f]??(u[f]={});f++,t.geometry=e,t.start=e.drawRange.start,t.count=e.drawRange.count}function m(){for(let e of d)e.mesh.count=e.visible;for(d.length=0;f;){let{geometry:e,start:t,count:n}=u[--f];e.setDrawRange(t,n)}}return(e,u,f)=>{m();let h=f?.isCamera?l.setFromProjectionMatrix(o.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)):null;o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(o);for(let[e,t]of i)e.parent.visible&&e.visible&&t(s);if(t&&u){let e=t.shadow.camera;o.identity().lookAt(t.position,t.target.position,e.up).setPosition(t.position).invert().premultiply(e.projectionMatrix),c.setFromProjectionMatrix(o)}for(let e of r){let{rangeCells:t,bandStarts:n}=e.userData,r=t.length,i=-1,a=t.length,o=-1,c=!1,l=!1;for(let e=0;e<t.length;e++){let n=ob(t[e],s.planes),u=f===!0||h&&ob(t[e],h.planes);(n||f===!0)&&(r=Math.min(e,r),i=e),n&&(c=!0),u&&(l=!0,a=Math.min(e,a),o=e)}if(c?e.layers.enable(0):e.layers.disable(0),!e.userData.mirrorless&&(l?e.layers.enable(2):h&&e.layers.disable(2),n&&i>=0&&e.geometry.setDrawRange(n[r],n[i+1]-n[r]),n&&h&&l)){let t=e.userData.mirrorBands||n,r=e.userData.lod?.far||e.geometry;p(r),r.setDrawRange(t[a],t[o+1]-t[a])}}for(let[e,r,i,a]of n){if(!e.parent.visible||!e.visible)continue;let n=e.layers.isEnabled(2);r(s,e.castShadow&&u&&t?c:null,e.castShadow&&u&&!t||n&&f===!0),n&&h&&(p(i),a(h,null,!1))}for(let n of a){let{mesh:r,update:i}=n;if(!r.parent.visible||!r.visible)continue;let a=f===!0&&r.layers.isEnabled(2)?143:!t&&u&&r.name!==`district`&&(r.name!==`outcrop`||r.castShadow||r.userData.caster?.visible)?103:0,o=r.layers.isEnabled(2)?h:null;n.visible=i(s,e.position,a,o,t&&u&&(r.castShadow||r.userData.caster?.visible)?c:null),o&&n.visible!==r.count&&d.push(n)}return h?m:void 0}}function ub(e,t,n,r,i){let{x:a,y:o,z:s}=e.position,c=e.name===`right`||e.name===`left`,l=e.name===`wing`,u=e.name===`hood`,d=Math.max(0,Math.abs(t.x-a)-(c?0:.86)),f=Math.max(0,Math.abs(t.z-s)-(c?.92:u?.56:.16)),p=Math.max(0,Math.abs(t.y-o)-(c?.41:.23)),m=Math.hypot(d,p,f),h=[`rocket`,`shell`,`blast`].includes(n)?1.43:n===`contact`?1.05:.82,g=Math.max(0,1-m/(h+.76)),_=r>=(l?32:c?78:70)||i&&m<h,v=Math.max(Math.min(r/52,1),g*(i?1:.68)),y=Math.sign(c?a:t.x||.01),b=u?-.14:l?.18:c?-.04*t.z:.045*Math.sign(s);return e.rotation.x+=b*v,e.rotation.y+=y*v*(c?.095:.043),e.rotation.z-=y*v*(c?.046:u?.041:.092),_}function db(e){let t=e.isMesh?new W(e.geometry,e.material):new Er;t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t.castShadow=e.castShadow,t.receiveShadow=e.receiveShadow;for(let n of e.children)n.visible&&t.add(db(n));return t}function fb(e,t,n){let r=[`rocket`,`shell`,`blast`].includes(n),i=null,a=r?2.16:n===`contact`?1.38:.89;for(let n of e){let e=t.distanceTo(n.position);e<a&&(i=n,a=e);let o=Math.max(0,1-e/2.85);n.userData.bend=Math.sign(n.position.x)*o*(r?.86:.61)}return i}function pb(){let e=[[0,-.2,4408134],[.27,-.2,3487033],[.31,-.19,8750473],[.33,-.18,2105379],[.41,-.17,2105379],[.44,-.11,2105379]];for(let t=e.length-1;t>=0;t--){let[n,r,i]=e[t];e.push([n,-r,i])}let t=new fi(e.map(([e,t])=>new Tr(e,t)),14).rotateZ(Math.PI/2),n=t.attributes.position.count,r=new gi(new Float32Array(3*n),3),i=e.map(([,,e])=>new U(e));for(let e=0;e<n;e++){let{r:t,g:n,b:a}=i[e%i.length];r.setXYZ(e,t,n,a)}return t.setAttribute(`color`,r)}function mb(e,t){let{skin:n}=e.attributes,r=new Map,i=new Int32Array(n.count),a=[];for(let e=0;e<n.count;e++){let o=n.getX(e),s=n.getY(e),c=n.getZ(e),l=(Math.round(o/t)*1024+Math.round(s/t))*1024+Math.round(c/t),u=r.get(l);if(u===void 0)u=a.length,a.push([o,s,c,1]),r.set(l,u);else{let e=a[u];e[0]+=o,e[1]+=s,e[2]+=c,e[3]++}i[e]=u}let o=[];for(let e=0;e<i.length;e+=3){let t=i[e],n=i[e+1],r=i[e+2];t!==n&&n!==r&&r!==t&&o.push(e,e+1,e+2)}for(let[t,n]of Object.entries(e.attributes)){let r=n.itemSize,s=new Float32Array(o.length*r);for(let e=0;e<o.length;e++)if(t===`skin`){let t=a[i[o[e]]];for(let n=0;n<3;n++)s[3*e+n]=t[n]/t[3]}else for(let t=0;t<r;t++)s[r*e+t]=n.array[r*o[e]+t];e.setAttribute(t,new gi(s,r))}}function hb(e,t=!1){let{shell:n,mats:r,wheels:i}=e.userData,a=new vr(pb(),r.tire,i.length);a.receiveShadow=a.castShadow=!0,a.visible=!1,a.instanceMatrix.setUsage(or),e.add(a),e.userData.updateRims=()=>{if(a.visible){for(let e=0;e<i.length;e++)i[e].updateMatrix(),a.setMatrixAt(e,i[e].matrix);a.instanceMatrix.needsUpdate=!0}};let o=!1,s=!1,c=new Er,l=new V,u=new V,d=new V;for(let e of[r.paint,r.trim,r.glass,r.light]){let t=[],i=0;if(n.traverse(n=>{if(n.material!==e||!n.geometry.attributes.skin||n.parent.name===`muzzle`||n.parent.name===`barrel`)return;let a=n.geometry.attributes,o=[];for(let t=0;t<a.skin.count;t+=3)e===r.trim&&(l.fromBufferAttribute(a.skin,t),u.fromBufferAttribute(a.skin,t+1).sub(l),d.fromBufferAttribute(a.skin,t+2).sub(l),u.cross(d).lengthSq()<4e-6)||o.push(t);o.length&&t.push({attrs:a,keep:o}),i+=3*o.length}),!i)continue;let a=new da;for(let e of[`skin`,`normal`,`color`,`uv`]){let n=t[0].attrs[e];if(!n)continue;let r=n.itemSize,o=new Float32Array(i*r),s=0;for(let{attrs:n,keep:i}of t){let t=n[e].array;for(let e of i){let n=e*r;for(let e=0;e<3*r;e++)o[s++]=t[n+e]}}a.setAttribute(e,new gi(o,r))}if(mb(a,e===r.trim?.057:e===r.light?.021:.043),!a.attributes.skin.count)continue;a.setAttribute(`position`,a.attributes.skin);let o=new W(a,e);if(e===r.trim||e===r.paint){let t=new da;for(let[e,n]of Object.entries(a.attributes))e!==`position`&&t.setAttribute(e,n);mb(t,e===r.trim?.144:.106),t.setAttribute(`position`,t.attributes.skin),t.attributes.position.count&&(o.userData.lod={near:a,far:t})}o.receiveShadow=!0,c.add(o)}let f=new Er;if(t){let t=new _a({vertexColors:!0,side:2});t.onBeforeCompile=e=>{e.vertexShader=`varying float skyFacing;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        skyFacing=.53+.47*abs(normalize(mat3(modelMatrix)*normal).y);
      `),e.fragmentShader=`varying float skyFacing;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        diffuseColor.rgb*=skyFacing;
      `)};for(let e of c.children){let n=e.userData.lod?.far??e.geometry,r=new W(n,t);r.layers.set(2),f.add(r)}f.name=`reflected-rival`,f.visible=!1,e.add(f)}return c.name=`distant-body`,c.visible=!1,e.add(c),(e,r,l=!1)=>{t&&(f.visible=r&&!l&&e<38,f.visible&&(f.position.copy(n.position),f.quaternion.copy(n.quaternion)));let u=!l&&e>(o?26:31);if(o!==u){o=u,a.visible=o;for(let e of i)e.visible=!o}let d=r&&e>(c.visible?46:52);if(c.visible=d,n.visible=!d,d){let t=e>(s?126:147);if(t!==s){s=t;for(let e of c.children){let t=e.userData.lod;t&&(e.geometry=s?t.far:t.near)}}c.position.copy(n.position),c.quaternion.copy(n.quaternion)}}}function gb(e,t,n){let r=Object.values(e.attributes),i=new Uint32Array(t),a=e.attributes.skin.array,o=0;for(let e=0;e<t;e++){let t=o;e:for(let n=o-1;n>=Math.max(0,o-8);n--)if(a[3*e]===a[3*n]){for(let{array:t,itemSize:i}of r)for(let r=0;r<i;r++)if(t[e*i+r]!==t[n*i+r])continue e;t=n;break}if(t===o){for(let{array:t,itemSize:n}of r)for(let r=0;r<n;r++)t[o*n+r]=t[e*n+r];o++}i[e]=t}for(let[t,r]of Object.entries(e.attributes))if(n&&t===`normal`){let n=new Int16Array(o*r.itemSize);for(let e=0;e<n.length;e++)n[e]=Math.round(G.clamp(r.array[e],-1,1)*32767);e.setAttribute(t,new gi(n,r.itemSize,!0))}else e.setAttribute(t,new gi(r.array.slice(0,o*r.itemSize),r.itemSize));return o<65535?new Uint16Array(i):i}function _b(e,t=!1){let{shell:n,parts:r}=e.userData,i=new Map;for(let e of Object.values(r))for(let t of e.children){if(!t.isMesh||!t.geometry.attributes.skin||t.geometry.index&&!t.geometry.attributes.motor||e.scale.x!==1||e.scale.y!==1||e.scale.z!==1)continue;let n=t.material;i.has(n)||i.set(n,[]),i.get(n).push(t)}let a=new Er;a.name=`factory-panels`,n.add(a);let o=[];for(let[e,n]of i){if(n.length<2)continue;let r=!!n[0].geometry.index;if(n.some(e=>!!e.geometry.index!==r))continue;let i=0,s=0,c=n.map(e=>{let t=s,n=i,r=e.geometry.attributes.position;return i+=r.count,s+=e.geometry.index?.count??r.count,{mesh:e,vertex:n,start:t,end:s,mask:e.layers.mask,position:r,version:r.version,joined:null}}),l=new da;for(let[e,t]of Object.entries(n[0].geometry.attributes)){if(e===`position`)continue;let n=new t.array.constructor(i*t.itemSize);for(let{mesh:r,vertex:i}of c)n.set(r.geometry.attributes[e].array,i*t.itemSize);l.setAttribute(e,new gi(n,t.itemSize,t.normalized))}let u;if(r){u=i<65535?new Uint16Array(s):new Uint32Array(s);for(let{mesh:e,vertex:t,start:n}of c){let r=e.geometry.index.array;for(let e=0;e<r.length;e++)u[n+e]=t+r[e]}}else u=gb(l,i,t);l.setAttribute(`position`,l.attributes.skin);let d=u.slice();l.setIndex(new gi(d,1).setUsage(or));let f=new W(l,e);f.userData.impactProxy=!1,f.castShadow=n[0].castShadow,f.receiveShadow=n[0].receiveShadow,a.add(f),o.push(e=>{let t=!1;for(let n of c){let{mesh:r,position:i}=n,a=r.parent;e&&(n.version=i.version);let o=a.visible&&r.visible&&a.quaternion.w===1&&i.version===n.version;o!==n.joined&&(n.joined=o,r.layers.mask=o?0:n.mask,t=!0)}if(!t)return;let n=0;for(let{joined:e,start:t,end:r}of c)e&&(d.set(u.subarray(t,r),n),n+=r-t);l.setDrawRange(0,n),l.index.needsUpdate=!0,f.visible=n>0})}return(e=!1)=>{for(let t of o)t(e)}}var vb=new WeakMap;function yb(e){let{position:t,axle:n}=e.attributes;if(vb.has(t))return vb.get(t);let r=new Map,i=e.userData.treads;for(let e=0;!i&&e<n.count;e++){if(n.getX(e)!==1||t.getY(e)>.09)continue;let i=n.getZ(e),a=Math.abs(t.getX(e)),o=r.get(i);o||(o={inside:a,outside:a,radius:n.getY(e),z:i},r.set(i,o)),o.inside=Math.min(a,o.inside),o.outside=Math.max(a,o.outside)}let a=Array.from(i??r.values(),({inside:e,outside:t,radius:n,z:r})=>new Si((e+t)/2,r,(t-e)/2,n)).sort((e,t)=>e.y-t.y),o=a.at(-1),s={patches:a,spray:o&&new Si(a[0].y,o.y,o.x,o.w)};return vb.set(t,s),s}function bb(e,t){let n=e.spec.width+1.6,r=e.spec.length+1.8,i=new _a({transparent:!0,depthWrite:!1,fog:!1}),a=Math.ceil(r/1.8),o=new W(new cr(n,r,1,a),i),s=o.geometry.attributes.position;s.setUsage(or);let c=new V,l=new V,u=new V;o.userData.conform=(t,n)=>{c.set(0,1,0).applyQuaternion(n.quaternion);let r=Math.sin(e.yaw),i=Math.cos(e.yaw);for(let a=0;a<s.count;a++){let o=s.getX(a),d=s.getY(a),f=e.s+d*i-o*r,p=t.at(f),m=t.at(f+1);l.set(o,0,-d).applyQuaternion(n.quaternion).add(n.position);let h=u.subVectors(p.p,l).dot(p.u)/Math.max(.7,c.dot(p.u)),g=u.subVectors(m.p,l).dot(m.u)/Math.max(.7,c.dot(m.u));s.setZ(a,G.lerp(h,g,f-Math.floor(f)))}s.needsUpdate=!0};let d=Array.from({length:3},(e,n)=>t[n]??new Si(0,0,0,0));return i.onBeforeCompile=t=>{t.uniforms.treads={value:d},t.uniforms.floorSize={value:new Tr(e.halfWidth,e.halfLength)},t.vertexShader=`varying vec2 footprint;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
footprint=position.xy*vec2(1.,-1.);`),t.fragmentShader=`varying vec2 footprint;uniform vec4 treads[3];uniform vec2 floorSize;
`+t.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 p=vec2(abs(footprint.x),footprint.y);
      vec2 apron=max(abs(p)-floorSize+vec2(.43,.62),vec2(0.));
      float reach=length(apron*vec2(1.31,1.04));
      float shade=.87*(1.-smoothstep(.23,1.43,reach));
      for(int i=0;i<3;i++){
        vec4 tyre=treads[i];
        if(tyre.w<=0.)continue;
        vec2 q=abs(p-tyre.xy);
        q.x=max(0.,q.x-.69*tyre.z);
        q/=vec2(.146+.23*tyre.z,.13+.54*tyre.w);
        shade=max(shade,exp(-dot(q,q)));
      }
      diffuseColor=vec4(.002,.0027,.004,opacity*shade);
      `)},o.rotation.x=-Math.PI/2,o.position.y=.041,o}var Y=1513760,xb=1052692,Sb=7765638,Cb=0xd2d7de,wb=1648950,Tb=[-1,1],Eb=new V(0,1,0),e8=new nr,t8=new V,n8=new Map;function r8(e,t){return n8.has(e)||n8.set(e,t()),n8.get(e)}function i8(e){let t=t=>e[Math.max(0,Math.min(e.length-1,t))],n=[];for(let r=0;r<e.length&&(n.push(e[r]),r!==e.length-1);r++)n.push(e[r].map((e,n)=>e.map((e,i)=>{let a=t(r+1)[n][i],o=t(r-1)[n][i],s=t(r+2)[n][i],c=(e+a-o-s)/16,l=Math.abs(a-e)*.12+.004;return(e+a)/2+Math.max(-l,Math.min(l,c))})));return n}function a8(e){let t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=s,d=[0,0,0],f=new U,p=new V,m=new V,h=(e=!0)=>u=e?c:s,g=e&&!e.heavy,_=g?e.length*.5:0,v=g?(e.height<1.36?.174:e.height<1.61?.143:.087)/(e.width*.5)**2:0;function b(e,s,c,l,u,p,m,h=0,y=0){if(g&&!d[0]&&Math.abs(c)>_-.48){let t=Math.min(1,(Math.abs(c)-_+.48)/.48),n=Math.sign(c),r=v*(n>0?.66:1),i=r*t*t*(3-2*t);c-=n*i*e*e,p/=1-12.5*r*t*(1-t)*e*e,l+=n*2*i*e*p;let a=1/(Math.hypot(l,u,p)||1);l*=a,u*=a,p*=a}t.push(e,s,c),n.push(Math.round(l*32767),Math.round(u*32767),Math.round(p*32767)),r.push(Math.round(f.r*65535),Math.round(f.g*65535),Math.round(f.b*65535)),i.push(m),a.push(...d),o.push(Math.round(h*65535),Math.round(y*65535))}function x(e,n,r,i,a,o,s,d,h,g,_=0){let v=t.length/3;f.set(n);let y=e.attributes;for(let e=0;e<y.position.count;e++){if(p.fromBufferAttribute(y.position,e),_){let e=Math.sign(p.x),t=Math.sign(p.y),n=Math.sign(p.z);m.set(p.x-e/6,p.y-t/6,p.z-n/6).normalize(),p.set(e*(s*.5-_),t*(d*.5-_),n*(h*.5-_)).addScaledVector(m,_)}else m.fromBufferAttribute(y.normal,e),p.set(p.x*s,p.y*d,p.z*h),m.set(m.x/s,m.y/d,m.z/h).normalize();g&&(p.applyQuaternion(g),m.applyQuaternion(g)),b(p.x+i,p.y+a,p.z+o,m.x,m.y,m.z,r,r===2?y.uv.getX(e)/4:0,r===2?1-y.uv.getY(e)/9:0)}for(let t of e.index.array)u.push(v+t);if(u!==c){if(_)for(let e=v;e<v+96;e+=16)l.push(e,e+12,e+3,e+12,e+15,e+3);else if(e.type===`CylinderGeometry`){if(s<.028&&r!==5&&r!==6)return;let t=e.parameters.radialSegments,n=v+t+1,i=Math.min(t,8);for(let e=0;e<i;e++){let r=Math.floor(e*t/i),a=Math.floor((e+1)*t/i);l.push(v+r,n+r,v+a,n+r,n+a,v+a),e>0&&e<i-1&&l.push(v,v+r,v+a,n,n+a,n+r)}}else if(Math.max(s,d,h)>.145||r>=5)for(let t of e.index.array)l.push(v+t)}}return{box:function(e,t,n,r,i,a,o,s=1,c=0,l=0,u=0,d=0){let f=l||u||d?e8.setFromEuler(new xr(l,u,d)):null;c?x(r8(`fillet`,()=>new ta(1,1,1,3,3,3)),e,s,t,n,r,i,a,o,f,Math.min(i/2,a/2,o/2,c)):x(r8(`box`,()=>new ta),e,s,t,n,r,i,a,o,f)},rod:function(e,t,n,r,i=3,a=8,o=r){y.fine&&a>6&&(a=Math.ceil(a*(r>.16?1.75:1.5))),t8.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]);let s=t8.length();if(s<1e-5)return;let c=e8.setFromUnitVectors(Eb,t8.normalize());x(r===o?r8(a,()=>new mi(1,1,1,a)):new mi(o/r,1,1,a),e,i,(t[0]+n[0])*.5,(t[1]+n[1])*.5,(t[2]+n[2])*.5,r,s,r,c)},grid:function(e,n,r=0,i=0,a=1){y.fine&&r===0&&!i&&n.length>4&&(n=i8(n),a*=2);let o=n[0].length,c=t.length/3,d=new V,h=new V;f.set(e);for(let e=0;e<n.length;e++){let t=n[e];for(let f=0;f<o;f++){d.fromArray(t[Math.min(f+1,o-1)]).sub(p.fromArray(t[Math.max(0,f-1)])),h.fromArray(n[Math.min(e+1,n.length-1)][f]).sub(p.fromArray(n[Math.max(0,e-1)][f])),m.crossVectors(d,h).normalize();let g=f/(o-1),_=e/(n.length-1);if(b(...t[f],m.x,m.y,m.z,r,(i%4+g)/4,1-(Math.floor(i/4)+_)/9),f&&e){let t=c+e*o+f;if(u.push(t-o-1,t-o,t,t,t-1,t-o-1),u===s&&(e%a===0||e===n.length-1)){let n=(e%a||a)*o;l.push(t-n-1,t-n,t,t,t-1,t-n-1)}}}}},geometry:function(){let e=new da;return e.setAttribute(`position`,new H(t,3)),e.setAttribute(`normal`,new pa(n,3,!0)),e.setAttribute(`color`,new ir(r,3,!0)),e.setAttribute(`surfaceKind`,new hr(i,1)),e.setAttribute(`axle`,new H(a,3)),e.setAttribute(`uv`,new ir(o,2,!0)),e.setIndex(s.concat(c,l)),e.userData.near=s.length+c.length,e.userData.distant=l.length,e.setDrawRange(0,e.userData.near),e.computeBoundingSphere(),e},detail:h,rotate:(...e)=>d=e}}function o8(e,t,n,r,i){let{box:a,rod:o,rotate:s,detail:c,grid:l}=e,u=t.width/2,d=t.heavy?.32:i?.27:.215;e.treads=n.map(e=>({z:e,radius:r,inside:u+.009-d,outside:u+.004}));let f=r*(i?.79:t.heavy?.58:.68),p=t.heavy?8:i?5:7;for(let e of Tb)for(let m of n){let n=e*(u+.009),h=(t,i,a,s,c,l=24)=>o(t,[n+i*e,r,m],[n+a*e,r,m],s,c,l);h(xb,-d,-.022,r,4,32),h(2171173,-.024,-.005,r*.96,4,32),h(Y,-.006,.002,f,1),c(),h(Sb,.002,.005,f*.77,3),h(2631980,.005,.009,f*.54,1);for(let[t,i,a]of[[f,.011,Cb],[r*.88,.001,3158067],[f*.9,.009,Sb]]){let o=[],s=y.fine?56:32;for(let a=0;a<=s;a++){let c=a*2*Math.PI/s;o.push([t-.009,t].map(t=>[n+i*e,r+t*Math.sin(c),m+t*Math.cos(c)]))}l(a,o,a===0xd2d7de?3:1)}i&&a(0xd4271b,n+.011*e,r,m+f*.68,.033,.144,.056,0,.009),s(1,r,m);let g=(t,i,a)=>[n+e*a,r+Math.sin(t)*i,m+Math.cos(t)*i];for(let e=0;e<p;e++){let n=2*Math.PI*e/p;for(let e of i?[-.15,.15]:[.065])l(i?9673380:Cb,[[g(n-.23,f*.19,.029),g(n+.23,f*.19,.029)],[g(n+e-.078,f*.81,.017),g(n+e+.078,f*.81,.017)],[g(n+e-.083,f*.99,.011),g(n+e+.083,f*.99,.011)]],3);t.heavy&&o(Y,g(n,.11,.032),g(n,.11,.046),.016,1,6)}h(Sb,.011,.032,f*.32,3,16),h(Y,.032,.036,f*.18,1,12),s(0,0,0),c(!1)}}function s8(e,t,n,r,i,a=!1){let{box:o,rod:s,grid:c,detail:l}=e,u=i?-1:1,d=t.length*.5*u,f=i?5:6,p=i?0xe3f5ff:0xff1c0d,m=t.width*(t.heavy?.174:a?.235:.209),h=t.heavy?.204:a?.098:.144,g=[`roadster`,`offroad`,`coupe`].includes(t.style),_=[`fastback`,`gt`,`cross`].includes(t.style);for(let e of Tb){let a=e*r;if(g){let e=t.style===`offroad`?.132:.088;for(let r of t.style===`offroad`?[0]:[-.106,.106]){let t=e=>[a+r,n,d+u*e];s(Y,t(-.036),t(.021),e+.027,1,24),s(Cb,t(.021),t(.036),e+.009,3,24),s(i?4215912:8852232,t(.036),t(.042),e,0,24),s(p,t(.042),t(.047),e*.81,f,24),s(Y,t(.047),t(.051),e*.62,1,24),s(p,t(.051),t(.058),e*.32,f,16)}}else if(_){let t=(t,r)=>[a+e*t*m,n+t*.064+r,d+u*.043];c(Y,[[t(-.53,.043),t(.52,.071)],[t(-.53,-.036),t(.52,-.067)]],1);let r=(e,t)=>s(p,[e[0],e[1],e[2]+u*.009],[t[0],t[1],t[2]+u*.009],.014,f);r(t(-.47,.021),t(.44,.044)),r(t(.44,.044),t(.31,-.029)),r(t(.31,-.029),t(-.24,-.016))}else{o(Y,a,n,d,m+.052,h+.042,.052,1,.022),o(i?8557989:9112333,a,n,d+u*.026,m,h,.024,i?3:0,.011),o(p,a,n+h*.29,d+u*.041,m*.94,.029,.012,f),l();for(let e=-1;e<=1;e++){let t=a+e*m*.265;i?(s(Y,[t,n-.012,d+u*.039],[t,n-.012,d+u*.045],h*.29,1,12),s(p,[t,n-.012,d+u*.046],[t,n-.012,d+u*.05],h*.19,5,12)):o(p,t,n-h*.113,d+u*.044,m*.173,h*.34,.015,6)}o(0xf28818,a+e*m*.45,n-.016,d+u*.043,.036,h*.52,.016,7),l(!1)}}}function c8(e,t,n){let{box:r,grid:i,detail:a}=e,o=t.length/2;a(),r(Y,0,n,o+.012,.565,.157,.046,1,.016),i(0xffffff,[[[-.254,n+.062,o+.037],[.254,n+.062,o+.037]],[[-.254,n-.062,o+.037],[.254,n-.062,o+.037]]],8,5+t.index),r(Cb,0,n+.123,o+.024,.102,.037,.026,3,.011),a(!1)}function l8(e,t){let{box:n,rod:r,grid:i,rotate:a,detail:o}=e,{style:s,color:c,length:l,height:u}=t,d=t.width/2,f=l/2,p=-f,m=s===`bus`||s===`coach`,h=s===`coach`,g=m?l:s===`fire`?3.03:2.19,_=m?u-.16:Math.min(u,3.03),v=p+g+.14,y=f-v,b=(f+v)/2,x=m?.48:.505,S=[p+(m?2.27:1.18),f-(m?2.28:1.16)];[`bus`,`box`,`flatbed`].includes(s)||S.push(S[1]-1.17),n(Y,0,.658,0,d*1.41,.528,l-.278,1,.116),n(c,0,(_+.82)/2,p+g/2,d*1.975,_-.82,g,0,.173),n(c,0,.679,p+.274,d*1.97,.69,.552,0,.099),n(Y,0,.507,p+.044,d*1.94,.264,.115,1,.038);let C=m?1.18:1.84;if(n(Y,0,(C+_)/2-.057,p+.017,d*1.84,_-C+.023,.123,1,.055),n(wb,0,(C+_)/2-.049,p-.031,d*1.754,_-C-.126,.067,2,.031),m){n(Y,0,.913,p-.027,1.64,.163,.051);for(let e=0;e<4;e++)n(Cb,0,.856+e*.039,p-.056,1.58,.011,.019,3);n(Cb,0,1.104,p-.024,1.984,.031,.051,3),r(Sb,[0,C,p-.076],[0,_-.318,p-.076],.022);for(let e of Tb){n(0xffe9ae,e*.922,.412,p-.027,.19,.066,.046,5,.022),n(Y,e*1.059,1.183,f,.163,.68,.061,1,.03);for(let t=0;t<4;t++)n(t===3?0xff9014:0xf31c09,e*1.059,.962+.141*t,f+.041,.121,.103,.039,t===3?7:6,.018);for(let t=0;t<4;t++){let r=p+3.11+t*1.131;n(Y,e*d*.981,.657,r,.036,.686,1.116),n(c,e*d*.994,.657,r,.023,.638,1.077,0),n(Sb,e*d*1.01,.881,r,.036,.043,.217,3)}}n(Y,0,_-.284,p-.076,1.89,.318,.056),i(0xffffff,[[[.853,_-.139,p-.106],[-.853,_-.139,p-.106]],[[.853,_-.429,p-.106],[-.853,_-.429,p-.106]]],8,h?3:2),n(wb,0,_-.752,f-.025,d*1.775,1.13,.143,2,.057),n(c,0,.759,f-.29,d*1.96,.882,.575,0,.091),n(0xbfc4c3,0,u-.104,.46,1.8,.232,3.37,3,.092);for(let e=0;e<19;e++)n(Y,0,u+.014,-.87+e*.142,1.36,.021,.058);n(Y,0,1.043,f,1.248,.456,.057);for(let e=0;e<7;e++)n(Sb,0,.861+e*.06,f+.038,1.19,.022,.029,3)}else{n(Y,0,1.384,p,1.62,.782,.066,1,.031);for(let e=0;e<8;e++)n(e===7?Cb:Sb,0,1.081+e*.086,p-.049,1.525,.03,.044,3);n(Cb,0,1.447,p-.072,.309,.097,.03,3),n(Y,0,.608,f-.203,d*1.94,.379,.406),n(Sb,0,.34,f-.077,d*1.838,.121,.127,3);for(let e of Tb)r(Sb,[e*.73,1.034,f-.323],[e*.73,.342,f-.077],.054)}for(let e of Tb){let t=e*d,i=m?8:s===`fire`?2:1,a=(g-.31)/i;for(let r=0;r<i;r++){let i=p+.149+a*(r+.5),o=s===`bus`&&e===1&&(r===0||r===4),c=o?.398:m?h?1.579:1.284:1.807,l=_-c-.159;n(Y,t*.982,c+l/2,i,.089,l+.078,a,1,.043),n(wb,t*1.012,c+l/2,i,.045,l,a-.092,2,.021),o?n(Y,t*1.035,c+l/2,i,.036,l,.082):m?(n(Y,t*1.035,_-.428,i,.019,.035,a-.079),n(0xe3e0d7,t*.99,1.167,i,.039,.149,a,0),n(Y,t*.997,1.024,i,.037,.039,a)):(n(Y,t,1.653,i+.329,.061,.071,.247),n(Cb,t*1.026,1.668,i+.329,.025,.03,.174,3),n(Y,t,1.429,i+a*.44,.021,.71,.016))}for(let e of S)n(xb,t*.872,.531,e+.574,.309,.778,.062,4),n(Y,t*.901,1.037,e,.279,.081,1.123,1,.037);for(let e=0;e<3;e++)n(Sb,t*.86,.399+.17*e,p+.343,.322,.052,.438,3);for(let e of[C+.136,_-.244])r(Y,[t,e,p+.277],[t*1.217,e,p-.079],.031,1);n(Y,t*1.218,(C+_)/2,p-.078,.238,.634,.19,1,.074),n(Sb,t*1.218,(C+_)/2,p+.022,.196,.556,.032,3,.016);for(let t=0;t<2;t++)r(Y,[e*(.24+t*.319),C+.013,p-.087],[e*(.56+t*.327),C+.319,p-.092],.014,1);if(!m){n(Sb,t*.695,.777,v+.79,.603,.631,1.41,3,.126);for(let e of[v+.268,v+1.29])n(Y,t*.919,.775,e,.079,.573,.081)}for(let r=0;r<5;r++)n(0xffa02a,t*1.01,1.092,p+.31+(l-.62)*r/4,.048,.07,.157,7),n(0xffaf21,e*(.15+.19*r),_-.068,p+.017,.092,.066,.091,7)}s8(e,t,.706,d*.719,!0),s8(e,t,.605,d*.717,!1),c8(e,t,.565);let w=1.197;if(!m){n(Sb,0,1.104,b,d*1.965,.19,y,3);for(let e of Tb)for(let t=0;t<9;t++)n(t%2?0xffe9ba:0xd4311c,e*d*.988,1.115,v+(t+.5)*y/9,.028,.075,y/9)}if(s===`dump`){n(4800568,0,1.441,b,d*1.93,.48,y,1);for(let e of Tb){n(c,e*(d-.167),2.043,b,.202,1.67,y,0,.058,0,0,-e*.095);for(let t=0;t<=7;t++)n(c,e*(d-.058),2.065,v+.096+(y-.192)*t/7,.139,1.613,.104,0,0,0,0,-e*.095);n(Sb,e*(d-.068),2.867,b,.162,.14,y,3)}n(c,0,2.26,v,2.46,2.086,.164,0),n(c,0,3.26,v-.71,2.484,.134,1.69,0),n(c,0,2.065,f-.136,2.33,1.62,.16,0,0,.076);for(let e=-2;e<=2;e++)n(0xbf6a12,e*.426,2.034,f-.037,.083,1.521,.109,0,0,.076);for(let e of Tb)n(Y,e*.91,1.395,f-.067,.182,.317,.228)}if(s===`mixer`||s===`tank`){let e=s===`mixer`,t=e?1.045:1.008,o=w+t+.071,l=t=>[0,o+(e?.447*t:0),v+t*y],d=e?[[0,.45],[.21,1],[.36,1],[.52,.946],[.83,.44]]:[[.01,.76],[.061,1],[.934,1],[.991,.76]];for(let t of[.134,.724]){let i=v+y*t;n(Y,0,1.2950000000000002,i,2.196,.234,.325,1,.038);for(let n of Tb)r(Sb,[n*.996,w,i],[n*.681,o+(e?.447*t:0)-.292,i],.142,3),r(Y,[n*.759,o-.482,i-.16],[n*.759,o-.482,i+.16],.156,1,16)}e&&a(2,o,v);for(let n=1;n<d.length;n++){let[i,a]=d[n-1],[o,s]=d[n];r(e?c:0xbac2c8,l(i),l(o),t*a,e?0:3,36,t*s)}for(let n of e?[.236,.321]:[.103,.304,.678,.894])r(e?1204910:Sb,l(n),l(n+.021),t+.019,e?0:3,36);if(e){for(let e=0;e<5;e++){let n=[];for(let r=0;r<=32;r++){let i=.36+r*.0145,a=t*(i<.52?1-(i-.36)*.3375:.946-(i-.52)*1.633)+.02;n.push([0,.132,.264,.396,.528].map(t=>{let n=e*Math.PI*.4+i*5.34+t;return[a*Math.cos(n),l(i)[1]+a*Math.sin(n),l(i)[2]-a*Math.sin(n)*.447/y]}))}i(1401778,n)}a(0,0,0),r(Sb,[0,2.38,f-.637],[0,u-.052,f-.637],.227,3,12,.619),r(Cb,[0,u-.052,f-.637],[0,u,f-.637],.635,3,16),r(Y,[0,u,f-.637],[0,u+.004,f-.637],.585,1,16),r(0xe1981d,[0,2.51,f-.632],[.69,1.26,f-.018],.187,0,12);for(let e of Tb)r(Sb,[e*.96,w,f-.734],[e*.43,2.63,f-.96],.09)}else{for(let e of Tb)n(c,e*1.008,o,b,.047,.248,y*.87,0);for(let e of[b-1.19,b,b+1.19])r(Y,[0,u-.107,e],[0,u,e],.281,1,16);n(0xff8120,0,1.85,f-.02,.529,.389,.052)}for(let e of[-.879,-.478])r(Sb,[e,w,f],[e,u-.342,f],.03);for(let e=0;e<8;e++)r(Cb,[-.879,w+e*.261,f],[-.478,w+e*.261,f],.023)}if(s===`fire`||s===`box`){let e=s===`fire`,t=u-w-(e?.329:0);n(e?c:0xe0ddd6,0,w+t/2,b,d*1.958,t,y,0,.063);for(let a of Tb){n(Sb,a*.553,w+t/2,f,1.073,t-.146,.047,3),r(Cb,[a*.234,1.244,f+.067],[a*.234,w+t-.047,f+.067],.026);for(let e of[1.377,w+t-.192])n(Y,a*.972,e,f+.048,.203,.087,.044);if(e){for(let e=0;e<3;e++){let r=v+y*(e+.5)/3;n(Sb,a*d,w+t/2,r,.054,t-.154,y/3-.116,3),o();for(let e=0;e<13;e++)n(Cb,a*(d+.03),1.341+e*.104,r,.022,.024,y/3-.146,3);o(!1)}r(Cb,[a*.37,u-.104,p+.191],[a*.37,u-.104,f],.052),n(1798655,a*.738,_+.038,p+.36,.519,.141,.319,5,.053)}else{let e=a*d*.987;i(0xffffff,[[[e,u-.39,b+a*1.87],[e,u-.39,b-a*1.87]],[[e,u-1.36,b+a*1.87],[e,u-1.36,b-a*1.87]]],8,4),n(c,e,1.448,b,.036,.163,y,0)}}if(e)for(let e=0;e<26;e++)r(Sb,[-.37,u-.104,p+.28+e*.311],[.37,u-.104,p+.28+e*.311],.024)}if(s===`crane`||s===`flatbed`){for(let e of Tb){for(let t=0;t<6;t++)n(Y,e*.98,1.234,v+.26+t*y/6,.129,.079,.118);n(c,e*.849,_+.046,p+.456,.194,.161,.194,7,.064)}if(s===`crane`){r(Y,[0,w,v+1],[0,1.715,v+1],.884,1,20),n(c,0,2.051,v+.94,1.423,1.554,1.037,0,.083),n(c,0,2.652,b-.41,.734,.614,y-.16,0,.056,-.153);for(let e of Tb)r(Sb,[e*.24,2.788,v+.147],[e*.24,u-.05,f-.57],.052,3),r(Y,[e*.24,u-.05,f-.57],[e*.24,3.12,f-.491],.065,1);n(Sb,0,2.166,b+.201,.541,.419,y-.714,3,.037,-.153);for(let e of Tb){r(Cb,[e*.479,1.309,v+1],[e*.479,2.716,f-.859],.09),n(Y,e*.871,1.497,b,.513,.412,1.68);for(let t=0;t<7;t++)n(t%2?Y:c,e*1.139,1.496,b-.66+t*.22,.034,.36,.169)}r(Y,[0,2.231,f-.395],[0,1.62,f-.395],.021),r(c,[0,1.632,f-.395],[0,1.403,f-.395],.134,0)}else{for(let e of Tb){n(Sb,e*.75,1.238,b,.533,.091,y,3);for(let t=0;t<24;t++)n(Y,e*.75,1.288,v+.128+t*y/24,.413,.018,.061);n(c,e*1.074,1.3780000000000001,b,.068,.362,y,0),r(Sb,[e*.883,w,v+.101],[e*.883,2.28,v+.101],.054)}for(let e=0;e<5;e++)n(Sb,0,1.429+e*.201,v+.101,1.804,.074,.073,3);r(Y,[-.469,1.47,v+.441],[.469,1.47,v+.441],.219,1,16)}}return o8(e,t,S,x,!1),x}function u8(e,t,n,r,i,a){let{grid:o,box:s,detail:c}=e,l=t.style,u=[`Volt`,`Nomad`,`Voyager`,`Kite`,`Meteor`].includes(t.name),d=[`Crest`,`Atlas`,`Ranger`,`Field`,`Aria`].includes(t.name),f=[`pickup`,`offroad`,`suv`,`van`,`minibus`].includes(l),p=[`gt`,`roadster`,`coupe`].includes(l),m=n+(u?-.085:p?-.032:f?.077:.047),h=Math.max(r+.126,m-(f?.359:p?.167:d?.249:u?.126:.174)),g=u?[.28,.35,.414]:d?[.368,.413,.341]:f?[.39,.413,.409]:p?[.298,.373,.31]:l===`hatch`?[.261,.39,.273]:[.41,.366,.26],_=e=>m+(h-m)*e,v=e=>a*(e<.3?g[0]+(g[1]-g[0])*e/.3:g[1]+(g[2]-g[1])*(e-.3)/.7),y=(e,t,n,r)=>o(e,[0,.3,1].map(e=>[-1,0,1].map(r=>[r*(v(e)+t),_(e)+t*(1-2*e),i-n])),r);if(y(d||f?Cb:Y,.022,.015,d||f?3:1),y(xb,0,.023,4),u&&(s(Y,0,n,i-.016,a*.91,.079,.033,1),s(0xe0f5ff,0,n+.019,i-.041,a*.89,.016,.013,5)),f&&!d){s(Sb,0,r+.077,i-.058,a*1.29,.082,.092,3,.021);for(let e of Tb)s(0xffeba4,e*a*.824,n-.052,i-.051,.023,.215,.026,5)}c();let b=d?11:f?6:3;for(let e=1;e<=b;e++){let t=e/(b+1);d?s(Cb,(t*2-1)*Math.min(v(0),v(1)),_(.5),i-.036,.018,m-h,.027,3):s(f?Sb:4277322,0,_(t),i-.033,v(t)*2,.012,.018,3)}s(Cb,0,u?n:_(.36),i-.054,.103,.052,.018,3,.008),c(!1),s(Y,0,r+.123,i-.039,a*(p?.719:.865),.067,.037,1)}function d8(e,t){let{grid:n,rod:r,box:i,detail:a}=e,{length:o,height:s,style:c,color:l,roofStart:u,roofEnd:d}=t,f=t.width*.5,p=-o*.5,m=o*.5,h=[`gt`,`coupe`,`roadster`].includes(c),g=c===`van`||c===`minibus`,_=c===`pickup`,v=c===`offroad`,y=s>1.6,b=v||g||[`mpv`,`wagon`,`hatch`,`suv`,`cross`].includes(c),x=g?.397:y?.384:h?.346:.321,S=[p+o*(g?.193:.203),m-o*(b?.18:.211)],C=s*(g?.525:y?.611:h?.681:.637),w=y?.285:h?.139:.193,T=p+o*u,E=p+o*d,D=T-o*(g?.111:v?.074:h?.204:.17),O=E+Math.min(m-E-.068,o*(_?.034:b?.079:c===`fastback`?.251:.15)),k=s-.061,A=f*(g||v?.91:h?.727:.802),j=f*.931;function M(e){let t=Math.max(0,(D-e)/(D-p)),n=Math.max(0,(e-O)/(m-O));return C-(h?.226:v?.062:g?.096:.135)*t**2-(h?.087:.036)*n**2}function N(e){let t=Math.max(0,(Math.abs(e)/m-.822)/.178),n=Math.exp(-((e-.09)**2)/1.03);return f*(1-(h?.128:v?.049:.087)*t**2-(h?.043:.013)*n)}let P=[p,p+.065,D,O,m-.073,m];for(let e=1;e<19;e++)P.push(p+o*e/19);for(let e of S)for(let t=0;t<=16;t++)P.push(e+(x+.065)*Math.cos(t*Math.PI/16));P.sort((e,t)=>e-t);let F=P.filter((e,t)=>!t||e-P[t-1]>1e-4),I=e=>{let t=Math.min(...S.map(t=>Math.abs(t-e)));return t>x+.065?w:x+Math.sqrt(Math.max(0,(x+.065)**2-t*t))};for(let e of Tb){n(l,F.map(t=>{let n=M(t),r=e*N(t),i=Math.min(n-.104,I(t)),a=Math.max(0,Math.min(1,(D-t)/(D-p))),o=.68-a*(h?.27:.16),s=(h?.045:.026)*Math.sin(a*Math.PI);return[[r*.922,i,t],[r*.968,i+.052,t],[r*.987,(n+i)*.5,t],[r,n-.117,t],[r*.994,n-.062,t],[r*.936,n,t],[r*(o+.085),n+.014+s*.49,t],[r*o,n+.018+s,t],[r*(o-.038),n+.019+s*.26,t],[0,n+.029,t]]}),0,0,2);for(let t of S){let r=[];for(let n=0;n<=24;n++){let i=Math.PI*n/24;r.push([x+.031,x+.05,x+(y?.098:.07)].map((n,r)=>[e*(f+(r===1?.018:-.003)),x+Math.sin(i)*n,t+Math.cos(i)*n]))}n(y?Y:l,r,+!!y,0,2)}let t=S[0]+x+.06,r=S[1]-x-.06;i(y?Y:l,e*f*.96,w+.017,(t+r)/2,.096,.094,r-t,+!!y,.031),i(Sb,e*f*.998,w+.014,(t+r)/2,.036,.022,r-t,3),y&&c!==`cross`&&i(Sb,e*(f+.04),w-.029,(t+r)/2,.146,.047,r-t,3,.018)}i(Y,0,w+.063,0,f*1.72,.153,o-.19,1,.071);for(let e of Tb){let t=e*m,r=M(t),a=N(t)*2;n(l,[-.96,-.86,-.72,-.52,-.32,0,.32,.52,.72,.86,.96].map(n=>{let i=n*a*.5,o=n*n;return[[i,w+.047,t-e*.024],[i,w+.111,t+e*.012],[i,r-.17,t+e*.004],[i,r-.048,t+e*.002],[i,r+.029-.028*o,t]]}),0,0,2),i(l,0,(r+w)/2,t-e*.162,a,r-w+.017,.297,0,.113),i(Y,0,w+.052,t-e*.052,a,.128,.143,1,.037),i(h?Y:Cb,0,w+.012,t+e*.024,a*.936,.026,.047,3)}let L=(T+E)/2,ee=c===`roadster`||c===`cross`?Y:l;n(ee,Array.from({length:9},(e,t)=>{let n=t/8,r=T+n*(E-T);return[-1,-.95,-.72,0,.72,.95,1].map(e=>[A*e*(1+.032*Math.sin(n*Math.PI)),k+.038*(1-e*e)+.022*Math.sin(n*Math.PI),r])}),c===`roadster`?4:0,0,2);for(let e of Tb){let t=e<0?D:O,i=e<0?T:E,o=(n,r)=>[n*(j+(A-j)*r),C+.016+(k-C-.016)*r+(1-n*n)*(.016+.021*r),t+(i-t)*r+e*.049*(1-n*n)*(1-r)];n(wb,[0,.5,1].map(e=>Array.from({length:11},(t,n)=>o(n/5-1,e))),2);for(let t of Tb)r(ee,o(t,0),o(t,1),e>0&&b?.065:.046,0);a();for(let t=0;t<(e>0?8:2);t++){let n=e>0?.16+t*.084:.064,i=o(e>0?-.84:-.87+t*.9,n),a=o(e>0?.84:-.14+t*.9,n+(e>0?0:.045));i[2]+=.021*e,a[2]+=.021*e,r(e>0?6765607:Y,i,a,e>0?.002:.011,1,5)}a(!1)}let te=h||_&&E-L<.5||v?1:2,ne=te===1?E-.055:T+(E-T)*(b?.408:.505),re=g?T+1.06:E;for(let e of Tb){let t=t=>[e*j,C+.004,t],o=t=>[e*A,k,t],u=g?re:E-(b?.065:.142),d=g?re+.081:O-(b?.135:h?.377:.303);if(n(wb,[[t(D),t(d)],[o(T),o(u)]],2),n(ee,[[t(d),t(O)],[o(u),o(E)]]),r(Y,t(d),o(u),.019,1),r(Y,o(T),o(E),.028,1),r(Cb,t(D),t(O),.017,3),!g&&te>1&&r(Y,t(ne+.041),o(ne),.046,1),b&&!g&&r(ee,t(E-.16),o(E-.247),.051,0),g&&c===`minibus`)for(let t=0;t<3;t++){let r=re+t*(E-re)/3+.041,i=(E-re)/3-.082;n(wb,[[r,r+i].map(t=>[e*(j+.01),C+.032,t]),[r,r+i].map(t=>[e*(A+.018),k-.13,t])],2)}a();for(let t of[S[0]+x+.1,ne+.06,...te>1?[Math.min(E+.06,S[1]-x-.086)]:[]]){let n=e*N(t);r(Y,[n*.965,w+.082,t],[n*.988,(w+C)*.5,t],.008,1,5),r(Y,[n*.988,(w+C)*.5,t],[n,C-.098,t],.008,1,5),r(Y,[n,C-.098,t],[e*j,C,t],.008,1,5)}for(let t of[ne-.103,...te>1?[Math.min(E-.14,S[1]-x-.16)]:[]])i(Y,e*N(t),C-.133,t,.027,.044,.192,1,.012),i(Cb,e*(N(t)+.019),C-.12,t,.021,.028,.153,3,.01);i(0xff9c18,e*f,C-.13,S[0]+x+.027,.025,.032,.11,7);for(let t=0;t<8;t++){let n=t=>{let n=S[0]+t*(S[1]-S[0])/8;return[e*N(n),C-.094+.023*t/8,n]};r(l,n(t),n(t+1),.009,0)}if(a(!1),r(Y,[e*j,C+.063,D+.19],[e*(f+.106),C+.14,D+.25],.033,1),i(l,e*(f+.125),C+.155,D+.25,.213,.122,.145,0,.052),i(Sb,e*(f+.125),C+.155,D+.322,.174,.086,.018,3,.009),b&&y&&!g){for(let t of[T+.14,E-.148])i(Y,e*A*.87,s,t,.061,.095,.151);r(Sb,[e*A*.87,s+.035,T+.12],[e*A*.87,s+.035,E-.12],.027)}if(_&&(i(l,e*(f-.065),C+.041,(m+O)/2,.094,.15,m-O,0,.034),i(Y,e*(f-.066),C+.114,(m+O)/2,.097,.032,m-O)),h||e>0){let t=[e*f*.68,w+.059,m],n=[e*f*.68,w+.059,m+.094];r(Cb,t,n,.071,3,16),r(xb,n,[n[0],n[1],n[2]+.006],.055,4,16)}}if(_){i(xb,0,C+.035,(m+O)/2,f*1.82,.028,m-O,4);for(let e=-6;e<=6;e++)i(Y,e*f*.124,C+.054,(m+O)/2,.046,.024,m-O);i(l,0,C+.042,m-.051,f*1.85,.146,.102,0,.022)}if(c===`taxi`){i(Y,0,s+.016,L,.66,.046,.249),i(0xffb62b,0,s+.107,L,.61,.162,.2,7,.035),n(0xffffff,[[[-.212,s+.166,L+.103],[.212,s+.166,L+.103]],[[-.212,s+.046,L+.103],[.212,s+.046,L+.103]]],8,1);for(let e of Tb)for(let t=0;t<24;t++)i(Y,e*f,C-.205-t%2*.064,-.78+.065*t,.016,.065,.065)}if(c===`gt`||b&&!g){let e=c===`gt`?m-.139:E+.065,t=c===`gt`?C+.23:k+.017;for(let n of Tb)i(Y,n*.52,t-.097,e,.049,.203,.085);i(ee,0,t,e,f*1.69,.056,.229,0,.023,-.095)}if(c===`gt`||c===`coupe`)for(let e of Tb)for(let t=0;t<5;t++){let n=p+.354+t*.068;i(Y,e*.444,M(n)+.038,n,.197,.024,.049,1,.011,-.17,e*.16)}let ie=M(p)-.124;u8(e,t,ie,w,p,f),s8(e,t,ie,f*.652,!0,h),s8(e,t,M(m)-.136,f*.661,!1,h),c8(e,t,M(m)-.298);let ae=M(m)-.136;for(let e of Tb){let t=e*f;i(Y,t*.654,w+.167,p-.009,h?.493:.324,y?.15:.114,.053,1,.026,0,0,-e*.096);for(let e=0;e<3;e++)i(Sb,t*.654,w+.138+e*.031,p-.036,.263,.009,.014,3);(y||g)&&i(0xffe4b2,t*.683,w+.165,p-.047,.13,.064,.032,5,.015),i(Y,t*.684,w+.159,m,.345,.061,.062,1,.028),i(0xb51911,t*.684,w+.163,m+.037,.25,.027,.021,6,.01);for(let r of Tb){let i=r*m,a=M(i)-.136;n(r===1?9963794:6515831,[[[t*.79,a+.081,i+r*.022],[t*.79,a-.078,i+r*.022]],[[e*N(i),a+.053,i],[e*N(i),a-.053,i]],[[e*N(i-r*.33),a+.038,i-r*.33],[e*N(i-r*.33),a-.029,i-r*.33]]],r===1?0:3)}if(h){let e=S[1]-x-.14;n(Y,[[[t,w+.077,e],[t,w+.114,e-.414]],[[t,C-.208,e+.063],[t,C-.267,e-.033]]],1)}(g||_||c===`hatch`)&&(i(7542041,t*.801,ae-.124,m+.015,.121,.385,.065,0,.032),i(0xff3822,t*.801,ae-.129,m+.052,.052,.284,.015,6)),y&&i(Y,t*.61,w+.064,m+.019,.25,.123,.119,1,.039)}if((c===`fastback`||c===`gt`||c===`cross`)&&(i(Y,0,ae,m+.019,f*1.31,.101,.041),i(0xff1708,0,ae+.029,m+.043,f*1.38,.026,.019,6)),h){i(Y,0,w+.071,m+.02,1.238,.156,.175,1,.045);for(let e=-3;e<=3;e++)i(3487298,e*.159,w+.024,m+.066,.023,.141,.181)}return v&&(r(xb,[0,C-.062,m+.035],[0,C-.062,m+.296],x,4,32),r(Sb,[0,C-.062,m+.292],[0,C-.062,m+.318],x*.63,3,24),r(Y,[0,C-.062,m+.315],[0,C-.062,m+.331],x*.38,1,20)),i(0xff1111,0,k-.032,E+.052,.381,.028,.018,6),o8(e,t,S,x,h),x}function f8(){return w1(2048,1152,e=>{e.textAlign=`center`,e.textBaseline=`middle`;for(let[t,[n,r,i]]of[[`WF  27-81`,`#efecde`,`#182133`],[`TAXI`,`#fcbe15`,`#121210`],[`32   CENTRAL`,`#0e1415`,`#ffb733`],[`EXPRESS`,`#13161e`,`#e7efff`],[`FANG   //   LOGISTICS`,`#15387a`,`#fefefe`],...xe.map(({index:e,name:t})=>[t.slice(0,2).toUpperCase()+` • `+(1037+e*293),e%4==2?`#f3c53f`:`#efecde`,`#182133`])].entries()){if(e.save(),e.translate(t%4*512,Math.floor(t/4)*128),e.fillStyle=r,e.fillRect(0,0,512,128),e.fillStyle=i,e.font=`900 98px Arial`,e.fillText(n,256,68,458),t>=5){e.fillStyle=`#123772`,e.fillRect(0,0,24,128),e.fillStyle=`#545252`;for(let t of[42,486])e.fillRect(t,12,9,9)}e.restore()}})}function p8(e,t,n,r,i){let a=new ea({map:e,vertexColors:!0,side:2,clearcoat:.94,clearcoatRoughness:.077});return a.onBeforeCompile=e=>{e.uniforms.dynamic={value:n},e.uniforms.lampVoltage={value:i},e.uniforms.localMap={value:t.texture},e.uniforms.localMix=t.weight,e.uniforms.cabin={value:new Si(r.width*.5,r.height,r.length*.5,+!!r.heavy)},e.vertexShader=`
      varying float kind;
      varying vec3 cabinRay;
      varying vec3 panelCurve;
      attribute float surfaceKind;
      attribute vec3 axle;
      uniform vec4 cabin;
      uniform vec4 dynamic;
      vec3 animatePart(vec3 v,float point){
        if(axle.x<.5)return v;
        vec2 center=axle.yz*point;
        bool drum=axle.x>1.5;
        float angle=drum?dynamic.y:-dynamic.x;
        mat2 spin=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
        if(drum){
          vec3 dir=normalize(vec3(0.,.0708,1.));
          vec3 q=v-vec3(0.,center);
          return vec3(0.,center)+q*cos(angle)+cross(dir,q)*sin(angle)+dir*dot(dir,q)*(1.-cos(angle));
        }
        return vec3(v.x,center+spin*(v.yz-center));
      }
    `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      #include <beginnormal_vertex>
      objectNormal=animatePart(objectNormal,0.);
    `).replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      kind=surfaceKind;
      panelCurve=normalMatrix*vec3(position.x*.12,(position.y/cabin.y-.51)*.16,position.z*.044);
      cabinRay=position-(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
      transformed=animatePart(transformed,1.);
    `),e.fragmentShader=`
      varying float kind;
      varying vec3 cabinRay;
      varying vec3 panelCurve;
      float roadFilm=0.;
      uniform vec4 lampVoltage;
      uniform vec4 cabin;
      uniform vec4 dynamic;
      uniform samplerCube localMap;
      uniform float localMix;
    `+e.fragmentShader.replace(`#include <map_fragment>`,`
      if(opacity<.999 && fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)))>opacity)discard;
      bool coated=kind<.5, pane=abs(kind-2.)<.5, alloy=abs(kind-3.)<.5;
      if(kind>7.5)diffuseColor*=texture2D(map,vMapUv);
    `).replace(`#include <roughnessmap_fragment>`,`
      if(coated){
        // Pigment under lacquer absorbs on both passes. Road film collects
        // on the sills and fades out by the door handles.
        vec3 tint=sqrt(max(diffuseColor.rgb,vec3(0.)));
        float chroma=max(tint.r,max(tint.g,tint.b))-min(tint.r,min(tint.g,tint.b));
        diffuseColor.rgb*=mix(vec3(.88),.42+.46*tint,smoothstep(.04,.3,chroma));
        roadFilm=(1.-smoothstep(.3,1.05,panel.y))*(.55+.45*sin(panel.z*2.3+panel.y*5.+1.7*sin(panel.z*5.1)));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.118,.1),.5*clamp(roadFilm,0.,1.));
      }
      float roughnessFactor=coated?.204+.4*clamp(roadFilm,0.,1.):pane?.058:alloy?.25:kind<1.5?.52:.79;
    `).replace(`#include <metalnessmap_fragment>`,`
      float metalnessFactor=coated?${k?`.46`:`.16`}:pane?.67:alloy?.81:.074;
    `).replace(`#include <lights_physical_fragment>`,`
      #include <lights_physical_fragment>
      if(!coated&&!pane)material.clearcoat=.0;
    `).replace(`#include <opaque_fragment>`,`
      if(pane||coated){
        vec3 eye=normalize(vViewPosition);
        // A slight crown on stamped panels keeps a long highlight from
        // snapping across an entire flat door when the car passes.
        vec3 polish=coated?normalize(normal+panelCurve):normal;
        vec3 ray=inverseTransformDirection(reflect(-eye,polish),viewMatrix);
        float edge=pow(1.-min(1.,abs(dot(eye,normal))),3.);
        vec3 env=min(textureLod(localMap,ray,pane?.26:.65).rgb,vec3(4.));
        float reflectance=pane?.37+.52*edge:.125+.68*edge;
        if(coated)reflectance*=1.-.75*clamp(roadFilm,0.,1.);
        outgoingLight=mix(outgoingLight,env*vec3(.88,.94,1.),reflectance*localMix);
        // The road hides most of the sky from the lower flanks.
        if(coated)outgoingLight*=mix(1.,.52,1.-smoothstep(.18,.78,panel.y));
        if(pane){
          float laminate=smoothstep(.04,.35,abs(dot(normal,eye)));
          outgoingLight*=${k?`mix(vec3(.83,.89,.98),vec3(.51,.68,.76),laminate)`:`mix(vec3(.9,.92,.93),vec3(.5,.56,.56),laminate)`};
          // The glass charts cover a single atlas cell. Black ceramic edging,
          // a sun strip and a recessed parcel shelf follow each pane.
          vec2 paneUV=vec2(vMapUv.x*4.,(1.-vMapUv.y)*9.);
          vec2 border=min(paneUV,1.-paneUV);
          float frame=smoothstep(.008,.04,min(border.x*1.82,border.y));
          float skyBand=smoothstep(.72,1.,paneUV.y);
          vec3 rayIn=normalize(cabinRay);
          vec3 seat=panel+rayIn*mix(.46,.84,cabin.w);
          float h=seat.y/cabin.y;
          float dx=abs(abs(seat.x)/cabin.x-.48);
          vec2 pad=vec2(dx,abs(h-.756)*1.66)-vec2(.096,.042);
          float head=length(max(pad,0.))-.052;
          float back=max(dx-.235+.28*max(0.,h-.54),h-.695);
          float posts=max(abs(dx-.067)-.01,h-.748);
          float seatMask=1.-smoothstep(-.012,.014,min(head,min(back,posts)));
          float cab=1.-smoothstep(.22,.68,abs(rayIn.y));
          float inside=smoothstep(.55,.74,h)*(1.-seatMask)*cab;
          float shelf=1.-smoothstep(.04,.23,paneUV.y);
          vec3 interior=vec3(.008,.012,.016)+vec3(.042,.056,.061)*inside;
          interior*=1.-.68*shelf;
          vec3 tinted=outgoingLight*(.51+.32*edge)+interior;
          tinted*=mix(vec3(1.),${k?`vec3(.46,.63,.72)`:`vec3(.5,.54,.55)`},skyBand);
          outgoingLight=mix(vec3(.009,.012,.015)+outgoingLight*.26,tinted,frame);
        }
      }
      if(kind>4.5&&kind<7.5){
        int side=(panel.z>0.?2:0)+(panel.x>0.?1:0);
        outgoingLight+=diffuseColor.rgb*lampVoltage[side]*(kind<5.5?5.:kind<6.5?dynamic.w:1.02);
      }
      outgoingLight*=.22+.78*dynamic.z;
      #include <opaque_fragment>
    `)},a}function m8(e,t,n){let r=new da;for(let[t,n]of Object.entries(e.attributes))r.setAttribute(t,n);return r.setIndex(e.index),r.boundingBox=e.boundingBox,r.boundingSphere=e.boundingSphere,r.userData=e.userData,r.setDrawRange(t,n),r}function h8(e,t){let n=(e,t)=>{let{uv:n}=e.attributes;for(let e=0;e<n.count;e++)n.setXY(e,(t%4+n.getX(e))/4,1-(Math.floor(t/4)+1-n.getY(e))/9);return e},r=new Er;if(e===`City Cab`){let e=new W(n(new ta(.62,.17,.2),1),new Ti({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.55,roughness:.4}));e.position.set(0,1.44,.12),r.add(e)}else if(e===`City 32`){let e=new W(n(new cr(.908,.211),2),new _a({map:t}));e.rotation.y=Math.PI,e.position.set(0,2.593,-5.495),r.add(e)}else if(e===`Freight`){let e=new Ti({map:t,roughness:.42});for(let t of[-1,1]){let i=new W(n(new cr(2.9,.62),4),e);i.rotation.y=t*Math.PI/2,i.position.set(t*1.222,2.05,1.05),r.add(i)}}else return null;return r}function g8(e,t,n,r,i=new Map){let a=f8(),o=t.traffic.map((t,o)=>{let s=i.get(t.name),c=s?m8(s.geo,0,s.geo.userData.near):function(e){let t=a8(e),n=e.heavy?l8(t,e):d8(t,e),r=t.geometry();return r.setAttribute(`skin`,r.attributes.position),r.userData.radius=n,r.userData.treads=t.treads,r}(t.spec),l=new Si,u=rh(c,t.spec,s&&lh[t.name][0]),d=new Si,f=s?Ch(s,r,l,!1,{lenses:u,power:d}):p8(a,r,l,t.spec,d),p={paint:f},m=new W(c,f),h=null,g=null;if(s){let{near:e,glass:n}=s.geo.userData;if(n&&(p.glass=wh(r,l),h=new W(m8(s.geo,e,n),p.glass),m.add(h)),g=h8(t.name,a)){for(let e of g.children)e.userData.launchDraw=!0;m.add(g)}}let{patches:_,spray:v}=yb(c),y=lu(p,n.wearplate,!1,v,u);(!o||s)&&(m.userData.launchDraw=!0),h&&(h.userData.launchDraw=!0),m.name=t.name,m.receiveShadow=!0;let b=bb(t,_),x=new Er;return x.add(m,b),e.add(x),{root:x,car:m,panes:h,extra:g,shadow:b,state:l,finish:y,c:t,lenses:u,power:d,rear:_.at(-1)}}),{track:s,player:c}=t;function l(e,t){e.position.copy(s.point(t.s,t.x)),e.quaternion.copy(s.at(t.s).q).slerp(s.at(t.s+1).q,t.s-Math.floor(t.s)),e.rotateY(-t.yaw)}return{draw:function(e,n){for(let{root:r,car:i,panes:a,extra:u,shadow:d,state:f,finish:p,c:m,power:h}of o){let o=t.gap(c,m),g=Math.abs(o),_=n?o:-o,v=m.alpha*Math.min(1,(215-g)/38,m.dead?m.dead*2:1);if(r.visible=v>0,!r.visible)continue;l(r,m);let y=_<11+m.halfLength?vn(_,c.x-m.x,m.halfWidth,m.halfLength):0;i.material.opacity=v*(1-.855*y),u&&(u.visible=i.material.opacity>.67&&!m.dead),g<14&&v<.999&&(te.value=1),i.castShadow=g<52&&v>.65,i.rotation.z=m.roll,d.material.opacity=v*.94,d.userData.conform(s,r);let b=i.geometry,x=g>(b.drawRange.start?53:61),{near:S,distant:C,glass:w=0}=b.userData;b.setDrawRange(x?S+w:0,x?C:S),a&&(a.visible=!x,a.material.opacity=i.material.opacity),f.set(m.spin/b.userData.radius,m.spin*.041,+!m.dead,m.braking?6.4:1.49),m.hp===m.maxHP&&i.userData.damaged&&p.reset(),i.userData.damaged=m.hp<m.maxHP,ih(h,p.glow,m.dead?0:v);let T=s.at(m.s);p.tick({v:Math.abs(m.v),dead:m.dead},e,T.dirt&&s.id!==3,s.id===2,T,s.id)}},hit:function(e){let{c:n}=e,{root:r,finish:i}=o[n.id-t.cars.length];o[n.id-t.cars.length].car.userData.damaged=!0,l(r,n);let a=e.impact?r.worldToLocal(e.impact.clone()):new V(e.part===`left`?-n.halfWidth:e.part===`right`?n.halfWidth:0,.72,e.part===`front`?-n.halfLength:e.part===`rear`?n.halfLength:0);i.hit(a,e.kind,e.amount)},fleet:o}}function _8(e,t,n=[],r){let i=t*(r?.x??fn[e.kit].width),a=r?.y??fn[e.kit].axle,o=Math.cos(e.yaw),s=Math.sin(e.yaw);return n[0]=e.s-a*o-i*s,n[1]=e.x+i*o-a*s,n}function v8(e,t=4096,n=!1){let r=Math.min(t,e.length*(e.length*2<=t?2:1)),i=r/e.length,a=new Uint8Array(336*r*4),o=new _i(a,336,r);o.name=`circuit-wheel-traces`,o.wrapT=vi,o.magFilter=o.minFilter=Ci,o.needsUpdate=!0;let s=[],c=new Map,l=n&&e.id===2,u=new Tr(1,0),d=[],f=0;function p(e,t,n){let r=c.get(e);r?(r.first=Math.min(t,r.first),r.end=Math.max(n,r.end)):c.set(e,{first:t,end:n})}function m(t){let n=t*Math.PI/4;for(u.set(Math.cos(n),Math.sin(n));f<d.length&&(t-d[f].time>2.5||t<d[f].time);){let{time:n,row:r,first:o,end:s}=d[f++];if(e.at((r+.5)/i).dirt)continue;let c=!1;for(let e=o;e<s;e++){let i=4*(r*336+e),o=a[i+3];if(!o)continue;let s=(2*a[i]-o)*u.x+(2*a[i+1]-o)*u.y;t>=n&&t-n<5&&s>-.26*o||(a[i]=a[i+1]=a[i+3]=0,c=!0)}c&&p(r,o,s)}f>1024&&(d.splice(0,f),f=0)}function h(t,n,o,s,c,f,m){let h=(t%r+r)%r;l&&(o=e.at((h+.5)/i).dirt)&&(c=0);let g=168+n*14-.5,_=m+.058*s,v=Math.max(5,Math.ceil((_+.123)*14)),y=Math.max(0,Math.floor(g-v)),b=Math.min(336,Math.ceil(g+v+1));if(y>=b)return;let x=!1;for(let e=y;e<b;e++){let t=4*(h*336+e),n=(e-g)/14,r=Math.abs(n),i=1-G.smoothstep(r,_*.48,_+.039),l=o?Math.round(i*(165+90*s)):0,d=o?Math.round(230*(1-G.smoothstep(Math.abs(r-_-.038),.005,.085))):0,f=Math.round(255*i*s),p=Math.round(i*c*255);p>=14?(a[t]=Math.round(p*(.5+.5*u.x)),a[t+1]=Math.round(p*(.5+.5*u.y)),a[t+2]=Math.max(a[t+2],f),a[t+3]=p,x=!0):(l>a[t]||d>a[t+1]||f>a[t+2])&&(l>a[t]&&(a[t+3]=Math.round(127.5+Math.max(-1,Math.min(1,n/.22))*127.5)),a[t]=Math.max(a[t],l),a[t+1]=Math.max(a[t+1],d),a[t+2]=Math.max(a[t+2],f),x=!0)}x&&(c&&d.push({time:f,row:h,first:y,end:b}),p(h,y,b))}return{map:o,update:function(t,n){c.clear();let r=t.t??0;l&&m(r);let a=t.cars.length,u=a+(n?.length??0);for(let o=0;o<u;o++){let c=o>=a,u=c?t.traffic[o-a]:t.cars[o],d=c?n[o-a]?.rear:null;if(c&&(!d||u.alpha<.65||Math.abs(t.gap(t.player,u))>90)){s[2*u.id]=s[2*u.id+1]=null;continue}let f=e.at(u.s),p=Math.max(G.smoothstep(u.scrub??0,.11,.82),u.braking?.21:0),m=f.dirt||e.id===3,g=l&&!m?G.smoothstep(Math.abs(u.v),3,35):0,_=!(u.flight||u.dead||u.ghost||f.gap)&&Math.abs(u.v)>1;for(let t=-1;t<=1;t+=2){let n=u.id*2+ +(t===1);if(!_){s[n]=null;continue}let a=s[n];if(!a){s[n]=_8(u,t,[],d);continue}let o=a[0],c=a[1],[l,f]=_8(u,t,a,d);if(!m&&!p&&!g)continue;let v=l-o;if(!(v-=Math.round(v/e.length)*e.length)||Math.abs(v)>6||Math.abs(f-c)>2.4)continue;let y=(l-v)*i,b=Math.sign(v);for(let e=Math.floor(y*b+.5);e+.5<=l*i*b;e++){let t=((e+.5)*b-y)/(v*i);h(b===1?e:-1-e,c+t*(f-c),m,p,g,r,d?G.clamp(d.z,.092,.31):.127)}}}if(c.size){for(let[e,{first:t,end:n}]of c)o.addUpdateRange(4*(e*336+t),4*(n-t));o.needsUpdate=!0}},phase:u}}function y8(e,t){if(t.id!==2&&t.id!==3)return null;let n=t.id===3,r=2048,i=new pr;i.setAttribute(`position`,new H([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),i.setIndex([0,1,2,2,1,3]);function a(e){let t=new ci(new Float32Array(r*4),4).setUsage(or);return i.setAttribute(e,t),t}let o=a(`startPoint`),s=a(`ejection`),c={value:0},l=new tr({uniforms:{seconds:c},defines:{POWDER:+!!n},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
   attribute vec4 startPoint,ejection;
   uniform float seconds;
   varying vec2 spot; varying float opacity;varying vec3 colour;
   void main(){
    float age=seconds-startPoint.w;
    float seed=abs(ejection.w);
    float lifetime=mix(.24,.55,seed);
    if(age<0.||age>=lifetime){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    float drag=2.7-1.4*seed;
    float t=(1.-exp(-drag*age))/drag;
    vec3 head=startPoint.xyz+ejection.xyz*t;
    head.y-=(age-t)*9.81/drag;
    vec3 velocity=ejection.xyz*(1.-drag*t);
    velocity.y-=9.81*t;
    vec4 eye=viewMatrix*vec4(head,1.);
    float z=max(1.,-eye.z);
    vec3 v=mat3(viewMatrix)*velocity;
    vec2 ds=v.xy+v.z*eye.xy/z;
    float speed=length(ds);
    vec2 dir=speed<.001?vec2(1.,0.):ds/speed;
    float size=mix(.006,.024,seed);
    #if POWDER
      size*=1.88;
    #endif
    float width=max(size,.0014*z);
    float lengthM=width+min(.087,speed*.0042);
    eye.xy+=position.x*width*vec2(-dir.y,dir.x)+position.y*lengthM*dir;
    gl_Position=projectionMatrix*eye;
    spot=position.xy*2.;
    float fade=smoothstep(1.45,3.6,z)*(1.-smoothstep(22.,54.,z));
    opacity=fade*min(1.,size/width)*(1.-smoothstep(.36,1.,age/lifetime));
    #if POWDER
     colour=vec3(.81,.91,1.)*(.82+.73*seed);
     opacity*=.84;
    #else
     colour=vec3(.59,.76,.93)*(.65+1.32*seed*seed);
     // Fast, nearby drops distribute their light over the shutter path.
     opacity*=.56*sqrt(width/lengthM);
    #endif
    if(ejection.w<0.)colour+=vec3(1.86,.067,.009)*(1.-smoothstep(0.,.18,age));
   }`,fragmentShader:`
   varying vec2 spot;varying float opacity;varying vec3 colour;
   void main(){
     float edge=1.-smoothstep(.02,1.,dot(spot,spot));
     gl_FragColor=vec4(colour,edge*opacity);
     #include <colorspace_fragment>
   }`}),u=new W(i,l);u.userData.skipProbe=!0,u.name=`wheel-spray`,u.visible=!1,u.renderOrder=3,u.frustumCulled=!1,e.add(u);let d=new Float32Array(26),f=[],p=new V,m=0,h=0,g=0,_=0,v=31741;function y(){return(v=Math.imul(v,1664525)+0x3c6ef35f>>>0)/4294967296}return{emit:function(e,i,a,l,u){if(i<=0||a<.07||e.dead||e.flight||Math.abs(e.v)<9)return;let v=t.at(e.s),b=(l?142:e.id?194:585)*(n?.87:1)*a;d[e.id]+=Math.min(.05,i)*b;let x=Math.floor(d[e.id]);if(x){d[e.id]-=x;for(let n of[-1,1]){let[d,g]=_8(e,n,f,l),b=l?n*Math.cos(e.yaw):n,S=e.braking&&(!u||(n<0?u.z:u.w)>.45),C=t.point(d,g,.105);for(let t=0;t<x;t++){let n=.001+y()*.998,u=Math.min(.05,i)*(t+y())/x,d=b*(y()-.32)*(l?2*l.z:.265),f=-e.v*u,g=(.88+y()*3.31)*(.52+.64*a);p.copy(v.f).multiplyScalar(e.v*(.21+.46*y())).addScaledVector(v.u,g).addScaledVector(v.r,b*(.7+3.9*y())+(e.side||0)*.21),o.setXYZW(m,C.x+f*v.f.x+d*v.r.x,C.y+f*v.f.y+d*v.r.y,C.z+f*v.f.z+d*v.r.z,c.value+i-u),s.setXYZW(m,p.x,p.y,p.z,S?-n:n),m=(m+1)%r,h=Math.min(r,h+1),_++}}g=c.value+i+.56}},draw:function(e){if(c.value+=e,u.visible=c.value<g,u.visible||(h=m=_=0),i.instanceCount=h,_){for(let e of[o,s]){let t=Math.min(r,_),n=(m+r-t)%r,i=Math.min(t,r-n);e.addUpdateRange(n*4,i*4),i<t&&e.addUpdateRange(0,(t-i)*4),e.needsUpdate=!0}_=0}},reset(e){d[e]=0}}}var b8=26;function x8(e,t,n,r=!1,i=new V(0,1,0)){let a=r?y8(e,t):null,o=r?g6():null,s=r?Array.from({length:b8*2},()=>new Si(0,0,0,0)):null,c=15839;function l(){return(c=Math.imul(1664525,c)+0x3c6ef35f>>>0)/4294967296}let u=new U,d={value:0},f=new pr,p=new cr(1,1);f.setIndex(p.index),f.setAttribute(`position`,p.attributes.position),f.setAttribute(`uv`,p.attributes.uv);function m(e,t){let n=new ci(new Float32Array(340*t),t).setUsage(or);return f.setAttribute(e,n),n}let h=m(`birth`,4),g=m(`drift`,4),_=m(`props`,4),v=m(`plume`,4),y=[h,g,_,v],b=new tr({uniforms:{vapour:{value:n},seconds:d,keyDir:{value:i},densityField:{value:o},tail:{value:s}},defines:{SCATTER:+!!r,STORM:+(t.id===2)},transparent:!0,depthWrite:!1,vertexShader:`
 attribute vec4 birth,drift;
 attribute vec4 props,plume;
 uniform float seconds;
 uniform vec3 keyDir;
 varying vec3 lighting;
 #if SCATTER
 uniform vec4 tail[${b8*2}];
 #endif
 varying vec2 local;
 varying vec3 tint;
 varying vec4 params;
 varying float fade;
 void main(){
 float age=seconds-birth.w;
 if(age>=drift.w||age<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float t=age/drift.w;
 // Integrate exponential drag and buoyancy directly from birth. No
 // dependence on frame rate, including the first frame after a hitch.
 vec3 point=birth.xyz+drift.xyz*((1.-exp(-1.62*age))/1.62);
 point.y+=.8*t*age;
 vec4 p=modelViewMatrix*vec4(point,1.);
 ${r?`// Parcels leave the contact patch thin and gather behind the car.
 fade=smoothstep(2.8,10.5,-p.z)*smoothstep(0.,.115,t);`:`fade=smoothstep(2.15,5.36,-p.z);`}
 if(fade<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float radius=props.x*(.22+sqrt(t)*1.67);
 #if SCATTER
 float solar=clamp(dot(mat3(viewMatrix)*keyDir,normalize(p.xyz)),0.,1.);
 lighting=vec3(plume.w,STORM==1?.04:pow(solar,7.),0.);
 if(props.w>0.){
   vec4 source=tail[int(props.w)-1];
   vec3 separation=point-source.xyz;
   lighting.z=source.w/(1.+.82*dot(separation,separation));
 }
 // Stretch the eddies along the projected flow, including in a side view.
 vec3 flow=mat3(viewMatrix)*drift.xyz;
 vec2 axis=flow.xy-flow.z*p.xy/min(-.1,p.z);
 float speed=length(axis);
 vec2 unit=axis/max(.01,speed);
 p.xy+=unit*dot(unit,position.xy)*min(radius*.85,speed*age*.52);
 #endif
 p.xy+=position.xy*vec2(radius,radius*.76);
 local=uv*2.-1.;
 params=vec4(radius,props.y*pow(1.-t,1.59),props.z,t);
 tint=plume.rgb;
 gl_Position=projectionMatrix*p;
 }`,fragmentShader:`
 varying vec2 local;
 varying vec3 tint;
 varying vec4 params;
 varying float fade;
 uniform sampler2D vapour;
 varying vec3 lighting;
 #if SCATTER
 uniform highp sampler3D densityField;
 uniform vec3 keyDir;
 #endif
 void main(){
 // Hold the field in the expanding parcel. Feather its whole perimeter,
 // independent of the noise, so a dense eddy cannot reveal a quad edge.
 float r2=dot(local,local);
 if(r2>=1.)discard;
 #if SCATTER
 // Integrate four slices along a chord of the expanding parcel. Anchor
 // the noise axes in the world so a panning camera sees a different face.
 float chord=sqrt(1.-r2);
 vec3 origin=vec3(params.z*.41,-params.w*.103,params.z*.17);
 vec3 stepRay=vec3(0.,0.,.052*chord)*mat3(viewMatrix);
 vec3 q=origin+vec3(local*.104,0.)*mat3(viewMatrix)+stepRay*1.5;
 float depth=0.,lit=0.;
 for(int i=0;i<4;i++){
   float cloud=texture(densityField,q).r;
   float detail=texture(densityField,q*2.77+.052*cloud).r;
   float column=smoothstep(.22,.79,.73*cloud+.27*detail);
   float occluder=texture(densityField,q+.046*keyDir).r;
   float transmission=clamp(.56+1.16*(cloud-occluder),.04,1.);
   lit+=column*transmission;
   depth+=column;
   q-=stepRay;
 }
 float beam=lit/max(.001,depth);
 vec3 ambient=mix(vec3(.28,.315,.38),vec3(.53,.62,.75),lighting.x);
 vec3 key=STORM==1?vec3(.49,.53,.56):vec3(1.04,.86,.63);
 vec3 radiance=tint*(ambient+key*lighting.x*beam*(.91+1.97*lighting.y));
 radiance+=vec3(1.,.052,.013)*lighting.z*(.53+.55*beam);
 float tau=fade*params.y*chord*(1.-smoothstep(.06,1.,r2))*(.053+.48*depth);
 gl_FragColor=vec4(radiance,1.-exp(-tau));
 #else
 vec2 q=local*.43+vec2(params.z,-params.w*.21);
 float flow=texture2D(vapour,q).r;
 float billow=texture2D(vapour,q*2.7+flow*.14).r;
 float n=clamp(1.8*flow+.78*billow-.75,0.,1.);
 float edge=1.-smoothstep(.045,1.,r2);
 float opacity=fade*params.y*edge*edge*(.13+1.31*n);
 // A thin illuminated perimeter and denser shadowed interior.
 gl_FragColor=vec4(tint*(.89-.29*n+.26*billow+.18*local.y),opacity);
 #endif
 #include <colorspace_fragment>
 }`});o&&b.addEventListener(`dispose`,()=>o.dispose());let x=new W(f,b);x.name=`wake`,x.userData.launchDraw=!0,x.frustumCulled=!1,f.instanceCount=0,x.renderOrder=2,e.add(x);let S=new Float32Array(b8),C=0,w=0,T=0;function E(e,t,n,r,i,a,o=0,s=1){w>=340||a<=0||r<=0||(u.set(i),h.setXYZW(C,e.x,e.y,e.z,d.value),g.setXYZW(C,t.x,t.y,t.z,a),v.setXYZW(C,u.r,u.g,u.b,s),_.setXYZW(C,n,r,l()*30,o),T=Math.max(T,d.value+a),C=(C+1)%340,w++)}let D=new V;function O(e){let n=t.groundAt?t.groundAt(e):e;if(n==null||n<610||n>=2440)return 0;let r=n%610;return G.smoothstep(Math.min(r,72-r),0,23)}function k(e,n,i,o,c){let u=t.at(e.s),d=i?.userData.lensAnchors,f=o?.rear;if(s&&f){let{root:t,lenses:n,power:r}=o,i=n[1];for(let n=0;n<2;n++){D.set(n?i.x:-i.x,i.y,i.z).applyQuaternion(t.quaternion).add(t.position);let a=(e.braking?2.05:.22)*(n?r.w:r.z);s[2*e.id+n].set(D.x,D.y,D.z,a)}}if(s&&d)for(let t=0;t<2;t++){D.fromBufferAttribute(d,4+8*t).applyQuaternion(i.quaternion).add(i.position);let n=i.userData.finish.glow[2+t],r=e.dead||e.flight?0:e.braking?2.4:.26;s[e.id*2+t].set(D.x,D.y,D.z,r*(1-G.smoothstep(n,9,29)))}let p=u.dirt||e.off||f&&t.id===3,m=t.id===2,h=m?O(e.s):0,g=Math.abs(e.v),_=p?Math.min(1,g/41):m?Math.min(1,g/57)*(1-.59*h):e.scrub||0;if(f&&(_*=o.car.material.opacity*(1-G.smoothstep(c,27,56)),_=Math.min(1,_*(.82+1.84*f.z))),!(e.dead||e.flight||_<.089||g<7||n<=0))for(a&&a.emit(e,n,Math.min(1,_+.22*(e.scrub||0)),f,o?.power),S[e.id]+=Math.min(n,.075)*(f||e.id?16:52)*Math.sqrt(_);S[e.id]>=1;){S[e.id]--;for(let n of[-1,1]){let[i,o]=_8(e,n,[],f);E(t.point(i,o,.119),u.f.clone().multiplyScalar(e.v*(e.id?.21:.51)).addScaledVector(u.r,n*(f?Math.cos(e.yaw):1)*(1.42+l()*2)+e.side*.34).addScaledVector(u.u,.86+l()*1.6),(m?r?1.98:1.28:p?2.03:1.47)+l()*.81,_*(m?e.id?a?.23:.175:r?.14:.085:p?t.id===3?a?.225:.29:e.id?.29:.19:.39),p?[0xba875e,9926494,9081237,0xe1f5ff,8877656,0xead2a0][t.id]:m?0xadc2d4:0xd2d7e1,m?.45:e.id?.94:.63,s&&(d||f)?e.id*2+(n<0?1:2):0,u.cave?0:1-h)}}}return{tyres:k,traffic:function(e,t,n){for(let r of e){let{c:e,root:i,rear:o}=r,c=i.visible?i.position.distanceToSquared(t.position):1/0;!o||e.ghost||e.dead||c>3600?(s&&(s[e.id*2].w=s[e.id*2+1].w=0),S[e.id]=0,a?.reset(e.id)):k(e,n,null,r,Math.sqrt(c))}},puff:E,draw:function(e){if(a?.draw(e),d.value+=e,x.visible=d.value<T,!x.visible){C=w=f.instanceCount=0;return}if(!w)return;f.instanceCount=Math.min(340,f.instanceCount+w);let t=(C+340-w)%340,n=Math.min(w,340-t);for(let e of y){let r=e.itemSize;e.clearUpdateRanges(),e.addUpdateRange(t*r,n*r),n<w&&e.addUpdateRange(0,(w-n)*r),e.needsUpdate=!0}w=0}}}var S8=class e extends W{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new U(8355711):new U(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new ur,d=new V,f=new V,p=new V,m=new bi,h=new V(0,0,-1),g=new Si,_=new V,v=new V,y=new Si,b=new bi,x=new la(a,o,{samples:l,type:Ca}),S=new tr({name:c.name===void 0?`unspecified`:c.name,uniforms:oi.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};S8.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function C8(e){let t=new Map,n=-1;for(let r of e.turns)if(!(r.s<140||r.s>e.length-72)){for(let i of[100,50]){let a=r.s-i;if(a<96||a<=n+16||t.has(a))continue;let o=e.at(a);o.works||o.loop||o.deck||o.gap||o.ramp||o.landing||o.cave||Math.abs(o.k)>.0065&&o.k*r.dir<0||t.set(a,{side:-r.dir,distance:i})}n=r.s}return t}var w8=(e,t,n,r)=>[(e+4)/1024,1-(t+r-4)/768,(e+n-4)/1024,1-(t+4)/768],T8=[0,128,256].map(e=>w8(0,e,1024,128)),E8=w8(0,384,640,320),ex={100:w8(640,384,384,192),50:w8(640,576,384,192)};function tx(e,t,n,r){return e(1024,768,e=>{e.textAlign=`center`,e.textBaseline=`middle`;let i=(t,n,r,i,a)=>{e.fillStyle=t,e.fillRect(n,r,i,a)},a=`#fff6e0`,o=`#121820`;for(let[s,c]of[`WRECKFANG`,`OVERDRIVE`,t].entries()){e.save(),e.translate(0,s*128);let t=s===1?o:a;i(s===1?`#ff7029`:s===2?r:o,0,0,1024,128);for(let r of[0,832])for(let a=0;a<5;a++)e.save(),e.translate(r+a*35,0),e.transform(1,0,-.39,1,26,0),i(s===2?n:t,0,0,23,128),e.restore();e.fillStyle=t,e.font=`italic 100px Anton, Impact, sans-serif`,e.fillText(c,512,69,610),e.restore()}i(`#aeb0a6`,0,384,640,384),i(o,10,394,620,300);for(let t=0;t<3;t++){e.fillStyle=`#ffb126`,e.beginPath();for(let[n,r]of[[0,0],[84,0],[192,134],[84,268],[0,268],[108,134]])e.lineTo(24+t*200+n,410+r);e.closePath(),e.fill()}for(let[t,n]of[100,50].entries()){let r=384+t*192;e.save(),e.translate(640,r),i(`#aba99f`,0,0,384,192),i(`#111318`,6,6,372,180),i(a,14,14,356,164);let s=t?`#ff4514`:`#ffb005`;for(let e of[14,328]){i(s,e,14,42,164);for(let n=0;n<=t;n++)i(o,e,79+35*n-t*16,42,28)}e.fillStyle=`#0b1016`,e.font=`150px Anton, Impact, sans-serif`,e.fillText(String(n),192,102,246),e.restore()}})}var nx=[[0xe55620,7350293,0xc6b49c,1.02,.48,9],[0xffb02d,3687507,8094860,-.38,.19,10],[4435654,1523789,9740189,.18,.31,8],[3443139,1848649,0xe2eff9,1.1,.26,9],[0xe1aa3a,1656890,9542271,.45,.6,8],[2209204,0xf4359,0xe9e5d3,1.52,.84,7]];function rx(e,t){let n=e<t/2?e:e-t;return Math.abs(n)<=84&&n%12==0?7+n/12:-1}function ix(e){let t=Math.imul(e^0x9e3779b9,0x7feb352d);return(((t=Math.imul(t^t>>>15,0x846ca68b))^t>>>16)>>>0)/4294967296}var ax=[[76,10,250,440],[275,2,469,435],[488,7,670,441],[689,28,874,440],[890,4,1070,440],[1091,20,1270,440],[1287,3,1489,440],[1508,16,1669,439],[83,467,247,889],[273,436,453,889],[484,470,656,889],[684,461,850,889],[889,477,1062,889],[1103,449,1267,889],[1300,466,1468,889],[1492,443,1681,889]];function ox(e,t){let n=[],r=[],i=[],a=new ma;return{add:function(e,t,o,s){let c=Math.floor(ix(t+21)*16),[l,u,d,f]=ax[c],p=(1.58+.3*ix(t+35))*(c===1||c===9||c===15?1.08:1),m=p*(d-l)/(f-u)*(.93+.13*ix(t-13));n.push(e.x,e.y,e.z,p),i.push((ix(t+36)<.5?-1:1)*(.01+.98*ix(t+39)),s*(1.09-.041*o)*(.83+.47*ix(t-37)),1.23+ix(t-53)*2.1,m),r.push(l/1756,1-f/896,d/1756,1-u/896),a.expandByPoint(e)},finish:function(){if(!n.length||!t)return;let o=new pr;o.setAttribute(`position`,new H([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),o.setIndex([0,1,2,2,1,3]);for(let[e,t]of[[`place`,n],[`chart`,r],[`variation`,i]])o.setAttribute(e,new ci(new Float32Array(t),4));o.instanceCount=n.length/4,a.expandByVector(new V(.61,2.18,.61)),o.boundingBox=a,o.boundingSphere=a.getBoundingSphere(new br);let s=new W(o,t);s.name=`spectators`,s.userData.movingScenery=!0,s.renderOrder=2,e.add(s)}}}function sx(e,t,n,{p:r,quad:i,slab:a,plain:o,pitWall:s,light:c,crowd:l,compact:u}){let[d,f,p,m,h,g]=nx[n],_=3686730,v=8884889,y=8947586,b=[-10,0,-10,1],x=(t,n,i)=>r(e+t,-n,i),S=(t,n,r,i,o,s,c)=>a(e+t,-n,r,i,o,s,c);function C(e,t,n,r,a,s=-6,c=6,l=o,u=b){i(l,x(s,e,t),x(c,e,t),x(c,n,r),x(s,n,r),u,a)}function w(e,t,n,r,a,s,c){let l=x(e,t,n),u=x(e,r,a),d=new V().subVectors(u,l).normalize(),f=new V().subVectors(x(e+.23,t,n),l).normalize(),p=new V().crossVectors(d,f).normalize();for(let e of[p,f]){let t=e.multiplyScalar(s*.5);i(o,l.clone().sub(t),u.clone().sub(t),u.clone().add(t),l.clone().add(t),b,c)}}let T=12.14,E=2.25,D=.884,O=.456,k=T+g*D,A=E+O*(g-1);C(11.56,-2.3,11.56,2.12,y,-6,6,o,[0,0,4,1]),C(11.5,2.11,T,E,v);let j=t%4*.25,M=1-Math.floor(t/4)*.125;C(11.49,.91,11.49,2.08,0xffffff,-5.97,5.97,s,[j+.002,M-.121,j+.248,M-.004]),S(0,11.47,2.07,.12,.098,12,f);for(let e=0;e<g;e++){let r=T+e*D,i=E+e*O;C(r,i,r+D,i,7895671,-6,6,o,[0,0,5,.31]),C(r+D,i,r+D,i+O,4739161),C(r+D*.5,i,r+D*.5,i+O*.5,0x99988c,4.53,5.91),C(r+D*.5,i+O*.5,r+D,i+O*.5,0xaaa99a,4.53,5.91),C(r+D*.5,i+O*.5+.012,r+D*.5+.086,i+O*.5+.012,d,4.53,5.91);let a=(t+e)%6==0?d:f;C(r+D-.23,i+.23,r+D-.06,i+.65,a,-5.63,4.29),C(r+D-.55,i+.23,r+D-.23,i+.23,a,-5.63,4.29);let s=u?12:15;for(let a=0;a<s;a++){let o=n*50027+t*7291+e*181+a*313,c=-5.58+(a+.5)*9.82/s;if(e>g-3&&t%4==2&&Math.abs(c)<1.39||ix(o)<.081+.19*ix(501*t+e*347))continue;let u=x(c+(ix(o+82)-.5)*.08,r+.28+.18*ix(o+3),i+.014);l.add(u,o,e,.87+.21*ix(t+n))}}for(let e of[4.45,5.92]){w(e,T,3.09,k,A+1.34,.063,v);for(let t=0;t<g;t+=3)S(e,T+t*D,E+t*O,.066,.89,.068,v)}for(let e=0;e<6;e++)S(-5.94+e*2,11.74,2.1,.088,1.28,.077,_);for(let e of[2.63,3.36])S(0,11.74,e,.071,.063,12,v);let N=A+3.48,P=10.89,F=N+m,I=k+1.21;C(I,-1.6,I,A+1.27,f),C(I,A+1.27+h*1.84,I,N,_),C(k,A+.454,I,A+.454,y);for(let e of[-5.91,0,5.91]){S(e,I-.25,A+.28,.23,3.25,.19,_);let t=k-.43;if(S(e,t,A+.18,.177,3.57,.192,v),w(e,P,F-.14,I,N-.14,.21,_),w(e,P,F-.26,t,N-1.23,.124,v),w(e,t,N-1.23,I,N-.27,.147,_),!u)for(let n=0;n<6;n++){let r=n/6,i=(n+1)/6;w(e,P+(t-P)*r,(e=>F-.27-(.96+m)*e)(r),P+(t-P)*i,F-.19-m*i*(t-P)/(I-P),.067,v)}}C(P,F,I,N,p),C(P,F-.38,P,F+.034,d),C(10.867,F-.36,10.867,F-.258,f);for(let e=0;e<=4;e++)S(0,P+(I-P)*e/4,F-.15-m*e/4,.115,.137,12,_);for(let e of[-3,3]){let t=F-m*.154-.31;S(e,12.350000000000001,t,.46,.16,3.57,_),C(12.18,t-.019,12.55,t-.019,0xfff3ce,e-1.64,e+1.64,c)}if(!t||t===14){let e=t?5.99:-5.99;for(let t=0;t<g;t++){let n=T+D*t,r=E+O*t;i(o,x(e,n,-2.2),x(e,n+D,-2.2),x(e,n+D,r+.15),x(e,n,r+.15),[0,0,1,2],y)}}}var cx=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@0a6979bc267cf45639b6602891ab59acad6981ca/assets/race-fans-BSXsRH6K.webp`;function lx(e,t,n,r,i,a){let{sin:o,cos:s,PI:c}=Math,l=(r,i,a)=>e.roadside(t+r,n*Math.max(11.86,i),a),u=(i(13)-.5)*3.21,d=(i(64)-.5)*.34,f=2.97+r*(5.91+4.97*i(610)),p=18+5.8*i(444),m=4+Math.floor(2*i(279)),h=p/m;function g(e,t,n,r,i,o=.19){let s=(e.distanceTo(t)+n.distanceTo(r))*.5*o,c=(e.distanceTo(r)+n.distanceTo(t))*.5*o;a(e,t,n,r,[0,0,s,0,s,c,0,c],new U().setScalar(i))}function _(e,t,n){for(let r=0;r<e.length;r++){let i=(r+1)%e.length;g(e[r],e[i],t[i],t[r],n*(e.length===12?[.59,.86,1,.66,.39,.87,1.12,.8,.59,.61,.58,.62][r]:.94))}}function v(e,t,n){let r=e.reduce((e,t)=>e.add(t),new V).multiplyScalar(1/e.length);r.y+=t;for(let t=0;t<e.length;t+=2)g(r,e[t],e[t+1],e[(t+2)%e.length],n)}function y(e,t,n,r,a){let o=4+Math.floor(4*i(r+8)),s=n.clone().sub(e);s.y=0,s.normalize();let c=new V(-s.z,0,s.x);for(let l=0;l<o;l++){let u=(l+.32+.34*i(r+12+l))/o,d=u<.5?e.clone().lerp(t,2*u):t.clone().lerp(n,2*u-1),f=.053+.137*i(r+24+l),p=Math.min(a*.48,.32+f*(3.1+9.7*i(r+33+l))),m=(e,t)=>[s,c,s,c].map((n,r)=>{let i=d.clone().addScaledVector(n,(r>1?-1:1)*t*f);return i.y+=e,i}),h=m(.18,1),v=m(-p,.095);_(h,v,1.23),g(...h.reverse(),.85),g(...v,1.14)}}let b=Array.from({length:m+1},(e,t)=>(t-m*.5+(t&&t<m?(i(217+t)-.5)*.51:0))*h);for(let e=0;e<m;e++){let n=e*137+440,r=(b[e]+b[e+1])*.5,a=(b[e+1]-b[e])*.5,p=4.1+2.3*i(n),h=13.63+2.62*i(n+3)+.81*o(r*.42+t),g=f*(.41+.86*i(n+4))*(1-.024*Math.abs(r)),x=(i(n+43)-.5)*.66,S=.19+.28*i(n+82),C=(i(n+41)-.5)*1.93,w=[[-1,.49],[-.94,.14],[-.76,-.045],[-.52,.021],[-.34,-.09],[-.18,S],[.006,-.084],[.33,.022+.15*i(n+44)],[.69,-.08],[.99,.22],[.84,.97],[-.76,1]],T=i(n+21)**1.5,E=(e,t,s,f)=>w.map(([m,_],v)=>{let y=Math.max(0,e),b=(u+C)*y+x*(_-.5),S=o(6.4*m+1.9*_+n)+.53*o(11*m-n),w=o(y*c)*(.13*S+.12*(i(n+v+76)-.5)),T=r+(m*t+.096*y*S)*a+b+(v===6?.29:v===4?-.14:0)*y,E=+(v===5),D=(i(n+v+Math.floor(193*y))-.5)*y,O=(1-_)*(s+f*(i(n+62+v)-.5)),k=(i(n+v+12)-.5)*.22+.072*S+x*m*.81-(v===5?.28:v===7?.09:0),A=e<0?-8.8:e*g+y*g*k+.57*g*w+d*T+.16*(_-.5);return l(T,h+_*p+O+.36*S*y+.69*D+E*y*.81,A)}),D=.26+.39*i(n+77),O=E(-1,1.12,-1.27,.62),k=E(.14,1.04,-.51,1.1),A=E(D,1.01,-.21+T*1.29,1.19),j=E(D+.049,.99,-.31-T*.58,1.07),M=E(.814+.065*i(n+71),.937,.09,1.41),N=E(.936,.85,-.18,1.12),P=E(1,.52+.23*i(n+71),.93,1.18),F=g*(.071+.199*i(n+61));for(let e of[M,N,P]){let t=e===M?.24:1;e[5].y-=t*F,e[4].y-=t*F*.36,e[6].y+=t*F*.21,e[9].y-=t*g*.102*i(n+74)}if(v(O.slice().reverse(),-.12,.27),_(O,k,.51),_(k,A,.79),_(A,j,.64-.34*T),g>6&&D<.54){let e=E((D+.89)*.5,.97,-.43,1.58);_(j,e,.84),_(e,M,1.1)}else _(j,M,.94+.22*i(n+90));if(_(M,N,1.25),_(N,P,1.49),v(P,.19+.073*g*i(n+2),1.3),e===0||e===m-1){let t=e===0?-1:1,u=(e,u,d)=>Array.from({length:6},(f,p)=>{let m=p*c/3+.18,_=s(m)*a*u;return l(r+t*(a*.94+d)+_,h+.36+o(m)*u*1.97,e<0?-5.3:e*g*(.25+.17*i(n+88))*(1-.38*t*s(m)+.19*o(m*2)))}),d=u(-1,1.61,.67),f=u(.68,1.19,.16),p=u(1,.68,-.19);v(d.slice().reverse(),-.16,.44),_(d,f,.71),_(f,p,1.29),v(p,.16,1.24)}(e===1||e===m-1&&g>6.4)&&y(j[6],j[7],j[8],n+81,g);let I=i(n+32)>.47,L=I?g*(.52+.43*i(n+49)):Math.min(3.1,g*(.19+.17*i(n+27))),ee=(i(n+28)-.5)*1.74,te=I?.24*a:(.49+.52*i(n+72))*a,ne=h-.79-1.06*i(n+46),re=(e,t,u)=>Array.from({length:6},(d,f)=>{let p=f*c/3+.41,m=s(p)*te*t;return l(r+m+u+(I?-.41:.18)*a,ne+o(p)*t*(.62+.76*i(n+22)),e<0?-3.8:L*(e+.32*s(p+.42)*e))}),ie=re(-1,1,0),ae=re(.84,.91,ee*.7),oe=re(1,.46,ee);v(ie.slice().reverse(),-.07,.36),_(ie,ae,.69),_(ae,oe,1.22),v(oe,.13,1.27)}}var ux=[1,129,128,127,-1,-129,-128,-127];function dx({joints:e,colors:t}){if(!e?.size)return;let n=1/0,r=1/0;for(let t of e.keys())n=Math.min(n,t.x),r=Math.min(r,t.z);let i=new Float32Array(16384).fill(-1/0),a=e=>{let t=Math.round(e.x-n)+6,i=Math.round(e.z-r)+6;return t<122&&i<122?t+i*128:-1};for(let t of e.keys()){let e=a(t);e>=0&&i[e]<t.y&&(i[e]=t.y)}for(let[n,r]of e){let e=a(n);if(e<0)continue;let o=0;for(let t of ux){let r=Math.max(0,i[e+t]-n.y-.24,(i[e+2*t]-n.y-.31)*.5,(i[e+3*t]-n.y-.39)*.333,(i[e+5*t]-n.y-.46)*.2);o+=r/(r+1.4)}let s=Math.min(1,Math.max(0,i[e]-n.y-.33)*.35),c=Math.min(.61,o*.094+s*.092);for(let e of r)t[e*3]*=1-c,t[e*3+1]*=1-.87*c,t[e*3+2]*=1-.71*c}}var fx=(e,t,n)=>new V(e,t,n),px=[-1,1],mx=3422268,hx=0xcacbc3,gx=0xffbd52,_x=2180953,vx=9856059,yx=4599072,bx=[706,818,1430];function xx(e,t){let{p:n,r}=e.at(t),i=fx(0,1,0),a=fx(r.x,0,r.z).normalize(),o=a.clone().cross(i),s=new bi().makeBasis(a,i,o).setPosition(n);return{basis:s,point:(e,n,r)=>fx(n,r,t-e).applyMatrix4(s)}}function Sx(){let{bar:e,tube:t,finish:n}=c();return{box:(t,n,r,i,a,o,s,c)=>e(fx(t-i/2,n,r),fx(t+i/2,n,r),o,a,s,c),bar:e,tube:t,build:function(e){let t=n(),r=t.material;t.name=e,t.userData.launchDraw=!0;let i=t.geometry.attributes.color,a=new Uint8Array(i.count);for(let[e,t]of[_x,gx,vx,yx].entries()){let{r:n,g:r,b:o}=new U(t);for(let t=0;t<i.count;t++)Math.abs(i.getX(t)-n)+Math.abs(i.getY(t)-r)+Math.abs(i.getZ(t)-o)<1e-5&&(a[t]=Math.min(e+1,3))}return t.geometry.setAttribute(`surfaceType`,new gi(a,1)),r.normalScale.set(.33,.33),r.onBeforeCompile=e=>{e.vertexShader=`attribute float surfaceType; varying float surfaceId;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
surfaceId=surfaceType;`),e.fragmentShader=`varying float surfaceId;
`+e.fragmentShader.replace(`#include <map_fragment>`,``).replace(`#include <color_fragment>`,`
 #include <color_fragment>
 bool pane=surfaceId>.5 && surfaceId<1.5;
 bool lamp=surfaceId>1.5 && surfaceId<2.5;
 bool timber=surfaceId>2.5;
 vec2 uv=timber?vMapUv*vec2(8.,.55):vMapUv;
 float patina=texture2D(map,uv).g;
 if(!pane && !lamp) diffuseColor.rgb*=clamp(.64+1.4*patina,.58,1.28);
 `).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=pane?.105:(timber?.84:.45+.23*patina);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=timber?0.:(pane?.58:.24);`).replace(`#include <normal_fragment_maps>`,`if(!pane && !lamp){
#include <normal_fragment_maps>
}`).replace(`#include <emissivemap_fragment>`,`if(lamp)totalEmissiveRadiance=vec3(3.8,1.75,.38);`)},t}}}function Cx(e,t,n,r,i){let a=new vr(t.geometry,t.material,n);a.name=t.name,a.userData.launchDraw=!0,a.receiveShadow=!0,a.instanceMatrix.setUsage(or),a.userData.movingScenery=!0,a.boundingSphere=new br(fx(0,14,0),r),e.add(a);let o=new bi,s=t=>{if(e.visible){for(let e=0;e<n;e++)i(o,t,e),a.setMatrixAt(e,o);a.instanceMatrix.needsUpdate=!0}};return s(0),{fleet:a,update:s}}function wx(e,t){let{box:n,tube:r,build:i}=Sx();n(0,12.02,0,12.1,.36,2.9,mx),n(0,11.92,0,12.7,.23,.5,mx),n(0,13.94,0,11.85,3.46,2.88,0xe8e6dc,`column`);for(let e of px){for(let t=-12;t<=12;t++)n(.45*t,13.92,e*1.47,.115,3.22,.12,0xbebcb1);for(let t of[12.31,15.54])n(0,t,e*1.44,11.89,.18,.22,0xfff9e8);n(-3.82,14.55,e*1.55,2.72,.62,.09,hx);for(let t of[4.4,4.68,5.35])n(t,14.18,e*1.55,.16,1.8,.08,hx);n(e*5.84,13.91,0,.22,3.51,3.02,0xb6b3aa),n(e*4.5,11.63,0,2.6,.4,2.18,mx);for(let t of[3.8,5.2])for(let n of px)r([fx(e*t,11.43,n*.67),fx(e*t,11.43,n*1.02)],.46,2368291,8)}let{fleet:a,update:o}=Cx(e,i(`container-wagons`),6,46,(e,n,r)=>{let i=G.euclideanModulo(r*12.7+n*(t===1?-11:9.75),76.2);e.makeTranslation(i-38.1,0,0)});for(let[e,t]of[0xb94023,2189178,0xe0a133,9454897,3495018,0xbaa07e].entries())a.setColorAt(e,new U(t));return o}function Tx(e,t){let{bar:n,box:r,tube:i,build:a}=Sx(),o=e=>15.2+t*e+.004*e*e;for(let e of px){let t=23*e,a=o(t);r(t,a-24,0,1.08,46,1.23,5857640,`column`),r(t,a-26,0,2.13,33,2.3,7962499,`column`),r(t,a-9.49,0,2.42,.36,2.45,hx);for(let e=2;e<10;e+=2)r(t,a-e,0,1.19,.16,1.38,mx);r(t,a-.84,0,1.4,.48,6.6,mx),r(t,a-.54,0,1.51,.15,6.7,hx),r(t,a-.08,0,.3,.78,.3,gx);for(let e of px){n(fx(t,a-4,0),fx(t,a-.91,e*2.84),.24,.28,mx),r(t,a-.36,e*2.3,3.4,.28,.42,mx);for(let n=-2;n<=2;n++)i([fx(t+.65*n,a-.16,e*2.3-.19),fx(t+.65*n,a-.16,e*2.3+.19)],.19,6776164,8)}let s=e*39,c=o(s);r(s,c-5.94,0,9.62,.85,9.51,mx),r(s,c-5.51,0,9.76,.17,9.63,hx);for(let t of px){let i=s+t*2.98;r(i,c-28,0,1.54,44,7.38,8619655,`column`);for(let e=0;e<4;e++){let a=c-6.1-e*5.23;n(fx(i,a,0),fx(s-t*2.98,a-5.23,0),.55,.48,mx),r(i,a-4.98,0,1.78,.48,7.69,5332582)}r(s-e*4.32,c-2.21,t*2.3,.16,5.44,3.52,1581353),r(s-e*4.44,c-.48,t*3.98,.39,1.06,.29,gx)}r(s,c-2.55,0,8.6,6.1,8.8,9057320,`column`),r(s,c+.64,0,9.42,.58,9.35,0xedf7ff,`column`);for(let e of px){r(s,c-2.1,e*4.45,7.91,1.96,.2,_x);for(let t=-3;t<=3;t++)r(s+t*1.25,c-2.1,e*4.59,.09,2.12,.12,hx);r(s,c-3.17,e*4.52,8.54,.25,.41,hx),r(s,c-4.74,e*4.94,9.15,.19,1.33,mx),r(s,c-3.78,e*5.51,9.12,.082,.083,mx);for(let t=-4;t<=4;t++)r(s+t*1.11,c-4.22,e*5.51,.068,.99,.068,mx)}i(Array.from({length:41},(t,n)=>fx(n*2-40,o(n*2-40),e*2.3)),.08,mx)}e.add(a(`cableway`));let s=Sx(),c=0xe32e14;s.box(0,-1,0,.17,2,.24,mx),s.box(0,-.05,0,1.31,.32,.36,mx),s.box(0,-3.03,0,3.06,2.64,2.25,_x,`column`),s.box(0,-3.99,0,3.28,1.09,2.46,c,`column`),s.box(0,-3.51,0,3.32,.13,2.48,hx),s.box(0,-1.81,0,3.3,.37,2.49,c,`column`),s.box(0,-1.59,0,3.12,.14,2.32,hx);for(let e of px){for(let t of[-1.47,-.54,.54,1.47])s.box(t,-2.7,e*1.12,.09,1.62,.1,mx);s.box(0,-3.03,e*1.16,.068,2.05,.08,mx),s.box(0,-4.55,e*.86,2.85,.12,.21,mx)}return Cx(e,s.build(`gondolas`),4,43,(e,n,r)=>{let i=r%2?1:-1,a=i*((n*4.6+Math.floor(r/2)*39+(t>0?29:15))%78-39);e.makeTranslation(a,o(a),i*2.3)}).update}function Ex(e,t){let{box:n,bar:r,build:i}=Sx(),a=(e,n,r)=>fx(t+e*(3.43-.088*n),n,r*(3.43-.088*n));for(let e of px){for(let t of px){r(a(e,-12,t),a(e,14,t),.48,.48,yx);for(let n=-2;n<14;n+=4)r(a(e,n,t),a(e,n+4,-t),.18,.22,vx),r(a(e,n,t),a(-e,n+4,t),.18,.22,vx),r(a(e,n,t),a(-e,n,t),.26,.32,yx)}for(let r of[14.64,15.18])n(t,r,e*3.72,7.55,.12,.12,vx),n(t+e*3.72,r,0,.12,.12,7.55,vx);for(let r=-3;r<=3;r++){let i=r*1.21;n(t+i,14.62,e*3.72,.1,1.17,.1,yx),n(t+e*3.72,14.62,i,.1,1.17,.1,yx)}for(let r=-2;r<=2;r++)n(t+r*1.22,16.19,e*2.42,.13,2.19,.13,vx),n(t+e*2.42,16.19,r*1.22,.13,2.19,.13,vx);r(fx(t,18.75,0),fx(t+e*3.63,17.29,0),7.22,.29,3751225)}for(let e=0;e<4;e++){let i=e%2?1:-1;for(let r=0;r<16;r++)n(t+i*(r*.23-1.72),e*4+r*.25-1.88,i*.72,.31,.13,1.36,vx);r(fx(t-i*1.95,e*4-2.24,i*.72),fx(t+i*1.95,e*4+1.81,i*.72),.22,.25,yx),n(t+i*1.96,e*4+1.97,0,.6,.18,3,yx)}n(t,14,0,7.75,.4,7.75,vx),n(t,14.73,0,5.07,1.14,5.07,yx),n(t,16.22,0,4.81,1.95,4.81,_x),n(t,17.26,0,5.61,.32,5.61,vx),n(t,20.26,0,.14,4.81,.14,mx),n(t,22.71,0,.28,.41,.28,gx);for(let e of[21.15,21.94])n(t,e,0,1.65,.09,.1,mx);e.add(i(`fire-lookout`))}function e5(e,t){let{bar:n,tube:r,box:i,build:a}=Sx(),o=(e,n,r)=>fx(t+n*Math.cos(r),e,n*Math.sin(r)),s=(e,n,i,a)=>r([fx(t,e,0),fx(t,e+n,0)],i,a,24);s(-14,16,8.6,7827042),s(1.61,.41,8.92,0xbab3a1),i(t,1.95,0,12.2,.21,12.2,0xc5c0af),s(2,1.31,4.52,5721671);for(let e=0;e<6;e++){let t=3.25+e*3.62;s(t,3.64,4.1-e*.35,e%2?0xbe3624:0xfff9dc),s(t-.09,.19,4.17-e*.35,0xd6c5ae);for(let r=0;r<4;r++){let i=(r+e*.5)*Math.PI/2;n(o(t+1.04,4.08-e*.35,i),o(t+2.6,4.08-e*.35,i),.54,.54,mx)}}s(24.96,.68,3.7,mx),s(25.61,.44,2.09,0x9c2418),s(26,2.61,1.53,gx),s(28.52,.27,2.31,mx);for(let e=0;e<16;e++){let r=e*Math.PI/8;n(o(25.6,3.49,r),o(26.88,3.49,r),.1,.1,hx),n(o(25.71,1.84,r),o(28.59,1.84,r),.14,.14,mx),n(o(28.75,2.16,r),fx(t,30.54,0),.88,.21,9515810),n(o(2,8.31,r),o(2.79,8.31,r),.35,.35,mx)}for(let e of[26.18,26.86])r(Array.from({length:33},(t,n)=>o(e,3.49,n*Math.PI/16)),.068,hx,6);s(30,1.93,.14,mx),i(t,31.92,0,.28,.29,.28,gx),e.add(a(`harbour-light`))}function t5(e,t,n){let r=[],i=(i,a)=>{let o=new Er;o.name=`track-landmark`,o.matrixAutoUpdate=!1,o.matrix.copy(xx(t,i).basis),o.matrixWorldNeedsUpdate=!0;let s=a(o);s&&r.push(s),n.push({first:i,group:o}),e.add(o)},a=t.id;return a<3&&i(bx[a],e=>wx(e,a)),a===3&&(i(1108,e=>Tx(e,.112)),i(1633,e=>Tx(e,-.148))),a===4&&(i(818,e=>Ex(e,-16)),i(1944,e=>Ex(e,17))),a===5&&i(932,e=>e5(e,-34)),e=>{for(let t of r)t(e)}}var{sin:n5,cos:r5,min:i5,max:a5,abs:o5}=Math,s5=e=>o5(n5(e*131.38+49.64)*26841.5)%1,c5=[-10,0,-10,1],l5=5068122,u5=9804178,d5=0xa44822;function f5(e,t){let{id:n,length:r}=e,i=[new Float32Array(r+1),new Float32Array(r+1)],a=new Map;for(let o=132;o<r-170;o+=80){let r=o+n*313,s=n===5||s5(r)>.5?1:-1,c=36+4*Math.floor(s5(r+1)*8),l=o+c;if(t.some(([e,t])=>l>=e-4&&o<=t+4))continue;let u=!0;for(let t=o-3;t<=l+3;t++){let n=e.at(t);if(n.k*s>.016||n.cave||n.gap||n.ramp||n.landing||n.deck||n.works||n.loop){u=!1;break}}if(!u)continue;let d=[5.1,2.5,3.4,3.9,4.8,3.2][n]*(.69+.65*s5(r+3)),f=i[+(s>0)];for(let e=o;e<=l;e++){let t=G.smoothstep(i5(e-o,l-e),0,12);f[e]=d*t*(1+.16*n5(e*.219)+.073*r5(e*.568)+.06*s5(e))}(n===1||s5(r+73)>.31)&&a.set(o,{side:s,width:c,height:d})}return{profiles:i,cuts:a}}var p5=[0,.024,.35,.95,1.32,.69,0],m5=[0,.58,1,.91,1.25,.74,0],h5=[0,.29,.98,1.02,.88,1.36,1.11,.69,0];function g5(e,t,n,r){let i=t[n];return i?i*(e===3?p5:e===5?m5:h5)[r]*(1+.096*n5(.47*n+2.8*r)+.061*r5(.17*n-r)):0}function _5(e,t,{p:n,quad:r,slab:i,plain:a,light:o,meshWire:s}){function c(e,t,n,i,o,s,c,l){let u=s*.5/Math.hypot(i-t,o-n),d=(n-o)*u,f=(i-t)*u,p=[[t+d,n+f],[i+d,o+f],[i-d,o-f],[t-d,n-f]],m=p.map(([t,n])=>e(t,n,-c/2)),h=p.map(([t,n])=>e(t,n,c/2));r(a,...m,c5,l),r(a,...h,c5,l);for(let e of[0,2])r(a,m[e],m[e+1],h[e+1],h[e],c5,e?l5:u5)}function l(e){for(let t of[-1,1]){let a=(r,i,a)=>n(e+a,r*t,i),s=(e,t,n,r,i,o,s)=>c(a,e,t,n,r,i,o,s);i(e,t*9.46,-1.34,1.59,2.96,1.47,l5),i(e,t*9.46,1.5,1.72,.18,1.62,d5),s(9.33,1.65,9.33,6.49,.64,.82,d5),s(9.33,6.3,5.63,9.45,.7,.82,d5),s(5.83,9.38,0,9.38,.58,.82,l5),s(9.72,2.2,10.54,7.11,.29,.55,u5),s(10.6,7,6.03,10.87,.33,.55,u5),s(6.21,10.8,0,10.8,.32,.55,u5);for(let e=0;e<4;e++)s(e*1.5,e%2?10.78:9.4,(e+1)*1.5,e%2?9.4:10.78,.17,.33,d5);s(9.34,6.36,8.51,8.75,.27,.46,l5),s(8.51,8.75,6.69,8.65,.27,.46,l5),s(8.93,4.31,5.01,9.17,.23,.42,l5),i(e,t*4.18,8.71,2.61,.46,1.01,2632493),r(o,a(3.04,8.7,-.48),a(5.31,8.7,-.48),a(5.31,8.7,.47),a(3.04,8.7,.47),void 0,0xffce87),r(o,a(9.11,3,-.415),a(9.57,3,-.415),a(9.57,3.21,-.415),a(9.11,3.21,-.415),void 0,0xff4622)}}function u(e,{width:t,side:o,height:l}){let u=d===3?0xf6faff:0xbeb9a8,f=[0xa2846c,9671051,7961452,8688022,8618354,0xafa99b][d],p=d===3?10.31:10.68;for(let m=8;m<t-8;m+=4){let h=e+m,g=h+4,_=.72+l*.54*i5(1,(m-4)/10,(t-m-8)/10),v=(e,t,r=0)=>n(e,o*(p+.16*t+r),t),y=(e,t,n,i,o,s,c=a)=>r(c,v(e,n,o),v(t,n,o),v(t,i,o),v(e,i,o),[1e4+e,3+n,1e4+t,3+i],s);if(y(h,g,-1,_,0,f),d!==1&&_>1.29){let n=(e,t,n)=>v(h+2.13+t*r5(e*Math.PI/4),.86+t*n5(e*Math.PI/4),n);for(let e=0;e<8;e++)r(a,n(e,.122,-.02),n(e+1,.122,-.02),n(e+1,.087,-.083),n(e,.087,-.083),c5,7950905),r(a,n(e,.087,-.083),n(e+1,.087,-.083),n(e+1,.081,-.021),n(e,.081,-.021),c5,2696737);if(y(h+2.045,h+2.215,.775,.945,-.017,1447704),s&&l>2.85&&m>=16&&m+18<=t){let n=(e,t,n=0)=>v(e,_+.06+t,.13-.314*t+n),a=1.36+.24*s5(e);r(s,n(h,0),n(g,0),n(g,a),n(h,a),[0,0,3.4,1.21]),c(n,h,0,h,a+.085,.099,.107,l5),m+22>t&&c(n,g,0,g,a+.085,.099,.107,l5),c(n,h,a,g,a,.049,.059,u5),c(n,h,.49,h+.57,0,.069,.058,d5),i(h,o*(p+.16*_+.12),_,.29,.143,.277,l5)}}y(h,g,.12,.46,-.014,4999744),y(h,g,_-.12,_+.06,-.06,u),r(a,v(h,_+.06,-.06),v(g,_+.06,-.06),v(g,_+.06,1),v(h,_+.06,1),void 0,u);for(let e of[h,g])r(a,v(e,-.47),v(e,_+.06,-.06),v(e,_+.06,1),v(e,-.47,1),void 0,f);if(y(h,h+.073,.12,_,-.03,3683894),c((e,t,n)=>v(e,t,n-.12),h+.15,.07,h+.15,_,.26,.24,d===1?d5:l5),d===1)for(let e=0;e<2;e++){let t=.87+.52*e;for(let n=0;n<6;n++){let i=e=>v(e,t+.204*r5(n*Math.PI/3),-.41+.204*n5(n*Math.PI/3)),o=e=>v(e,t+.204*r5((n+1)*Math.PI/3),-.41+.204*n5((n+1)*Math.PI/3));r(a,i(h),i(g),o(g),o(h),c5,e?0xb45a2a:9146504)}}else for(let e of[h+1.14,g-.89]){let t=.67*_,n=.08+s5(e)*.24;r(a,v(e-n,.46,-.019),v(e+.1,.46,-.019),v(e+.19,t,-.019),v(e-n*.63,t,-.019),void 0,6511436),i(e,o*(p+.16*t-.074),t-.18,.21,.36,.39,l5),i(e,o*(p+.16*t-.216),t-.066,.134,.132,.132,9994341)}}}let{id:d,stunt:f}=e;return(e,a)=>{let s=t.cuts.get(e);if(s&&u(e,s),!f)return;let d=e-f.start;if(a.deck){if(d>=0&&d<=f.span&&d%36==0&&l(e),d%12==0&&d+12<=f.span+64)for(let t of[-1,1]){let r=(r,i,a)=>n(e+r,t*(9.48+a),i);c(r,0,1.08,6,2.64,.16,.17,u5),c(r,6,2.64,12,1.08,.16,.17,u5);for(let e=0;e<12;e+=4)c(r,e,2.64,e+4,2.64,.18,.21,l5);i(e+6,t*9.48,.9,.31,1.91,.36,d5),i(e,t*9.48,.9,.23,1.81,.28,l5)}}else if(a.ramp&&d%6==0)for(let t of[-1,1]){i(e,t*9.72,-1,.59,3.42,.64,l5),i(e,t*9.72,1.65,.65,.58,.72,d5);let a=(r,i)=>n(e-.37,t*r,i);r(o,a(9.48,1.78),a(9.96,1.78),a(9.96,2.1),a(9.48,2.1),void 0,0xff8f28)}if(f.gap&&(d===f.gap||d===-1)){let t=e+(d>0?.57:-.57);i(t,0,-2.18,21.4,2.14,1.14,l5);for(let e of[-2.23,-.48])i(t,0,e,21.55,.24,1.55,d5);for(let e=-10;e<=10;e+=2)i(t,e,-2,.16,1.6,1.36,u5);for(let e of[-1,1])i(t,e*7,-26,2.13,24,2.2,9473666,[0,0,1,1]),i(t,e*7,-3,3.41,.91,2.6,0xb4ac96,[0,0,1,1]),c((r,i,a)=>n(t+a,e*r,i),7,-7,2,-2,.59,.85,l5)}}}var{sin:v5,cos:y5}=Math,b5=Array.from({length:9},(e,t)=>t/8),x5=Array.from({length:7},(e,t)=>t/6),S5=[0,.045,.086,.17,.36,.62,1];function C5(e,t,n,r){let i=e=>t*(100+24*e/r);return[i(n),e,i(n+1),e+1]}function w5(e,t,n,r,i,a,o){let s=Math.min(1,Math.max(0,(o-9.29)/a)),c=1;for(;i[c]<s;)c++;let l=(s-i[c-1])/(i[c]-i[c-1]);return(r(t,c-1).y*(1-l)+r(t,c).y*l-e.roadside(t,n*o).y)/e.at(t).u.y}function T5(e){let t=[[],[]],n=[-1,-1];return(r,i)=>{if(!Number.isInteger(r)||!Number.isInteger(i))return e(r,i);let a=r&1;return n[a]!==r&&(n[a]=r,t[a].length=0),t[a][i]??=e(r,i)}}function E5(e,t,n,r){let i=e.id,a=(t,n,r)=>e.roadside(t,n,r),o=e=>(i===3?26:18)+5*v5(e*.033)+3*y5(e*.071),s=e=>1.34*v5(e*.048)+.86*v5(e*.149)+.59+(i===2?1.55:i===4?2.65+1.65*v5(e*.037):0),c=i===3||i===5,l=i===3?S5:i===5?x5:b5,u=T5(c?(e,s)=>{let c=l[s],u=a(e,t*(9.29+c*o(e)),-.09),d=i===5?-3:-8,f=u.y;if(u.y=G.lerp(f,d-1.3,c*c)+v5(c*Math.PI)*(.65*v5(e*.12)+.19*v5(e*.82+s*1.3)),i===3&&s>0&&s<5){let n=.92+.42*v5(e*.117+t)+.26*y5(.032*e)+.17*r(e*t);u.y+=n*[0,.76,1,.52,.12][s]}return u.y+=g5(i,n,e,s),u}:(e,r)=>{let o=r/8;return a(e,t*(9.29+14.71*o),-.046+o*s(e)+g5(i,n,e,r)+v5(o*Math.PI)*(.88*v5(e*.083+o*8)+.25*v5(e*.74+r*1.48)))});return{bank:u,h:s,ground:(n,r)=>w5(e,n,t,u,l,c?o(n):14.71,r)}}var{sin:e7,cos:t7,PI:n7,abs:r7}=Math,i7=e=>r7(e7(e*39.41+2.29)*19882.422)%1;function a7(e,t){if(e===1)return null;let n=R.vault||R.rocks_ground_05,r=new Ti({...n,vertexColors:!0,side:2,roughness:.86,normalScale:new Tr().setScalar(e===3?.48:1.64)}),i=e===3?R.firn:null;return r.defines={...r.defines,REGION:e,FIRN_MAP:Number(!!i)},r.onBeforeCompile=n=>{i&&(n.uniforms.firnMap={value:i}),n.uniforms.fractureMap={value:t},n.vertexShader=`varying vec3 shelf;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
shelf=position;`),n.fragmentShader=`uniform sampler2D fractureMap,firnMap;varying vec3 shelf;
`+n.fragmentShader.replace(`#include <map_fragment>`,`
     // Crossfade two differently scaled charts over broad erosion patches.
     // Keep a common weight for the pigment and the relief.
     float field=texture2D(map,shelf.xz*.058+shelf.y*.022).g;
     float blend=smoothstep(.07,.33,field);
     vec2 altUV=vMapUv*vec2(-.68,1.24)+vec2(.381,.647);
     vec3 face=mix(texture2D(map,vMapUv).rgb,texture2D(map,altUV).rgb,blend);
     vec2 root=shelf.xz*.026;
     vec2 grainUV=vec2(root.x-.7*root.y,shelf.y*.075);
     float chip=texture2D(map,vMapUv*3.71+root).g;
     float weather=texture2D(map,grainUV+face.rg*.064).g;
     float bed=shelf.y+.48*sin(dot(root,vec2(2.16,3.25)))+.47*weather+.32*face.g;
     float deposit=texture2D(map,vec2(root.x+root.y,bed*.29)).r;
     vec3 rockN=inverseTransformDirection(normalize(vNormal),viewMatrix);
     float up=abs(rockN.y);
     float film=0.;
     // Strata cross chart boundaries. Filter the narrow bedding planes
     // before differentiating the same field for displacement shading.
     float layer=bed*.42+dot(root,vec2(.54,-.84))+.17*deposit;
     #if REGION == 3
       layer+=dot(root,vec2(4.6,3.1))+.46*field;
     #endif
     float aa=1.-smoothstep(.055,.27,fwidth(layer));
     float edge=abs(fract(layer)-.5);
     float parting=(1.-smoothstep(.008,.065,edge))*aa*(1.-up);
     float lip=(1.-smoothstep(.025,.13,abs(edge-.113)))*aa;
     float inclusion=smoothstep(.29,.76,.48+.32*sin(layer*1.52)+.71*(field-.23)+.25*weather);
     float stain=smoothstep(.14,.37,weather+field*.41+.31*chip);
     float strata=.051*inclusion+.036*lip-.083*parting;
     #if REGION == 0
       float oxide=smoothstep(.08,.48,deposit+.37*chip);
       vec3 beds=mix(vec3(.48,.28,.22),vec3(1.35,1.17,.92),oxide);
       diffuseColor.rgb*=face*beds*(.59+weather*2.24+chip*.96);
       vec3 pigment=mix(vec3(.59,.46,.44),vec3(1.39,1.49,1.51),inclusion);
       pigment=mix(pigment,vec3(1.68,1.91,2.17),lip*stain*.67);
       diffuseColor.rgb*=pigment*mix(vec3(.68,.63,.59),vec3(1.12),stain);
       // Desert varnish collects in wet vertical grooves. Bleached
       // sandstone interrupts it along the softer sedimentary beds.
       float runoff=texture2D(map,vec2(root.x*7.-root.y*8.+face.r*.086,shelf.y*.026)).g;
       float varnish=smoothstep(.174,.437,runoff+.37*field+.16*deposit)*(1.-up);
       float ash=smoothstep(.59,.86,.42+.34*sin(layer*1.18)+.26*deposit+.24*weather);
       diffuseColor.rgb*=mix(vec3(1.19,1.04,.93),vec3(.23,.25,.34),varnish);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.59,.318,.173)*(.35+2.07*face.g),ash*(.81-.52*varnish));
       strata+=.045*ash-.058*varnish;
     #elif FIRN_MAP
       // A world-space stress field crosses chart and mesh boundaries.
       // The brittle surface and the deeper layer have different optical
       // paths. Only the latter shifts with the viewing angle.
       float upward=gl_FrontFacing?rockN.y:-rockN.y;
       vec3 axis=rockN*rockN;
       float axisW=smoothstep(.18,.82,axis.x/max(.001,axis.x+axis.z));
       vec3 vs=normalize(cameraPosition-shelf);
       vec3 flow=shelf*vec3(.073,.051,.073);
       float compress=.022*sin(dot(shelf.xz,vec2(.24,-.157))+.52*shelf.y);
       flow.y+=.031*field+compress;
       flow.xz+=.009*vec2(face.g,weather)+.016*sin(.49*shelf.y+shelf.xz*.32);
       vec3 wall=mix(texture2D(firnMap,flow.xy).rgb,texture2D(firnMap,flow.zy).rgb,axisW);
       vec2 below=vec2(.61*shelf.x+.72*shelf.z,shelf.y+.17*shelf.z)*vec2(.118,.091);
       vec3 travel=refract(-vs,gl_FrontFacing?rockN:-rockN,.763);
       below+=(travel.xy+.63*travel.zy)*.026+vec2(.057*field,compress);
       vec3 old=texture2D(firnMap,below).rgb;
       float lee=smoothstep(.08,.42,weather+.38*field);
       float wind=texture2D(map,shelf.xz*.139+flow.y+.079*face.rg).g;
       float ledge=upward+.37*(wind-.18)+.32*(field-.17)+.22*(face.r-.21);
       float cornice=smoothstep(.12,.5,ledge+.14*wall.b-.13*wall.r);
       float hoar=smoothstep(.23,.67,field*.76+wind*.46+chip*.22+.23*wall.g-.21*wall.r);
       float snow=clamp(cornice+.28*hoar,0.,1.);
       float body=clamp(.34+.41*sin(layer*1.1)+.33*lee+.26*weather-.26*old.r,0.,1.);
       // Light traverses more clear ice inside fissures. Cloudy crushed
       // edges scatter light back before the red wavelengths are absorbed.
       vec3 core=mix(vec3(.045,.15,.215),vec3(.27,.46,.55),body);
       float trail=wall.b*(.26+.41*lee);
       float milk=clamp(.52*hoar+trail+.27*old.b+.19*wind,0.,.86);
       vec3 iceBody=mix(core,vec3(.66,.76,.82),milk);
       iceBody*=.64+.77*face.g+.32*chip+.33*field;
       iceBody*=1.-.43*old.r;
       iceBody+=vec3(.104,.217,.245)*old.g;
       iceBody=mix(iceBody,vec3(.008,.048,.092),wall.r*.88);
       iceBody+=vec3(.35,.422,.484)*wall.g*(.51+.45*lee);
       vec3 powder=vec3(.86,.885,.915)*(.66+.34*wind+.24*chip+.26*face.g);
       diffuseColor.rgb*=mix(iceBody,powder,snow)*(.68+.32*smoothstep(-.74,.18,upward));
       film=(1.-snow)*(.91-.48*wall.b);
       strata=.049*field+.067*wind+.068*face.r+.092*snow-.174*wall.r+.039*wall.g-.014*parting;
     #elif REGION == 3
       // Ice is dense and blue below the firn line. Long transparent
       // seams reveal the older, tilted layers through adjoining blocks.
       float foldY=shelf.y*.48+dot(shelf.xz,vec2(.061,-.084))+.17*sin(dot(shelf.xz,vec2(.22,.16)));
       float shear=foldY+.043*face.g+.19*field+.058*weather;
       float column=texture2D(map,vec2(dot(shelf.xz,vec2(.37,.33))+.067*field,shelf.y*.036)).g;
       float upward=gl_FrontFacing?rockN.y:-rockN.y;
       // Wind strips the exposed wall. Thin snow fingers persist in
       // the lee of a crack and build a soft, irregular rim on ledges.
       vec2 fall=vec2(dot(shelf.xz,vec2(.173,-.244)),shelf.y*.049);
       vec3 flutes=texture2D(map,fall+.124*face.gr+weather*.087).rgb;
       float scour=smoothstep(.043,.31,flutes.g+.4*column-.32*chip);
       float snow=smoothstep(.23,.71,upward+.39*field+.32*chip+.25*scour-.18);
       float rind=smoothstep(.11,.46,column+.41*face.g+.12*deposit);
       float dust=smoothstep(.29,.7,field+weather*.52+.14*rind+.15*sin(shear*2.9));
       float rate=fwidth(shear);
       float ribbon=(1.-smoothstep(.018,.073+rate,abs(fract(shear)-.5)))*(1.-smoothstep(.035,.18,rate));
       float base=smoothstep(.15,.78,.36+.22*sin(shear*2.68)+.42*field+.24*column);
       vec3 glass=mix(vec3(.006,.052,.098),vec3(.023,.319,.36),base);
       vec3 cloudy=mix(vec3(.13,.36,.46),vec3(.63,.82,.89),rind);
       vec3 shell=mix(glass,cloudy,clamp(.19+.44*dust+.38*rind,0.,1.));
       // Intersect folded melt lines and finer stress cracks. Feather
       // subpixel fractures in screen space to avoid crawling at speed.
       float tear=dot(shelf.xz,vec2(.46,.21))+.103*shelf.y+.21*weather+.63*field;
       float cut=abs(fract(tear)-.5);
       float crack=(1.-smoothstep(.006,.026,cut))*(1.-smoothstep(.01,.14,fwidth(tear)));
       shell*=.59+.91*face.g+.44*chip;
       shell+=vec3(.33,.52,.64)*crack*(.28+.61*rind);
       shell*=.69+.48*rind;
       shell+=vec3(.19,.26,.24)*ribbon*(.46+.54*rind);
       float cleft=smoothstep(.29,.77,scour-.45*upward+.23*weather-.36*rind);
       vec3 slate=vec3(.046,.069,.081)*(.29+1.91*face.g+1.27*flutes.r+.92*deposit);
       shell=mix(shell*(.69+.43*rind+.3*chip),slate,.59*cleft);
       // Trace vertical melt channels continuously across chart seams.
       // Sample the steepest projections in world metres, then let wind
       // redistribute the snow into the resulting recesses.
       vec2 projected=rockN.xz*rockN.xz;
       float sideWeight=projected.x/max(.0001,projected.x+projected.y);
       vec3 flowUV=shelf*vec3(.263,.053,.263);
       flowUV.xz+=.054*sin(.91*shelf.y+shelf.zx*.71)+.093*field;
       float ribs=mix(texture2D(map,flowUV.xy).g,texture2D(map,flowUV.zy).g,sideWeight);
       float foot=smoothstep(.12,.44,ribs+.31*chip+.19*weather);
       float channel=smoothstep(.13,.54,.49-ribs+.23*column-.53*face.r);
       // Windblown coverage varies across a single face, even on a broad cap.
       float wind=texture2D(map,shelf.xz*.177+shelf.y*.081+face.rg*.14).g;
       float firn=.43*wind+.24*foot+.56*upward+.12*field+.12*chip-.21*channel;
       snow=smoothstep(.35,.81,firn+.14*snow);
       shell=mix(shell*vec3(.81,1.06,1.),vec3(.014,.168,.219)*(.47+1.39*ribs),channel*.61);
       shell+=vec3(.097,.152,.175)*foot*(.51+crack);
       vec3 powder=vec3(.83,.901,.94)*(.43+.61*wind+.41*chip+.34*foot+.29*face.r);
       diffuseColor.rgb*=mix(shell,powder,snow);
       diffuseColor.rgb*=.64+.36*smoothstep(-.67,.13,upward+.21*scour);
       film=(1.-snow)*(.95-.37*dust);
       strata=.013*ribbon-.012*parting+.022*column+.047*flutes.r-.041*cleft+.081*foot+.12*wind+.104*snow-.061*channel;
     #elif REGION == 5
       film=1.-smoothstep(-2.95,-.54,shelf.y+weather*.96);
       diffuseColor.rgb*=face*mix(vec3(.42,.46,.51),vec3(1.19,1.06,.87),smoothstep(.12,.63,weather+deposit*.56));
       diffuseColor.rgb*=mix(vec3(1.),vec3(.23,.35,.37),film);
     #else
       float matting=smoothstep(.31,.78,.53*up+weather+.46*deposit+chip*.6);
       vec3 granite=vec3(.75,.81,.86)*dot(face,vec3(.27,.6,.13));
       vec3 lichen=face*vec3(.57,1.03,.32);
       diffuseColor.rgb*=mix(granite,lichen,matting)*(.46+chip*1.87+weather);
       film=(1.-matting)*smoothstep(.1,.48,deposit);
     #endif
     #if REGION == 3
       diffuseColor.rgb*=1.-.23*parting*(1.-snow);
     #else
       diffuseColor.rgb*=1.-.62*parting;
     #endif
     #if REGION != 0 && REGION != 3
       diffuseColor.rgb*=mix(vec3(.59,.64,.61),vec3(1.23,1.2,1.08),.51*inclusion+.49*stain);
     #endif
     // Stone flakes, chipped lips and mineral joints share one relief
     // field. Work in physical face coordinates, including steep returns.
     vec3 flaws=texture2D(fractureMap,vMapUv*vec2(.72,1.27)+root*.32).rgb;
     #if REGION == 3
       float reach=1.-smoothstep(42.,139.,length(vViewPosition));
     #else
       float reach=1.-smoothstep(21.,81.,length(vViewPosition));
     #endif
     float splitLine=flaws.r*reach*(.58+.42*(1.-up));
     float peel=flaws.g*reach;
     float patina=smoothstep(.12,.37,weather+.31*face.g);
     #if REGION == 3
       // Scatter light on the chipped edges instead of staining them brown.
       diffuseColor.rgb*=1.-.49*splitLine;
       diffuseColor.rgb+=vec3(.18,.28,.32)*peel*film;
     #else
     diffuseColor.rgb*=1.-.73*splitLine-.32*peel;
     diffuseColor.rgb*=mix(vec3(1.),vec3(.74,.68,.56),patina*(1.-up)*.51);
     #endif
     #if REGION == 0 && defined(USE_AOMAP)
       // Registered height / roughness channels follow both eroded charts.
       vec3 deposits=mix(texture2D(aoMap,vMapUv).rgb,texture2D(aoMap,altUV).rgb,blend);
       float fissure=1.-smoothstep(.23,.63,deposits.b);
       diffuseColor.rgb*=vec3(1.08,.78,.63)*(1.-.51*fissure);
       strata+=.077*(deposits.b-.61);
     #endif
     float relief=(flaws.b*.011-.009*peel-.026*splitLine+.029*chip+strata)*reach;
   `).replace(`#include <normal_fragment_maps>`,`
        vec2 A=texture2D(normalMap,vMapUv).rg*2.-1.;
        vec2 B=(texture2D(normalMap,altUV).rg*2.-1.)*vec2(-1.,1.);
        vec3 tx=dFdx(-vViewPosition),ty=dFdy(-vViewPosition);
        vec3 ax=cross(ty,normal),ay=cross(normal,tx);
        float det=dot(tx,ax);
        vec3 grad=(ax*dFdx(relief)+ay*dFdy(relief))*sign(det)/max(abs(det),1e-5);
        #if REGION == 3
          // Limit the high-frequency slope on white snow and clear ice.
          #if FIRN_MAP
           grad*=(.36+.56*film)*inversesqrt(1.+dot(grad,grad)*1.97);
          #else
           grad*= (.56+.56*film)*inversesqrt(1.+dot(grad,grad)*1.62);
          #endif
        #endif
        normal=normalize(normalize(tbn*vec3(mix(A,B,blend)*normalScale,1.))-grad);
        `).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(.91,.33,film);
 #if REGION == 0 && defined(USE_AOMAP)
 roughnessFactor=clamp(deposits.g+.19+.14*fissure,.44,.92);
 #endif
`),e===3&&(n.fragmentShader=n.fragmentShader.replace(`#include <opaque_fragment>`,`
      // Shallow forward scatter within the clear ice. The vertex tint
      // darkens the recessed underside even under a bright winter sky.
      float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
      float forwardIce=max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction));
      float wrap=smoothstep(-.71,.34,dot(normal,directionalLights[0].direction));
      float through=pow(forwardIce,3.)*(.28+.72*grazing);
      outgoingLight+=vec3(.013,.127,.148)*film*vColor.g*(.25+.6*wrap+grazing*grazing+1.56*through);
      outgoingLight+=vec3(.053,.073,.075)*snow*through*vColor.g;
      #if FIRN_MAP
       outgoingLight+=vec3(.18,.26,.31)*wall.g*(.19+through+.32*grazing)*(1.-snow);
      #endif
      #include <opaque_fragment>
    `))},r}function o7(e,t,n=!1){let r=new V,i=new V;for(let a of t.values()){r.set(0,0,0);for(let t of a)r.add(i.fromBufferAttribute(e,t));r.normalize();for(let t of a){i.fromBufferAttribute(e,t);let a=n?G.smoothstep(i.dot(r),.05,.81)*.94:G.smoothstep(i.dot(r),.22,.77)*.79;i.lerp(r,a).normalize(),e.setXYZ(t,i.x,i.y,i.z)}}}function s7(e,t=!1){let{pos:n,uv:r,colors:i,joints:a,index:o}=e,s=[];for(let[e,n]of a){for(let t of n)s[t]=e;if(!t&&n.length>1)for(let e=0;e<3;e++){let t=0;for(let r of n)t+=i[r*3+e];t/=n.length;for(let r of n)i[r*3+e]=.87*t+.13*i[r*3+e]}}let c=new Map,l=[],u=t?3.65:5.76,d=new Map;function f(e,o){let l=s[e],f=s[o];if(!l||!f||l.distanceToSquared(f)<u)return-1;let p=Math.min(e,o)*s.length+Math.max(e,o);if(d.has(p))return d.get(p);let m=a.get(l)[0],h=a.get(f)[0],g=Math.min(m,h)*s.length+Math.max(m,h),_=c.get(g);if(!_){_=l.clone().lerp(f,.5);let e=2.26*_.x+.83*_.y+1.17*_.z,n=t?Math.min(.253,l.distanceTo(f)*.079):Math.min(.29,l.distanceTo(f)*.061);if(_.x+=n*e7(e),_.z+=n*t7(e*1.53),_.y+=n*.66*e7(e*.51),t){let e=e7(.92*_.x+.74*_.y-1.67*_.z);_.y+=n*(.48+1.29*e)*G.smoothstep(_.y,-3,4),_.z+=n*.66*e;let t=e7(2.7*_.x-1.67*_.z+.24*_.y)+.46*t7(5.78*_.x+3.41*_.z);_.x+=n*.63*t,_.z-=n*.48*t}a.set(_,[]),c.set(g,_)}let v=n.length/3;d.set(p,v),a.get(_).push(v),n.push(_.x,_.y,_.z);for(let t=0;t<2;t++)r.push(.5*(r[2*e+t]+r[2*o+t]));for(let t=0;t<3;t++)i.push(.5*(i[3*e+t]+i[3*o+t]));return v}function p(e,t,n,r,i,a){if(r<0&&i<0&&a<0)l.push(e,t,n);else{if(r<0||i<0&&a>=0)return p(t,n,e,i,a,r);i<0?l.push(e,r,n,r,t,n):a<0?l.push(e,r,n,r,t,i,r,i,n):l.push(e,r,a,r,t,i,a,i,n,r,i,a)}}for(let e=0;e<o.length;e+=3){let t=o[e],n=o[e+1],r=o[e+2];p(t,n,r,f(t,n),f(n,r),f(r,t))}e.index=l}function c7(e,t,n,r,i=null){let a=e.id,o=a===3,s=a===5,c=a===0,l=a===2||a===4;if(a===1||t<117||t>e.length-114)return;let u=t+n*1367+a*7149,d=e=>i7(e+u);t+=Math.floor(11*d(951))-5;let f=e.at(t).k*n;if(f>.018||M[a].some(([e,n])=>t>e-13&&t<n+13))return;for(let r=-12;r<=12;r+=2){let i=e.at(t+r);if(i.cave||i.gap||i.ramp||i.deck||i.loop||i.landing||i.works*n>0||a===2&&(t+r)%610<76)return}if(s&&n<0)return;let p=.49+.29*e7(t*.037+n*2.5)+.19*t7(t*.067+a)+.21*d(37);if(p<.32||d(89)<(f>.004?.53:.12))return;if(o&&i)return i(t,p,d);if(o)return lx(e,t,n,p,d,r);let m=c?7+p*16:s?3+p*7:2+p*(a===2?5:7),h=c?5.7:s?2.2:3.8,g=s?-3.4:-1.55,_=(d(84)-.5)*.41,v=(c||l?2:s?4:3)+Math.floor(d(279)*3),y=c?6.1:s?2.48:5.3;for(let i=0;i<v;i++){let a=i*211,o=(i-(v-1)*.5)*y,u=t+o+(d(a+251)-.5)*y*.62,f=(l?12.78:c?14.9:13.16)+d(a+44)*2.8,p=m*(.45+.59*d(a+2))*(1-.041*r7(o)),b=h*(.8+.52*d(a+6)),x=y*(.56+.31*d(a+3)),S=(d(a+79)-.5)*(c?2.1:.89),C=c?3+Math.floor(3*d(a+381)):s?2:2+Math.floor(2*d(a+341)),w=s?8:14,T=[],E=d(a+61)*2*n7,D=(c?.31:.24)*(.65+.56*d(a+63)),O=e=>Math.sign(e)*r7(e)**(c?.72:.84);for(let e=0;e<w;e++){let t=(e+.34*d(a+e+4))*2*n7/w,n=Math.max(0,t7(t*3+E))**5,r=1-D*n;T.push([O(t7(t))*x*r*(.79+.32*d(a+e+68)),O(e7(t))*b*r*(.78+.32*d(a+e+93)),n])}if(!s){let e=Math.floor(w*(.61+.22*d(a+525))),[t,n]=T[e],[r,i]=T[e+1],o=.49+.29*d(a+522),s=(e,a,o)=>[(t+(r-t)*e)*a,(n+(i-n)*e)*a,o];T.splice(e+1,0,s(.31,1.08,0),s(.59,o,1)),T.splice(3,1),T.splice(1,1)}let k=(c?.14:l?.28:.19)*(.82+.37*d(a+333)),A=(t,r,i,o)=>T.map(([s,l,m],h)=>{let v=(t-g)/(p-g),y=r*(1-(c?.26+.18*d(a+124):.24)*v)+o*(.21*(d(a+h+i*11)-.5)+.42*(d(a+h+165)-.5)),C=s*y+S*v+(d(a+453)-.5)*x*v,w=t+_*C-m*Math.max(0,v)*p*.16+(.15+r7(_)*.4)*l+(d(a+h+302)-.5)*(c?1.29:.41)*(.58+.4*v),T=Math.max(11.85,f+b+l*y+v*(c?1.55:S));return e.roadside(u+C,T*n,w)}),j=c?[0xe6b89d,0xb99783,0xffdcbb,0xe9b18f][i%4]:l?0xb8c5a4:0xaba89b,M=A(g-2.4,1.16,0,.14),N=M,P=[d(a)],F=N.map(e=>e.y*k);for(let e=0;e<w;e++)P.push(P[e]+.67*k*N[e].distanceTo(N[(e+1)%w]));function I(e,t){let n=e.map((e,t)=>F[t]+k*e.distanceTo(M[t])),i=new U(j).multiplyScalar(t),a=new U;for(let t=0;t<w;t++){let o=(t+1)%w,s=P[t],c=P[t+1];r(M[t],M[o],e[o],e[t],[s,F[t],c,F[o],c,n[o],s,n[t]],a.copy(i).multiplyScalar(1-.408*(T[t][2]+T[o][2])))}for(let e=0;e<w;e++)F[e]=n[e];M=e}for(let e=1;e<=C;e++){let t=g+(p-g)*(e/C+(e===C?0:(d(a+122+e)-.5)*.31/C)),n=Math.min((p-g)/C*.23,.44),r=1.03+.083*d(a+13+e)-.11*e/C;c&&p>7&&I(A(t-(p-g)/C*.45,r+.017,e+13,.19),.72+.4*d(a+e+41)),I(A(t-n,r,e,.183),(.78+.43*d(a+42+e))*(e===1?.78:1)),I(A(t,r-(e===C?.12+.24*d(a+319):.068),e,.17),1.12),e<C&&I(A(t+.084,r-.084-.086*d(a+e+421),e,.165),.41)}let L=N.reduce((e,t)=>e.add(t),new V).multiplyScalar(1/w);L.y-=.36;let ee=M.reduce((e,t)=>e.add(t),new V).multiplyScalar(1/w);ee.y+=.25;let te=e=>[e.x*k,e.z*k];for(let e=0;e<w;e+=2){let t=(e+1)%w,n=(e+2)%w;r(L,N[n],N[t],N[e],[...te(L),...te(N[n]),...te(N[t]),...te(N[e])],j),r(ee,M[e],M[t],M[n],[...te(ee),...te(M[e]),...te(M[t]),...te(M[n])],j)}}}function l7(e,t,n,r,i,a){let o=t*61+n*1997+e*773;if(e===1||t<82||t%3||i.deck||i.cave||i.gap||i.works||i.ramp||i.loop||i.landing)return;let s=e=>i7(o+e),c=.45+.25*e7(t*.058+n)+.21*t7(t*.142+e);if(s(14)>c)return;let l=e===0,u=e===3,d=1+Math.floor(s(6)*(u?2:3)),f=(.38+s(43)**2*1.1)*(u?.69:1),p=new U([0xdca581,0,0xa9afa0,0xe5f6ff,0xb8b893,0xe2c9a3][e]),m=r(t,d),h=r(t,d+1),g=r(t+1,d+1),_=r(t+1,d),v=_.clone().sub(m);v.y=0,v.normalize();let y=new V(v.z,0,-v.x);y.negate();let b=2+Math.floor(3*s(34));for(let e=0;e<b;e++){let t=37*e,n=s(t+11),r=s(t+12),i=m.clone().multiplyScalar(1-Math.max(n,r)).addScaledVector(g,Math.min(n,r)).addScaledVector(n>r?_:h,Math.abs(n-r)),o=f*(e?.22+.53*s(t+5):1),c=o*(l?.44+.42*s(t+13):.76+.81*s(t+13)),d=(s(t+9)-.5)*.59,b=s(t+3)*2*n7,x=[],S=[],C=[],w=p.clone().multiplyScalar(.53+.75*s(t+10)),T=i.clone();T.y-=c*.61;let E=i.clone();E.y+=c*.96;for(let e=0;e<5;e++){let n=b+e*n7*.4,r=o*t7(n)*(.68+.43*s(t+16+e)),a=.67*o*e7(n),l=(e,t)=>{let n=i.clone().addScaledVector(v,r*t).addScaledVector(y,a*t);return n.y+=e*c+d*r,n};x.push(l(-.57,.87)),S.push(l(.28+.18*s(t+22+e),1)),C.push(l(.69+.24*s(t+29+e),.53+.2*s(t+25+e)))}let D=(e,n,r,i,o)=>{let c=s(t+92),l=s(t+93);a(e,n,r,i,[c,l,c+.35*Math.max(e.distanceTo(n),r.distanceTo(i)),l+.35*e.distanceTo(i)],w.clone().multiplyScalar(o))};for(let e=0;e<5;e++){let t=(e+1)%5;D(x[e],x[t],S[t],S[e],.44),D(S[e],S[t],C[t],C[e],.87),D(C[e],C[t],E,E,u?1.62:1.14),D(x[t],x[e],T,T,.29)}}}function u7(e,t,n,r,i){let a=e.id,o=a===3,s=a===5;if(a===1||t<100||t>e.length-121)return;let c=t+n*841+a*1613,l=e=>i7(c*17+e),u=.5+.26*e7(c*.069)+.19*t7(c*.117);if(l(22)>u+.19||s&&n<0&&l(33)<.76)return;let d=6+Math.floor(9*l(4));if(M[a].some(([e,n])=>t<=n&&t+d>=e))return;for(let r=t;r<=t+d;r++){let t=e.at(r);if(t.cave||t.ramp||t.landing||t.deck||t.works||t.gap||t.loop||n*t.k>.017||a===2&&r%610<76)return}let f=o?2:1+Math.floor(l(8)*(s?2:3)),p=(o?2.65:a===0?2.09:1.43)*(.36+.76*l(11)+.38*u),m=new U([0xeab18c,0,9213832,0xe6f6ff,0xadba83,0xe8d2a9][a]),h=(e,t,n,r,a)=>{let o=.21*(e.distanceTo(t)+r.distanceTo(n))*.5,s=.21*(e.distanceTo(r)+t.distanceTo(n))*.5;i(e,t,n,r,[0,0,o,0,o,s,0,s],m.clone().multiplyScalar(a))},g;for(let e=0;e<=4;e++){let n=t+Math.round(e*d/4),i=r(n,f),a=r(n,f+2),o=p*(e===0||e===4?.23:.72+.38*l(12+e)),s=(e,t)=>{let n=i.clone().lerp(a,e);return n.y+=t,n},c=.06+.24*l(34+e),u=[s(c,-1.61),s(c*.8,o*(.19+.23*l(43+e))),s(.26+.21*l(e+65),o*.81),s(.48+.29*l(71+e),o),s(.96,o*.31),s(.91,-1.61)];if(g)for(let e=0;e<6;e++){let t=(e+1)%6;h(g[e],g[t],u[t],u[e],[.39,.84,1.26,.81,.47,.25][e])}if(e===0||e===4){let[t,n,r,i,a,o]=e?u:u.slice().reverse();h(t,n,r,i,.73),h(t,i,a,o,.57)}g=u}}function d7(e,t){let n=e.id;return n===5&&t>86&&t<e.length-85||!M[n].some(([e,n])=>t>=e&&t<n)&&(e.at(t).dirt||t>145&&t<e.length-150&&Math.sin(t*.019)>.075)}var{sin:f7,cos:p7,abs:m7}=Math,h7=e=>m7(f7(e*1.421+3.62)*31977.312)%1;function g7(e=47){let t=new da,n=[],r=[],i=[];for(let t=0;t<e;t++){let e=t*2.4,a=Math.sqrt(h7(t+12))*.43,o=(.58+.53*h7(t+91))*(1-a*.81),s=.21+.51*h7(t+29),c=t%9==0,l=.59+.49*h7(t+13),u=c?.009:.009+.014*h7(t+17),d=n.length/3,f=c?[0,.51,.81,.92,1]:[0,.55,1];for(let t=0;t<f.length;t++){let p=f[t],m=a+p*p*s,h=(c?o*1.45:o)*p-.08,g=c&&t===3?.023:u*(1-p*p);for(let i of[-1,1]){n.push(p7(e)*m-f7(e)*i*g,h,f7(e)*m+p7(e)*i*g);let a=l*(.14+p*.96)*(i===1?.93:1.06);c&&t>=2?r.push(1.43,1.09,.71):r.push(a*(.77+.46*p),a,a*.81)}let _=d+t*2;t&&(i.push(_-2,_-1,_),p<1&&i.push(_-1,_+1,_))}}return t.setAttribute(`position`,new H(n,3)),t.setAttribute(`color`,new H(r,3)),t.setIndex(i),t.computeVertexNormals(),t}function _7(e,t,n=!1,r=null){if(e.id===3)return null;let i=g7(n?14:r?35:47),a=r&&v7(),o=r&&y7(r,t),s=new fa({vertexColors:!0,side:2});s.onBeforeCompile=e=>{e.uniforms.tick=t,e.vertexShader=`uniform float tick;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
     #include <begin_vertex>
     float gust=tick*1.87+dot(instanceMatrix[3].xz,vec2(.29,.47));
     transformed.xz+=position.y*position.y*vec2(.095*sin(gust),.062*cos(gust*1.74));
   `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
     #include <normal_fragment_begin>
     normal=normalize(normal*.62+mat3(viewMatrix)*vec3(0.,.72,0.));
   `)};let c=new Sa,l=new U([0xccaa67,0xb29855,6460748,0,7706948,0xb5b862][e.id]);return(t,r,u,d)=>{let f=[],p=[];for(let t=r;t<u;t++)if(!(e.at(t).deck||e.at(t).gap)&&!(t<89||t>e.length-90||e.at(t).cave||M[e.id].some(([e,n])=>t>=e&&t<n)))for(let r of[-1,1]){let i=t+r*1277,o=d?.[+(r>0)].ground;if(a&&o&&b7(e,r,t,i,o,p,c),!(h7(i)>.53+f7(t*.126+r)*.24))for(let a=0;a<(n?2:3);a++){let n=i*7+a,s=h7(n+21),u=t+s,d=9.29+(.04+.164*h7(n+81))*(e.id===5?18+5*f7(u*.033)+3*p7(u*.071):14.71),p=o?G.lerp(o(t,d),o(t+1,d),s)-.06:-.14;c.position.copy(e.roadside(u,d*r,p)),c.rotation.y=h7(n+1)*6.28;let m=.54+.59*h7(n+3);c.scale.set(m,.52+.79*h7(n+49),m),c.updateMatrix(),f.push([c.matrix.clone(),l.clone().multiplyScalar(.42+h7(n+31)*.76)])}}function m(e,n,r){if(!e.length)return;let i=new vr(n,r,e.length);i.receiveShadow=!0,i.name=`grass`,i.userData.skipProbe=!0,e.forEach(([e,t],n)=>{i.setMatrixAt(n,e),i.setColorAt(n,t)}),t.add(i)}m(f,i,s),p.length&&m(p,a,o)}}function v7(){let e=[],t=[],n=[];for(let r=0;r<3;r++){let i=r*Math.PI/3;for(let a=0;a<3;a++){let o=a*.5-.5;for(let n of[0,1]){let s=o*(.82+.18*n),c=.21*Math.abs(o)+.05*n;e.push(s*p7(i)-c*f7(i),n,c*p7(i)+s*f7(i)),t.push(a*.5+2*r,n)}let s=e.length/3-2;a&&n.push(s-2,s,s+1,s-2,s+1,s-1)}}let r=new da;return r.setAttribute(`position`,new H(e,3)),r.setAttribute(`uv`,new H(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function y7(e,t){let n=new fa({map:e,side:2,alphaTest:.26,alphaToCoverage:!0});return n.userData.leaf=!0,n.onBeforeCompile=e=>{e.uniforms.windClock=t,e.vertexShader=`uniform float windClock;varying float tipHeight;
`+e.vertexShader.replace(`#include <uv_vertex>`,`
    #include <uv_vertex>
    float viewIndex=floor(uv.x*.5);
    vec2 cell=vec2(mod(instanceColor.r+viewIndex,4.),floor(instanceColor.r*.25));
    vMapUv=(cell+vec2(uv.x-2.*viewIndex,1.-uv.y))*.25;
   `).replace(`#include <color_vertex>`,`
    #include <color_vertex>
    vColor.rgb=instanceColor.g*mix(vec3(.73,.96,.84),vec3(1.22,1.,.66),instanceColor.b);
   `).replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    tipHeight=position.y;
    float gust=windClock*1.87+dot(instanceMatrix[3].xz,vec2(.29,.47));
    transformed.xz+=tipHeight*vec2(.065*sin(gust),.041*cos(gust*1.74));
    transformed.y*=1.-smoothstep(55.,81.,length(cameraPosition-instanceMatrix[3].xyz));
   `),e.fragmentShader=`varying float tipHeight;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
     #include <normal_fragment_begin>
     normal=normalize(normal*.37+mat3(viewMatrix)*vec3(0.,.81,0.));
   `).replace(`#include <opaque_fragment>`,`
     float backLight=pow(max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction)),3.);
     outgoingLight*=mix(vec3(.47,.56,.64),vec3(1.31,1.24,1.09),tipHeight);
     outgoingLight+=diffuseColor.rgb*vec3(1.2,1.24,.66)*backLight*tipHeight;
     #include <opaque_fragment>
   `)},xn(n)}function b7(e,t,n,r,i,a,o){let s=e.id===2||e.id===4,c=e.id<=1,l=f7(.068*n+t*1.31)+.67*p7(n*.229+t),u=r*37;if(l<-.96||h7(u+6)>(s?.77:c?.42:.56)+.2*l)return;let d=h7(Math.floor(n/13)+t*467)>(s?.86:.67),f=2+Math.floor(2.6*h7(u+2)+Math.max(0,l));for(let r=0;r<f;r++){let s=u+r*141,f=h7(s+26),p=f<.28&&d?3:f<.59?0:c?2:f<.94?1:2,m=h7(s+51),h=10.23+h7(s+73)*(p===3?1.1:p===0?2.4:4.3),g=G.lerp(i(n,h),i(n+1,h),m),_=(.74+.82*h7(s+92))*(1+l*.14),v=[.84,1.43,1.39,.54][p]*_,y=[1.21,1.24,1.68,.68][p]*_;o.position.copy(e.roadside(n+m,t*h,g-.08*v-.025)),e.id===5&&o.position.y<-2.93||(o.rotation.y=h7(s+101)*6.283,o.scale.set(y,v,y),o.updateMatrix(),a.push([o.matrix.clone(),new U(4*p+Math.floor(4*h7(s+33)),.81+h7(s+47)*.67,c?.66+h7(s)*.34:.45*h7(s))]))}}var{sin:x7,cos:S7,PI:C7}=Math,w7=e=>Math.abs(Math.sin(e*41.51+1.787)*65342.212)%1;function T7(e=0){let t=[0,.95,-.63][e],n=[4.6,6.7,2.68][e],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=n=>new V(.19*x7(n*.29)+t*(n/20)**2,n,.27*x7(n*.18+e));function f(e,t,n,s,c,l){let u=t.clone().sub(e).normalize(),d=new V(0,0,1).cross(u).normalize(),f=u.clone().cross(d);for(let u=0;u<=c;u++){let p=2*C7*u/c;for(let o of[0,1]){let m=o?t:e,h=o?s:n;r.push(...m.clone().addScaledVector(d,h*S7(p)).addScaledVector(f,h*x7(p)).toArray()),i.push(u/c,m.y*.35),a.push(l*.95,l,l*.78)}let m=r.length/3-4;u&&o.push(m,m+2,m+1,m+1,m+2,m+3)}}for(let e=0;e<10;e++){let t=e=>.042+.41*(1-e/10)+.39*Math.exp(-e*3);f(d(e*2),d(e*2+2),t(e),t(e+1),9,1.18+.43*w7(e))}for(let e=0;e<6;e++){let t=e*2.4;f(d(1.94),new V(S7(t)*1.7,0,x7(t)*1.7),.24,.1,5,1.06)}let p=[[.64,.014,.99,.37],[.3,.414,.646,.782],[.64,.41,.98,.837]];function m(e,t,n,r,i,a,o,d){let[f,m,h,g]=p[o%3],_=s.length/3;for(let o=0;o<3;o++){let p=o*.5;for(let o of[-1,1]){let u=o*r;s.push(e.x+S7(t)*p*n-x7(t)*u*S7(a),e.y+p*i-.13*n*x7(p*C7)+u*x7(a),e.z+x7(t)*p*n+S7(t)*u*S7(a)),c.push(o<0?f:h,1-g+p*(g-m));let _=d*(.48+.68*p);l.push(1.14*_,_,.82*_)}let v=_+2*o;o&&u.push(v-2,v-1,v,v,v-1,v+1)}}for(let r=0;r<15;r++){let i=r/15,a=n+(19.8-n)*i,o=r<11?7:5;for(let n=0;n<o;n++){let s=17*r+n+e*301,c=r*2.39996+n*2*C7/o+w7(s)*.45,l=(.68+4.19*(1-i)**.76)*(.75+.42*w7(s+102))*(1-t*.2*S7(c))*(e===2?.82:1),u=d(a+w7(s+71)*.78),p=l*(.49*i-.29+.07*t+.31*w7(s+22)),h=(.62+1.07*i)*(.62+.88*w7(s+88))*(1.05+.32*S7(c)),g=u.clone().add(new V(S7(c)*l*.56,p*.48-.24,x7(c)*l*.56));n%2==0&&r<10&&f(u,g,.094,.024,4,.74),m(u,c,l,l*.43,p,w7(s)*.64-.32,s,h);for(let e of[-1,1])m(u.clone().lerp(g,.7),c+e*(.39+.28*w7(s+12)),l*.71,l*.3,p*.57+.21,e*(.52+.63*w7(s+5)),s+1,h)}}let h=(e,t,n,r)=>{let i=new da;return i.setAttribute(`position`,new H(e,3)),i.setAttribute(`uv`,new H(t,2)),i.setAttribute(`color`,new H(n,3)),i.setIndex(r),i.computeVertexNormals(),i};return[h(r,i,a,o),h(s,c,l,u)]}function E7(e){if(e.byteLength!==22976)throw Error(`Unexpected fern geometry size`);let t=new da;for(let[n,r,i,a]of[[`position`,0,1695,3],[`normal`,6780,1695,3],[`uv`,13560,1130,2]])t.setAttribute(n,new gi(new Float32Array(e,r,i),a));return t.setIndex(new gi(new Uint16Array(e,18080,2448),1)),t}function e9(e,t,n,r){if(!t)return null;let i=r?.key===`bole`;function a(e,t){let n=new da;for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);return n.setIndex(new gi(t,1)),n}let o=[0,1,2].map(e=>{let[t,n]=T7(e),o=a(n,n.index.array.filter((e,t)=>t%36<12)),s=a(t,t.index.array.slice(0,540)),c=new Uint16Array(n.attributes.position.count);for(let e=0;e<c.length;e+=6)c.set([e,e+1,e+4,e+4,e+1,e+5],e);return{wood:t,needles:n,distant:o,trunk:s,shadow:a(n,c),...i?t9(r,e):{}}}),s=!t.data,c=s?null:E7(t.data),l=i?new Ti({map:r.map,normalMap:r.normalMap,roughness:.84,color:0xeed9c2}):new fa({map:t.bark,vertexColors:!0});function u(t,r){let i=new fa({map:t,side:2,alphaTest:r?.38:.21,vertexColors:!r,alphaToCoverage:!0});return r&&(i.userData.leaf=!0),i.customProgramCacheKey=()=>r?`fern`:`fir`,i.onBeforeCompile=t=>{t.uniforms.windTime=n,t.uniforms.sunAxis={value:new V(...ee[e.id]).normalize()},t.vertexShader=`uniform vec3 sunAxis; varying float exposureToSun; varying float sunGap;uniform float windTime;varying vec2 growth;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
       #include <begin_vertex>
       // Round the crown using its radial distance from the trunk.
       vec3 branch=mat3(instanceMatrix)*vec3(position.x,0.,position.z);
       float sunSide=dot(branch,sunAxis)*inversesqrt(dot(branch,branch)+.32);
       exposureToSun=smoothstep(-.7,1.,sunSide+clamp(position.y*.057,0.,1.)*.68-.27);
       vec3 crown=(instanceMatrix*vec4(position,1.)).xyz;
       vec2 key=crown.xz-crown.y*sunAxis.xz/max(.22,sunAxis.y);
       // Project broken patches of sun across adjacent branches. A
       // vertex field preserves the spray atlas and the alpha-test budget.
       sunGap=smoothstep(-.85,.91,sin(key.x*.76+key.y*.49)+.59*sin(key.y*1.37-key.x*.31)+.27*sin(key.x*2.67));
       growth=vec2(fract(dot(instanceMatrix[3].xz,vec2(.193,.337))),clamp(position.y*.057,0.,1.));
       float wave=windTime*1.45+instanceMatrix[3].x*.29+instanceMatrix[3].z*.099;
       transformed.x+=sin(wave+position.z*.38)*position.y*${r?`.097`:`.0039`};
       transformed.y+=sin(wave*1.57+position.x*.63)*length(position.xz)*.024;
     `),t.fragmentShader=`varying float exposureToSun;varying float sunGap;varying vec2 growth;
`+t.fragmentShader.replace(`#include <normal_fragment_begin>`,`
       #include <normal_fragment_begin>
       normal=normalize(normal*.46+mat3(viewMatrix)*vec3(0.,.8,0.));
     `).replace(`#include <opaque_fragment>`,`
       vec3 palette=mix(vec3(.56,.78,.96),vec3(1.34,1.03,.63),growth.x);
       outgoingLight*=palette*mix(${r?`.83`:`.42`},1.32,growth.y);
       outgoingLight+=diffuseColor.rgb*vec3(.09,.14,.17);
       outgoingLight*=mix(vec3(.59,.68,.82),vec3(1.44,1.30,1.04),exposureToSun);
       outgoingLight*=mix(vec3(.48,.62,.78),vec3(1.59,1.33,1.09),sunGap);
       float transmission=pow(max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction)),4.);
       outgoingLight+=diffuseColor.rgb*vec3(3.42,2.12,.64)*transmission*(.34+growth.y)*(.41+.96*sunGap);
       float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);
       outgoingLight+=diffuseColor.rgb*rim*vec3(.54,.47,.23);
       #include <opaque_fragment>
     `)},xn(i)}let d=u(t.sprays,!1),f=c&&u(t.fern,!0),p=new Sa,m=rt(e.id)?wt(e.id,n):null;return(t,n,r,i)=>{let{wood:a,needles:u,distant:h,trunk:g,shadow:_}=o[Math.floor(w7(n+e.id)*o.length)],v=[],y=[],b=e.id===4,x=s?b?12:17:b?6:10;for(let t=n;t<r;t++){if(e.at(t).cave||M[e.id].some(([e,n])=>t>=e&&t<n))continue;let n=t<88||t>e.length-87;for(let r of[-1,1]){let a=r*373+t+e.id*997;function o(n,o,s,c,l){let u=w7(a+12)*.77;if(i){let{ground:e}=i[+(r>0)];s=G.lerp(e(t,o),e(t+1,o),u)-(n===y?.09:.47)}p.position.copy(e.roadside(t+u,r*o,s)),p.rotation.set((w7(a+7)-.5)*.085,w7(a+34)*6.28,(w7(a+8)-.5)*.144),p.scale.set(c,l,c*(.86+.28*w7(a+6))),p.updateMatrix(),n.push([p.matrix.clone(),new U().setHSL(.176+.188*w7(a+10),.15+w7(a+19)*.21,.43+.41*w7(a+33))])}let l=Math.floor(a/x),u=.5+.5*x7(t*.056+r*1.96);if(!n&&a-l*x===Math.floor(x*w7(l+384))){let e=.49+.38*u+.82*w7(a+31);o(v,12.81+w7(a)*5,-1.16,.63+w7(a+4)*.49,e)}if(!s&&b&&a%7==0&&Math.sin(t*.031+r*1.7)>-.59&&o(v,21+w7(a+2)*3,-2,.97+.86*w7(a+6),1.18+w7(a+3)*.72),c&&!n&&w7(a+63)<(.08+.46*u)*(b?1:.5)){let e=(2.08+w7(a+9)*5.1)*(.68+.49*u);o(y,10.76+w7(a+5)*2.47,-.23,e,e)}}}function S(e,n,r,i,o){if(!e.length)return;let c=new vr(n,r,e.length);c.name=i,c.userData.skipProbe=s||i===`fern`,i===`timber`&&(c.userData.lod={near:a,far:g}),i===`evergreen`&&(c.userData.lod={near:u,far:h,shadow:_}),e.forEach(([e,t],n)=>{c.setMatrixAt(n,e),c.setColorAt(n,t)}),c.castShadow=o,c.receiveShadow=!0,t.add(c)}m?m(t,`firb`,19.8,v.map(([e],t)=>[e,he(e=>w7(n+t*7+e*31))])):(S(v,a,l,`timber`,!0),S(v,u,d,`evergreen`,!0)),S(y,c,f,`fern`,!1)}}function t9(e,t){let{geometry:n,far:r}=e,i=n.clone(),a=i.attributes.position,o=[0,.95,-.63][t],s=[0,.02,.04,.06,.105,.15,.15,.24,.29,.33],c=[0,-.02,-.01,-.01,-.03,-.05,-.15,-.235,-.35,-.42];for(let e=0;e<a.count;e++){let n=Math.max(0,a.getY(e)*.5),r=Math.floor(n),i=a.getY(e)*1.155,l=e=>G.lerp(e[r],e[r+1],n-r);a.setXYZ(e,2.12*(a.getX(e)-l(s))+.19*x7(i*.29)+o*(i/20)**2,i,2.12*(a.getZ(e)-l(c))+.27*x7(i*.18+t))}i.computeBoundingBox(),i.computeBoundingSphere();let l=new da;for(let[e,t]of Object.entries(i.attributes))l.setAttribute(e,t);return l.setIndex(r.index),{wood:i,trunk:l}}function n9(){let e=[],t=[],n=[];for(let r=0;r<16;r++){let i=e.length/3,a=5.4*((r%8+.5)/8-.5),o=r%4,s=Math.floor(r/4);for(let n of[0,1])for(let i of[0,1]){let c=(i-.5)*5.4;e.push(...r<8?[c,n*5.4,a]:[a,n*5.4,c]),t.push((o+i)*.25,(s+1-n)*.25)}n.push(i,i+1,i+2,i+2,i+1,i+3)}let r=new da;return r.setAttribute(`position`,new H(e,3)),r.setAttribute(`uv`,new H(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function r9(e,t,n){if(e.id!==5||n?.key!==`strand`)return null;let{geometry:r,far:i,map:a,normalMap:o,leaves:s}=n,c=new Ti({map:a,normalMap:o,roughness:.87}),l=n9(),u=new fa({map:s,side:2,alphaTest:.24,alphaToCoverage:!0});u.onBeforeCompile=e=>{e.uniforms.breeze=t,e.vertexShader=`uniform float breeze; varying vec3 crown;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
     #include <begin_vertex>
     crown=mat3(instanceMatrix)*position/length(instanceMatrix[1].xyz);
     float phase=instanceMatrix[3].x*.43+instanceMatrix[3].z*.11+1.7*breeze;
     transformed.x+=.004*position.y*position.y*sin(phase+position.z*.51);
     transformed.y+=.013*position.y*sin(phase*1.71+position.x*1.4);
   `),e.fragmentShader=`varying vec3 crown;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
     #include <normal_fragment_begin>
     vec3 radial=normalize(vec3(crown.x,.75+crown.y*.29,crown.z));
     normal=normalize(mat3(viewMatrix)*radial);
   `).replace(`#include <opaque_fragment>`,`
     float lightThrough=pow(max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction)),3.);
     outgoingLight*=mix(vec3(.51,.63,.61),vec3(1.18,1.14,.9),smoothstep(.8,4.5,crown.y));
     outgoingLight+=diffuseColor.rgb*vec3(1.7,1.32,.52)*lightThrough;
     #include <opaque_fragment>
   `)},xn(u);let d=new Sa,f=rt(e.id)?wt(e.id,t):null;return(t,n,a,o)=>{let s=[];for(let t=n;t<a;t++)if(!(t<88||t>e.length-90||e.at(t).cave||e.at(t).deck||e.at(t).gap||M[5].some(([e,n])=>t>=e&&t<n)))for(let n of[-1,1]){let r=t+n*483;if(r%13!=0||w7(r+5)<(n>0?.16:.63))continue;let i=13.6+2.53*w7(r+4),a=o[+(n>0)].ground(t,i);if(d.position.copy(e.roadside(t,n*i,a-.32)),d.position.y<-3.05)continue;d.rotation.set(0,6.28*w7(r+11),0);let c=1.1+w7(r)*.83;d.scale.set(c,c*(.85+w7(r+1)*.43),c),d.updateMatrix(),s.push(d.matrix.clone())}if(s.length){if(f){let e=s.map((e,t)=>[e,he(e=>w7(n+t*5+e*23))]);f(t,`island`,5.6,e)}else for(let[e,n,a]of[[r,c,`timber`],[l,u,`evergreen`]]){let o=new vr(e,n,s.length);s.forEach((e,t)=>o.setMatrixAt(t,e)),o.name=a,o.userData.lod={near:e,far:e===r?i:e,shadow:e===r?i:e},o.receiveShadow=!0,t.add(o)}}}}var i9=new URL(`weathering-CmQR1emi.png`,import.meta.url).href,a9=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@0a6979bc267cf45639b6602891ab59acad6981ca/assets/flora-BAn4sc2v.webp`;function o9(e,t,n){let r=[],i=[],a=[],o=t===2||t===3||t===4,s=[[-134,-103],[-83,-43],[-56,-17],[-48,.14],[-35,.32],[-28,.44],[-25,.53],[-18,.61],[-13,.73],[-6,.86],[0,1],[36,1]];for(let e=0;e<2;e++)for(let n=0;n<=896;n++){let c=n*2*Math.PI/896,l=n=>Math.sin(n*c+n*3.1*e+t),u=648+e*104+l(5)*23+l(8)*21+l(47)*4+l(131)*2,d=l(8)+l(13)*.55+l(19)*.37,f=Math.abs(l(37)+.53*l(64)+.34*l(91)+.21*l(213)),p=t===5,m=((t===5?Math.max(-37,83*Math.tanh(d*1.5)-23+l(47)*8.37-11*f):o?(t===3?143:113)+53*d+l(72)*9-25*f:51+51*Math.tanh(d*2.6)+l(29)*4-f*6)+e*(t===5?4:32)+l(187)*1.75)*(t===1?.41:1);for(let e=0;e<s.length;e++){let[t,d]=s[e],h=Math.max(0,1-Math.abs(d-.44)*1.78),g=u+t-(o||p?38:0)*(1-Math.max(0,d))+l(11+e*3)*(e<5?5:1.2)-h*(8*f+5*l(113)),_=e<3?d:d*m+l(43+e*3)*1.58-h*f*4,v=r.length/3,y=s.length;r.push(298+g*Math.cos(c),_,-123+g*Math.sin(c)),a.push(n*81/896,_*.019+t*.015),n&&e&&i.push(v-1-y,v-y,v,v-1-y,v,v-1)}}let c=new da;c.setAttribute(`position`,new H(r,3)),c.setAttribute(`uv`,new H(a,2)),c.setIndex(i),c.computeVertexNormals();let l=new tr({side:2,uniforms:{rock:{value:(R.vault||R.rocks_ground_05).map},hue:{value:new U([0xa05939,8735030,3360339,0x9fc7e2,4547666,2520151][t])},haze:{value:e.fog.color},zone:{value:t},lightAxis:{value:n}},vertexShader:`
 varying vec2 coord;
 varying vec3 world,n;
 void main(){
 coord=uv;world=position;n=normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 varying vec2 coord;
 varying vec3 world,n;
 uniform sampler2D rock;
 uniform vec3 hue,haze,lightAxis;uniform float zone;
 void main(){
  float d=distance(cameraPosition,world);
  float grain=texture2D(rock,coord).r;
  float bands=texture2D(rock,coord*vec2(.37,2.1)+.068*grain).r*3.-.38;
  vec3 facet=normalize(n)*(gl_FrontFacing?1.:-1.);
  float sun=dot(facet,lightAxis);
  vec3 face=hue*(.34+.46*sun+grain*1.57+.23*bands);
  if(zone==3.){
     vec2 rockUV=vec2(coord.x*1.86+world.y*.007,world.y*.0142);
     float valley=texture2D(rock,rockUV*vec2(1.,.52)).r;
     float fractures=texture2D(rock,rockUV*vec2(3.4,1.41)+valley*.16).g;
     float apron=1.-smoothstep(13.,96.,world.y);
     float deposit=smoothstep(.34,.69,.21*abs(n.y)+valley*.89+fractures*.49+.61*apron);
     face=mix(vec3(.07,.105,.16)*(.59+1.66*grain),vec3(.69,.82,.93),deposit)*(.59+fractures*.54+sun*.18);
  }else if(zone==5.){
     face=mix(vec3(.24,.21,.16),vec3(.035,.146,.075),smoothstep(-1.,6.,world.y+grain*3.))*(grain*1.4+.65+sun*.32);
  }
  // A second, anisotropic scale breaks up repeated strata and deepens gullies.
  vec2 veinUV=coord*vec2(.71,2.18)+vec2(.05,.14)*grain;
  vec2 cuts=texture2D(rock,veinUV).rg;
  float shelf=smoothstep(.24,.6,abs(n.y)+.26*cuts.y);
  float exposure=clamp(grain+cuts.x*.77+sun*.26,.0,1.);
  face*=.66+.59*exposure+.14*shelf;
  if(zone==0.||zone==1.){
    float seam=sin(world.y*.32+cuts.y*1.72+coord.x*.382);
    face*=mix(vec3(.67,.57,.49),vec3(1.36,1.18,1.01),smoothstep(-.84,.83,seam));
    face+=vec3(.19,.09,.032)*shelf;
  }
  if(zone==2.||zone==4.){
    float treeline=1.-smoothstep(24.,126.,world.y+grain*26.);
    face=mix(face,vec3(.035,.125,.074)*(.33+exposure*1.9),treeline*shelf);
  }
  float mass=texture2D(rock,world.xz*.014+world.y*.008).g;
  float crags=texture2D(rock,vec2(coord.x*3.4,world.y*.021+cuts.g*.3)).r;
  float folds=smoothstep(.14,.53,crags*.77+mass*.6+cuts.r*.49);
  face*=mix(.61,1.44,folds);
  if(zone==5.)face=mix(face,vec3(.105,.087,.065)*(.61+folds),.83*(1.-smoothstep(.09,.49,shelf+mass*.46)));
  float distanceFog=smoothstep(139.,798.,d);
  float sunward=pow(max(0.,dot(normalize(world-cameraPosition),lightAxis)),6.);
  float rim=smoothstep(.21,.84,sun+.31*(cuts.x-.32));
  vec3 key=mix(vec3(1.26,1.03,.76),vec3(1.,1.12,1.18),step(1.5,zone));
  face*=mix(vec3(.46,.56,.71),key*1.31,rim);
  if(zone==5.){
    float surf=1.-smoothstep(-3.,1.6,world.y+cuts.y*2.);
    face=mix(face,vec3(.74,.83,.78),.63*surf);
  }
  float dust=1.-smoothstep(-44.,62.,world.y);
  float weight=clamp(.113+.143*dust+.37*distanceFog,.11,.74);
  vec3 lit=mix(face,haze*(.56+.24*distanceFog),weight*(zone==3.?.84:1.));
  lit+=haze*sunward*(.12+.27*distanceFog);
  float altitude=smoothstep(4.,97.,world.y-cameraPosition.y);
  vec3 lowerHaze=haze*mix(vec3(.93,.94,.98),vec3(.39,.47,.57),altitude);
  if(zone==2.) {
     float deck=smoothstep(.05,.22,normalize(world-cameraPosition).y);
     lowerHaze*=mix(vec3(.88,.92,.97),vec3(.24,.33,.45),deck);
     lit=mix(lit,face*vec3(.64,.82,1.1)+lowerHaze*.26,.65*deck);
  }
  lit=mix(lit,lowerHaze,smoothstep(559.,888.,d)*(.93-.28*altitude));
  gl_FragColor=vec4(lit,1.);
  #include <colorspace_fragment>
 }`}),u=new W(c,l);u.layers.enable(2),u.matrixAutoUpdate=!1,e.add(u)}var{abs:s9,sin:c9,cos:l9,max:u9,PI:d9}=Math,f9=e=>s9(c9(e*31.223+4.72)*47813.7)%1;function p9(e,t,n,r,i,a){let o=k?24:64,s=k?4:11,c=(r,i)=>{let a=i*d9/o,c=r/s,l=c9(a*9+e)*.5+c9(a*23+c*7)*.3+c9(a*51-c*13)*.2,u=f9(Math.floor(a*11+c*2.4)*7+Math.floor(c*5))-.5,d=.82+.13*c9(a*5+e*.7)+.1*c9(a*13),f=l9(a),p=1/u9(s9(f)**5+c9(a)**5,1e-4)**.2,m=9.75*f*p*(1+.95*c),h=8.1*c9(a)*p*(1+.95*c*d);return n(e-t*(6.5*c**1.25+c*(1.1*l+1.5*u)),m+c*.6*l,h-.3+c*(.55*l+.5*u))},l=Array.from({length:s+1},(e,t)=>Array.from({length:o+1},(e,n)=>c(t,n)));for(let e=0;e<s;e++)for(let t=0;t<o;t++)r(i,l[e][t],l[e+1][t],l[e+1][t+1],l[e][t+1],[1.9/s*e,7.6/o*t,(e+1)*(1.9/s),(t+1)*(7.6/o)]);for(let n of[-1,1])for(let r=0;r<4;r++){let i=e+n*93+r*17;a.add(`crag`,e-t*(.4+f9(i)*1.6),n*(14.2+f9(i+8)*2.4),-2+r*3.3,-n*1.56+.3*(f9(i+4)-.5),1.1+f9(i+51)*.5,1.2+f9(i+98)*.6,1.1)}for(let n=-2;n<=2;n++){let r=e+n*71;a.add(`crag`,e-t*(.7+f9(r)*.8),n*4.6,9.5-.35*s9(n)+.7*f9(r+97),f9(r+76)*.5,1.4,.7+f9(r+38)*.35,k?1.1:.55),a.add(`crag`,e-t*(4+f9(r+3)*1.5),n*5.9,14.2-.5*s9(n)+f9(r+44)*1.3,f9(r+11)*.5,1.9,1.4+f9(r+29)*.8,1.9)}}function m9(e,t,n,r,i,a,o,s){let c=e%610,l=c===0||c===71,u=(n,r,i)=>t(e+n,r,i),d=(t,n,a,o,s,c=i,l=!1)=>r(c,u(0,t,n),u(1,t,n),u(1,a,o),u(0,a,o),l?[5e3+e,n,5001+e,o]:[e*.2,n*.18,(e+1)*.2,o*.18],s);l&&p9(e+ +!!c,c?1:-1,t,r,o,s);for(let t of[-1,1]){let o=[[9.65,0],[9.65,4.24],[9.25,5.41],[8.15,6.61],[6.1,7.39],[3,7.84],[0,8]];for(let n=1;n<o.length;n++){let[s,f]=o[n-1],[p,m]=o[n],h=e%6==0||l;if(d(t*s,f,t*p,m,h?3289656:8420729,i,!0),h){let n=+(e%610==71);r(i,u(n,s*t,f),u(n,p*t,m),u(n,p*t*.97,m*.96),u(n,s*t*.97,f*.96),void 0,2697522),d(t*s*.97,f*.96,t*p*.97,m*.96,4801350)}if(l){let e=c===0?-.16:1.16;r(i,u(e,s*t,f),u(e,p*t,m),u(e,p*t*1.083,m*1.08),u(e,s*t*1.083,f*1.08),void 0,4539208),r(a,u(e*1.01,s*t*1.017,f*1.017),u(e*1.01,p*t*1.017,m*1.017),u(e*1.01,p*t*1.024,m*1.024),u(e*1.01,s*t*1.024,f*1.024),void 0,0xff8926)}}for(let e=0;e<4;e++)d(9.26*t,3.03+e*.15,9.26*t,3.12+e*.15,3550507);if(d(9.29*t,1.42,9.29*t,1.61,0xc49151),d(9.29*t,1.62,9.29*t,1.74,0xded3a1),d(5.87*t,6.98,5.87*t,7.17,1513756),k||(d(5.48*t,7.24,5.48*t,6.93,5592412),d(5.47*t,6.92,5.94*t,6.86,2105638),e%6<4&&(d(5.46*t,6.91,5.55*t,6.94,0xb1a99c),d(5.88*t,6.87,5.96*t,6.84,0xb1a99c))),e%6<4&&d(5.53*t,6.9,5.88*t,6.84,0xf8e6bf,a),e%6==0&&(n(e,9.21*t,1.28,.19,.81,.25,1381912),r(a,u(-.135,9.08*t,1.45),u(-.135,9.29*t,1.45),u(-.135,9.29*t,1.97),u(-.135,9.08*t,1.97),void 0,0xff7e24),k||(n(e+.38,9.21*t,2.91,.21,.81,.094,7829627),e%24==0&&(n(e+2.5,9.46*t,.86,.26,2.08,1.44,2302759),n(e+2.5,9.3*t,.98,.12,1.82,1.2,0xb93420),n(e+2.5,9.22*t,1.68,.07,.78,.84,2369585),n(e+2.5,9.16*t,1.52,.08,.044,.49,0xb6b7b9),n(e+2.5,9.27*t,2.79,.43,.126,1.47,1316637),r(a,u(2.02,9.14*t,2.66),u(2.98,9.14*t,2.66),u(2.98,9.14*t,2.75),u(2.02,9.14*t,2.75),void 0,0xffdfbb))),n(e,9.47*t,.14,.46,4.01,.41,3618104)),l){let r=c===0?-.38:1.38;n(e+r,10.65*t,-.61,2.3,7.41,.99,5591130),n(e+r,10*t,.21,.74,4.22,1.16,2301470);for(let i=0;i<6;i++)n(e+r,10*t,.24+i*.71,.751,.341,1.18,0xf49115)}}}var{sin:h9,cos:g9,abs:_9,PI:v9}=Math,y9=e=>_9(h9(e*13.73+23.67)*43857.343)%1,b9=[[23,0,419,418],[439,0,792,417],[823,0,1253,418],[3,430,408,789],[428,432,811,789],[840,430,1253,789],[1,800,408,1253],[424,830,822,1235],[835,804,1253,1248]];function x9(e,t,n,r,i,a,o,s=!1,c){let l=e.id===2||e.id===4,u=e.id*9871;function d(t,n,r,o,s,c,l,u=2){let d=e.roadside(t,n,r),[f,p,m,h]=b9[c],g=e.at(t).r,_=Math.atan2(g.z,g.x)+(y9(t*2+n)-.5)*.94,v=new U(l).multiplyScalar(.8+.33*y9(t*5+n)),y=c===0?.411:c===6?.355:.5;for(let e=0;e<u;e++){let t=_+e*Math.PI/u,n=new V(g9(t),0,h9(t)),r=(e,r)=>d.clone().addScaledVector(n,(e-y)*o).add(new V(-h9(t)*_9(e-y)*o*.26,s*r,g9(t)*_9(e-y)*o*.26)),c=e=>(f+(m-f)*e)/1254,l=s>4?2:1;for(let e=0;e<l;e++){let t=e/l,n=(e+1)/l;a(i,r(t,0),r(n,0),r(n,1),r(t,1),[c(t),1-h/1254,c(n),1-p/1254],v)}}}function f(t,n,r,i){let o=e.roadside(t,n,-.18);for(let e=0;e<17;e++){let t=2.39996*e+r,n=new V(g9(t),0,h9(t)),s=new V(-n.z,0,n.x),l=e/16,u=i*(.87+.35*y9(r+e)),d=(e,t)=>{let r=e*(.28+.81*l)*u,i=.011+.118*u*h9(.39+e*2.72),a=o.clone().addScaledVector(n,r).addScaledVector(s,i*t);return a.y+=u*e*(1.53-.68*l-.66*l*e)+_9(t)*i*.36,a};for(let t of[-1,1]){let n=e>13?9925188:t===1?5664850:7439203;for(let e=0;e<3;e++){let r=e/3,i=(e+1)/3;a(c,d(r,0),d(i,0),d(i,t),d(r,t),void 0,n)}}}}for(let t=n;t<r;t++)if(!(t<87||t>e.length-88||e.at(t).cave||e.at(t).deck||e.at(t).gap||M[e.id].some(([e,n])=>t>=e&&t<n)))for(let n of[-1,1]){let r=u+t+n*1291,i=e.id===4,a=e.id===5,p=h9(r*.13)+g9(r*.049);if(y9(r+67)<(l?.7:a?.11:.25)+p*.16){let e=.87+y9(r)*1.35,i=l?y9(r+5)>.63?3:4:a?8:[5,7,7,8][Math.floor(y9(r+3)*4)];d(t,n*(10.17+y9(r+7)*2.23),-.26,e,e*(.58+y9(r+31)*.46),i,l?0x9eb593:0xcebea3)}if(c&&(e.id===0||a)&&y9(r+918)<.078){let e=.7+.85*y9(r+24);f(t,n*(10.83+e),r,e),y9(r+61)>.46&&f(t+1.24,n*10.77,r+41,.62*e)}if(a)continue;if(!l){r%17==0&&y9(r+29)>.3&&d(t,n*(13+y9(r)*2),-.79,4,2+y9(r)*1.8,7,0xb39577);continue}if(i&&s)continue;if(r%4==0&&y9(r+49)>.12){let e=12+y9(r+78)*13,a=i&&y9(r+45)>.49?2:y9(r+29)>.56?0:1;d(t+y9(r+14)*2,n*(20+y9(r+3)*5),-3,e*(a===2?.85:.54),e,a,0x9eafa3,1)}if(s||r%5!=0||y9(r+212)<(i?.13:.27))continue;let m=n*(14.2+y9(r+132)*4.9),h=7+y9(r+176)*12,g=i&&y9(r+17)>.64?2:y9(r+653)>.63?0:1,_=h*(g===2?.85:g===1?.425:.63);d(t,m,-1.49,_,h,g,i?0xe5ead1:0xc3d1c4,3),g!==1&&o(t,m,-2,.25,h*.28,.25,3615002),y9(r+29)>.34&&d(t+.7,m*.91,-1.2,4.7,3.7,3,9939849)}let p=[],m=[],h=new Sa;for(let t=n;t<r;t++){if(e.at(t).deck||e.at(t).gap)continue;let n=e.at(t).dirt;if(n||t%3==0)for(let r=0;r<(n?11:2);r++){let i=t*62+r*9.854,a=(r%2?1:-1)*(n?5.68+3.52*y9(i):7.43+.66*y9(i)),o=n?.023+y9(i+13)**4*.088:.028,s=n?.087*G.smoothstep(_9(a),6.55,9.45):0;h.position.copy(e.roadside(t+y9(i+39),a,s)),h.rotation.set(.21,y9(i+9)*6,.14),h.scale.set(o,.67*o,o*.79),h.updateMatrix(),p.push(h.matrix.clone()),m.push(new U(l?9933190:[0xa8866a,9865594,,0xb4bcc2,,0xb3a68e][e.id]??9933190).multiplyScalar(.36+y9(i+8)))}}let g=new vr(new si(1,0),new fa,p.length);p.forEach((e,t)=>{let n=p.length-t-1;g.setMatrixAt(n,e),g.setColorAt(n,m[t])}),g.userData.skipProbe=!0,g.name=`loose-gravel`,g.receiveShadow=!0,t.add(g)}function S9(e,t,n,r,i,a,o,s){if(t<98||i.works||i.deck||i.gap||i.ramp||i.landing||i.cave)return;let c=t+n*3743+e*637,l=e===2||e===4,u=e===3,d=e===5;if(e===1&&y9(c+328)<.61)return;let f=h9(.078*t+n*1.98)+.65*g9(t*.19+e),p=(l||u)&&y9(c+716)<(u?.27:.24)&&f>(u?.29:-.44);if(!p&&(!s||u||f+y9(c+1)<(l?.07:.49))||e===2&&t%610<79)return;let m=p?u?4:6+Math.floor(3*y9(c+113)):1+Math.floor((d?2:4)*y9(c+2)),h=!p&&f>.48&&y9(c+375)<.6;g(m,c,1),h&&(g(m===1?2:m-1,c+301,.54),!d&&m<4&&f>1&&g(m+1,c+452,.72));function g(e,n,i){let s=r(t,e).clone();if(d&&s.y<-2.71)return;let[c,f,m,h]=b9[p?u||y9(n+14)>.28?1:0:l?y9(n+14)>.42?4:3:d?8:y9(n+13)>.37?7:5],g=p?(u?4:8.5)*(1+.91*y9(n+27)):i*(l?1.52:1.08)*(.62+y9(n+88)),_=g*(p?.38+.25*y9(n+56):.85+y9(n+961));s.y-=g*(p?.124:.19);let v=new U(u?0xb9d4ee:p?7969159:l?0x9ead77:d?0xa9ba72:0xd5be90).multiplyScalar(.71+.48*y9(n+95)),y=y9(n+37)*v9,b=new V,x=new V(.073*g*h9(n),g,.039*g*g9(n));for(let e=0;e<2;e++){let t=y+e*v9*.5;b.set(g9(t),0,h9(t)).multiplyScalar(_*.5);let r=s.clone().sub(b),i=s.clone().add(b),l=y9(n+4+e)>.5;o(a,r,i,i.clone().add(x),r.clone().add(x),[(l?m:c)/1254,1-h/1254,(l?c:m)/1254,1-f/1254],v)}}}function C9(e){let t=new Tr,n=new V;return e.userData.showLine=(e,r,i)=>{!e||e.distance>=139||e.distance<=-18||i&&e.s>=i[0]-20&&e.s<=i[1]?t.y=0:(t.set(e.s,e.dir),n.set(e.distance,e.brakeDist,G.smoothstep(r-e.speed,2,5)))},e=>{e.uniforms.guideApex={value:t},e.uniforms.approach={value:n},e.fragmentShader=w9+e.fragmentShader}}var w9=`
 uniform vec2 guideApex;
 uniform vec3 approach;
 void paintGuide(inout vec3 light, vec2 roadPos, float lap, float grains, float worn, float water) {
   // Take the footprint before branching. Derivatives across wrapped
   // five-metre cells would otherwise smear one side of every arrow.
   vec2 pixel=fwidth(roadPos);
   if(guideApex.y==0. || abs(roadPos.x)>5.)return;
   float along=roadPos.y-guideApex.x;
   along-=round(along/lap)*lap;
   if(along < -92. || along > 27.)return;
   float anchor=5.*round(along*.2);
   float ahead=approach.x+anchor;
   float opacity=smoothstep(-2.,6.,ahead)*(1.-smoothstep(78.,132.,ahead));
   if(opacity<=.001)return;
   float centre=guideApex.y*(5.85*exp(-anchor*anchor/729.)-2.45);
   float x=abs(roadPos.x-centre);
   float edge=along-anchor+x/.92-.72;
   float aa=clamp(.52*(pixel.y+pixel.x/.92),.008,1.4);
   float ax=clamp(.54*pixel.x,.006,.21);
   float lateral=1.-smoothstep(.92-ax,.92+ax,x);
   float cover=lateral*clamp((min(.28,edge+aa)-max(-.28,edge-aa))/(2.*aa),0.,1.);
   float markGlow=(1.-smoothstep(.18,.81,abs(edge)))*(1.-smoothstep(.84,1.22,x));
   float ripple=abs(edge+.28+clamp((grains-.12)*1.1,-.12,.13));
   float wet=(1.-smoothstep(.12,1.22,ripple))*(1.-smoothstep(.55,1.23,x))*water;
   if(cover+markGlow+wet<.001)return;
   float warning=smoothstep(approach.y+14.,approach.y+23.,-anchor);
   float brake=1.-smoothstep(approach.y-3.,approach.y+3.,-anchor);
   float zone=smoothstep(-5.,1.,-anchor)*approach.z;
   vec3 heat=mix(vec3(1.,.47,.024),vec3(1.,.042,.008),brake);
   vec3 ink=mix(vec3(.063,.89,.61),heat,zone*(1.-warning));
   float grain=clamp(.78+grains*1.8,.67,1.29);
   float response=mix(grain,1.,smoothstep(.07,.42,aa))*(1.-.19*clamp(worn,0.,1.));
   // Preserve the colour code under a bright sky or a headlight.
   float sky=smoothstep(.16,.78,dot(light,vec3(.21,.72,.07)));
   light*=1.-opacity*cover*(.44+.44*sky);
   light+=ink*opacity*response*(cover*(.95+.21*sky)+.043*markGlow+.096*wet*grain);
 }
`;function T9(e,t,n){let r=fn[e.kit??0],[i,a]=r.exhaust,o=t?.nozzle?i:i*r.breadth,s=t?.bore||t?.outlet?.w||Math.min(.098,o*.68);return n.set(o,a,t?.nozzle||2.405,s)}function E9(e,t,n){if(!e?.power)return 0;for(let r=0;r<4;r++){let i=e.points[r],a=n[r];a.set(i.x,i.y,i.z,1).applyMatrix4(t.matrixWorldInverse);let o=-a.z;if(o<.28||o>26)return 0;a.applyMatrix4(t.projectionMatrix),a.set(a.x/a.w*.5+.5,a.y/a.w*.5+.5,o,.5*t.projectionMatrix.elements[5]*(r%2?.39:.145)/o)}return e.power}var eS=`
 vec3 gridColour(vec3 base, vec2 xy, float grit, float wet, out float filmBreak) {
   filmBreak=0.;
   vec2 pixel=max(.55*fwidth(xy),vec2(.001));
   if(xy.y>3. && xy.y<lapMetres-41.)return base;
   float lane=abs(xy.x);
   float wheel=abs(abs(lane-2.35)-.94);
   float scrub=(1.-smoothstep(.03,.34,wheel))*(.17+.25*smoothstep(.08,.26,grit));
   float flake=smoothstep(.17,.34,grit)*(1.-smoothstep(.04,.21,pixel.y));
   float coverage=0.;
   vec3 paint=vec3(.83,.77,.62);
   if(xy.y<3.){
     vec2 span=min(pixel,vec2(.5));
     float row=smoothstep(1.-span.y,1.+span.y,xy.y);
     float col=smoothstep(.5-span.x,.5+span.x,abs(mod(xy.x-.5,2.)-1.));
     float white=mix(col,1.-col,row);
     white=mix(white,.5,smoothstep(.35,.94,max(pixel.x,pixel.y)));
     paint=mix(vec3(.009,.012,.018),paint,white);
     coverage=(1.-smoothstep(2.-span.y,2.+span.y,xy.y))*
              (1.-smoothstep(9.-span.x,9.+span.x,lane));
   }else{
     // Box-filter the short strokes as they approach subpixel width.
     float x=abs(lane-2.35);
     float y=mod(xy.y+1.,4.)-1.;
     vec2 d=abs(vec2(x-1.38,y-.0675));
     vec2 halfSize=vec2(.05,.0675);
     vec2 line=clamp((halfSize+pixel-d)/max(2.*pixel,vec2(.001)),vec2(0.),min(vec2(1.),halfSize/pixel));
     float side=line.x*(1.-smoothstep(.5-pixel.y,.5+pixel.y,abs(y-.5)));
     float front=line.y*(1.-smoothstep(1.43-pixel.x,1.43+pixel.x,x));
     coverage=max(side,front)*step(lapMetres-40.,xy.y);
   }
   paint*=clamp(.84+grit*1.16,.79,1.13)*(1.-.42*wet);
   // Anti-skid aggregate scatters the reflected sky even on the wet grid.
   filmBreak=coverage*(.96-scrub-.38*flake);
   return mix(base,paint,filmBreak);
 }
`,tS=`
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 float impound(vec2 road,float grit,float rut,float dirt,float shoulder,float distanceZ){
   vec2 basin=road*vec2(.091,.044);
   float depth=textureLod(macro,basin,4.6).r;
   vec2 runoff=vec2(.211*road.x+.039*road.y,.073*road.y);
   float drainage=textureLod(macro,runoff+depth*.34,3.3).g;
   float head=depth*.91+drainage*.64+.008*shoulder+.009*rut*dirt;
   float rim=(TRACK_ID==2?.019:.005)+.024*smoothstep(16.,48.,distanceZ);
   float level=TRACK_ID==2?.137:TRACK_ID==4?.153:.158;
   return smoothstep(level-rim,level+rim,head+(TRACK_ID==2?.007:.052)*(grit-.08));
 }
 #endif
`,nS=`
 vec3 binderLine(vec2 metres,float grit,float noise){
   vec2 tile=floor((metres+vec2(1.6,4.))/vec2(5.6,21.));
   vec2 at=metres+vec2(1.6,4.)-(tile+.5)*vec2(5.6,21.);
   vec3 seed=fract(vec3(tile.xyx)*vec3(.163,.147,.119));
   seed+=dot(seed,seed.yzx+18.37);
   seed=fract((seed.xxy+seed.yzz)*seed.zyx);
   float footprint=clamp(fwidth(metres.x)+.22*fwidth(metres.y),.006,.36);
   float close=1.-smoothstep(.058,.19,footprint);
   float x=at.x+(seed.x-.5)*1.82+at.y*(seed.y-.5)*.23;
   float y=at.y+(seed.z-.5)*6.3;
   vec2 cut=abs(vec2(x,y))-vec2(.52+.91*seed.y,1.17+seed.x*4.9);
   float rim=max(cut.x,cut.y)+.32*(grit-.15)+.098*(noise-.21);
   float activePatch=smoothstep(.39,.51,seed.z);
   float fresh=(1.-smoothstep(-footprint,footprint,rim))*activePatch;
   float strip=abs(x+.31*sin(at.y*1.62+seed.z*17.)+.63*(noise-.16)+.33*(grit-.13));
   float split=max(strip,.59*(abs(y)-4.3));
   float tar=min(abs(rim)+(1.-activePatch),abs(split)+activePatch);
   float line=(1.-smoothstep(.012,.048+footprint,tar))*.05/(.05+footprint);
   return vec3(fresh*mix(.43,1.,close),line*close,seed.y);
 }
`,rS=`
 uniform sampler2D sunMask;
 vec3 sunTransmission(vec2 metres){
   vec2 size=vec2(textureSize(sunMask,0));
   float row=metres.y*8./lapMetres;
   vec2 p=vec2(metres.x*9.,row*(size.y-16.))/size;
   vec2 coord=(vec2((floor(row)+.5)*size.x*.125+metres.x*9.,8.+fract(row)*(size.y-16.)))/size;
   float blocker=textureGrad(sunMask,coord,dFdx(p),dFdy(p)).r;
   float edge=smoothstep(7.32,9.35,abs(metres.x));
   return (1.-edge*edge*.29)*(1.-blocker*vec3(.49,.404,.318));
 }
`;function iS(e,t,n){if(n){let t=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+`-surfacing`,e.onBeforeCompile=(e,r)=>{t(e,r),e.uniforms.weatherMap={value:n};let i=k?`#include <lights_phong_fragment>`:`#include <lights_physical_fragment>`;e.fragmentShader=`uniform sampler2D weatherMap;
`+e.fragmentShader.replace(i,`
        // Project one physical wear chart onto both rendering paths.
        // Rotate away from the paving seam and break up the footprint.
        vec2 roadChart=mat2(.119,.077,-.077,.119)*road;
        roadChart+=.036*sin(road.yx*vec2(.25,.51))+.051*drainage;
        vec3 defects=texture2D(weatherMap,roadChart).rgb;
        float edgeDist=smoothstep(5.8,8.9,abs(x));
        float bond=smoothstep(.048,.27,drainage+.31*edgeDist);
        float footprint=1.-smoothstep(.051,.24,fwidth(s));
        float exposedStone=defects.g*(.38+.62*bond);
        float split=defects.r*(.12+.88*bond)*(1.-dirt);
        float gritStone=defects.b*(.36+.64*max(dirt,edgeDist));
        float loss=clamp((.78*split+${k?`.56`:`.1`}*exposedStone+.34*gritStone)*footprint,0.,1.);
        vec3 ballast=mix(vec3(.076,.068,.055),diffuseColor.rgb*.61,dirt);
        ${k?`diffuseColor.rgb=mix(diffuseColor.rgb,ballast,exposedStone*(1.-dirt)*.71);`:``}
        diffuseColor.rgb*=1.-loss+${k?`.57`:`.34`}*gritStone*footprint;
        float relief=(.006*gritStone-.013*split-.004*exposedStone)*footprint${k?``:`*.3`};
        vec3 rx=dFdx(-vViewPosition),ry=dFdy(-vViewPosition);
        vec3 gx=cross(ry,normal),gy=cross(normal,rx);
        float handed=dot(rx,gx);
        vec3 displaced=gx*dFdx(relief)+gy*dFdy(relief);
        normal=normalize(normal-sign(handed)*displaced/max(abs(handed),1.e-7));
        ${k?`specularStrength*=1.-.65*loss;`:`roughnessFactor=mix(roughnessFactor,.84,.12*loss);`}
        ${i}`)}}return t&&(e.defines.ROAD_MASK=1),t&&e.addEventListener(`dispose`,()=>t.dispose()),e}function aS(e,t,n,r){let i=new ca({map:R.race.map,normalMap:R.race.normalMap,normalScale:new Tr(.92,.92),specular:6579300,shininess:28}),a=Array.from({length:4},()=>new Si),o=new Float32Array(a.length),s=a.map(()=>new Si);i.addEventListener(`dispose`,()=>n.map.dispose()),i.userData.lightRoad=(e,t,r)=>{n.update(e,r);let i=0;for(let n of e.cars)if(!(n.dead||n.flight||n.ghost||Math.abs(e.gap(e.player,n))>62)&&(o[i]=n.thrust,n.thrust>.06&&T9(n,t?.[n.id]?.userData,s[i]),a[i++].set(n.x,n.s,Math.sin(n.yaw),n.braking?1:.32),i===a.length))break;for(;i<a.length;)a[i++].w=0},i.defines={...i.defines,TRACK_ID:e.id};let c=C9(i);return i.onBeforeCompile=i=>{r&&(i.uniforms.sunMask={value:r}),Object.assign(i.uniforms,{climate:{value:[.015,.24,.91,.18,.43,.095][e.id]},tailLamps:{value:a},exhaustPower:{value:o},pipes:{value:s},macro:{value:t},traceMap:{value:n.map},earth:{value:(R.local||R.rally).map},worn:{value:R.wear||R.race.map},surfaceBump:{value:(R.local||R.rally).normalMap},lapMetres:{value:e.length}}),i.vertexShader=`attribute vec4 surface;attribute vec2 roadWidth; varying vec4 pavingData;
`+i.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
pavingData=vec4(surface.x,surface.y,roadWidth);`),i.vertexShader=i.vertexShader.replace(`#include <uv_vertex>`,`
      #include <uv_vertex>
      vNormalMapUv = uv * vec2(.154,.107) + vec2(.03*sin(uv.y*.049),0.);
    `),i.fragmentShader=`
 varying vec4 pavingData;
 uniform sampler2D macro,traceMap,earth,worn,surfaceBump;
 uniform float lapMetres,climate;
 ${r?rS:``}
 ${nS}
 ${tS}
 ${eS}
 uniform vec4 tailLamps[4],pipes[4];
 uniform float exhaustPower[4];
 `+i.fragmentShader.replace(`#include <map_fragment>`,`
 vec2 road=vMapUv;
 float x=road.x,s=road.y;
 float lane=x*pavingData.z;
 float center=abs((lane+.5*pavingData.w)/(pavingData.z-abs(pavingData.w)/18.6));
 float aa=max(fwidth(center)*.61,.004);
 float dash=(1.-smoothstep(1.86,2.08,abs(mod(s+4.5,9.)-4.5)))*step(3.,s);
 float stripe=max(dash*(1.-smoothstep(.073-aa,.073+aa,abs(center-4.38))),
                   1.-smoothstep(.088-aa,.088+aa,abs(center-8.21)));
 float median=1.-smoothstep(.058-aa,.058+aa,abs(center-.132));
 float grain=texture2D(macro,road*vec2(.43,.19)).r;
 float drainage=texture2D(macro,road*vec2(.064,.042)).r;
 vec3 asphalt=texture2D(map,vNormalMapUv).rgb;
 vec3 chips=texture2D(map,road*.52).rgb;
 // Tie the colour and relief of the road cut to the same local scan.
 vec2 drift=vec2(.105*sin(s*.087),.066*sin(x*.51+s*.058));
 vec2 soilChart=road*.18+drift;
 vec3 earthColor=texture2D(earth,soilChart).rgb;
 float lineOffset=x-pavingData.y+.67*sin(.038*s)+.19*sin(.109*s);
 float groove=abs(abs(lineOffset)-1.01);
 float rubber=1.-smoothstep(.06,.56,groove);
 float ridge=1.-smoothstep(.08,.38,abs(groove-.47));
 float paired=abs(abs(x+3.68*sign(-x)+.49*sin(s*.091)+.29*sin(s*.033))-1.03);
 float winding=min(groove,paired+.028);
 float trackBed=(1.-smoothstep(.075,.32,winding+.09*grain))*(.41+.59*smoothstep(.042,.21,drainage+.46*grain));
 float dirt=smoothstep(.24,.82,pavingData.x+.44*(grain-.14));
 float shoulder=smoothstep(6.4,9.34,abs(x)+grain*1.8);
 // The long wave follows runoff. A second scale exposes aggregate between
 // paired tyre grooves without adding a second surface or a decal pass.
 float mottling=smoothstep(.074,.26,drainage+.31*grain+.14*chips.g);
 float grit=smoothstep(.043,.29,chips.g*.79+grain*.61);
 float polish=smoothstep(.072,.25,drainage+.49*grain)*rubber;
 float wet=climate*clamp(.16+.93*smoothstep(.065,.24,drainage+.21*grain)-.12*rubber,0.,1.);
 float seam=abs(mod(s+.07*sin(x*2.)+grain*.41,17.)-8.5);
 float closeDetail=1.-smoothstep(.042,.22,fwidth(s));
 float seal=(1.-smoothstep(.019,.057+fwidth(s),seam))*closeDetail;
 asphalt=mix(asphalt,chips,.34)*(2.38+4.5*grain-.55*rubber-.86*seal);
 asphalt*=1.-.31*wet+.82*shoulder;
 asphalt=mix(asphalt,earthColor,.23*shoulder);
 // Worn road paint and scattered aggregate. The chip pattern fades
 // before it becomes smaller than a pixel at grazing angles.
 float aggregateEdge=closeDetail*smoothstep(.095,.28,grain+.4*chips.g);
 stripe*=clamp(.64+grain*2.9-.28*rubber-.45*aggregateEdge,.2,1.);
 median*=1.-.41*aggregateEdge;
 asphalt*=1.-.36*shoulder*aggregateEdge;
 vec3 soil=earthColor*vec3(1.56,1.12,.83);
 vec3 gravel=texture2D(earth,vec2(.38*x+.12*s,.38*s-.12*x)).rgb;
 float sediment=smoothstep(.12,.47,earthColor.g+.47*gravel.g+.29*grain);
 asphalt*=.83+.26*mottling+.158*grit*closeDetail-.17*polish;
 asphalt=mix(asphalt,gravel*vec3(.93,.84,.72),.33*shoulder*sediment);
 float gravelBed=clamp(.29+shoulder*.36+.31*ridge+.21*mottling-.34*rubber,0.,1.);
 soil=mix(soil,gravel*vec3(1.52,1.21,.98),gravelBed);
 soil*=.67+.46*mottling+.37*grit*closeDetail+.24*ridge-.17*polish;
 #if TRACK_ID == 3
 soil=vec3(.51,.61,.72)*(.68+grain+earthColor.g*.61+gravel.r*.48);
 float hardpack=clamp(.52*rubber+.34*mottling+.36*grit-.22*ridge-.45*shoulder,0.,1.);
 soil=mix(soil,vec3(.114,.21,.312)*(.67+gravel.g+grain),hardpack*.73);
 wet=max(wet,dirt*hardpack*.72);
 asphalt=mix(asphalt,soil,.32);
 #elif TRACK_ID == 2 || TRACK_ID == 4
 asphalt*=vec3(.58,.69,.79);
 soil*=mix(vec3(.58,.49,.44),vec3(.95,.91,.83),sediment);
 #if TRACK_ID == 2
 wet=max(wet,.89*smoothstep(.11,.25,drainage+.37*grain-.057*ridge));
 soil*=1.-wet*.38;
 #endif
 #elif TRACK_ID == 5
 soil*=vec3(1.35,1.51,1.48);
 soil*=1.-.23*smoothstep(.18,.27,drainage+grain*.4);
 #elif TRACK_ID == 0
 soil*=mix(vec3(.91,.69,.51),vec3(1.33,1.08,.82),sediment);
 #endif
 // A worn surface scan supplies exposed stones. Break up the repeat
 // with staggered repair strips and silt along the softened joins.
 vec2 wearUV=road*vec2(.163,.138)+vec2(.142*sin(.083*s),.024*x);
 vec3 wornBed=texture2D(worn,wearUV).rgb;
 float scoured=smoothstep(.025,.118,wornBed.g+.077*grain);
 vec3 repaired=binderLine(road,grain,drainage);
 float repairPatch=repaired.x;
 float jointMask=repaired.y;
 #if TRACK_ID==3
 float salt=smoothstep(.045,.31,wornBed.g);
 soil*=.67+.49*salt+.36*wornBed.g;
 soil=mix(soil,vec3(.092,.213,.336)*(wornBed.b+.41),rubber*(.37+.38*hardpack));
 asphalt=mix(asphalt,wornBed*vec3(.91,1.1,1.31),.46);
 #else
 vec3 stoneGrain=wornBed*vec3(1.04,1.31,1.62);
 asphalt=mix(asphalt,stoneGrain,clamp(.27+.29*shoulder+.19*scoured-.19*polish,.09,.79));
 asphalt=mix(asphalt,asphalt.bgr*vec3(.80,.85,.87),.29*repairPatch);
 asphalt*=1.-(.23+.25*repaired.z)*repairPatch-.63*jointMask;
 wet=clamp(wet+.32*jointMask+.074*repairPatch,0.,1.);
 soil*=.83+.41*scoured+.25*ridge-.18*rubber;
 #endif
 float sweep=texture2D(macro,vec2(x*.41+drainage*.23,s*.038)).r;
 float crackle=smoothstep(.027,.119,wornBed.g+.21*grain);
 asphalt*=.65+.69*crackle+.18*closeDetail*grit;
 float binderWear=smoothstep(.052,.166,sweep+.32*grain);
 float pebbles=smoothstep(.064,.198,grain+.42*chips.g+.21*gravel.r);
 float loose=clamp(.13+.67*shoulder+.28*ridge+.39*binderWear-.27*trackBed,0.,1.);
 // Torn edges of compacted lines and a broken lip against the loose bed.
 float trackLip=1.-smoothstep(.012,.088,abs(winding-.21+grain*.081));
 float stamp=abs(fract(s*5.6+winding*2.7+.11*grain+sign(lineOffset)*.19)-.5);
 float printFade=1.-smoothstep(.041,.119,fwidth(s));
 float stampMask=trackBed*(1.-smoothstep(.11,.26,stamp))*printFade;
 soil*=.76+.43*loose+.28*pebbles+.17*trackLip-.31*stampMask-.22*trackBed;
 asphalt*=.81+.29*binderWear+.13*pebbles-.15*trackBed;
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 float pool=impound(road,grain,trackBed,dirt,shoulder,vViewPosition.z);
 #if TRACK_ID==2
 wet=clamp(.21+.26*wet+.61*pool-.12*trackBed,0.,1.);
 soil=mix(soil,vec3(.034,.031,.027)*(.36+pebbles+gravel.g),.46);
 #else
 wet=mix(wet,.85,pool);
 #endif
 asphalt*=1.-.39*pool;
 soil*=1.-.39*pool;
 #endif
 stripe*=1.-.35*closeDetail*scoured;
 asphalt=mix(asphalt,vec3(.49,.47,.405),stripe*(.46+grain));
 asphalt=mix(asphalt,vec3(.76,.422,.068),median*(.55+grain));
 vec4 marks=texture2D(traceMap,vec2(.5+lane/24.,s/lapMetres));
 float lug=abs(fract(5.95*s+1.14*abs(marks.a-.5)+.13*grain)-.5);
 float tread=(1.-smoothstep(.09,.25,lug))*closeDetail;
 // Scrub arcs extend downhill into the braking zone. Material banked
 // at the tyre edge catches light on one side and shades the return.
 float treadDepth=marks.r*(.34+.4*tread);
 float tyreSign=marks.a*2.-1.;
 float wear=mix(marks.b*.53,treadDepth-marks.g*.26,dirt);
 float brakeZone=smoothstep(.84,2.93,abs(pavingData.y))*smoothstep(.07,.8,sin(.127*s+.35));
 float scrubPair=abs(abs(lineOffset+.27*sin(s*.117)+.18*grain)-1.01);
 float skid=(1.-smoothstep(.065,.164,scrubPair))*brakeZone*(.32+.54*binderWear);
 asphalt*=1.-.45*skid;
 float apron=smoothstep(6.36,8.93,abs(x)+.51*grain);
 float looseGrit=smoothstep(.14,.32,gravel.g+.48*grain)*apron;
 asphalt=mix(asphalt,gravel*vec3(.57,.49,.42),.42*looseGrit);
 wet*=1.-.45*looseGrit;
 wear*=1.-smoothstep(24.,65.,vViewPosition.z);
 wet*=1.-.43*marks.b;
 vec3 coat=mix(asphalt,soil*(.89+grain-.21*rubber),dirt);
 float paintBed;
 diffuseColor.rgb*=gridColour(coat,vec2(lane,s),grain,wet,paintBed)*(1.-wear);
 diffuseColor.rgb*=1.-.48*smoothstep(8.3,9.47,abs(x));
 `).replace(`#include <normal_fragment_maps>`,`
 #include <normal_fragment_maps>
 // Match the normal to the loose material in dirt sections, rather
 // than reflecting the underlying asphalt through snow and gravel.
 vec3 ground=texture2D(surfaceBump,soilChart).xyz*2.-1.;
 float rutSide=sign(lineOffset)*(abs(lineOffset)-1.01);
 ground.x+=closeDetail*(.23*sign(rutSide)*(trackLip-trackBed)-.51*tyreSign*treadDepth);
 ground.y+=.28*marks.r*(.5-tread)*closeDetail;
 ground.y+=stampMask*(stamp-.11)*2.;
 vec3 nSoil=normalize(tbn*vec3(ground.xy*1.34,max(.24,ground.z)));
 normal=normalize(mix(normal,nSoil,dirt*.88));
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 normal=normalize(mix(normal,normalize(vNormal),pool*.92));
 #endif
 `).replace(`#include <specularmap_fragment>`,`
 float specularStrength=(.22+wet*1.08+grain*.65+.43*polish+jointMask*.41*(1.-dirt)+skid*.12-.14*looseGrit)*(1.-(.86-.39*wet)*dirt);
 `).replace(`#include <opaque_fragment>`,`
 vec3 eye=normalize(vViewPosition);
 float fresnel=pow(1.-clamp(dot(eye,normal),0.,1.),4.);
 outgoingLight+=vec3(.28,.41,.58)*(.128+.28*wet)*fresnel*(1.-.83*dirt);
 float aggregate=clamp(.77+2.13*grain,.71,1.37);
 outgoingLight*=mix(aggregate,1.,smoothstep(17.,56.,vViewPosition.z));
 ${r?`outgoingLight*=sunTransmission(road);`:``}
 if(vViewPosition.z<60.){
   for(int j=0;j<4;j++){
     vec4 lamp=tailLamps[j];
     float gap=lamp.y-s;
     gap-=round(gap/lapMetres)*lapMetres;
     if(lamp.w==0. || gap<1.7 || gap>9.)continue;
     float dx=abs(abs(lane-lamp.x+lamp.z*2.2)-.73);
     float along=abs(gap-2.32);
     float tail=exp(-along*2.-4.1*dx);
     float glint=wet*exp(-.46*along-7.4*dx)*(.45+grain*3.);
     outgoingLight+=vec3(1.,.035,.012)*lamp.w*(.27*tail+glint);
     if(exhaustPower[j]>.06){
       // Fold the two lobes into one symmetric footprint on tablet.
       vec4 fit=pipes[j];
       float span=abs(abs(lane-lamp.x+lamp.z*gap)-fit.x);
       float dist=abs(gap-fit.z-.61*exhaustPower[j]);
       float radius=.15+.48*fit.y+fit.w;
       float lightPool=exp(-1.87*dist-span*span/(radius*radius));
       float trail=wet*exp(-.54*dist-7.4*span)*(.45+grain*3.);
       outgoingLight+=vec3(.022,.31,1.16)*exhaustPower[j]*(.57*lightPool+1.42*trail)/(.82+1.6*fit.y);
     }
   }
 }
 paintGuide(outgoingLight,vec2(lane,s),lapMetres,grain,rubber,wet);
 #include <opaque_fragment>
 gl_FragColor.a=1.-wet*(1.-.53*dirt)*(.94-.26*rubber);
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 gl_FragColor.a=min(gl_FragColor.a,1.-pool*(.97-.17*trackBed-.14*pebbles-.18*marks.b));
 #endif
 gl_FragColor.a=mix(gl_FragColor.a,1.,.65*paintBed);
 `),c(i)},i}function oS(e,t,n,r,i,a){let o=v8(e,r,!k);if(k)return iS(aS(e,t,o,i),i,a);let s=fe(`race`,0xffffff,.82,1);R.paving&&Object.assign(s,R.paving),s.aoMap=null,s.roughnessMap=null,s.side=0;let c=Array.from({length:8},()=>new Si(0,0,0,0)),l=c.map(()=>new Si),u=c.map(()=>new Si),d=c.map(()=>new Si),p=Array.from({length:4},()=>new Si),m=p.map(()=>new Si),h=p.map(()=>new Si),g=p.map(()=>new Si),_=new Float32Array(c.length),v=c.map(()=>new Si);s.addEventListener(`dispose`,()=>o.map.dispose()),s.userData.lightRoad=(t,n,r)=>{o.update(t,r);let i=0;for(let e=0;e<t.traffic.length;e++){let n=t.traffic[e];if(n.dead||n.ghost||Math.abs(t.gap(t.player,n))>83)continue;let a=r?.[e];if(a){let[e,t]=a.lenses;m[i].copy(e).setW(.42),h[i].copy(t).setW(Math.cos(n.yaw)),g[i].copy(a.power)}else m[i].set(.74,.7,n.halfLength,.42),h[i].set(.74,.7,n.halfLength,Math.cos(n.yaw)),g[i].setScalar(n.alpha);if(p[i++].set(n.x,n.s,Math.sin(n.yaw),n.braking?1:.24),i===p.length)break}s.userData.civilCount.value=i;let a=0;for(let r of t.cars){if(r.id&&(r.dead||Math.abs(t.gap(t.player,r))>124))continue;let i=(r.s%e.length+e.length)%e.length,o=!r.dead&&!r.flight&&(!r.finish||r.runout<8);_[a]=o?r.thrust:0,T9(r,n?.[r.id]?.userData,v[a]);let s=n?.[r.id]?.userData,f=s?.lensAnchors;f?(l[a].set(f.getX(8),f.getY(8),-f.getZ(8),+!!s.warmBeam),u[a].set(f.getX(12),f.getY(12),f.getZ(12),Math.cos(r.yaw))):(l[a].set(.68,.72,2.32,0),u[a].set(.73,.74,2.32,Math.cos(r.yaw)));let p=s?.finish?.glow;for(let e=0;e<4;e++)d[a].setComponent(e,1-G.smoothstep(p?.[e]??0,9,29));c[a++].set(r.x,i,Math.sin(r.yaw),o?r.braking?1:.24:0)}s.userData.lampCount.value=a},s.userData.civilCount={value:0},s.userData.lampCount={value:0},s.defines={...s.defines,TRACK_ID:e.id,HAS_PAVING:+!!R.paving,SHELL_SAND:+(R.local?.map.userData.surface===`beach`),MATCHED_PAVING:+!!R.paving?.aoMap,CHIP_BED:+!!R.chips};let y=C9(s);return s.onBeforeCompile=r=>{i&&(r.uniforms.sunMask={value:i});let a={...R.chips&&{chipsMap:R.chips.map},traceMap:o.map,macro:t,binder:R.paving?.aoMap??R.race.aoMap,worn:R.wear||R.race.map,...!R.chips&&{mud:R.muddy_tracks.map},mudN:R.muddy_tracks.normalMap,earth:(R.local??R.rally).map,earthN:(R.local??R.rally).normalMap},b=Object.keys(a).map(e=>(r.uniforms[e]={value:a[e]},`uniform sampler2D `+e+`;`)).join(`
`);r.uniforms.climate={value:[0,.24,.76,.28,.37,.08][e.id]},r.uniforms.tailLamps={value:c},r.uniforms.headLens={value:l},r.uniforms.tailLens={value:u},r.uniforms.lensPower={value:d},r.uniforms.jetPower={value:_},r.uniforms.pipes={value:v},r.uniforms.civilLights={value:p},r.uniforms.civilHeads={value:m},r.uniforms.civilTails={value:h},r.uniforms.civilPower={value:g},r.uniforms.civilCount=s.userData.civilCount,r.uniforms.lampCount=s.userData.lampCount,r.uniforms.lapMetres={value:e.length},r.uniforms.sunTime=n,e.id===2&&(r.uniforms.washPhase={value:o.phase}),r.vertexShader=`attribute vec4 surface; varying vec4 vSurface;attribute vec2 roadWidth;varying vec2 vWidth;
`+r.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSurface=surface;vWidth=roadWidth;`),r.fragmentShader=b+`
 const float zone=float(TRACK_ID),freshPaving=float(HAS_PAVING);
 uniform float climate,sunTime,lapMetres;
 #if TRACK_ID==2
 uniform vec2 washPhase;
 #endif
 ${i?rS:``}
 ${tS}
 ${eS}
 uniform vec4 tailLamps[8];
 uniform vec4 headLens[8],tailLens[8],lensPower[8];
 uniform float jetPower[8];
 uniform vec4 pipes[8];
 uniform vec4 civilLights[4],civilHeads[4],civilTails[4],civilPower[4];
 uniform int civilCount,lampCount;
 varying vec2 vWidth;
 varying vec4 vSurface;
 float pairTrack(float x){return abs(abs(x)-1.01);}
 float stripWear(float x,float w){return 1.-smoothstep(.054,w,pairTrack(x));}
 `+r.fragmentShader.replace(`#include <map_fragment>`,`
 vec2 road=vMapUv;
 float s=road.y,x=road.x;
 float closeUp=1.-smoothstep(19.,64.,length(vViewPosition));
 float cloud=texture2D(macro,road*vec2(.067,.029)).r;
 float stones=texture2D(macro,road*.297).r;
 float grit=texture2D(macro,road*.813).r;
 float field=clamp(cloud*3.8+stones*1.6,.0,1.);
 float shoulder=smoothstep(6.77,9.7,abs(x)+field*.99);
 // A paved section stays paved: broad stains must not cross the threshold.
 float dirt=smoothstep(.26,.83,vSurface.x+.58*(field-.48)*smoothstep(.02,.2,vSurface.x));
 // Rolling wheel paths diverge at different rates and cut toward the apex.
 float path=x-vSurface.y;
 float lane1=path+.67*sin(.038*s)+.19*sin(.109*s);
 float lane2=x-3.73+.69*sin(.074*s-.8)+.19*sin(.156*s);
 float lane3=x+3.82+.48*sin(.116*s+1.7)+.29*cos(.063*s);
 float trackWeight=max(stripWear(lane1,.63),max(stripWear(lane2,.52)*.76,stripWear(lane3,.51)*.81));
 // Signed lateral distance to the nearest tyre, in track metres.
 float contact=pairTrack(lane1)<pairTrack(lane2)?lane1:lane2;
 contact=pairTrack(contact)<pairTrack(lane3)?contact:lane3;
 float offsetTyre=contact-(contact<0.?-1.01:1.01);
 float groove=abs(offsetTyre);
 // Individual wheel passes fade at different rates. Keep the channels
 // aligned with the normal, including where sand has filled a section.
 float trackAge=smoothstep(.055,.238,cloud+.48*stones+.27*grit);
 float rut=(1.-smoothstep(.068,.295,groove+stones*.29))*(.42+.58*trackAge);
 float drainage=texture2D(macro,road*.052+vec2(.415,.17)).r;
 float water=smoothstep(.46,.69,drainage*2.14+field*.25+vSurface.z*.15+rut*.095);
 float wet=water*climate;
 // A continuous, eroded road marking, broken where the asphalt ends.
 float laneX=x*vWidth.x;
 float centerX=(laneX+.5*vWidth.y)/(vWidth.x-abs(vWidth.y)/18.6);
 float dashed=(1.-smoothstep(1.86,2.08,abs(mod(s+4.5,9.)-4.5)))*step(3.,s);
 float brush=abs(centerX+.016*(grit-.14)+.006*sin(s*3.5));
 float bandWidth=max(fwidth(centerX)*.61,.004);
 float stripe=max(dashed*(1.-smoothstep(.073-bandWidth,.073+bandWidth,abs(brush-4.38))),
                   1.-smoothstep(.088-bandWidth,.088+bandWidth,abs(brush-8.21)));
 float flaked=smoothstep(.055,.29,grit*.85+stones+.55*cloud);
 float paintWear=mix(.29,.9,flaked)*(1.-smoothstep(.09,.53,dirt))*(1.-.78*rut);
 stripe*=paintWear;
 float median=paintWear*(1.-smoothstep(.058-bandWidth,.058+bandWidth,abs(brush-.132)));
 vec2 stud=vec2(centerX,mod(s+3.,6.)-3.);
 float reflector=(1.-smoothstep(.043,.081+bandWidth,length(stud)))*(1.-dirt)*closeUp;
 if(zone==2.)wet=clamp(.23+.63*water+.12*field-.09*trackWeight,0.,.84);
 if(zone==4.)wet+=.048+.15*vSurface.w;
 // Compress fine grit beneath the racing line. The shaded shoulder retains loose aggregate.
 vec2 pebbleUV=road*vec2(.61,.42);
 // Sample the local bank at the same scale as its gravel normal. This
 // also keeps a sampler free for the circuit's indirect lighting.
 vec3 pebble=texture2D(earth,pebbleUV).rgb;
 vec2 patchUV=road*vec2(.154,.107)+freshPaving*vec2(.034*sin(s*.049)+.007*cloud,.022*sin(x*.61));
 #if MATCHED_PAVING
 // Ground distance is in metres. Keep the measured 2.5 m grain size,
 // using a second, wider footprint to break up the repeated paving.
 vec2 aggregateUV=road*.4;
 patchUV=road*.19+vec2(.143*sin(s*.074),.023*sin(x*.55));
 vec3 scan=texture2D(binder,aggregateUV).rgb;
 vec2 pavement=vec2(clamp(.82+(scan.r-.79)*1.42,.1,1.),clamp(.56+2.08*(scan.g-.744),.14,.95));
 float recess=clamp((.56-scan.b)*5.,-.46,.62);
 vec3 grain=texture2D(map,aggregateUV).rgb;
 vec3 paving=texture2D(map,patchUV).rgb;
 vec3 neutralize=vec3(.94,1.045,1.22);
 grain*=neutralize*(.332-.138*recess);
 paving*=neutralize*.323;
 #else
 vec3 paving=texture2D(map,patchUV).rgb;
 vec2 pavement=texture2D(binder,patchUV).rg;
 vec3 grain=texture2D(map,road*.614).rgb;
 paving*=mix(1.,.245,freshPaving);
 grain*=mix(1.,.219,freshPaving);
 #endif
 float polish=trackWeight*(.36+.53*vSurface.z);
 vec3 tar=paving*1.38+grain*1.02;
 tar*=.63+clamp(stones*3.+grit*1.68,.06,.83);
 // Rubber builds up where riders brake, with pairs of long, fading skid arcs.
 float braking=smoothstep(.29,.87,vSurface.z)*smoothstep(-.6,.41,sin(s*.139+.7));
 float twinLines=1.-smoothstep(.068,.156,pairTrack(lane1+.33*sin(s*.117)+.16*stones));
 float rubber=braking*twinLines*(.42+.37*field);
 tar*=1.-.48*polish-.46*rubber;
 float edge=abs(abs(x+.034*field)-4.19);
 tar*=.99-.33*(1.-smoothstep(.007,.027,edge));
 // Repaired cuts, sealed cracks and fragmented edges.
 vec3 seed=fract(sin(floor(s/18.)*vec3(2.73,8.62,1.34))*3271.1);
 vec2 q=vec2(x-12.*(seed.x-.5),mod(s,18.)-5.-8.*seed.y);
 q.x+=q.y*(seed.y-.5)*.22;
 vec2 box=abs(q)-vec2(.53+seed.z*1.23,.95+2.64*seed.x);
 float sd=max(box.x,box.y)+.31*(stones+grit-.21);
 float repair=step(.28,seed.z)*(1.-smoothstep(-.034,.034,sd));
 float seal=(1.-smoothstep(.025,.069,abs(sd)))*step(.28,seed.z);
 float branch=abs(mod(x+.22*sin(s*2.)+.29*sin(s*.83)+.28*field+stones,7.1)-3.55);
 seal+=.76*(1.-smoothstep(.004,.035,branch))*smoothstep(.36,.63,field)*closeUp;
 tar=mix(tar,grain*1.16,repair*.74);
 tar*=1.-.53*seal;
 // Stretched, worn strips of asphalt and dusty singed shoulders. Split
 // the broad bands from the small aggregates so both survive at speed.
 float sweep=texture2D(macro,vec2(x*.36+.025*field,s*.031)).r;
 float dust=clamp(.32*field+.74*shoulder+.56*sweep-.26*polish,.0,1.);
 float tarWear=clamp(.26+.73*polish+.32*rubber+.24*repair-.55*sweep,0.,1.);
 tar*=mix(.71,1.31,smoothstep(.05,.24,sweep))*(.42+.58*pavement.r);
 tar=mix(tar,tar*vec3(1.52,1.19,.9)+vec3(.039,.022,.008),dust*dust);
 tar*=1.-.36*smoothstep(7.45,9.36,abs(x));
 tar=mix(tar,pebble*vec3(2.3,1.67,1.17),shoulder*smoothstep(.12,.85,field));
 // The photographed aggregate follows the road. Change the lateral offset
 // slowly and let tyre paths and patched areas interrupt the repeat.
 vec2 wearUV=road*vec2(.151,.136)+vec2(.185*sin(s*.072),.021*x);
 vec3 wearSample=texture2D(worn,wearUV).rgb;
 float looseEdge=smoothstep(5.65,9.45,abs(x)+.86*field+.53*stones);
 float scuff=clamp(.24+.46*looseEdge+.37*drainage-.27*polish-.29*repair,0.,.84);
 if(zone!=3.){
   vec3 aggregate=wearSample*vec3(.67,.94,1.23);
   #if MATCHED_PAVING
     // Expose the older base layer on eroded patches, not on every tile.
     float exposedBase=smoothstep(.048,.112,wearSample.g)*smoothstep(.025,.146,sweep+.055*shoulder);
     scuff=clamp(scuff+.48*exposedBase,0.,.89);
     aggregate=wearSample*vec3(.97,1.02,1.055);
     tar*=1.-.31*recess*closeUp;
     wet=clamp(wet+.41*recess*wet*closeUp,0.,1.);
   #endif
   tar=mix(tar,aggregate*(.71+.86*pavement.r),scuff);
   tar*=1.-.18*trackWeight*(1.-repair);
 }
 // Packed clay, eroded gravel, tyre cuts and standing water have independent specular response.
 vec2 rutUV=vec2((x+.39*sin(.066*s))*.37,s*.227);
 vec3 bed=texture2D(earth,road*.18).rgb;
 #if CHIP_BED
 vec3 clay=texture2D(earth,rutUV).rgb*vec3(.73,.54,.38);
 #else
 vec3 clay=texture2D(mud,rutUV).rgb;
 #endif
 float erosion=clamp(field*.83+trackWeight*.62+rut*.26,.0,1.);
 vec3 soil=mix(bed*vec3(1.29,.86,.63),clay*vec3(1.86,2.41,2.8),erosion);
 float debris=clamp(.75-erosion+.67*shoulder,.07,1.);
 soil=mix(soil,pebble*vec3(2.93,1.91,1.59),debris);
 float tread=1.-smoothstep(.19,.28,abs(fract(road.y*6.55+groove*2.35)-.5));
 soil*=.64+field*.64+.14*trackWeight-rut*(.375+.23*tread*closeUp)+grit*.76;
 float ridge=smoothstep(.15,.32,groove)*(1.-smoothstep(.33,.55,groove));
 soil*=1.+ridge*(.17+.22*field)-.24*trackWeight;
 // Under a dry sky the aggregate holds no water film to mirror it.
 wet*=smoothstep(.1,.45,climate);
 float puddle=clamp(wet*(1.26+.85*dirt),0.,1.);
 vec2 regionUV=road*vec2(.217,.195)+vec2(.035*cloud,.013*stones);
 vec3 localSoil=texture2D(earth,regionUV).rgb;
 float ridgeMask=smoothstep(.16,.49,groove+.11*stones);
 float shoulderMix=clamp(shoulder*.65+debris*.38+.39*ridgeMask+.34*field,0.,1.);
 float frost=0.;
 if(zone==3.){
    frost=clamp(.31+.7*field+.5*shoulder-.38*trackWeight,0.,1.);
    float chips=texture2D(earth,road*.076+vec2(.27,.11)).r;
    float pack=smoothstep(.22,.68,frost*.47+.53*chips+.26*localSoil.r-.49*trackWeight-.16*rut);
    vec3 glaze=mix(vec3(.018,.065,.122),vec3(.128,.29,.41),clamp(.36*field+.53*chips+.36*grain.g,0.,1.));
    vec3 snow=localSoil*vec3(.84,.93,1.06)*(.46+.44*grit+.39*chips);
    soil=mix(glaze,snow,pack)*(.78+.27*field-.31*rut)+.027*ridge;
    frost=pack;
    soil=mix(soil,vec3(.43,.61,.76)*(.42+localSoil.b),.19);
    tar=mix(tar*vec3(.89,1.16,1.46),glaze,.18+.52*shoulder);
    float slush=smoothstep(.32,.85,.25+.77*looseEdge+.44*drainage+.62*wearSample.g-.41*trackWeight);
    tar=mix(tar,vec3(.78,.9,1.)*(.043+wearSample.g*1.22),.18+.73*slush);
    // Clear, compressed ice follows wheel paths. Broken snow gathers in
    // the rough margins. Keep the same samples for colour and smoothness.
    float polishedIce=smoothstep(.26,.86,trackWeight*.58+rut*.37+drainage*.93+.17*field);
    float rimIce=smoothstep(.08,.43,looseEdge+.33*ridge+.2*chips)*(1.-polishedIce);
    tar*=mix(vec3(1.),vec3(.66,.78,.87),polishedIce*(1.-slush));
    tar+=vec3(.068,.083,.097)*rimIce*(.55+chips);
    puddle=mix(.09+.38*polishedIce*(1.-.77*slush),.89-.72*pack,dirt);
 }else if(zone==4.){
    soil=mix(clay*vec3(1.54,1.46,1.22),localSoil*.76,clamp(.085+.73*shoulderMix-.33*trackWeight,.04,.9))*(.62+field*.58-rut*.41);
    soil*=1.-.18*tread*closeUp*rut;
    puddle*=.53;
 }else if(zone==5.){
    vec3 sand=localSoil*mix(vec3(1.62,1.52,1.21),vec3(1.28,1.04,.71),float(SHELL_SAND));
    float wetLine=smoothstep(.39,.69,field+.22*drainage+.18*rut);
    soil=sand*(.76+grit*.72-.22*rut+.16*ridge-.13*rut*tread*closeUp);
    soil*=vec3(1.)-vec3(.31,.33,.29)*wetLine;
    puddle=wetLine*.26*dirt;
    tar=mix(tar,soil,.59*shoulder);
 }
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 float standing=impound(road,grit,rut,dirt,shoulder,vViewPosition.z);
 // Steady rain keeps one film over the whole lane. Depth only changes how
 // smooth it is, so the waterline has no bright, flaking edge.
 puddle=zone==2.?mix(.43+.19*puddle,.96,standing):mix(puddle*.8,.98,standing);
 #if TRACK_ID==2
   // Tyres pump water out of the wheel path. Fine aggregate protrudes
   // through shallow water, but stays submerged in the centre of a pool.
   float drainageCut=clamp(trackWeight*.63+rut*.46,0.,1.);
   float textureBreak=clamp((pavement.r-.76)*1.8+.56*(grit-.13),-.29,.32);
   puddle=clamp(puddle*(1.-drainageCut*(.29-.18*standing))
      -textureBreak*(.55-.48*standing)*closeUp,.17,.97);
 #endif
 #endif
 // Filled longitudinal saw-cuts follow the paving lanes. Small pools collect at the seam.
 float joint=abs(abs(x+.013*sin(s*2.4)+.04*(field-.5))-3.29);
 float sealLine=(1.-smoothstep(.012,.053,joint))*(1.-smoothstep(14.,42.,length(vViewPosition)));
 tar*=1.-.51*sealLine;
 puddle=max(puddle,smoothstep(.1,.45,climate)*climate*.65*sealLine*(1.-dirt));
 if(zone==4.) puddle=max(puddle,.84*smoothstep(.54,.71,.53*field+drainage*1.15+.15*rut+.16*vSurface.w));
 tar=mix(tar,vec3(.49,.47,.405)*(.77+.4*pavement.r),stripe);
 tar=mix(tar,vec3(.76,.422,.068)*(.81+.35*pavement.r),median);
 // Per-wheel fine tracks and wind-blown ripples fade before the pixel footprint exceeds a ridge.
 float detailMask=1.-smoothstep(.05,.21,fwidth(s));
 // The existing height scan drives pits, rolled aggregate and the
 // specular width together. Keep paint and standing water independent.
 float exposed=detailMask*(1.-dirt)*(1.-puddle)*(1.-max(stripe,median));
 float aggregateHeight=clamp((pavement.r-.77)*2.3+(grit-.13)*.9,-.68,.63);
 #if MATCHED_PAVING
   aggregateHeight=clamp(aggregateHeight-recess*.72,-.77,.68);
 #endif
 float rolled=exposed*(.32+.68*tarWear);
 tar*=1.+aggregateHeight*exposed*.47-.22*rolled;
 float sandRipple=sin(road.y*17.+x*4.21+2.9*field+sin(x*1.14+.47*s));
 #if TRACK_ID==5
 // Wind ripples fork, fade and disappear where cars have packed the sand.
 sandRipple=sin(s*13.+1.7*sin(x*.83+.21*s)+1.3*sin(x*2.1-.37*s)+9.*cloud+5.*stones)*smoothstep(.1,.26,drainage+.4*cloud)*(1.-.8*trackWeight);
 #endif
 // Paired herringbone blocks, longitudinal land and displaced lips.
 // Fade the pattern before its pitch falls below a pixel on the horizon.
 float printAA=1.-smoothstep(.038,.115,fwidth(s)+bandWidth*.54);
 float bedEdge=groove+grit*.047;
 float contactBed=(1.-smoothstep(.084,.17,bedEdge))*closeUp*(.42+.58*trackAge);
 float lip=1.-smoothstep(.0,.078,abs(bedEdge-.184));
 float tooth=abs(fract(5.38*s+groove*3.14+.36*offsetTyre+.12*grit)-.5);
 float imprint=printAA*contactBed*smoothstep(.013,.034,groove)*(1.-smoothstep(.11,.245,tooth));
 float gritLip=lip*closeUp*(.37+.63*field)*trackAge;
 soil*=1.+.18*gritLip-.31*imprint-.125*contactBed+.096*detailMask*sandRipple*(zone==5.?1.:.32)*shoulderMix;
 // Debris collects outside the swept line and along the painted shoulder.
 float marbles=closeUp*smoothstep(5.58,8.4,abs(x)+field*.88)*smoothstep(.12,.32,grit+.27*stones);
 tar*=1.-.46*marbles-.17*contactBed*(.35+.65*braking);
 tar*=1.-.12*imprint*braking;
 tar*=.96+.13*detailMask*(pavement.g-.41);
 // Weathered bitumen is nearly neutral. Iron-rich soil keeps its hue,
 // at the chroma measured on dry ground rather than on polished rock.
 float tarGrey=dot(tar,vec3(.2126,.7152,.0722));
 float markings=max(stripe,median);
 // Laid tarmac varies by a third of a stop across a lane, far less than the
 // product of the masks above. Compress that range around the measured
 // albedo and put the photographed aggregate back at its own contrast.
 #if MATCHED_PAVING
   float chipMean=dot(textureLod(map,aggregateUV,9.).rgb,vec3(.3333));
   float chipTone=dot(texture2D(map,aggregateUV).rgb,vec3(.3333))/max(chipMean,.01);
 #else
   float chipTone=1.;
 #endif
 float tarBase=zone==3.?.24:zone==2.?.066:zone==5.?.135:.115;
 float evenTar=tarBase*pow(max(tarGrey,.002)/tarBase,.43)*mix(1.,clamp(chipTone,.45,1.9),.82*closeUp);
 #if TRACK_ID!=3
 // Service life in lane coordinates: oil dripped between the wheels, rubber
 // pressed into the wheel paths, resurfaced lengths and a pale, dusty edge.
 float laneMid=abs(abs(centerX)-2.25);
 laneMid=min(laneMid,abs(abs(centerX)-6.3));
 float oil=exp(-laneMid*laneMid*5.2)*(.5+1.7*cloud+.9*stones);
 float bay=fract(sin(floor((s+31.)/83.)*17.31+step(0.,centerX)*4.7)*953.7);
 float bayEdge=smoothstep(0.,.05+fwidth(s),abs(mod(s+31.,83.)-41.5)-41.4);
 evenTar*=(1.-.27*clamp(oil,0.,1.))*(1.-.15*trackWeight)*(.87+.25*bay)*(.8+1.5*cloud);
 evenTar*=1.-.42*bayEdge*closeUp;
 evenTar*=1.+.2*smoothstep(7.2,9.1,abs(x)+.7*field);
 evenTar*=1.-.42*seal*(1.-dirt)*closeUp;
 #endif
 tar*=mix(evenTar/max(tarGrey,.002),1.,markings);
 tarGrey=mix(evenTar,tarGrey,markings);
 tar=mix(vec3(tarGrey)*(zone==3.?vec3(1.,1.,1.):vec3(1.03,1.,.955)),tar,(zone==3.?.3:.14)+(zone==3.?.7:.86)*markings);
 float soilGrey=dot(soil,vec3(.2126,.7152,.0722));
 float soilBase=zone==3.?.4:zone==2.?.075:zone==4.?.07:zone==5.?.3:.16;
 float evenSoil=soilBase*pow(max(soilGrey,.002)/soilBase,.68);
 soil*=evenSoil/max(soilGrey,.002);soilGrey=evenSoil;
 // Dry earth is ochre. The source scans were graded towards magenta.
 if(zone<3.)soil=mix(vec3(soilGrey)*(zone==0.?vec3(1.27,.97,.68):zone==1.?vec3(1.03,1.02,.84):vec3(1.1,1.,.83)),soil,zone==0.?.3:.12);
 if(zone==3.)soil=mix(vec3(soilGrey)*vec3(.99,1.,1.02),soil,.25);
 if(zone==4.)soil=mix(vec3(soilGrey)*vec3(1.1,1.,.82),soil,.3);
 if(zone==5.)soil=mix(vec3(soilGrey)*vec3(1.05,1.,.9),soil,.72);
 diffuseColor.rgb=mix(tar,soil,dirt)*(1.-.57*puddle);
 #if CHIP_BED
 // Use the same fragments for light, relief and drainage. Rotate the
 // normals back into the road frame after sampling the oblique tile.
 mat2 bedRotation=mat2(.96,.28,-.28,.96);
 vec2 bedUV=bedRotation*road*.625+.14*vec2(cloud,drainage);
 vec3 chips=texture2D(chipsMap,bedUV).rgb;
 vec2 facets=transpose(bedRotation)*(chips.rg*2.-1.);
 float exposedBed=closeUp*(1.-.82*markings)*(1.-.58*contactBed);
 float porous=exposedBed*(.72+.42*looseEdge+.33*dirt-.26*tarWear);
 float mineral=clamp((chips.b-.452)*2.6,-.78,1.);
 diffuseColor.rgb*=1.+mineral*porous*(.89-.57*puddle);
 #if TRACK_ID==2
 puddle=clamp(puddle-mineral*porous*.27*(1.-standing),.1,.98);
 #endif
 #endif
 float paintBed;
 diffuseColor.rgb=gridColour(diffuseColor.rgb,vec2(laneX,s),grit,puddle,paintBed);
 // Rubber laid on tarmac, compression and displaced grit in loose ground.
 // Read the same tyre history in the main camera and vehicle reflections.
 vec4 prints=texture2D(traceMap,vec2(.5+laneX/24.,s/lapMetres));
 float trackFade=(1.-smoothstep(23.,72.,length(vViewPosition)))*(1.-smoothstep(.12,.54,bandWidth));
 float softRoad=zone==3.?max(dirt,.76):dirt;
 float printDepth=prints.r*trackFade*softRoad;
 float printRim=prints.g*trackFade*softRoad;
 float printSlip=prints.b*trackFade;
 float crossGroove=prints.a*2.-1.;
 float lug=abs(fract(5.95*s+.57*abs(crossGroove)+.13*grit)-.5);
 float treadShadow=(1.-smoothstep(.095,.245,lug))*printAA;
 float wheelWear=printDepth*(.34+.45*treadShadow);
 diffuseColor.rgb*=1.-.53*printSlip*(1.-softRoad)-wheelWear*(.87+.26*grit)+.26*printRim;
 if(zone==3.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.053,.13,.21),.35*printDepth);
 // Fractured tar around sealed transverse cuts. A fine band of exposed
 // stone catches sunlight on either side of the recessed expansion gap.
 float crossAA=clamp(.63*fwidth(s),.005,.28);
 float ageBand=mod(s+2.1,37.);
 float cut=ageBand-8.4+.019*x+.074*(field-.49)+.049*(grit-.18)+.009*sin(13.6*x);
 float jointFade=closeUp*(1.-dirt)*(1.-smoothstep(.035,.185,crossAA));
 float opening=(1.-smoothstep(.013,.023+crossAA,abs(cut)))*jointFade;
 float brokenEdge=(1.-smoothstep(.009,.031+crossAA,abs(abs(cut)-.041)))*jointFade;
 float saw=smoothstep(.02,.19,grit+.15*stones);
 diffuseColor.rgb*=1.-opening*.84+brokenEdge*(saw*.53-.21);
 // Rolled aggregate with a thin film of swept rubber beside the centreline.
 float milling=smoothstep(.082,.19,stones+.17*grit)*closeUp*(1.-puddle)*(1.-dirt);
 float glintMask=detailMask*smoothstep(.13,.36,pavement.g*grit*3.2+.18*stones);
 diffuseColor.rgb*=1.+milling*(.39*glintMask-.116*trackWeight);
 // The wheel grooves break up reflected sky and cut through surface water.
 #if TRACK_ID==2
 // A passing tyre expels the film. The bead alongside the contact patch
 // survives a little longer than the dry line across its middle.
 float drained=dot(2.*prints.rg-prints.a,washPhase);
 float refill=smoothstep(.04,.995,drained/max(.015,prints.a));
 float cleared=trackFade*(1.-smoothstep(.03,.22,dirt))*refill;
 float wakeEdge=4.*prints.a*(1.-prints.a);
 float wetSweep=cleared*prints.a;
 float beading=cleared*wakeEdge*(1.-.76*prints.a);
 diffuseColor.rgb*=1.-.19*wetSweep+.059*beading;
 puddle=clamp(puddle*(1.-.46*printSlip-.17*contactBed)*(1.-.69*wetSweep)+.16*beading,0.,1.);
 #endif
 if(zone==3.)puddle=clamp(puddle+.15*printDepth-.11*printRim,0.,1.);
 float section=mod(s,610.);
 float roof=step(.52,climate)*step(610.,s)*(1.-step(2440.,s));
 float shade=roof*smoothstep(0.,15.,section)*(1.-smoothstep(57.,72.,section));
 float interior=0.;
 #if TRACK_ID==2
 // Water carried in by traffic keeps the wheel paths darker. Beyond
 // each portal the uncovered film narrows to patches and damp shoulders.
 interior=roof*smoothstep(0.,23.,section)*(1.-smoothstep(49.,72.,section));
 float runoff=clamp(.23+.39*shoulder+.32*trackWeight+.38*field,0.,1.);
 puddle*=mix(1.,.48+.42*runoff,interior);
 #endif
 diffuseColor.rgb*=1.-.74*shade;
 `).replace(`#include <roughnessmap_fragment>`,`
 float asphaltRough=clamp(.49+.31*pavement.g+.11*dust-.29*tarWear-.18*seal+scuff*(.06+wearSample.g),.32,.92);
 float roughnessFactor=mix(asphaltRough,.94-.28*erosion,dirt);
 roughnessFactor-=rolled*(.092+.134*aggregateHeight);
 roughnessFactor=mix(roughnessFactor,.38+.16*grit,max(stripe,median));
 if(zone==3.)roughnessFactor=mix(.55,.23+.65*frost,dirt);
 roughnessFactor=clamp(roughnessFactor+.08*marbles*(1.-dirt)-.082*contactBed+.054*gritLip*dirt,.19,.98);
 roughnessFactor=mix(roughnessFactor,.125,puddle);
 roughnessFactor+=.16*brokenEdge-.12*opening+milling*(.063-.19*glintMask);
 roughnessFactor=clamp(roughnessFactor-.17*printDepth+.096*printRim+.117*printSlip,.095,.97);
 #if CHIP_BED
 roughnessFactor=clamp(roughnessFactor-.2*porous*mineral*(1.-puddle),.095,.97);
 #endif
 #if TRACK_ID!=2 && TRACK_ID!=3
 // The mip chain flattens subpixel stones. Carry their unresolved
 // slope into the specular lobe instead of turning the road into glass.
 float dryBed=(1.-smoothstep(.03,.52,puddle))*(1.-.78*markings);
 float compacted=clamp(.46*trackWeight+.29*tarWear+.31*contactBed+.48*seal,0.,1.);
 float textureSpread=clamp(1.72*(stones-.13)+.86*(grit-.13)+.42*aggregateHeight,-.48,.57);
 float hiddenSlope=smoothstep(.012,.137,max(fwidth(s),fwidth(x)));
 float dryRough=mix(.548-.141*compacted,.78-.107*erosion,dirt)
    +.115*textureSpread+.079*hiddenSlope+.052*shoulder;
 roughnessFactor=mix(roughnessFactor,max(roughnessFactor,dryRough),dryBed);
 #endif
 `).replace(`#include <normal_fragment_maps>`,`
 #if MATCHED_PAVING
 vec3 asphaltN=texture2D(normalMap,aggregateUV).xyz*2.-1.;
 asphaltN.xy*=.67+.34*closeUp;
 asphaltN.xy+=closeUp*(texture2D(normalMap,patchUV).xy-.5)*.49;
 asphaltN.z=max(.61,asphaltN.z);
 #else
 vec3 asphaltN=texture2D(normalMap,patchUV).xyz*2.-1.;
 asphaltN.xy+=closeUp*(texture2D(normalMap,road*.614).xy-.5)*1.17;
 #endif
 // Reuse the regional rock normal at gravel scale. This keeps the
 // weathered road inside the 16-sampler budget with shadows enabled.
 vec3 rockN=texture2D(earthN,pebbleUV).xyz*2.-1.;
 vec3 mixedN=asphaltN*vec3(vec2(mix(2.28,1.21,freshPaving)),1.);
 // Fully paved pixels don't use the mud or subsoil normals. Evaluate
 // gradients before diverging so the transition keeps its mip level.
 vec2 roadDx=dFdx(road),roadDy=dFdy(road);
 vec2 rutDx=dFdx(rutUV),rutDy=dFdy(rutUV);
 vec2 regionDx=dFdx(regionUV),regionDy=dFdy(regionUV);
 if(dirt>0.){
   vec3 soilN=textureGrad(earthN,road*.18,roadDx*.18,roadDy*.18).xyz;
   vec3 rutN=textureGrad(mudN,rutUV,rutDx,rutDy).xyz;
   mixedN=mix(mixedN,mix(soilN,rutN,erosion)*2.-1.,dirt);
 }
 mixedN=mix(mixedN,rockN,mix(.14+.61*shoulder,debris,dirt));
 if(zone>=3.&&dirt>0.){
   vec3 detailN=textureGrad(earthN,regionUV,regionDx,regionDy).xyz*2.-1.;
   detailN.xy*=zone==3.?.86:zone==4.?.91:.73;
   detailN.x+=.17*sign(x)*ridge;
   mixedN=mix(mixedN,detailN,dirt*(zone==4.?.34+.53*shoulderMix:.91));
 }
 // Face the inward slope into the rut and turn it back at its raised lip.
 mixedN.x+=dirt*closeUp*trackAge*sign(offsetTyre)*(.24*lip*sign(bedEdge-.184)-.26*smoothstep(.055,.127,groove)*(1.-smoothstep(.126,.18,groove)));
 mixedN.xy*=1.+exposed*.31-rolled*.42;
 #if TRACK_ID == 5
   mixedN.y+=.13*sandRipple*detailMask*shoulderMix*dirt*(1.-rut);
 #endif
 mixedN.y+=dirt*.16*imprint*(tooth*8.-.8);
 mixedN.xy*=mix(.82,1.55,closeUp)*(1.-.965*puddle);
 #if CHIP_BED
 mixedN.xy+=facets*porous*(.67-.61*puddle);
 #endif
 float waveHeight=0.;
 #if TRACK_ID == 2
 // A shallow impact has a steep lip and a softer, trailing trough.
 // Filter both lobes before they become subpixel in the distance.
 float rainPixel=length(fwidth(road)) * 2.35;
 if(puddle>.22 && closeUp>.02 && shade<.1 && rainPixel<.31){
   vec2 drops=road*2.35;
   vec3 seeds=fract(vec3(floor(drops),floor(drops.x))*.1031);
   seeds+=dot(seeds,seeds.yzx+33.33);
   vec3 jitter=fract((seeds.xxy+seeds.yzz)*seeds.zyx);
   float cycle=sunTime*(1.86+.93*jitter.x)+jitter.z;
   float age=fract(cycle);
   vec2 centre=.33+.34*fract(jitter.xy+floor(cycle)*vec2(.371,.618));
   vec2 delta=fract(drops)-centre;
   float r=length(delta);
   float reach=age*(.44-.14*age);
   float ring=r-reach;
   float width=.029+.031*age+.47*rainPixel;
   float crest=1.-smoothstep(.003,width,abs(ring));
   float trough=1.-smoothstep(.006,width*1.23,abs(ring+.049));
   float attenuation=(1.-age)*smoothstep(.23,.71,puddle)*closeUp*(1.-smoothstep(.043,.31,rainPixel));
   float amplitude=attenuation*(.041/(.041+.55*rainPixel))*(.64+.53*jitter.y);
   mixedN.xy+=delta*(.18*amplitude*(crest-.78*trough)/max(.041,r));
   waveHeight=amplitude*crest;
 }
 #endif
 mixedN.y+=sign(cut)*(.67*opening-.31*brokenEdge);
 mixedN.x+=.053*x/8.-.037*shoulder*sign(x);
 mixedN.x-=crossGroove*printDepth*.69;
 mixedN.y+=treadShadow*printDepth*(lug-.11)*1.47;
 normal=normalize(tbn*mixedN);
 `).replace(`#include <opaque_fragment>`,`
 #if TRACK_ID==2
 // Overcast hides the solar disc, so water has no hard glint to mirror.
 outgoingLight-=reflectedLight.directSpecular*.86;
 #elif TRACK_ID!=3
 // Micro-shadowing at grazing incidence: exposed grains occlude the
 // binder between them. Retain brighter glints on rolled wheel tracks.
 float skim=1.-smoothstep(.09,.51,abs(dot(normal,normalize(vViewPosition))));
 float masked=clamp(.59+.27*dirt-.32*compacted-.36*textureSpread,.11,.83)*dryBed*skim;
 outgoingLight-=masked*(reflectedLight.directSpecular+.35*reflectedLight.indirectSpecular);
 #endif
 if(zone==3.){
   // Cool the warm pit environment reflected in the ice, retaining the
   // high frequency relief and the highlights seen at grazing angles.
   float skyLight=dot(outgoingLight,vec3(.2126,.7152,.0722));
   vec3 cold=vec3(.88,.98,1.08)*skyLight+vec3(.07,.082,.094)*frost;
   outgoingLight=mix(outgoingLight,cold,dirt*.72);
   outgoingLight*=vec3(.97,1.,1.03);
 }
 #if TRACK_ID==2
 outgoingLight=mix(outgoingLight,outgoingLight*vec3(.55,.54,.51),shade);
 #endif
 // Cloud fronts and dappled light in metres, anchored to the circuit.
 vec2 castUV=vec2(x+.31*s,s);
 float mist=texture2D(macro,castUV*.009+sunTime*vec2(.002,.003)).r;
 float sunlight=smoothstep(.048,.185,mist);
 float cover=0.;
 if(zone==4.||zone==2.){
    vec2 sway=vec2(.006*sin(sunTime*1.26+.61*x),.004*cos(sunTime*.87+s*.35));
    float crown=texture2D(macro,castUV*vec2(.098,.074)+sway).r;
    float lace=texture2D(macro,castUV*.47+sway*2.).r;
    cover=smoothstep(.16,.36,crown*1.41+lace*.69+.063*shoulder)*(zone==4.?1.:.47);
 }
 ${k?`vec3 day=mix(vec3(.81,.86,.94),vec3(1.22,1.14,1.04),sunlight);`:`vec3 day=vec3(1.04,1.02,1.);`}
 outgoingLight*=mix(day,vec3(.43,.55,.64),cover*(1.-vSurface.w)*(1.-shade));
 float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
 outgoingLight+=mix(vec3(.39,.58,.78),vec3(.077,.141,.109),cover)*grazing*puddle*.21*(1.-.72*paintBed)*(1.-vSurface.w)*(1.-.68*interior);
 ${i?`outgoingLight*=sunTransmission(road);`:``}
 if(zone==4.){
   float lamp=exp(-abs(abs(x)-8.87)*.71-abs(mod(s+4.5,9.)-4.5)*.98);
   outgoingLight+=vSurface.w*vec3(1.,.41,.105)*lamp*(.41+2.3*puddle);
 }
 #if TRACK_ID==2
 // Mirror the eye ray onto the lamp rows at the crown. Bound the
 // intersection by this portal pair, not by screen visibility, so
 // off-camera fittings can leave highlights on the near road.
 vec3 eye=normalize(vViewPosition);
 vec2 incidence=vec2(dot(eye,normalize(tbn[0])),dot(eye,normalize(tbn[1])));
 float slope=max(.058,abs(dot(eye,tbn[2])));
 vec2 hitPoint=road-incidence*(6.87/slope);
 vec2 footprintAA=min(vec2(2.,6.),fwidth(hitPoint));
 if(shade>.001){
    float reach=abs(hitPoint.y-s);
    float lamp=hitPoint.y-s+section;
    float inside=smoothstep(-2.,2.,lamp)*(1.-smoothstep(70.,74.,lamp));
    float gap=abs(mod(hitPoint.y+1.,6.)-3.);
    float blend=smoothstep(.34,2.5,footprintAA.y+.041*reach);
    float stripLight=mix(1.-smoothstep(1.56,2.48,gap),.6667,blend);
    float spread=.25+.018*reach+.37*footprintAA.x+.52*(1.-puddle);
    float roughBreak=.34*(field-.5)+.95*(grit-.13);
    float miss=(abs(hitPoint.x)-5.705+roughBreak)/spread;
    float spec=1./(1.+miss*miss);
    float wetness=clamp(.47+field*.5+grit*1.33,.22,1.32)*puddle;
    float beam=spec*spec*stripLight*inside*wetness*.62/spread;
    float fill=exp(-.45*abs(abs(x)-5.705))*(.014+.017*field);
    outgoingLight+=shade*vec3(1.,.796,.522)*(beam+fill);
 }
 #endif
 if(length(vViewPosition)<76.){
   outgoingLight+=reflector*vec3(1.,.58,.1)*(.67+2.8*grazing);
   // Project the eye into the same cross-road / along-road frame as
   // the lights. The two UV derivatives have unequal lengths on bends.
   vec3 viewRay=normalize(vViewPosition);
   vec2 sight=vec2(dot(viewRay,normalize(tbn[0])),dot(viewRay,normalize(tbn[1])));
   float elevation=max(.025,abs(dot(viewRay,tbn[2])));
   vec2 azimuth=sight/max(.01,length(sight));
   vec2 lateral=vec2(azimuth.y,-azimuth.x);
   float film=puddle*(.76+.24*grazing);
   float breakup=clamp(.71+.68*(field-.5)+2.3*(grit-.12)+.39*waveHeight,.22,1.55);
   // Both fleets use the same reflection lobe. Only traffic also needs a
   // diffuse headlight footprint (the player has physical spotlights).
   for(int j=0;j<12;j++){
     if(j>=lampCount+civilCount)break;
     bool civil=j>=lampCount;
     int k=civil?j-lampCount:j;
     vec4 light=civil?civilLights[k]:tailLamps[k];
     float gap=light.y-s;
     gap-=round(gap/lapMetres)*lapMetres;
     vec2 delta=vec2(laneX-light.x,-gap);
     if(light.w<.01||dot(delta,delta)>324.)continue;
     vec4 tail=civil?civilTails[k]:tailLens[k];
     vec2 axis=vec2(light.z,tail.w);
     vec2 across=vec2(axis.y,-axis.x);
     float reach=dot(delta,axis);
     bool rear=reach<0.;
     vec4 lens=rear?tail:(civil?civilHeads[k]:headLens[k]);
     float along=abs(reach)-lens.z;
     if(lens.y<0.||along<-.36)continue;
     vec4 outputPower=civil?civilPower[k]:lensPower[k];
     vec2 watts=rear?outputPower.zw:outputPower.xy;
     vec3 hue=rear?vec3(1.,.025,.006)*sqrt(light.w):
       mix(vec3(.61,.82,1.),vec3(1.,.74,.37),lens.w);
     vec2 offset=delta+axis*(rear?lens.z:-lens.z);
     float spill=0.;
     for(int side=0;side<2;side++){
       vec2 ray=offset-across*(side==0?-lens.x:lens.x);
       float d=dot(ray,azimuth);
       float dist2=dot(ray,ray);
       float halo=1./(1.+3.6*dist2);
       float radiance=halo*(rear?.09:.065)*(.39+climate+2.6*vSurface.w);
       if(civil && !rear){
         float crossBeam=dot(ray,across);
         float beam=exp(-.21*abs(along)-crossBeam*crossBeam/(.14+.095*along));
         radiance+=beam*(.016+.068*climate+.29*vSurface.w);
       }
       if(d>0. && film>.025){
         // Mirror constraint in the plane of incidence. The rough film
         // broadens the vertical lobe much more than the cross-slope lobe.
         float width=.115+d*(.019+.043*(1.-film));
         float slip=dot(ray,lateral)+(.14+.045*d)*(grit-.12+.31*(field-.5));
         vec2 miss=vec2(slip/width,(d*elevation-lens.y*length(sight))/(.29+.21*d));
         float lobe=1./(1.+dot(miss,miss));
         radiance+=lobe*lobe*film*breakup*smoothstep(0.,.4,d)
           *(rear?3.9:5.1)/(1.+.047*dist2);
       }
       spill+=watts[side]*radiance;
     }
     outgoingLight+=hue*spill*smoothstep(-.36,.06,along)*(1.-smoothstep(13.,15.,along));
     if(civil)continue;
     float jet=jetPower[k];
     if(rear && jet>.05){
       // Work in the car's yaw frame, including closely spaced
       // centre exits. The pool widens with outlet height and bore.
       vec4 pipeFit=pipes[k];
       float distanceBack=-reach-pipeFit.z;
       float width=.15+.48*pipeFit.y+pipeFit.w;
       float spread=abs(distanceBack-.61*jet);
       float halo=0.;
       for(int side=0;side<2;side++){
         float dx=dot(delta,across)+(side==0?-pipeFit.x:pipeFit.x);
         float radial=dx/width;
         float pool=exp(-spread*1.86-radial*radial);
         float trail=exp(-.59*spread-6.6*abs(dx+.21*(field-.5)))*puddle;
         halo+=pool*.57+trail*1.42;
       }
       float falloff=1./(.82+1.6*pipeFit.y);
       outgoingLight+=vec3(.022,.31,1.16)*jet*halo*falloff;
     }
   }
 }
 paintGuide(outgoingLight,vec2(laneX,s),lapMetres,grit,rubber,puddle);
 #include <opaque_fragment>
 // The opaque road owns alpha in the offscreen HDR buffer.
 gl_FragColor.a=1.-.89*clamp(puddle*(.87+.16*grit)+.24*waveHeight,0.,1.)*(1.-.65*paintBed);
 #if TRACK_ID==3
 // Frosted ice scatters even in the polished tracks. Keep the relief in
 // the BRDF but give the reflection pass a smaller coherent fraction.
 gl_FragColor.a=mix(1.,gl_FragColor.a,.49+.31*(1.-dirt));
 #endif
 `),r.fragmentShader=f(r.fragmentShader),y(r)},iS(s,i,a)}function sS(e,t,n,r){let i=new da,a=[],o=[],s=[],c=[],l=[],u=[],d=0,f=0,p=t=>{let n=0;for(let r=-6;r<=6;r++)e.at(t+r).dirt&&(n+=1/13);return n};for(let t=n;t<=r;t++){let r=e.at(t),i=p(t),m=e.at(t+9).k,h=G.clamp(m*156,-3.4,3.4),g=Math.min(1,Math.abs(m)*65),_=a.length/3,v=i?k?14:34:k?6:10,y=(e,n,u)=>{let d=e+G.clamp(e/9.3,-1,1)*r.widthDelta;a.push(r.p.x+r.r.x*d+r.u.x*n,r.p.y+r.r.y*d+r.u.y*n,r.p.z+r.r.z*d+r.u.z*n),o.push(r.u.x-r.r.x*u,r.u.y-r.r.y*u,r.u.z-r.r.z*u),s.push(i,h,g,+!!r.cave),c.push(1+r.widthDelta/9.3,r.works),l.push(e,t)};for(let e=0;e<=v;e++){let n=(e/v-.5)*18.94;if(!i){y(n,0,0);continue}let r=n-h+.67*Math.sin(t*.038)+.19*Math.sin(t*.109),a=Math.abs(r)-1.01,o=G.smoothstep(Math.abs(n),6.5,9.47);y(n,i*(.012*Math.sin(n*9+t*.83)+.008*Math.sin(n*2-t*.5)-.04*Math.exp(-a*a*6)+o*(.126+.083*Math.sin(t*.42+n))),i*(.108*Math.cos(n*9+t*.83)+.016*Math.cos(n*2-t*.5)+.48*a*Math.exp(-a*a*6)*Math.sign(r)+o*.083*Math.cos(t*.42+n)))}if(t>n&&!e.at(t-1).gap){let e=0,t=0;for(;e<d||t<v;){let n=(e+1)*v-(t+1)*d;n<=0&&u.push(f+e,f+e+1,_+t+ +(n===0)),n>=0&&(u.push(f+e,_+t+1,_+t),t++),n<=0&&e++}}d=v,f=_}i.setAttribute(`position`,new H(a,3)),i.setAttribute(`uv`,new H(l,2)),i.setAttribute(`normal`,new H(o,3)),i.setAttribute(`surface`,new H(s,4)),i.setAttribute(`roadWidth`,new H(c,2)),i.setIndex(u);let m=new W(i,t);return m.receiveShadow=!0,m.userData.trackStrip=!0,m}function cS(e,t,n,r,i){let{bar:a,tube:o,finish:s}=c(),l=2369584,u=5592666,d=(e,n,r)=>t.roadside(e,n,0).add(new V(0,r,0)),f=[n+19,r-19];for(let e of f){let n=(t,n)=>d(e,t,n);for(let r of[-1,1]){let o=r*10.94,s=n(o,-23),c=n(o,26),d=t.at(e).f;a(s,c,2.19,2.19,i,`column`,d);for(let e=0;e<4;e++){let t=3.65-e*.38;a(n(o,-3.2+e*.68),n(o,-2.52+e*.68),t,t,l,`column`,d)}a(n(o,24.88),n(o,25.8),2.72,2.58,u,`column`,d);for(let e of[7.86,17.84]){let t=(t,r)=>n(o+1.55*Math.cos(t),e+r).addScaledVector(d,1.55*Math.sin(t));a(n(o,e-.22),n(o,e),3.18,3.18,u,`column`,d);for(let e=0;e<8;e++){let n=e*Math.PI/4,r=n+Math.PI/4;a(t(n,0),t(n,1.02),.056,.056,l);for(let e of[.51,1.01])a(t(n,e),t(r,e),.054,.054,0xe6a944)}}for(let n of[-1,1])for(let r of[-1,1]){let i=d.clone().multiplyScalar(n*1.09).addScaledVector(t.at(e).r,r*.85);a(s.clone().add(i),c.clone().add(i),.29,.29,0xaa3619)}for(let e=-6;e<=12;e++){let t=2*e;a(n(o,t),n(o,t+.19),2.37,2.37,l,`column`,d)}a(n(o,25.9),n(o,26.43),2.51,2.51,l),a(n(o,26.43),n(o,26.86),.58,.58,0xff470c),a(n(o,8.55),n(0,14.4),.64,.85,i,`girder`,d),a(n(o,23.4),n(0,17),.64,.85,i,`girder`,d);for(let e=0;e<5;e++){let t=e*2.17*r,o=t+2.17*r;a(n(t,14.77),n(o,16.97),.24,.24,i),a(n(t,16.97),n(o,14.77),.24,.24,i)}}for(let e of[14.64,17.04,24.1])a(n(-11,e),n(11,e),1.19,.78,i,`girder`);for(let e of[14.18,17.5])a(n(-11,e),n(11,e),1.03,.134,u)}for(let e of[-1,1]){let s=e*10.39,c=e=>e<f[0]?1+24*(e-n)/19:e>f[1]?1+24*(r-e)/19:4.22+20.78*((e-(n+r)*.5)/((r-n)*.5-19))**2,p=e=>d(e,s,c(e)),m=[];for(let e=n;e<=r;e++)(e===r||e%2==0||f.includes(e))&&m.push(p(e));o(m,.177,i,10);for(let e=n;e<r;e+=2)if(!t.at(e).gap){if(e%4==0){o([d(e,s,.42),p(e)],.049,u,6),a(d(e,s,.46),d(e,s,1.74),.183,.18,i);for(let n of[-1,1]){let r=p(e).addScaledVector(t.at(e).f,.16*n);a(r.clone().add(new V(0,-.32,0)),r.clone().add(new V(0,.21,0)),.44,.079,l,`bar`,t.at(e).f)}a(p(e),p(e).add(new V(0,.236,0)),.41,.41,u)}for(let t of[1.13,1.55,-2.82])a(d(e,s,t),d(e+2,s,t),.145,.148,l);a(d(e,s,0),d(e+2,s,-2.81),.214,.207,i),a(d(e,s,-2.82),d(e+2,s,0),.217,.203,i),a(d(e,s,-.11),d(e,s,1.58),.098,.097,u)}}let p=s(),{index:m,attributes:h}=p.geometry,g=t.at(n).p,_=t.at(r).p.clone().sub(g);_.multiplyScalar(1/Math.max(1,_.lengthSq()));let v=Array.from({length:32},()=>[]),y=new V,b=m.array;for(let e=0;e<b.length;e+=3){let t=y.fromBufferAttribute(h.position,b[e]).sub(g).dot(_);v[G.clamp(Math.floor(t*v.length),0,v.length-1)].push(b[e],b[e+1],b[e+2])}let x=0;for(let e of v)b.set(e,x),x+=e.length;p.userData.trackStrip=!0,p.name=`suspension-span`,e.add(p)}var{sin:lS,cos:uS,abs:dS,floor:fS,PI:pS}=Math,mS=e=>dS(lS(e*123.49+54)*4724.11)%1,hS={};async function gS(e){let t=new yr,n={raceFans:cx,horizons:Eo,flora:a9,storm:os,weathering:i9};await Promise.all(e.map(async e=>{if(hS[e])return;let r=await(n[e]?t.loadAsync(n[e]):et(t,e+`.webp`));e===`raceFans`&&(r.anisotropy=2),e!==`weathering`&&(r.colorSpace=sr),(e===`tar`||e===`weathering`)&&(r.wrapS=r.wrapT=vi,r.anisotropy=k?2:8),hS[e]=r}))}function _S(){return gS([`flora`,`weathering`,`raceFans`])}async function vS(e=!1){await gS(e||k?[`tar`,`wearplate`]:[`raceFans`,`tar`,`wearplate`,`flora`,`weathering`]),hS.wearplate.wrapS=hS.wearplate.wrapT=vi,hS.soft=w1(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`white`),t.addColorStop(.26,`#ffffff96`),t.addColorStop(1,`#ffffff00`),e.fillStyle=t,e.fillRect(0,0,128,128)}),hS.shadow=w1(256,256,e=>{e.shadowBlur=46,e.shadowColor=`#000`,e.shadowOffsetX=400;for(let t=0;t<2;t++)e.beginPath(),e.roundRect(-338,48,132,160,34),e.fill()})}function yS(e,t,n,r,i,a,o){let s=new tr({side:1,depthWrite:!1,uniforms:{sky:{value:e},...o?{skyVolume:o,cloudTime:i,turbulence:{value:a}}:{},haze:{value:t},band:{value:n},axis:{value:r},photo:{value:+(e===Se)},...e.userData.hdr?{veil:{value:e.userData.hdr}}:{}},vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.0);gl_Position.z=gl_Position.w;}`,fragmentShader:`varying vec3 v;uniform sampler2D sky;uniform vec3 haze,axis;uniform float band,photo;
 ${o&&!e.userData.hdr?``:`#define STILL`}
 ${e.userData.hdr?`#define PHOTO_HDR
 uniform float veil;`:``}
 ${o?be:``}
 vec3 solar(vec3 d){
    float f=max(0.,dot(d,axis));
    float disc=smoothstep(.999934,.999972,f);
    float cloud=band==2.?.07:band==1.?.41:1.;
    vec3 light=band<1.5?vec3(1.,.59,.24):vec3(1.,.93,.78);
    return light*cloud*(.25*pow(f,36.)+.91*pow(f,640.)+7.5*disc);
 }
 #ifdef COURSE_LIGHT
 uniform vec3 earthTint;
 uniform float skyGain;
 #endif
 void main(){
 vec3 d=normalize(v);
 vec3 skyLight=haze;
 #ifdef PHOTO_HDR
   // Measured radiance with the photographed sun turned to the key light.
   float turn=(atan(d.x,-d.z)-atan(axis.x,-axis.z))*.15915494+.5;
   float rise=(degrees(asin(clamp(d.y,-1.,1.)))+4.)/94.;
   vec3 code=textureLod(sky,vec2(turn,clamp(rise,.001,.999)),0.).rgb;
   code*=code;
   skyLight=code/max(vec3(.024),1.-code);
   float facing=max(0.,dot(d,axis));
   skyLight+=veil*vec3(1.,.93,.82)*(9.*smoothstep(.99992,.99997,facing)+.5*pow(facing,1800.));
   skyLight=mix(skyLight,haze,.55*(1.-smoothstep(-.02,.05,d.y)));
 #else
 if(photo>.5 && band<3.){
   float sunAz=atan(axis.x,-axis.z);
   float az=(atan(d.x,-d.z)-sunAz)*.15915494+(band==2.?.554:band==1.?.641:.606);
   float el=asin(clamp(d.y,-1.,1.));
   float skyY=1.-(.488-.31831*el+(band==1.?-.024:0.))*(.5*float(textureSize(sky,0).x))/float(textureSize(sky,0).y);
   vec3 radiance=textureLod(sky,vec2(az,skyY),0.).rgb;
   float directional=pow(max(0.,dot(d,axis)),7.);
   vec3 skyTint=band==2.?vec3(.46,.59,.74):band==1.?vec3(.86,.68,.69):vec3(1.12,.92,.85);
   radiance*=skyTint*(1.09+directional*.38);
   radiance=mix(haze*.85,radiance,smoothstep(-.11,.12,d.y));
   skyLight=radiance+solar(d);
 }else if(band==4. && photo<.5){
   vec3 sun=normalize(vec3(.46,.41,-.813));
   float glare=clamp(dot(d,sun),0.,1.);
   vec3 zenith=mix(vec3(.93,.84,.58),vec3(.10,.36,.62),smoothstep(-.06,.66,d.y));
   vec3 air=mix(haze,zenith,smoothstep(-.13,.19,d.y));
   vec2 cloudUV=d.xz/(.36+max(0.,d.y));
   float vapor=texture2D(sky,cloudUV*.21).r+.56*texture2D(sky,cloudUV*.51).r;
   air=mix(air,vec3(1.26,1.11,.84),.48*smoothstep(.145,.38,vapor));
   skyLight=air+vec3(1.,.76,.39)*(.78*pow(glare,21.)+6.*pow(glare,1640.));
 }else if(photo>.5){
   float az=(atan(d.x,-d.z)-atan(axis.x,-axis.z))*.15915494+(band==3.?.639:.596);
   float el=asin(clamp(d.y,-1.,1.));
   vec2 viewUV=vec2(az,clamp(.2+el*.63662+(band==5.?.028:band==3.?.063:0.),.002,.998));
   vec3 skyCol=textureLod(sky,viewUV,0.).rgb;
   if(band==3.){
     skyCol=pow(skyCol,vec3(1.17,1.08,.96))*vec3(.72,.89,1.06);
   }
   if(band==5.)skyCol=pow(skyCol,vec3(1.08,.91,.92))*vec3(.84,1.13,1.27);
   if(band==4.)skyCol*=vec3(1.09,1.04,.92);
   float forward=pow(max(dot(d,axis),0.),8.);
   skyCol+=vec3(1.,.83,.58)*forward*.19;
   float mist=.51*(1.-smoothstep(-.06,.078,d.y));
   skyLight=mix(skyCol,haze,mist)+solar(d);
 }else{
 float u=atan(d.x,-d.z)*.15915494+.538;
 float t=.195+asin(d.y)*.78;
 if(band==1.) t=.31+asin(d.y)*1.83;
 float x=.04+fract(u)*.96;
 float y=clamp(t,.005,.995);
 if(band==2.)y=clamp(.213+asin(d.y)*1.21,.009,.989);
 if(band>2.5)y=(5.-band+clamp(.161+asin(d.y)*1.16,.019,.98))/3.;
 vec3 c=texture2D(sky,vec2(x,y)).rgb;
 if(x>.96)c=mix(c,texture2D(sky,vec2(x-.96,y)).rgb,smoothstep(.96,1.,x));
 if(band<2.5){
 c=mix(haze*.77,c,smoothstep(-.09,.13,d.y));
 if(band==1.)c=mix(haze*.75,c,.31+.59*smoothstep(.016,.32,d.y));
 if(band==2.)c+=haze*vec3(.22,.28,.37)*(1.-smoothstep(.025,.33,d.y));
 c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),.17);
 }else c=mix(haze,c,.58+.42*smoothstep(-.05,.2,d.y));
 skyLight=c+solar(d);
 }
 #endif
 #ifndef STILL
 skyLight=atmosphere(skyLight,d);
 #endif
 #ifdef COURSE_LIGHT
   vec3 bounce=earthTint*(.22+.30*smoothstep(-1.,-.1,d.y));
   skyLight=mix(bounce,min(vec3(9.),skyLight*skyGain),smoothstep(-.065,.15,d.y));
 #endif
 gl_FragColor=vec4(skyLight,1.);
 #include <colorspace_fragment>
 }`}),c=new W(new wr(690,48,24),s);return c.renderOrder=10,c}function bS(e,t=.72){let{position:n,normal:r}=e.attributes,i=new Map;for(let e=0;e<n.count;e++){let t=Math.round(n.getX(e)*512)+`,`+Math.round(n.getY(e)*512)+`,`+Math.round(n.getZ(e)*512);i.has(t)||i.set(t,[]),i.get(t).push(e)}let a=r.array.slice();for(let e of i.values())for(let n of e){let i=a[3*n],o=a[3*n+1],s=a[3*n+2],c=0,l=0,u=0;for(let n of e){let e=a[3*n],r=a[3*n+1],d=a[3*n+2];i*e+o*r+s*d<t||(c+=e,l+=r,u+=d)}let d=Math.hypot(c,l,u)||1;r.setXYZ(n,c/d,l/d,u/d)}}async function xS(e,r,a,o,s,c=null,l=null){let d=r.id,f=[`panorama`,`refinery`,`storm`,`horizons`,`tar`,`horizons`][d];!Se&&!hS[f]&&await gS([f]);let p=Se||hS[f];p.wrapS=vi,p.needsUpdate=!0,e.fog=new Cr([0xc09276,0xa47973,8625324,0xaccfea,8689548,8899044][d],k?[.0045,.0049,.0056,.0047,.0055,.004][d]:[.00276,.00315,.00392,.0031,.0041,.00252][d]),p.userData.hdr&&(e.fog.color.setRGB(...[[.78,.73,.64],[.47,.465,.46],[.27,.28,.285],[.68,.75,.81],[.68,.71,.72],[.64,.73,.88]][d]),e.fog.density*=[.52,.66,.78,.5,.74,.5][d]);let m=E(e,r,a,Se,!!c),h=yS(p,e.fog.color,d,a,m,s,c);e.add(h);let g=[];R.range?Te(e,d,a,m,s,c):o9(e,d,a);let _=s3(r,hS.flora);e.add(_),E3(e,r,_,m,hS.flora,a,Se),w4(e,r,m,g,hS.tar,k);let v=tn(r,m),y=_7(r,m,k,R.understory?.map),b=ue(r),x=u(r),S=e9(r,an,m,x?.addition)??r9(r,m,x?.addition),C=a7(d,hS.weathering),w=d===3&&!k,T=await l;T&&(T.format=ya,T.flipY=!1);let D=oS(r,hS.tar,m,o,T,hS.weathering),j=i(d,!1,T,r.length),N=d===5?ut(m):null,P=d===4?xt():null,F=R.concrete||x?.cast||R.rocks_ground_05,I=k?new fa({vertexColors:!0,side:2}):new Ti({vertexColors:!0,side:2,roughness:.8});I.onBeforeCompile=k?e=>{e.uniforms.grunge={value:hS.tar},e.uniforms.castMap={value:F.map},e.uniforms.castBump={value:F.normalMap},e.vertexShader=`varying vec3 wall;varying vec2 railUV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 wall=position;railUV=uv;`),e.fragmentShader=`varying vec3 wall;varying vec2 railUV;uniform sampler2D grunge,castMap,castBump;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec3 across=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
        vec2 form=across.y>.72?wall.xz:vec2(across.x>across.z?wall.z:wall.x,wall.y)*2.31;
        vec2 formwork=across.y>.72?form*.37:form*.16;
        vec3 cement=texture2D(castMap,formwork).rgb;
        float grit=texture2D(grunge,form*.46).r;
        float pits=smoothstep(.029,.26,cement.g);
        bool rolled=railUV.x < -9.5||railUV.y<0.;
        bool timber=railUV.x < -10.5;
        if(timber){
          float fibre=texture2D(grunge,formwork*vec2(6.,.29)).r;
          diffuseColor.rgb*=.36+clamp(fibre*4.,.1,1.06);
        }else if(!rolled) diffuseColor.rgb*=mix(.47,1.31,pits);
        float runoff=texture2D(grunge,wall.xz*.142+wall.y*.008).r;
        float chip=smoothstep(.24,.39,grit+runoff*.26);
        diffuseColor.rgb*=clamp(.45+runoff*1.75+grit*1.81,.46,1.19);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.101,.076),chip*.48);
        float wash=smoothstep(.124,.39,runoff+.22*grit);
        diffuseColor.rgb*=1.-wash*vec3(.18,.229,.27)*(1.-across.y);
        `).replace(`#include <normal_fragment_maps>`,`
        vec2 relief=texture2D(castBump,formwork).rg*2.-1.;
        vec3 reliefNormal=across.y>.72?vec3(relief.x,0.,relief.y):across.x>across.z?vec3(0.,relief.yx):vec3(relief,0.);
        normal=normalize(normal+mat3(viewMatrix)*reliefNormal*(rolled?.08:.72));
        `).replace(`#include <opaque_fragment>`,`
          // A folded zinc rail reflects the sky along the upper lips
          // and picks up warm road bounce on downward facing folds.
          if(rolled&&!timber){
            vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
            vec3 stripLight=mix(vec3(.056,.042,.035),vec3(.19,.25,.33),smoothstep(-.08,.51,r.y));
            // Road grime settles under the returns. The zinc remains
            // exposed on the crowns, with oxidised seams at the lap.
            float overlap=abs(mod(railUV.x+3.,6.)-3.);
            float fine=1.-smoothstep(.016,.11,fwidth(railUV.x));
            float lap=1.-smoothstep(.012,.037,overlap);
            float nut=length(vec2(overlap-.065,abs(railUV.y+.51)-.105));
            float bolts=(1.-smoothstep(.013,.027,nut))*fine;
            float salt=smoothstep(.14,.29,grit+runoff*.35+.06*lap);
            float weather=clamp(.72+grit-.29*salt-.42*lap*fine,.19,1.);
            float glint=pow(max(dot(reflect(-normalize(vViewPosition),normal),directionalLights[0].direction),0.),32.);
            float edge=1.-smoothstep(.0,.024,abs(railUV.y+.51));
            float shine=railUV.y<0.?1.:.18;
            outgoingLight=outgoingLight*(1.-.19*shine)+(stripLight+glint*.68)*clamp(.56+grit-wash*.32,.22,.83)*shine;
            outgoingLight*=mix(1.,weather*(1.-edge*.35),shine);
            outgoingLight=mix(outgoingLight,vec3(.081,.044,.021),salt*shine*(.16+.4*lap));
            outgoingLight=mix(outgoingLight,vec3(.035+.39*smoothstep(.004,.017,nut)),bolts*shine);
            // Brushed zinc spreads the sun. Keep it below a lamp's radiance.
            outgoingLight/=max(1.,dot(outgoingLight,vec3(.33))/1.35);
          }
          #include <opaque_fragment>
        `)}:e=>{e.uniforms.grunge={value:hS.tar},e.uniforms.castMap={value:F.map},e.uniforms.castNormal={value:F.normalMap},e.vertexShader=`varying vec3 surfacePos;varying float fixture;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
surfacePos=position;fixture=uv.x;`),e.fragmentShader=`varying vec3 surfacePos;varying float fixture;uniform sampler2D grunge,castMap,castNormal;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
 #include <color_fragment>
 vec3 faceNormal=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
 vec2 formUV=faceNormal.y>.72?surfacePos.xz:vec2(faceNormal.x>faceNormal.z?surfacePos.z:surfacePos.x,surfacePos.y);
 formUV*=.385;
 vec3 form=texture2D(castMap,formUV).rgb;
 if(fixture< -10.5){
   float fibre=texture2D(grunge,formUV*vec2(6.,.29)).r;
   diffuseColor.rgb*=.41+clamp(fibre*3.93,.09,1.04);
 }else if(fixture> -9.5)diffuseColor.rgb*=clamp(.39+form*4.6,.48,1.32);
 float grit=texture2D(grunge,(surfacePos.xz+surfacePos.y*vec2(.86,.32))*.21).r;
 float grime=texture2D(grunge,(surfacePos.xz*.294+surfacePos.y*.016)).r;
 diffuseColor.rgb*=.64+clamp(grime*3.8,.015,.52);
 diffuseColor.rgb*=clamp(.41+grit*4.5,.41,1.01);
 float vertical=texture2D(grunge,vec2(surfacePos.x+surfacePos.z*.65,surfacePos.y*.13)*.58).r;
 float weather=smoothstep(.16,.48,vertical+.42*grit);
 vec2 wp=surfacePos.xz+vec2(.15,.72)*surfacePos.y;
 float pits=texture2D(grunge,wp*.85).r;
 float abrasion=smoothstep(.23,.47,pits+weather*.16+grit*.47);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.107,.092,.079),abrasion*.77);
 diffuseColor.rgb*=clamp(.64+.31*grime+.83*pits,.64,1.08);
 diffuseColor.rgb*=1.-weather*vec3(.18,.27,.31);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.245,.205),.25*smoothstep(.33,.52,grit)*weather);
 `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      vec2 d=texture2D(castNormal,formUV).rg*2.-1.;
      vec3 relief=faceNormal.y>.72?vec3(d.x,0.,d.y):faceNormal.x>faceNormal.z?vec3(0.,d.y,d.x):vec3(d,0.);
      normal=normalize(normal+mat3(viewMatrix)*relief*(fixture< -9.5?.11:.83));
 if(fixture< -9.5&&fixture> -10.5){roughnessFactor=clamp(.29+grit+weather*.36,.27,.89);metalnessFactor=.48-.37*weather;}
    `)};let L=I.onBeforeCompile,ee=!k&&R.castWall?.map;ee&&(I.defines={...I.defines,CAST_WALL:1,WET_CAST:+(d===2)}),I.onBeforeCompile=(e,t)=>{L(e,t),d===4&&(e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        // Stone reveals receive forest skylight from outside and warm
        // spill from the recessed fittings at every fourth voussoir.
        if (concreteFace.x>=8000. && concreteFace.x<8100.) {
          float bay=concreteFace.x-8000.-3.;
          float depth=concreteFace.y;
          float edge=abs(fract(bay)-.5);
          float grout=smoothstep(.445,.497,edge);
          float bulb=abs(mod(bay+.5,4.)-2.);
          float reach=exp(-1.6*bulb*bulb-.45*(depth-4.)*(depth-4.));
          float daylight=smoothstep(-1.,5.,depth);
          diffuseColor.rgb*=1.-.54*grout;
          totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.30,.37,.41)*(.69+daylight)
            +vec3(2.1,1.18,.42)*reach);
        }
      `)),d===2&&!k&&(e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        // Gallery lining, in ground metres. Baked diffuse bounce follows
        // the actual 4 m fittings, including the 2 m gaps at the ribs.
        if(concreteFace.x>=5000. && concreteFace.x<7500.) {
          vec2 panel=concreteFace-vec2(5000.,0.);
          float h=panel.y;
          vec2 tile=abs(fract(panel*vec2(.66,2.4))-.5);
          float joint=smoothstep(.454,.499,max(tile.x,tile.y))*(1.-smoothstep(9.,35.,length(vViewPosition)));
          float band=smoothstep(.92,1.11,h)*(1.-smoothstep(4.08,4.24,h));
          float bay=abs(mod(panel.x+1.,6.)-3.);
          float lit=1.-smoothstep(1.44,3.4,bay);
          float warm=exp(-.52*abs(h-6.87))*(.13+.87*lit);
          float marker=exp(-1.55*length(vec2(3.-bay,h-1.71)));
          vec3 finish=diffuseColor.rgb*mix(vec3(.82,.85,.9),vec3(1.35,1.43,1.51)*(1.-.49*joint),band);
          diffuseColor.rgb=finish;
          totalEmissiveRadiance+=finish*(vec3(1.,.83,.61)*(.04+.65*warm)+vec3(.78,.24,.033)*marker);
          roughnessFactor=mix(roughnessFactor,.43+.19*grit,band);
        }
      `)),ee&&(e.uniforms.pour={value:ee}),e.uniforms.flaws={value:hS.weathering},e.vertexShader=`varying vec2 concreteFace;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
concreteFace=uv;`),e.fragmentShader=`varying vec2 concreteFace;uniform sampler2D flaws;
`+(ee?`uniform sampler2D pour;
`:``)+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
       #include <normal_fragment_begin>
       #ifdef CAST_WALL
       // The two walls have opposite winding. Reconstruct each panel's
       // metre axes from its own UVs, even on a bank or a sloping toe.
       vec3 faceU=dFdx(-vViewPosition),faceV=dFdy(-vViewPosition);
       vec2 uvU=dFdx(concreteFace),uvV=dFdy(concreteFace);
       #endif
       if(concreteFace.x>=9999.){
         vec2 metric=vec2(concreteFace.x-10000.,concreteFace.y);
         bool kerb=metric.y<1.5;
         metric.y-=kerb?0.:3.;
         vec3 wearField=texture2D(flaws,metric*vec2(.257,.353)).rgb;
         float seam=abs(fract(metric.x*.25+.5)-.5)*4.;
         float h=metric.y;
         float muck=1.-smoothstep(.14,.72,h+.25*wearField.b);
         float hole=length(vec2(abs(seam-1.03),abs(fract(h*1.62)-.61)*.62));
         float aa=clamp(fwidth(metric.x),.002,.13);
         float socket=(1.-smoothstep(.018,.032+aa,hole))*(1.-smoothstep(.017,.079,aa));
         float streak=texture2D(grunge,metric*vec2(.75,.053)).r;
         float contactBand=1.-smoothstep(.025,.103,abs(h-.44+.075*sin(metric.x*.43)+.063*wearField.b));
         float scrape=smoothstep(.086,.27,streak+.21*wearField.g)*contactBand;
         float chip=clamp(.93*wearField.g+.48*wearField.b+.26*muck+.19*streak,0.,1.);
         vec3 raw=vec3(.225,.207,.185)*(.76+.47*wearField.b);
         diffuseColor.rgb=mix(diffuseColor.rgb,raw,chip*(kerb?1.:.76));
         diffuseColor.rgb*=1.-wearField.r*.59;
         if(!kerb){
           diffuseColor.rgb*=1.-.42*muck;
           diffuseColor.rgb*=1.-.61*scrape;
           #ifdef CAST_WALL
           if(h>.02 && h<.897){
             vec3 reliefSample=textureGrad(pour,metric*vec2(.25,1.),
               uvU*vec2(.25,1.),uvV*vec2(.25,1.)).rgb;
             float orient=sign(uvU.x*uvV.y-uvV.x*uvU.y);
             vec3 along=faceU*uvV.y-faceV*uvU.y;
             vec3 rise=faceV*uvU.x-faceU*uvV.x;
             vec2 slope=(reliefSample.rg*2.-1.)*orient;
             normal=normalize(normal+slope.x*along/max(1e-9,length(along))
                                    +slope.y*rise/max(1e-9,length(rise)));
             diffuseColor.rgb*=clamp(reliefSample.b*1.94,.09,1.31);
             float scoured=smoothstep(.29,.58,reliefSample.b);
             roughnessFactor=clamp(.9-.19*scoured-.15*scrape,.44,.94);
             #if WET_CAST
               // Spray saturates the base and polished impact band first.
               float damp=clamp(.29+.53*muck+.15*scrape+.22*streak,0.,1.);
               roughnessFactor=mix(roughnessFactor,.24,damp*scoured);
               diffuseColor.rgb*=1.-.37*damp;
             #endif
           }
           #else
           diffuseColor.rgb*=1.-.84*socket;
           #endif
           diffuseColor.rgb*=mix(vec3(1.),vec3(.68,.52,.38),smoothstep(.129,.36,streak)*muck);
         }else{
           float lip=abs(fract(metric.x+.5)-.5);
           diffuseColor.rgb*=.69+.32*h-.38*(1.-smoothstep(.008,.033+aa,lip));
         }
       }
    `)};let te=function(e,t){let n=new fa({map:e,alphaTest:.41,side:2,vertexColors:!0,alphaToCoverage:!0});return n.userData.leaf=!0,n.onBeforeCompile=e=>{e.uniforms.breeze=t,e.vertexShader=`uniform float breeze;varying float leafHeight;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   leafHeight=uv.y>.661 ? smoothstep(.666,1.,uv.y) : uv.y>.366 ? smoothstep(.371,.657,uv.y) : smoothstep(0.,.362,uv.y);
   transformed.x+=.072*leafHeight*sin(position.x*.17+position.z*.264+breeze*1.83);
  `),e.fragmentShader=`varying float leafHeight;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
   #include <normal_fragment_begin>
   // Give both sides of thin foliage some light from above.
   normal=normalize(normal*.43+mat3(viewMatrix)*vec3(0.,.9,0.));
  `).replace(`#include <opaque_fragment>`,`
   outgoingLight*=.72+.36*leafHeight;
   outgoingLight+=.116*diffuseColor.rgb;
   #include <opaque_fragment>
  `)},xn(n)}(hS.flora,m),re=R.steel?new Ti({...R.steel,vertexColors:!0,roughness:.53,metalness:.42,side:2,normalScale:new Tr(2.2,2.2)}):I;re!==I&&(re.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 sheet=texture2D(map,vMapUv).rgb;
        float oxidation=smoothstep(.041,.21,sheet.r-sheet.b);
      float runoff=texture2D(map,vMapUv*vec2(3.,.29)).g;
      vec3 enamel=diffuseColor.rgb*(.27+sheet*2.15+runoff*.74);
        diffuseColor.rgb=mix(enamel,sheet*vec3(.89,.49,.25),oxidation*.83);
      float course=vMapUv.y*(8./2.1);
      float gap=abs(fract(course-.476+.5)-.5);
      float aa=clamp(fwidth(course),.001,.16);
      float line=1.-smoothstep(.003,.022+aa,gap);
      // Stagger the rolled plates. Rust bleeds from each welded lap
      // into the enamel and broad, clean panels catch the sunset.
      float seamDist=abs(fract(vMapUv.x*2.+.5*mod(floor(course+.024),2.))-.5);
      float streak=smoothstep(.08,.27,runoff+.17*sheet.g)*exp(-gap*7.);
      float panel=smoothstep(.018,.115,seamDist);
      float oxideMask=clamp(oxidation+.71*streak+.42*(1.-panel),0.,1.);
      diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.19,1.17,1.14),vec3(.173,.054,.022)*(.61+2.*sheet.r),.72*oxideMask);
      diffuseColor.rgb*=1.-.61*line;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.44,.29),smoothstep(.09,.28,runoff)*exp(-6.*gap));
      float joint=abs(fract(vMapUv.x*4.)-.5);
      float weld=1.-smoothstep(.001,.009+fwidth(joint),joint);
      diffuseColor.rgb*=1.-.37*weld*(1.-smoothstep(.01,.09,fwidth(vMapUv.x)));
    `).replace(`#include <roughnessmap_fragment>`,`
      float roughnessFactor=.26+.58*oxideMask+.17*runoff;
    `).replace(`#include <metalnessmap_fragment>`,`
      float metalnessFactor=mix(.68,.08,oxideMask);
    `)});let ie=new Ti({vertexColors:!0,side:2,metalness:.69,roughness:.36});ie.onBeforeCompile=e=>{e.uniforms.zinc={value:hS.tar},e.vertexShader=`varying vec2 steelUV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
steelUV=uv;`),e.fragmentShader=`varying vec2 steelUV;uniform sampler2D zinc;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec2 coord=steelUV;
        float roll=texture2D(zinc,coord*vec2(.39,3.2)).g;
        float dirt=texture2D(zinc,coord*vec2(.16,.84)).r;
        float joint=abs(mod(coord.x+3.,6.)-3.);
        float edgeMask=1.-smoothstep(.08,.17,joint);
        float rust=smoothstep(.223,.39,dirt+.064*edgeMask+.49*roll);
        float detail=1.-smoothstep(.014,.08,fwidth(coord.x));
        float lap=1.-smoothstep(.004,.019,joint);
        diffuseColor.rgb*=.73+clamp(roll*2.2,.06,.51)-lap*.55*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.057,.018),rust*.86);
        vec2 bolt=vec2(abs(joint-.053),abs(abs(coord.y-.505)-.105));
        float screw=(1.-smoothstep(.016,.024,length(bolt)))*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.049+.54*smoothstep(-.019,.02,bolt.y)),screw);
      `).replace(`#include <roughnessmap_fragment>`,`
        float roughnessFactor=clamp(.25+roll*.32+rust*.42,.24,.91);
      `).replace(`#include <metalnessmap_fragment>`,`
        float metalnessFactor=metalness*(1.-.9*rust);
      `)};let ae=w1(512,512,e=>{for(let t of[-1,1])for(let n=-512;n<=1024;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n+t*512,512),e.strokeStyle=`#242932`,e.lineWidth=3.1,e.stroke(),e.strokeStyle=t===1?`#929994`:`#686c68`,e.lineWidth=1.16,e.stroke();for(let t=0;t<=512;t+=256)e.fillStyle=`#242931`,e.fillRect(0,t-3,512,6),e.fillStyle=`#b3af9f`,e.fillRect(0,t-2,512,1.5)});ae.wrapS=ae.wrapT=vi;let oe=new Ti({map:ae,transparent:!0,depthWrite:!1,side:2,metalness:.45,roughness:.49,forceSinglePass:!0}),se=new _a({vertexColors:!0,side:2});se.color.setScalar(2.74);let[ce,le]=nx[d],de=`#`+ce.toString(16).padStart(6,`0`),fe=`#`+le.toString(16).padStart(6,`0`),pe=[`FINISH`,`START`].map(e=>new Ti({map:no(e,w1,de),side:2})),me=function(e){let t={value:0};return e.customProgramCacheKey=()=>`timing-lenses`,e.onBeforeCompile=e=>{e.uniforms.startPhase=t,e.fragmentShader=`uniform float startPhase;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    vec2 board=vMapUv*vec2(1024.,128.);
    float x=board.x-step(512.,board.x)*534.-181.;
    float lamp=clamp(floor(x/64.+.5),0.,2.);
    vec2 local=vec2(x-lamp*64.,board.y-64.);
    float radius=length(local);
    float green=step(3.5,startPhase);
    float on=step(lamp+.5,startPhase);
    vec3 signal=mix(vec3(1.,.018,.003),vec3(.004,1.,.24),green);
    float lens=1.-smoothstep(20.5,23.8,radius);
    float aa=1.-smoothstep(.8,3.4,length(fwidth(board)));
    vec2 cell=fract(local/4.8+.5)-.5;
    float led=1.-smoothstep(.19,.4,length(cell));
    // Resolve the diodes to their mean energy in the rear rows.
    float pulse=lens*(2.74+aa*(led-.28)*5.6)+.65*exp(-.0021*radius*radius);
    vec2 uv=local/23.8;
    vec3 eye=normalize(vViewPosition);
    vec2 dome=uv+.29*eye.xy;
    float sky=smoothstep(.02,.42,dome.y)*(1.-smoothstep(.45,.93,dome.y));
    float arc=dome.y-.39+.24*dome.x*dome.x;
    float glint=exp(-125.*arc*arc);
    vec3 glass=vec3(.49,.69,.91)*(.105*sky+.16*glint+.044*dot(uv,uv));
    outgoingLight+=lens*(glass+aa*.028*led);
    float type=step(369.,board.x)*step(board.x,654.);
    outgoingLight+=on*signal*pulse+type*diffuseColor.rgb*.43;
    #include <opaque_fragment>`)},t}(pe[1]),he=C8(r),ge=tx(w1,it[d][1],de,fe),_e=new Ti({map:ge,side:2,roughness:.52});_e.onBeforeCompile=e=>{e.uniforms.wearMap={value:hS.tar},e.uniforms.signWear={value:hS.weathering},e.fragmentShader=`uniform sampler2D wearMap,signWear;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      bool title=vMapUv.y>.5;
      bool metres=!title && vMapUv.x>.625;
      vec2 face=title?vec2(vMapUv.x,fract(vMapUv.y*6.)):
          metres?vec2((vMapUv.x-.625)/.375,fract(vMapUv.y*4.)):
          vec2(vMapUv.x*1.6,(vMapUv.y-.083333)*2.4);
      float dust=texture2D(wearMap,face*vec2(1.7,.44)).r;
      vec2 rim=min(face,1.-face)*vec2(2.,1.);
      float rolled=1.-smoothstep(.01,.021,min(rim.x,rim.y));
      float rain=smoothstep(.11,.39,texture2D(wearMap,face*vec2(4.7,.24)).g);
      float bolt=length(rim-vec2(.055,.046));
      outgoingLight*=1.-.41*rain*(1.-face.y);
      outgoingLight=mix(outgoingLight,vec3(.32,.30,.26),.79*rolled);
      outgoingLight=mix(outgoingLight,vec3(.097+.58*smoothstep(.039,.051,rim.y)),1.-smoothstep(.011,.024,bolt));
      float backscatter=pow(abs(dot(normalize(vViewPosition),normal)),6.);
      float grit=texture2D(wearMap,face*vec2(.96,2.34)).g;
      float film=(1.-smoothstep(.0,.35,face.y+grit*.47))*.45;
      vec2 wear=texture2D(signWear,face*vec2(1.86,.83)).rg;
      float stain=exp(-125.*abs(rim.x-.055))*rain*(1.-face.y);
      float edgeChip=wear.g*(1.-smoothstep(.02,.15,min(rim.x,rim.y)));
      float signLight=(.22+.52*backscatter)*(1.-film);
      outgoingLight=mix(outgoingLight,vec3(.24,.21,.17),edgeChip);
      outgoingLight*=mix(vec3(1.),vec3(.58,.49,.42),film);
      outgoingLight=(outgoingLight*.62+diffuseColor.rgb*signLight)*clamp(.66+dust*2.7,.63,1.05);
      outgoingLight*=1.-.38*stain-.31*wear.r-.34*edgeChip;
      #include <opaque_fragment>
    `)};let ve=new Ti({color:4678009,metalness:.78,roughness:.126,side:2});ve.onBeforeCompile=e=>{e.uniforms.paneDirt={value:hS.tar},e.vertexShader=`varying vec2 pane;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
pane=uv;`),e.fragmentShader=`varying vec2 pane;uniform sampler2D paneDirt;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`

      // Follow a view ray to the rear, side or ceiling of a recessed
      // room. The five panes of a pit suite share one room and light rig.
      vec2 windowUV=fract(pane);
      vec2 inset=min(windowUV,1.-windowUV);
      float cavity=smoothstep(.0,.046,min(inset.x,inset.y));
      vec3 eye=normalize(vViewPosition);
      vec3 ax=dFdx(-vViewPosition),ay=dFdy(-vViewPosition);
      vec3 tangent=ax*dFdy(pane.y)-ay*dFdx(pane.y);
      tangent*=sign(dFdx(pane.x)*dFdy(pane.y)-dFdy(pane.x)*dFdx(pane.y));
      tangent=normalize(tangent);
      vec3 vertical=normalize(ax*dFdx(pane.y)+ay*dFdy(pane.y)-tangent*dot(tangent,ax*dFdx(pane.y)+ay*dFdy(pane.y)));
      float headOn=abs(dot(normal,eye));
      vec3 ray=vec3(-dot(eye,tangent),-dot(eye,vertical),max(.025,headOn));
      float suite=step(1.5,pane.y);
      float seed=floor(pane.y)*.613;
      vec3 box=vec3(mix(2.5,11.9,suite),3.05,3.89);
      vec3 origin=vec3(windowUV.x*2.18+.16+floor(pane.x)*2.4,1.06+windowUV.y*1.58,0.);
      vec3 times=abs(step(0.,ray)*box-origin)/max(abs(ray),vec3(.001));
      vec3 hit=origin+ray*min(times.x,min(times.y,times.z));
      vec3 room=vec3(.045,.058,.063)*(.24+.76*smoothstep(.1,2.94,hit.y));
      float lit=step(.37,fract(seed+.44));
      float ceiling=smoothstep(3.01,3.05,hit.y);
      float tube=abs(fract(hit.x/2.4)-.5);
      float fixture=(1.-smoothstep(.215,.26,tube))*(1.-smoothstep(.075,.17,abs(hit.z-1.76)));
      room+=ceiling*(vec3(.043,.055,.063)+vec3(2.1,1.81,1.42)*fixture)*(.13+.87*lit);
      float screenGlow=smoothstep(3.84,3.89,hit.z)*(1.-smoothstep(.15,.23,tube))*(1.-smoothstep(.27,.32,abs(hit.y-1.52)));
      room+=screenGlow*vec3(.064,.149,.202);
      float runoff=texture2D(paneDirt,pane*vec2(3.13,.49)).r;
      float fogging=smoothstep(.18,.41,runoff+.17*(1.-windowUV.y));
      float fresnel=pow(1.-headOn,4.);
      outgoingLight=outgoingLight*(.54+.69*fresnel)+room*cavity*(1.-fresnel)*(.63+lit*.94);
      outgoingLight=mix(outgoingLight,vec3(.186,.194,.203),fogging*.16);
      outgoingLight*=.54+.46*cavity;
      #include <opaque_fragment>
    `)};let ye=new _a({color:3883073,side:2,alphaTest:.34,alphaToCoverage:!0,map:w1(128,128,e=>{e.strokeStyle=`#fff`,e.lineWidth=3;for(let t=-128;t<=128;t+=32)e.beginPath(),e.moveTo(t,0),e.lineTo(t+128,128),e.moveTo(t,128),e.lineTo(t+128,0),e.stroke()})});ye.map.wrapS=ye.map.wrapT=vi;let be=function(e,t,n){return new tr({uniforms:{fanAtlas:{value:e},seconds:t,gain:{value:[.85,.76,.7,.9,.71,.92][n]}},side:2,vertexShader:`
   attribute vec4 place,chart,variation;
   uniform float seconds,gain;
   varying vec2 coord;
   varying vec3 tint;
   void main(){
     vec3 v=cameraPosition-place.xyz;
     vec2 right=vec2(v.z,-v.x)/max(.1,length(v.xz));
     float h=position.y;
     float wave=sin(seconds*variation.z+variation.x*5.);
     vec3 pos=place.xyz;
     pos.xz+=right*(position.x*variation.w+wave*.029*h*h);
     pos.y+=h*(place.w+.023*sin(seconds*3.91+variation.x*48.));
     vec2 st=vec2(.5+position.x*sign(variation.x),h);
     coord=mix(chart.xy,chart.zw,st);
     float shade=mix(.29,1.,smoothstep(.07,.93,h));
     float bounce=variation.y*shade*gain;
     tint=mix(vec3(.86,.94,1.07),vec3(1.15,1.,.86),abs(variation.x))*bounce;
     gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,fragmentShader:`
   uniform sampler2D fanAtlas;
   varying vec3 tint;
   varying vec2 coord;
   void main(){
      vec4 fan=texture2D(fanAtlas,coord);
      if(fan.a<.48)discard;
      vec3 jacket=fan.rgb;
      // Mix wardrobe hues between neighbours. Preserve exposed skin.
      float skin=smoothstep(.006,.09,jacket.r-jacket.b)*smoothstep(.09,.23,jacket.g);
      float rotate=smoothstep(.07,.32,tint.b-tint.r)*(1.-skin);
      jacket=mix(jacket,jacket.bgr,.82*rotate);
      float haze=smoothstep(32.,175.,gl_FragCoord.z/gl_FragCoord.w);
      gl_FragColor=vec4(mix(jacket*tint+vec3(.008,.009,.013),vec3(.18,.201,.228),haze*.51),1.);
      #include <colorspace_fragment>
   }`})}(hS.raceFans,m,d),xe=new Ti({side:2,map:w1(2048,2048,e=>{for(let t=0;t<32;t++)if(e.save(),e.translate(t%4*512,Math.floor(t/4)*256),e.scale(.5,.5),t<16){e.fillStyle=t%3==1?fe:`#19212a`,e.fillRect(0,0,1024,512),e.save(),e.scale(1,5),e.fillStyle=de;for(let t=0;t<3;t++){e.beginPath();let n=32+t*31;e.moveTo(n,89),e.lineTo(n+41,13),e.lineTo(n+61,13),e.lineTo(n+20,89),e.fill()}e.fillStyle=`#f7f5e9`,e.font=`italic 72px Anton,Impact,sans-serif`,e.fillText([it[d][1],`WRECKFANG`,`MOTORSPORT`][t%3],174,84,629),e.fillStyle=de,e.fillRect(832,15,3,71),e.font=`bold 51px Arial,sans-serif`,e.fillText(`A`+String(t+1).padStart(2,`0`),866,70,130),e.restore(),e.restore()}else{e.fillStyle=`#111619`,e.fillRect(0,0,1024,512);for(let t=0;t<56;t++)e.fillStyle=t%2?`#262f38`:`#171e23`,e.fillRect(0,t*9,1024,8);e.fillStyle=t%4<2?de:fe,e.fillRect(0,66,1024,72),e.font=`italic 185px Anton`,e.fillStyle=`#c7b697`,e.fillText(String(t+1).padStart(2,`0`),51,352),e.font=`italic 72px Anton`,e.fillText(`WRECKFANG`,368,275),e.fillStyle=de,e.fillRect(384,312,571,12),e.fillStyle=`#151921`,e.fillRect(0,0,1024,31),e.fillStyle=`#fff3df`;for(let t=0;t<2;t++)e.fillRect(69+498*t,9,364,13);e.restore()}})});xe.metalness=.46,xe.roughness=.52,xe.onBeforeCompile=e=>{e.uniforms.seams={value:hS.tar},e.fragmentShader=`uniform sampler2D seams;
`+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      vec2 bay=fract(vMapUv*vec2(4.,8.));
      float door=1.-step(.5,vMapUv.y);
      float shutter=fract(bay.y*56.);
      float resolved=1.-smoothstep(.17,.74,fwidth(vMapUv.y)*448.);
      resolved*=door;
      float rain=texture2D(seams,vMapUv*vec2(93.,1.3)).g;
      float grooves=(1.-smoothstep(.035,.136,abs(shutter-.08)))*resolved;
      diffuseColor.rgb*=1.-.49*grooves-.37*smoothstep(.16,.44,rain)*(1.-bay.y);
      roughnessFactor=clamp(.37+.86*rain+.27*grooves,.35,.93);
      vec3 axis=mat3(viewMatrix)*vec3(0.,1.,0.);
      normal=normalize(normal+axis*resolved*(smoothstep(.62,.92,shutter)-smoothstep(.05,.36,shutter)*.36));
      float runoff=texture2D(seams,bay*vec2(3.6,.27)).r;
      diffuseColor.rgb*=clamp(.59+runoff*2.7,.49,1.17)*(.54+.46*smoothstep(.0,.18,bay.y));
    `)};let Ce=i(d,!0),we=[],z=t5(e,r,we),Ee=[],et=new Ti({color:0xccc9ba,metalness:.36,roughness:.45}),tt=new mi(.51,1.18,55,10),nt=new da,rt=[];for(let e=0;e<3;e++){let t=e*2.094395;for(let[e,n]of[[-.19,0],[1,3],[-.43,16],[-.19,0],[-.43,16],[-.94,4]])rt.push(e*uS(t)-n*lS(t),n*uS(t)+e*lS(t),.024*n)}nt.setAttribute(`position`,new H(rt,3)),nt.computeVertexNormals();let at=new Ti({color:0xf8ebcf,side:2});for(let t=0;t<(d>=3?0:7);t++){let n=r.at(125+d*230+t*81),i=n.p.clone().addScaledVector(n.r,(d===1?-1:1)*(72+17*lS(t*4)));if(r.frames.some((e,t)=>t%7==0&&Math.hypot(e.p.x-i.x,e.p.z-i.z)<45))continue;let a=new W(tt,et);a.position.copy(i),a.position.y+=6.8+d*3.7;let o=new W(nt,at);o.position.copy(a.position),o.position.y+=27.5,o.rotation.y=Math.atan2(-n.r.x,-n.r.z)+.32,o.translateZ(.58);let s=new W(new wr(1.14,10,8),et);s.position.copy(o.position),Ee.push(o),e.add(a,o,s)}let ot,st=f5(r,M[d]),ct=st.profiles.map((e,t)=>E5(r,t?1:-1,e,mS)),lt=new Map,dt=performance.now();for(let t=0;t<r.length;t+=84){k&&performance.now()-dt>50&&(await new Promise(requestAnimationFrame),dt=performance.now());let i=Math.min(t+84,r.length),a=new Map,o=new Er;we.push({first:t,group:o}),e.add(o),o.add(sS(r,D,t,i));let s=b(o,t),c=ox(o,be),l=M[d][0]||[-200,-100];for(let[n,[a,o]]of M[d].entries())if(t<=a&&i>a){let t=new Er;e.add(t),we.push({first:a,span:o-a,group:t}),cS(t,r,a,o,d===5?[0xe7d8bb,1083052,0xe25228,0xe0e8e9][n]:[0xc03c1a,0x996227,5137773,4752560][d])}function u(e,t,n,r,i,o=[0,0,1,1],s=0xffffff){a.has(e)||a.set(e,{pos:[],uv:[],colors:[],index:[]});let c=a.get(e);if((e===P||e===j||e===Ce)&&o.length===4){let e=c.lookup??=new Map,a=(t,n,r)=>{let i=Math.round(t.x*4096),a=Math.round(t.y*4096),o=Math.round(t.z*4096),s=Math.round(n*4096),l=Math.round(r*4096),u=Math.imul(i,73856093)^Math.imul(a,19349663)^Math.imul(o,83492791)^Math.imul(s,48611)^l,d=e.get(u);for(;d!==void 0;){if(Math.round(c.pos[d*3]*4096)===i&&Math.round(c.pos[d*3+1]*4096)===a&&Math.round(c.pos[d*3+2]*4096)===o&&Math.round(c.uv[d*2]*4096)===s&&Math.round(c.uv[d*2+1]*4096)===l)return d;d=c.next?.get(d)}return d=c.pos.length/3,c.pos.push(t.x,t.y,t.z),c.uv.push(n,r),e.has(u)&&(c.next??=new Map).set(d,e.get(u)),e.set(u,d),d},[s,l,u,d]=o,f=a(t,s,l),p=a(n,u,l),m=a(r,u,d),h=a(i,s,d);c.index.push(f,p,m,f,m,h);return}let l=c.pos.length/3,u;e.vertexColors&&((u=lt.get(s))||(u=new U(s),typeof s==`number`&&lt.set(s,u)));for(let a of[t,n,r,i]){if(e===C&&o.length===8){let e=c.joints??=new Map;e.has(a)||e.set(a,[]),e.get(a).push(c.pos.length/3)}c.pos.push(a.x,a.y,a.z),e.vertexColors&&c.colors.push(u.r,u.g,u.b)}let[d,f,p,m]=o;o.length===8?c.uv.push(...o):c.uv.push(d,f,p,f,p,m,d,m),c.index.push(l,l+1,l+2,l,l+2,l+3)}let f=(e,t,n)=>r.roadside(e,t,n),p=[-10,0,-10,1],m=[-11,0,-11,1];function h(e,t,n,r,i,a,o,s=p,c=f){let l=e-a/2,d=e+a/2,m=t-r/2,h=t+r/2,g=[c(l,m,n),c(l,h,n),c(d,h,n),c(d,m,n)],_=[c(l,m,n+i),c(l,h,n+i),c(d,h,n+i),c(d,m,n+i)];for(let e=0;e<4;e++){let t=(e+1)%4;u(I,g[e],g[t],_[t],_[e],s,o)}u(I,..._,s,o)}function _(e,t,n,r,i,a,o=E8){let s=t-n*i/2,c=t+n*i/2;u(_e,f(e,s,r),f(e,c,r),f(e,c,r+a),f(e,s,r+a),o),h(e+.083,t,r-.042,i+.084,a+.084,.1,6908002);for(let n of[r-.038,r+a+.004])h(e+.031,t,n,i+.091,.034,.104,0xb7b4a6);for(let n of[.21,.79])h(e+.29,t,r+a*n,i*.76,.086,.062,6578005);for(let n of[-1,1]){let o=t+n*i*.315;h(e+.195,o,-.28,.092,r+a+.12,.124,8947584),h(e+.195,o,-.12,.19,.31,.25,5262921)}}function T(e,t,n,i,a){let o=f(e,t,0),s=a?12:28,c=(e,t,r=n)=>{let i=e*2*Math.PI/s;return new V(o.x+uS(i)*r,o.y+t,o.z+lS(i)*r)};function l(t,r,i,a=n,o=-1){let l=Math.max(1,Math.round(2*Math.PI*a/8));for(let n=0;n<s;n++){if(o===n)continue;let d=n*l/s+e*.051,f=d+l/s;u(re,c(n,t,a),c(n,r,a),c(n+1,r,a),c(n+1,t,a),[d,t/8,d,r/8,f,r/8,f,t/8],i)}}let d=-1;if(l(-5,1,4402215),a){g.push(c(0,i+.12,0));for(let e=1;e<i;e+=3)l(e,e+3,e%2?0xa44934:0xdfdbca),l(e,e+.14,4336674,n+.09);l(i,i+.32,3022880,n+.1)}else{l(1,i-3,0xc5c3b5),l(i-3,i-1.5,0xb64326),l(i-1.5,i,0xc5c3b5);let a=r.at(e).p.clone().sub(o),f=Math.atan2(a.z,a.x),m=Math.ceil(i/.235),h=e=>(f+Math.sign(t)*(e-m*.5)*.346/(n+.55))*s/(2*Math.PI);d=Math.floor((h(m)+s)%s);let g=(e,t,r)=>c(h(e),t,n+r),_=(e,t,n,r,i)=>u(I,e,t,n,r,p,i);for(let e=0;e<m;e++){let t=i*(e+1)/m;if(_(g(e,t,.08),g(e+1,t,.08),g(e+1,t,1),g(e,t,1),7303536),e%4!=0)continue;let n=Math.min(e+4,m),r=i*e/m,a=i*n/m;for(let[t,i,o]of[[-.07,.24,4732723],[1,.078,0xf3b343]])_(g(e,r+t,1),g(n,a+t,1),g(n,a+t+i,1),g(e,r+t+i,1),o);_(g(e,r,1),g(e+.19,r,1),g(e+.19,r+1,1),g(e,r+1,1),5721409)}_(g(m,i,1),g(m+.2,i,1),g(m+.2,i+1,1),g(m,i+1,1),5721409);for(let e=0;e<s;e++)u(I,c(e,i),c(e+1,i),c(e,i,0),c(e,i,0),void 0,4404784)}let m=a?i-5:i;l(m-.22,m,3351844,n+.45),l(m+.9,m+1,0xe29936,n+.42,d);for(let e=0;e<s;e++)u(I,c(e,m,n+.42),c(e+.09,m,n+.42),c(e+.09,m+1,n+.42),c(e,m+1,n+.42),void 0,3548954);if(!a)return;let h=r.at(e).p.clone().sub(o).setY(0).normalize(),_=(e,t)=>o.clone().addScaledVector(h,n+.19).add(new V(-h.z*e,t,h.x*e));function v(e,t,n,r){u(I,_(e,n),_(t,n),_(t,r),_(e,r),void 0,3811620)}for(let e of[-.37,.37])v(e-.055,e+.055,0,m+1);for(let e=.2;e<m;e+=.49)v(-.37,.37,e,e+.06)}let E=_5(r,st,{p:f,quad:u,slab:h,plain:I,light:se,meshWire:oe});for(let e=t;e<i;e++){let t=r.at(e);if(t.gap)continue;E(e,t);let i=M[d].some(([t,n])=>e>=t&&e<n),{dirt:a,k:o,works:g}=r.at(e),y=(t,n,r,i=0,a=0xffffff,o=8)=>u(t,f(e,n,i),f(e,r,i),f(e+1,r,i),f(e+1,n,i),[n/o,e/o,r/o,(e+1)/o],a);if(t.deck||t.ramp||t.landing){let n=t.landing?5177283:t.deck?4296362:0xff7021;for(let i of[-1,1]){let a=(e,t)=>f(e,i*8.98,t);if(y(se,i*8.35,i*8.45,.045,n),t.ramp&&e%9==0||t.loop&&(e-r.stunt.start)%24==0)for(let r of t.ramp?[-5,0,5]:[-6,6])u(se,f(e,r+i*1.18,.085),f(e+1,r+i*1.18,.085),f(e+2.13,r,.085),f(e+1.13,r,.085),void 0,n);t.deck&&(u(I,a(e,-1.32),a(e,.94),a(e+1,.94),a(e+1,-1.32),void 0,e%12<2?0xbc5421:4936791),u(se,a(e,.94),a(e,1.05),a(e+1,1.05),a(e+1,.94),void 0,n),e%4==0&&h(e,i*9,-1.6,.48,2.86,.31,2896697))}if(t.deck){y(I,-9.1,9.1,-.91,2633786),(e-r.stunt.start)%12==0&&u(I,f(e,-8.25,.03),f(e,8.25,.03),f(e+.16,8.25,.03),f(e+.16,-8.25,.03),p,5328711),(e-r.stunt.start)%6==0&&h(e,0,-1.6,18.32,.56,.37,0xd04c18);continue}}if(g){let t=Math.sign(g),n=9.3*t-g,i=9.3*t-r.at(e+1).works,a=(r,a,o=0)=>f(e+r,(r?i:n)+t*o,a);for(let[t,n,r]of[[0,.24,3749175],[.24,.82,e%4<2?0xf2660f:0xede2bf],[.82,.91,4405560]])u(I,a(0,t),a(1,t),a(1,n),a(0,n),void 0,r);u(I,a(0,.91),a(1,.91),a(1,.91,.51),a(0,.91,.51),void 0,6973285),u(I,a(0,.045,-.31),a(1,.045,-.31),a(1,.045,-.47),a(0,.045,-.47),void 0,0xffb623),e%7==0&&(h(e,n+t*.22,.9,.15,.64,.15,2564389),h(e,n+t*.22,1.45,.23,.24,.24,0xff8812)),e%21==0&&Math.abs(g)>.5&&_(e,n+t*.98,-t,1.18,1.76,1.19)}if(e===bx[d]){let t=xx(r,e).point,n=(e,n,r,i,a,o,s,c)=>h(e,n,r,i,a,o,s,c,t),i=[7419684,8607007,4149849][d],a=10.1,o=(n,r,i,a)=>u(I,t(e+n-i,-41,r),t(e+n+i,-41,r),t(e+n+i,41,r),t(e+n-i,41,r),p,a);o(0,a,2.55,3158071),n(e,0,a,82,.56,5.1,3748661);for(let r of[-1,1]){let s=e+r*2.38,c=[0,0,1,1],l=r*38.5;n(e,l,16.14,19,1.45,8.8,8943976,c),n(e,l,17.58,19.4,.38,9.48,0xb9aa97,c),n(e,r*47,-21,2,37.2,8.8,7761761,c);for(let t of[-1,1]){n(e+t*3.55,l,-21,19,37.25,1.44,9010287,c);for(let i=0;i<4;i++)n(e+t*4.24,r*(29.85+i*5.62),-21,1.45,38.4,1.2,0xaea393,c);n(e+t*2.58,r*29.32,15.08,.9,.51,.44,0xe89b43)}n(s,0,9.34,82,.74,.19,i),n(s,0,9.26,82,.12,.62,7495244),o(s-e,9.26,.31,3880503);for(let t=-13;t<=13;t++)n(s,t*3,9.35,.093,.71,.47,6443339),t%2==0&&n(e,t*3,9.549999999999999,.24,.55,4.62,4735042);n(s+r*.28,0,9.79,82,.126,.14,9667186);for(let e=-6;e<=6;e++)n(s+r*.28,e*6,9.719999999999999,.16,.28,.25,3749945);for(let e of[0,3.5])n(s,0,a+e,82,.34,.42,i);n(e+r*.83,0,10.809999999999999,82,.16,.153,6444881);for(let e=-10;e<=10;e++){let r=e*4;if(n(s,r,a,.29,3.59,.29,i),e===10)continue;let o=a+(e%2?0:3.5),c=a+(e%2?3.5:0),l=(e,n)=>t(s+e,r+4*n,o+(c-o)*n),d=[l(-.134,0),l(-.134,1),l(.134,1),l(.134,0)],f=d.map(e=>e.clone().add(new V(0,.36,0)));for(let e=0;e<4;e++){let t=(e+1)%4;e%2==0&&u(I,d[e],d[t],f[t],f[e],p,i)}u(I,...d,p,3813424),u(I,...f,p,8409929),n(s,r,13.43,.67,.59,.37,5588541)}for(let t of[13,29,39]){let i=r*t,a=[0,0,1,1];n(e,i,-18,1.89,26.12,4.18,9799800,a),n(e,i,8.12,2.76,.78,5.88,0xb0a08b,a),n(e,i,8.82,2.91,.11,5.96,6642769,a);for(let t of[-1,1])n(e+t*2.38,i,8.93,1.24,.34,.96,3356730),n(e+t*2.38,i,9.14,1.41,.098,1.1,9600857);for(let t=.93;t<8;t+=1.62)n(e,i,t,1.91,.052,4.22,6182479,a)}}for(let t=-39;t<40;t++)n(e,t,10.62,.23,.19,2.93,4404010)}d===2&&e>110&&e%610<72&&r.length-e>90&&m9(e,f,h,u,I,se,j,s),d===4&&A(e,f,u,P,se,h,s,I);for(let p of[-1,1]){let b=p*9.3;if(C&&(e+(p>0?11:0))%[31,1,26,28,24,29][d]===0&&c7(r,e,p,(...e)=>u(C,...e),w?(e,t,n)=>O(e,p,t,n,s,ct[+(p>0)].ground):null),!a){let t=e%6<3?0xb42619:0xd2c8b7;if(Math.abs(o)>.004&&!g){let n=p*8.32,r=p*9.28;u(I,f(e,n,.018),f(e,r,.046),f(e+1,r,.154),f(e+1,n,.018),[1e4+e,0,1e4+e,1,10001+e,1,10001+e,0],t),u(I,f(e+1,n,.018),f(e+1,r,.154),f(e+1,r,.046),f(e+1,n,.018),void 0,5523783)}else if(y(I,p*8.37,b,.023,e%6==0?5592148:7630437),y(I,p*8.83,p*9.07,.028,3617591),y(I,p*9.03,p*9.064,.032,0x999891),e%8==0)for(let t=0;t<7;t++){let n=e+t*.12;u(I,f(n,p*8.83,.032),f(n,p*9.03,.032),f(n+.052,p*9.03,.032),f(n+.052,p*8.83,.032),void 0,1316891)}}let{bank:S,h:E,ground:D}=ct[+(p>0)];if(C&&!w&&!i&&(e+(p>0?8:0))%17==0&&u7(r,e,p,S,(...e)=>u(C,...e)),!i&&(d===5||d===3)){let i=d===3&&st.profiles[+(p>0)][e]>0;C&&!w&&!i&&e<r.length-96&&e%3==0&&l7(d,e,p,S,t,(...e)=>u(C,...e)),v.place(e,p,S,t),e<r.length-98&&S9(d,e,p,S,t,te,u,k);for(let t=0;t<6;t++)u(j,S(e,t),S(e,t+1),S(e+1,t+1),S(e+1,t),C5(e,p,t,6));if(e>80&&e<r.length-85){if(d===3)n(e,p,s,D);else if(ft(e,p,f,u,I,N,D),e%16==0&&mS(e+p*112)>.52){let t=D(e,17)-1.62;s.add(`granite`,e,p*17,t,mS(e)*6,2.5,2.3,2.1)}}}else if(i)y(I,b,p*10.83,-.06,2369322),e%14==0&&p<0&&u(I,f(e,-9.4,.011),f(e,9.4,.011),f(e+.156,9.4,.011),f(e+.156,-9.4,.011),void 0,2369322);else{C&&e<r.length-96&&e%3==0&&l7(d,e,p,S,t,(...e)=>u(C,...e)),v.place(e,p,S,t),e<r.length-98&&S9(d,e,p,S,t,te,u,k);for(let t=0;t<8;t++)u(j,S(e,t),S(e,t+1),S(e+1,t+1),S(e+1,t),C5(e,p,t,8));let n=(e,t)=>f(e,p*(24+t*29),E(e)-t*(36+lS(e*.11)*5)+lS(t*3.14)*lS(e*.18)*4);for(let t=0;t<4;t++)u(Ce,n(e,t/4),n(e,(t+1)/4),n(e+1,(t+1)/4),n(e+1,t/4),[t*.6,e/13,(t+1)*.6,(e+1)/13])}let A=e%16<8?a?0xe79321:9775899:0xbab5ab,M=d7(r,e);if(M&&e%6==0){let t=(t,n,r)=>f(e+t,b+p*n,r);for(let[n,r]of[[[.34,-.038],[.44,.052]],[[.44,.052],[.51,-.018]],[[.51,-.018],[.58,.06]],[[.58,.06],[.686,-.043]]])u(I,t(-.122,n[1],n[0]),t(.122,n[1],n[0]),t(.122,r[1],r[0]),t(-.122,r[1],r[0]),[e-.122,-n[0],e+.122,-r[0]],0x9e9d93);h(e,b+p*.115,.432,.169,.147,.15,4210233)}if(k){let t=M?[[.29,.085],[.34,0,4538430],[.44,.083,9737613],[.51,.012,5723219],[.58,.092,0xc4bca9],[.686,-.01,6644836],[.72,.115,0xd2ccc2]]:[[-.12,0],[.103,0,3617841],[.303,.128,8485747],[.854,.186,A],[.903,.226,0xd2cbbf],[.903,.433,8880760]],n=(n,r)=>f(e+n,b+p*t[r][1],t[r][0]),r=!M&&e%4==0?.038:0;for(let i=1;i<t.length;i++)u(I,n(r,i-1),n(1,i-1),n(1,i),n(r,i),M?[e,-t[i-1][0],e+1,-t[i][0]]:[1e4+e+r,3+t[i-1][0],10001+e,3+t[i][0]],t[i][2]),r&&u(I,n(0,i-1),n(r,i-1),n(r,i),n(0,i),void 0,3354156);if(M&&e%3==0&&h(e,b+p*.163,-.18,.139,.998,.124,4672075),e%(M?6:4)==0){let t=M?-.022:.118;h(e+.23,b+p*t,.503,.079,.192,.152,2368294),u(I,f(e+.174,b+p*(t-.041),.545),f(e+.286,b+p*(t-.041),.545),f(e+.286,b+p*(t-.041),.664),f(e+.174,b+p*(t-.041),.664),void 0,p<0?0xff6036:0xffebac)}}else if(M){if(e%4==0&&!i){let t=p*9.32;u(se,f(e,t,.51),f(e,t-p*.095,.51),f(e,t-p*.095,.71),f(e,t,.71),void 0,a?0xff9941:p<0?0xff5424:0xe1e5cb)}let t=(t,n,r)=>f(e+t,b+p*r,n),n=[[.3,.09],[.34,-.015],[.43,.086],[.5,.011],[.575,.095],[.686,-.02],[.716,.095]];for(let r=1;r<n.length;r++){let[i,a]=n[r-1],[o,s]=n[r];u(ie,t(0,i,a),t(1,i,a),t(1,o,s),t(0,o,s),[e,i,e+1,o],[0,4802378,8420980,4866880,0xb6ac96,6579559,0xd4cfc0][r])}e%3==0&&(h(e,b+p*.19,-.13,.134,.93,.128,5655875),h(e,b,.39,.047,.106,.058,0xbcae9b)),e%9==0&&(h(e,b+p*.17,.73,.121,.59,.139,0xdad6c6),h(e,b+p*.17,1.01,.132,.245,.151,2236958),h(e,b+p*.17,1.06,.14,.131,.156,0xffad26))}else{let t=e<116||e>=r.length-100,n=Math.floor(e/48);if(!i&&!g&&!a&&(t||d<3&&(n+p+d)%4==0&&dS(o)<.009)){let t=(e,t,n)=>f(e,b+p*(.357+n),t),n=[[.9,0],[2.52,0],[2.93,-.276]];for(let r=0;r<2;r++){let[i,a]=n[r],[o,s]=n[r+1];if(u(oe,t(e,i,a),t(e+1,i,a),t(e+1,o,s),t(e,o,s),[e,(i-.9)/.81,e+1,(o-.9)/.81]),e%4==0)for(let n of[-1,1]){let r=n*.04;u(I,t(e-.047,i,a+r),t(e+.047,i,a+r),t(e+.047,o,s+r),t(e-.047,o,s+r),void 0,5067609),u(I,t(e+r,i,a-.044),t(e+r,i,a+.044),t(e+r,o,s+.044),t(e+r,o,s-.044),void 0,6842727)}}e%4==0&&(h(e,b+p*.357,.9,.154,.175,.159,3422010),h(e,b+p*.357,2.46,.108,.105,.141,9859155))}let s=[[-.2,0],[.095,0,3618102],[.304,.133,7828330],[.862,.187,A],[.903,.225,0xccc3b6],[.903,.438,9011573],[.852,.48,7564644],[-.19,.48,4670271]],c=(t,n,r=0)=>{let[i,a]=s[n];return f(e+t,b+p*(a+r),i)},l=e%4==0?.029:0;for(let t=1;t<s.length;t++)u(I,c(l,t-1),c(1,t-1),c(1,t),c(l,t),[1e4+e+l,3+s[t-1][0],10001+e,3+s[t][0]],s[t][2]),l&&(u(I,c(0,t-1),c(.014,t-1,.017),c(.014,t,.017),c(0,t),void 0,3617582),u(I,c(.014,t-1,.017),c(l,t-1),c(l,t),c(.014,t,.017),void 0,4801601));e%4==0&&(h(e+.28,b+p*.139,.536,.066,.189,.144,2434338),u(se,f(e+.22,b+p*.104,.56),f(e+.34,b+p*.104,.56),f(e+.34,b+p*.104,.698),f(e+.22,b+p*.104,.698),void 0,p<0?0xde532f:0xeae6c6)),e%5==0&&(h(e,b+p*.31,.78,.17,.44,.17,2369322),h(e,b+p*.31,1.09,.19,.12,.19,0xffba34))}let P=he.get(e);P?.side===p&&_(e,b+p*1.16,1,1.29,2.03,1.04,ex[P.distance]);let F=dS(o)>.012;if(e%(F?12:18)==0&&![e-1,e,e+1].some(e=>he.get(e)?.side===p)&&Math.abs(o)>.006&&o*p<0){let t=F?2.54:2.19;_(e,b+p*(t*.5+.12),Math.sign(o),1.23+.16*mS(e),t,t*.5)}if(!M&&e%48==0){let t=e+1,n=b-.05*p;u(_e,f(t+(p<0?0:7),n,.09),f(t+(p<0?7:0),n,.09),f(t+(p<0?7:0),n,.83),f(t+(p<0?0:7),n,.83),T8[e/48%3])}let L=e+(p<0?371:0),ee=d===1?ne(e,p):0;if(!a&&e%(k?6:12)==0)for(let t of[4.23,7.96])h(e,t*p*(1-dS(g)/18.6)-g*.5,k?.023:.016,k?.104:.05,k?.02:.012,k?.215:.05,k?0xffdf99:0xc9c3b2);if(!a&&e%3==0&&Math.abs(r.at(e+38).k)>.013&&Math.abs(o)<.008){let t=p*8.07,n=p*7.44;for(let r of[0,.26]){let i=e+r;u(I,f(i,t,.016),f(i+.35,n,.016),f(i+.46,n,.016),f(i+.11,t,.016),void 0,0xc6b27c)}}if(!M&&e%24==0){let t=p*9.72;h(e,t,.14,.19,3.4,.195,3618874),h(e,t,2.73,.224,.48,.25,d===2?8444671:0xff450e),h(e,t,3.22,.232,.18,.27,0xffe6a1)}if(d===4&&r.at(e).cave&&e%8==0&&s.add(`crag`,e,p*20,-4,-p*1.55,2.4,3+mS(L)*1.86,2.5),!(d===5&&e>=88&&r.length-e>=86)&&!(d===3&&e>=88&&r.length-e>=86)){if((dS(e-l[0])<11||dS(e-l[1])<11)&&e%6==0&&s.add(`crag`,e,p*23,-18,-p*1.6,2.65,4.21,2.7),i)e%16==0&&s.add(`bluff`,e,p*(50+mS(L)*18),-34,-p*1.49,4,5.8+mS(L)*4,4);else{if(e<88||r.length-e<86){let t=rx(e,r.length);if(t>=0){if(p<0){sx(e,t,d,{p:f,quad:u,slab:h,plain:I,pitWall:xe,light:se,crowd:c,compact:k});continue}let n=(t,n)=>f(e+t,p*13.76,n),r=t+16,i=r%4/4,a=1-Math.floor(r/4)/8,o=r%3==1,s=o?2.97:0;if(!o)h(e,p*16.3,-2.3,4.83,10.68,12.01,2697523);else{let t=(t,n,r,i,a,o,s)=>h(e+t,p*n,r,i,a,o,s);t(0,18.61,-.48,.27,8.91,11.99,2436145),t(0,16.18,-.33,4.75,.47,11.99,6580075),t(0,16.18,4.86,4.75,3.53,11.99,2566452);for(let n of[-1,1]){t(n*5.86,16.1,-.11,4.81,5.23,.24,3488059);let i=(t,n,r)=>f(e+t,p*n,r);for(let e of[1.82,2.08])t(n*2.84,18.41,e,.17,.11,5.49,ce);u(se,i(n*2.9-.064,14.36,4.82),i(n*2.9+.064,14.36,4.82),i(n*2.9+.064,17.97,4.82),i(n*2.9-.064,17.97,4.82),void 0,0xffe4be);let a=n*3.63;t(a,15.24,.22,.74,1.32,1.59,r%2?9646362:2574700),t(a,15.24,1.54,.8,.086,1.66,8159870);for(let e=0;e<5;e++)t(a,14.85,.45+.226*e,.07,.05,1.39,3356220);t(a,16.72,.15,.91,2.66,1.81,3093563)}let n=(t,n,r)=>f(e-1.53+n*uS(t*Math.PI/6),p*(14.62+n*lS(t*Math.PI/6)),r),i=[[.392,0],[.446,.049],[.446,.234],[.391,.284],[.23,.284],[.23,0]];for(let e=0;e<4;e++)for(let t=0;t<12;t++){let r=(r,a)=>n(t+a,i[r][0],.141+.284*e+i[r][1]);for(let e=1;e<i.length;e++)u(I,r(e-1,0),r(e-1,1),r(e,1),r(e,0),void 0,[0,1052948,2303271,3224119,1645601,592396][e])}}for(let t of[-5.63,5.63])h(e+t,p*13.56,0,.47,5.09,.2,5133146);h(e,p*13.6,.12+s,.39,.128,11.21,1777956),h(e,p*13.26,4.86,1.23,.25,11.54,2698806);for(let t of[-3.06,3.06]){let n=(n,r)=>f(e+t+n,p*r,4.827);u(se,n(-1.84,12.83),n(1.84,12.83),n(1.84,13.1),n(-1.84,13.1),void 0,0xffe8cb)}u(xe,n(-5.83*p,.16+s),n(5.83*p,.16+s),n(5.83*p,5.02),n(-5.83*p,5.02),[i+.249,a-.124+s*.0253,i+.001,a-.001]),x?.concrete&&u(x.concrete,n(-6,5.1),n(6,5.1),n(6,8.82),n(-6,8.82),[0,0,3,1]),h(e,p*13.6,5.14,.64,.41,12,ce);for(let t=0;t<5;t++){let n=e-4.8+2.4*t,i=(e,t)=>f(n+e,p*13.63,t);u(ve,i(-1.09,5.78),i(1.09,5.78),i(1.09,7.36),i(-1.09,7.36),[t,r+2,t+1,r+3]),h(n,p*13.53,5.71,.34,.085,2.35,7631213),h(n,p*13.56,5.78,.065,1.58,.052,2369841),h(n,p*13.56,6.97,.065,.04,2.24,2304047),h(e-4.8+2.4*t,p*13.84,5.73,.23,1.77,2.25,t%2?2636366:3427675),h(e-4.8+2.4*t,p*13.64,7.41,.17,.082,2.2,0xffd082)}h(e,p*13.2,8.18,1.66,.32,12,1318440),h(e+5.77,p*13.01,0,.77,9.45,.37,3487807),h(e,p*11.5,2.51,.086,.068,12,7236196),h(e,p*11.5,3.08,.086,.068,12,4275512);for(let t=-6;t<6;t+=3){h(e+t,p*11.52,0,.094,3.24,.095,3159098);let n=(n,r)=>f(e+t+n,p*11.51,r);u(ye,n(0,.22),n(3,.22),n(3,3.08),n(0,3.08),[0,0,7,6])}h(e,p*18.8,1,.32,9,.33,3946810),h(e,p*15,9.3,9,.29,11.98,2896442),h(e,p*10.5,8.95,.19,.38,11.98,ce);for(let t of[-5.66,-2.82,0,2.82,5.66]){let n=(n,r)=>f(e+t,p*n,r);u(I,n(13.52,7.68),n(10.68,9.04),n(10.68,9.25),n(13.52,8.14),void 0,4870229),h(e+t,p*12.04,9.13,3.04,.15,.14,6580590)}h(e,p*10.44,9.33,.19,.085,11.99,9739167);for(let t=-3;t<=3;t++)h(e+t*1.41,p*10.71,8.69,.44,.28,.92,0xffedb3)}}else if(d===0&&e%37==0&&e>144&&dS(o)<.009){let t=p*14;h(e,t,-2,.231,12,.23,5122837,m);for(let n of[6.8,8.88]){h(e,t,n,3.46,.18,.24,4731173,m);for(let i of[-1,1]){let a=t+1.44*i;h(e,a,n+.1,.245,.36,.245,2370611);let o=t=>f(e+37*t,a,n+.4-Math.sin(t*Math.PI)*1.62);if(dS(r.at(e+37).k)<.009&&!(e+37>=l[0]&&e+37<l[1]))for(let e=0;e<8;e++){let t=o(e/8),n=o((e+1)/8);u(I,t,n,n.clone().add(new V(0,.052,0)),t.clone().add(new V(0,.052,0)),void 0,2367001)}}}}if(e>92&&e<r.length-92&&!r.at(e).cave){if(e%9==0&&(d===3||d===5)){let t=(e,t)=>f(e,p*t,-14+lS(e*.069)*4+uS(e*.039)*3);u(Ce,f(e,p*28,-24),f(e+9,p*28,-24),t(e+9,74),t(e,74),[0,0,1,3])}if(d===4&&L%19==0&&p*o<.006){let t=1.9+mS(L+5)*1.48;s.add(mS(L)>.5?`bluff`:`crag`,e,p*(21+t*1.32),-3.2,-p*1.53+mS(L+3)*.4,t,t*(.97+mS(L+8)*.66),t)}if(L%8==0&&(d!==1||ee>13&&ee<54)){let t=.52+mS(L-2)*1.24;s.add(`granite`,e,p*(12.6+mS(L)*8),D(e,12.6+mS(L)*8)-t*.79,mS(L+1)*6.28,t,t*1.27,t)}if(d<3&&d!==1&&L%24==0&&o*p<.009&&(p<0||Math.sin(e*.036)>-.29)){let t=1.16+mS(L+4)*1.05,n=mS(L+85)>.55?`crag`:`bluff`,r=p*(11.52+t*4+mS(L-2)*4.1);s.add(n,e,r,-2.22,-p*1.57+(mS(L)-.5)*.37,t,t*((d===0&&n===`crag`?.56:.88)+mS(L)*.96),t),mS(L)>(R.range?.77:.57)&&s.add(`crag`,e+7,p*25,-4.8,-p*1.48,3.83,3.7+mS(L)*3.21,3.16)}d<3&&d!==1&&L%91==0&&o*p<.003&&mS(L+7)>.45&&s.add(`bluff`,e,p*63,-10,-p*1.58,5,6.6+mS(L+11)*3,6)}if(d===1&&ee===29&&T(e,p*21,6+mS(L),11+mS(L+1)*7,!1),d===1&&ee===46&&mS(L+7)>.21&&T(e,p*17,1.33,25,!0),!a&&e%8==0&&(e<144||r.length-e<170||d===1)){h(e,p*9.68,.82,.101,2.55,.101,1908772);for(let e=0;e<5;e++)t(e);function t(t){let n=1.12+t*.55;u(I,f(e,p*9.65,n),f(e+8,p*9.65,n),f(e+8,p*9.65,n+.036),f(e,p*9.65,n+.036),void 0,3421751)}}if(!M&&L%32==0||e%9==0&&(e<65||r.length-e<76)){let t=p*10.4;h(e,t,-.3,.081,5.1,.081,2698028);for(let n=0;n<4;n++){let r=n/4,i=r+.25,a=n=>t+p*(.75+.19*lS(n*4+e));u(I,f(e,t,2+2.8*r),f(e-.44,a(r),2+2.8*r),f(e-.44,a(i),2+2.8*i),f(e,t,2+2.8*i),void 0,n%2?1053208:0xee4521)}}}}}if(d===1&&e%180==0&&e>0&&!t.deck){let t=4668726;for(let n of[-1,1]){let r=n*10.44;for(let n of[-1.32,1.32])h(e+n,r,-1.24,.36,10.94,.38,t),h(e+n,r,-.3,.75,1.56,.81,8945522),h(e+n,r,1.23,.41,.59,.45,0xe7a338);for(let n of[3.8,7.25,8.43,9.38])h(e,r,n,.27,.21,3.01,t)}for(let n of[-1.32,1.32]){for(let r of[7.24,8.43])h(e+n,0,r,21.14,.21,.26,t);for(let t=-10;t<=10&&(h(e+n,t,7.44,.12,1.01,.15,7758934),t!==10);t+=2){let r=t%4==0?7.44:8.43,i=(t,r)=>f(e+n-.05,t,r);u(I,i(t,r),i(t+.18,r),i(t+2,15.87-r),i(t+1.82,15.87-r),void 0,8745831)}}for(let[t,n,r]of[[-.66,.34,0xbe502a],[.09,.25,9733490],[.73,.3,7430224]]){let i=(r,i,a,o)=>{let s=(r,i)=>f(e+t+uS(i*pS/5)*a,r,7.56+n+lS(i*pS/5)*a);for(let e=0;e<10;e++)u(I,s(r,e),s(i,e),s(i,e+1),s(r,e+1),void 0,o)};i(-11.47,11.47,n,r);for(let i of[-1,1]){let a=(r,a)=>{let o=Math.min(r,4)*pS/8,s=.81+n*lS(a*pS/5);return f(e+t+n*uS(a*pS/5),i*(11.47+s*lS(o)),r===5?-1.3:6.75+n+s*uS(o))};for(let e=0;e<5;e++)for(let t=0;t<10;t++)u(I,a(e,t),a(e+1,t),a(e+1,t+1),a(e,t+1),void 0,r)}for(let e of[-10,-5,0,5,10])i(e-.086,e+.086,n+.065,3815995)}h(e,0,8.56,21.22,.12,2.88,5786689);for(let t of[9,9.5])h(e-1.31,0,t,21,.057,.058,0xd89634);for(let t=-10;t<=10;t+=2)h(e-1.31,t,8.65,.061,.91,.062,0xca8333);for(let t of[-7,-3,3,7])h(e,t,7.11,1.26,.09,.42,0xffe7b2)}if(!i&&e>92&&e<r.length-115&&e%184==88&&d<3&&(d!==2||e%610>124)){let t=(t,n,r,i,a,o)=>h(e,t,n,r,i,a,o);if(d===1){for(let e of[-1,1])t(e*10.1,-1,.46,10.2,.58,3618359),t(e*10.1,3.4,.49,1.6,.61,0xc8a249);for(let e of[6.4,8.1])t(0,e,21,.32,.64,4472122),t(0,e+.32,21,.12,.67,9930102);for(let e=-10;e<=10;e+=2)t(e,6.8,.15,1.38,.17,6575944);for(let t=-10;t<10;t+=2)u(I,f(e-.28,t,6.8),f(e-.28,t+.19,6.8),f(e-.28,t+2.1,8.1),f(e-.28,t+1.91,8.1),void 0,5458505);t(0,7,21,.64,.44,9913126)}else if(d)for(let t=0;t<32;t+=4){h(e+t,-10.7,-.7,.16,4.2,.17,6836548);for(let n=0;n<6;n++)h(e+t+2,-10.7,1+n*.4,.085,.27,4.05,n===5?0xa02d19:9008489)}else{for(let e of[-1,1])t(12*e,-3,.27,15,.33,4864301),t(12*e,11.6,1,.25,3,3223344);for(let t of[-1,0,1]){let n=(n,r)=>f(e+t,(n-.5)*24,11.9-2.6*lS(n*Math.PI)+r);for(let e=0;e<12;e++)u(I,n(e/12,0),n(e/12,.06),n((e+1)/12,.06),n((e+1)/12,0),void 0,1250329)}}}let b=d===4?Ct(e):d===0&&e<840?e===480:e%560==0;if(e===0||b&&r.length-e>160){for(let t of[-1,1]){h(e,t*9.47,-.34,1.04,1.72,1.52,7960949),h(e,t*9.47,1.38,.88,.16,1.37,3619129);for(let n of[-.37,.37]){h(e+n,t*9.47,1.54,.59,6.25,.23,3487804);for(let r of[-.29,.29])h(e+n,t*9.47+r,1.54,.081,6.24,.34,6449001)}for(let n=0;n<6;n++)h(e-.54,t*8.56,5.78+n*.296,.87,.068,.22,7633788);h(e,t*9.47,2.1,.63,2.35,.98,0xe7470e)}if(e===0){to(f,(e,t,n,r,i)=>u(I,e,t,n,r,p,i));for(let t of[7.74,8.38])h(e+.52,0,t,19.58,.053,.071,5331044);for(let t=-6;t<=6;t++)h(e+.52,1.58*t,7.62,.069,.79,.064,4804183);for(let t of[-1,1])h(e-.42,t*9.45,7.61,.23,.37,.26,2764854),h(e-.42,t*9.45,7.98,.19,.21,.22,ce)}h(e,0,5.62,19.8,2,1,1382686);for(let t of[5.55,7.6])h(e,0,t,20.1,.11,1.37,7435379);for(let t of[-1,1])h(e-.55,t*8.02,5.62,.086,2,.15,5330004);u(e===0?pe[1]:_e,f(e-.54,-8,5.69),f(e-.54,8,5.69),f(e-.54,8,7.55),f(e-.54,-8,7.55),e===0?void 0:T8[e%3]);for(let t=-3;t<=3;t++){let n=t*2.5;h(e-.38,n,5.29,1.92,.26,.56,3290167),h(e-.68,n,5.51,1.95,.052,.34,5527131);for(let t=-2;t<=2;t++){let r=n+t*.35;u(se,f(e-.67,r-.148,5.342),f(e-.67,r+.148,5.342),f(e-.67,r+.148,5.483),f(e-.67,r-.148,5.483),void 0,0xffe2b1)}}}}v.finish(o),d!==3&&!k&&x9(r,o,t,i,te,u,h,!!an,I);for(let e=t;e<i;e+=42){let n=o.children.length,r=Math.min(e+42,i);S?.(o,e,r,ct),y?.(o,e,r,ct);for(let i=n;i<o.children.length;i++)o.children[i].userData.center=(e+r)*.5-t}x?.chunk(o,t,i,u,ve,ct),c.finish(),s.finish((e,t,n,r)=>u(Ce,e,t,n,r,[0,0,0,0]));for(let[e,t]of a){let n=t.index;!k&&d===3&&t.joints&&(R.firn&&dx(t),s7(t),s7(t,!0));let r=new da;r.setAttribute(`position`,new H(t.pos,3)),r.setAttribute(`uv`,new H(t.uv,2)),t.colors.length&&r.setAttribute(`color`,new H(t.colors,3)),r.setIndex(t.index),r.computeVertexNormals(),e===re&&re!==I&&bS(r),t.joints&&o7(r.attributes.normal,t.joints,d===3);let i=new W(r,e);if(n!==t.index){let e=new da;for(let[t,n]of Object.entries(r.attributes))e.setAttribute(t,n);e.setIndex(n),r.computeBoundingBox(),i.userData.lod={near:r,far:e}}e===C&&(i.renderOrder=1),e===j&&(i.renderOrder=2),e===Ce&&(i.renderOrder=3),(e===oe||e===te&&k)&&(i.userData.skipProbe=!0),e===te&&k&&(i.name=`bank-cover`),e===j&&(i.name=`cut-bank`),i.userData.trackStrip=e===I||e===C||e===j||e===Ce||e===ie||e===re||e===te,e===C&&(i.name=`strata`,i.userData.skipProbe=k),i.receiveShadow=e!==oe,i.castShadow=e===C||e===I||e===re||e===te||e===N||e===P,o.add(i)}o.updateMatrixWorld(!0),o.traverse(e=>{e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1})}return c3(e,g,m,hS.tar),{road:D,sky:h,hills:_,chunks:we,panels:pe,line:function(e,n,i){ot??=t(e);let a=ot(),o=e.track.groundAt(e.player.s)===null;m.value=a.t,me.value=Ta(a.t),z(a.t),m.updateWeather?.(a.player,e.track.at(e.player.s),o),D.userData.lightRoad(a,n,i),Ee.forEach((e,t)=>{e.rotation.z=t+a.t*(.66+.039*t)});let s=!o&&!a.player.finish&&a.corner(a.player);D.userData.showLine(s,a.player.v,r.bypass)},clock:m,shore:m.shore}}function SS(e,t){let n=new Er;n.rotation.y=-.65,e.add(n),e.background=new U(527633),e.fog=new Cr(792609,.045),t.position.set(4,9,-5),t.intensity=1.38,t.color.set(0xd7efff),e.environmentIntensity=1.07;let r=[[],[]],i=(e,t,n,i,a,o,s,c=!1)=>{let l=new Sa;l.position.set(e,t,n),l.scale.set(i,a,o);let u=new U(s);return c&&t>4.3&&u.multiplyScalar(11),r[+c].push([l,u]),l},a=[[.285,-.141],[.425,-.141],[.466,-.127],[.481,-.09],...[-.065,0,.065].flatMap(e=>[[.482,e-.008],[.465,e],[.482,e+.008]]),[.48,.092],[.462,.131],[.411,.143],[.285,.14],[.285,-.141]],o=new vr(new fi(a.map(e=>new Tr(...e)),36),new Ti({color:1513499,roughness:.71}),12);n.add(o);for(let e of[-1,0,1]){let t=e*8,r=w1(1024,640,(t,n,r)=>{t.fillStyle=`#212932`,t.fillRect(0,0,n,r),t.fillStyle=`#c23a0c`,t.fillRect(0,312,n,164),t.fillStyle=`#e15913`,t.fillRect(0,292,n,8),t.fillStyle=`#928e7f`,t.font=`italic 480px Anton`,t.fillText(27+e,142,501),t.fillStyle=`#11181c`,t.font=`bold 56px "Barlow Condensed"`,t.fillText(`PIT`,64,395),t.font=`italic 115px Anton`,t.fillText(`»»»`,632,434);for(let e=0;e<r;e+=16)t.fillStyle=`#0007`,t.fillRect(0,e,n,4),t.fillStyle=`#fffcdb26`,t.fillRect(0,e+4,n,2);for(let e=0;e<38e3;e++)t.fillStyle=`#060d1280`,t.fillRect(Math.random()*n,Math.random()*r,Math.random()*5,Math.random()*2)}),a=new W(new cr(8,5),new Ti({map:r,roughness:.58,metalness:.24}));a.position.set(t,2.51,5.8),a.rotation.y=Math.PI,n.add(a),i(t,5.1,5.65,8,.65,.4,1186078);for(let e of[-1,1]){i(t+e*3.83,2.65,5.47,.38,5.3,.64,1448998),i(t+e*3.83,1.03,5.43,.4,1.93,.72,0xbd330b),i(t+e*3.83,3.46,5.12,.09,2.41,.05,0xff561b,!0),i(t+e*2.52,2.42,5.72,.038,4.91,.06,1447964);for(let n=.22;n<5;n+=.42)i(t+e*2.52,n,5.672,.14,.064,.058,6711402),i(t+e*3.82,n,5.052,.136,.051,.05,2500910);for(let n of[-.29,.29])i(t-2.8+e*.58,.08,4.6+n,.113,.16,.15,790548);for(let n=0;n<3;n++)i(t+e*(2.81+.09*n),5.08,-1.6,.062,.062,14.1,n===0?0xa42c0e:7432536);i(t+e*1.94,.012,0,.066,.007,9.25,0xe17b23);for(let n=0;n<16;n++)i(t+e*2.32,.014,-4+n*.56,.56,.009,.124,0xa45a20).rotation.y=-e*.56}for(let e=0;e<3;e++){i(t,4.55,4.56-e*3,7.4,.25,.55,1384232);for(let n of[-1,1])i(t,4.42,4.56-e*3+n*.19,6.9,.08,.084,0xd9f6ff,!0)}i(t,.09,5.7,7.5,.17,.07,0xff8f27,!0);for(let e of[.123,.19])i(t-2.8,e,4.6,1.45,.05,.76,1579809);for(let n=0;n<4;n++)o.setMatrixAt(4*(e+1)+n,new bi().makeTranslation(t+3,.144+n*.288,4.31)),i(t-2.8,.33+n*.23,4.6,1.52,.21,.81,9772300),i(t-2.8,.386+n*.23,4.18,1.3,.018,.026,9737092),i(t-3.27,.31+n*.23,4.18,.23,.046,.024,0xb8b2a5);i(t-2.8,1.18,4.6,1.62,.13,.84,1580064)}i(0,3,-9.3,24,6,.25,1252132),i(0,5.8,-1.62,24,.22,15.5,1251358);for(let e of[-1,1]){i(e*12,3,-1.5,.33,6,16,1514534);for(let t=0;t<9;t++){i(e*11.77,3.3,4.7-t*1.52,.19,2.1,1.22,3621198);for(let n=0;n<8;n++)i(e*11.657,2.41+n*.257,4.7-t*1.52,.12,.092,1.22,1383202).rotation.z=e*.49;t%3==1&&i(e*11.57,3.32,4.07-t*1.52,.06,2.77,.064,0xc3e9ff,!0),i(e*11.65,1.81,4.7-t*1.52,.09,.032,1.53,0xeda248,!0)}}for(let e=-3;e<=3;e++){let t=e*3.42;i(t,3.69,-9.1,3.19,1.91,.13,4280931,!0),i(t,3.69,-8.99,3.22,.09,.11,1250587),i(t,3.69,-8.9,.061,1.91,.17,1250587),i(t,5,-8.84,3.35,.61,.18,594464),i(t,2.39,-8.92,3.31,.23,.46,1776929),i(t,2.24,-8.73,3.16,.049,.09,0xff8042,!0),i(t,.57,-8.32,3.33,1.18,1.05,1645603),i(t,1.19,-8.31,3.35,.11,1.15,5068122);for(let e=0;e<8;e++)i(t,.24+e*.12,-7.78,2.89,.03,.08,5393738);i(t,4.54,-5.21,3.17,.14,.35,1448218);for(let e of[-.1,.1])i(t,4.45,-5.21+e,3,.075,.08,0xb6e2ff,!0)}for(let[e,t]of r.entries()){let r=e?new _a:new Ti({roughness:.48,metalness:.46}),i=new vr(new ta,r,t.length);t.forEach(([e,t],n)=>{e.updateMatrix(),i.setMatrixAt(n,e.matrix),i.setColorAt(n,t)}),n.add(i)}let s=new lr(0xff5618,3.95);s.position.set(-5,1.8,1),e.add(s);let c=new lr(8635903,2.6);c.position.set(1,2,4),e.add(c);let l=new Sr(0xff4714,26,7);return l.position.set(0,1,3.7),n.add(l),CS(e,0)}function CS(e,t){let n=S8.ReflectorShader,r=new S8(new cr(60,60),{textureWidth:k?320:640,textureHeight:k?192:384,multisample:0,shader:{...n,uniforms:{...n.uniforms,tar:{value:null},bay:{value:t}},vertexShader:`varying vec2 floorUV;
`+n.vertexShader.replace(`vUv =`,`floorUV = position.xy*.145;vUv =`),fragmentShader:`varying vec2 floorUV;
 uniform sampler2D tar;
 uniform float bay;
 uniform sampler2D tDiffuse;
 varying vec4 vUv;
 void main(){
 float grit=texture2D(tar,floorUV).r;
 vec2 p=vUv.xy/vUv.w+vec2(grit*.012,grit*.08);
 vec3 gloss=texture2D(tDiffuse,p).rgb*.5;
 for(int i=1;i<5;i++){
 vec2 d=vec2(.0004,.003)*float(i);
 gloss+=(texture2D(tDiffuse,p+d).rgb+texture2D(tDiffuse,p-d).rgb)*.0625;
 }
 gl_FragColor=vec4(gloss*clamp(.09+grit*.9,.09,.36)+grit*vec3(.25,.31,.4),1.);
 if (bay > .5) {
   float wet=smoothstep(.06,.36,texture2D(tar,floorUV*.36).r);
   vec3 asphalt=vec3(.36,.239,.185);
   vec2 q=vUv.xy/vUv.w+vec2(grit-.16)*vec2(.017,.085);
   vec3 shine=mix(gloss,texture2D(tDiffuse,q).rgb,.32);
   if(bay>1.5){
     // The binder darkens where water fills recesses between the stones.
     float chips=texture2D(tar,floorUV.yx*3.1).r;
     float film=smoothstep(.04,.63,wet+.21-.94*grit-.42*chips);
     float grazing=1.-smoothstep(2.,10.,vUv.w);
     float glint=smoothstep(.28,.61,chips)*smoothstep(.17,.4,grit);
     asphalt=vec3(.104,.132,.165)*(.025+.74*grit+.62*chips)*(1.-.61*film);
     gl_FragColor.rgb=asphalt+shine*(.14+.42*film+.39*glint)*(1.-.51*grazing);
   }else gl_FragColor.rgb=asphalt*(grit+.07)+shine*.19*(.47+wet);
 }
 #include <colorspace_fragment>
 }`}});return r.material.uniforms.tar.value=hS.tar,r.rotation.x=-Math.PI/2,e.add(r),r}var wS=new V;function TS(e,t,n){if(t<=0)return;let r=n.at(e.s),i=(e.type===`pickup`?1.1:1.75)+1.65*e.k,a=-Math.expm1(-i*t)/i;wS.copy(e.v).multiplyScalar(a),wS.y-=9.81*(t-a)/i,e.p.add(wS),e.s+=wS.dot(r.f),e.v.multiplyScalar(1-i*a),e.v.y-=9.81*a;let o=n.at(e.s);if(o.gap)return;let s=wS.subVectors(e.p,o.p).dot(o.u);if(s>=.022)return;e.p.addScaledVector(o.u,.022-s);let c=e.v.dot(o.u);c>=0||(e.v.addScaledVector(o.u,-c*1.43).multiplyScalar(.76),e.heat=(e.heat??1)*.71,(c>-.44||e.heat<.14)&&(e.t=e.life))}var ES=new U;function eC(e,t,n){let r=e.t/e.life;if(r>=1)return;let i=e.type===`pickup`,a=1-r,o=(i?.046:.022)*(.69+.52*e.k)*(.52+.48*a),s=(i?.009:.013)*(.68+.58*e.k),c=Math.min(i?.35:.56,s*e.v.length());e.tint==null?ES.setRGB(4.8*a+.28,2.82*a**3+.017,.89*a**7):ES.set(e.tint).multiplyScalar(i?2.45:1.55),ES.multiplyScalar((e.heat??1)*Math.min(1,2.25*a)*(.8+.42*e.k)),t(n,e.p,e.v,o,o,Math.max(c,.004),ES)}function tC(){return new tr({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2,vertexShader:`
      varying vec3 ink;
      varying vec2 point;
      varying float span;
      void main(){
        mat4 basis=modelViewMatrix*instanceMatrix;
        vec3 head=basis[3].xyz;
        vec3 tail=head-basis[2].xyz;
        if(max(head.z,tail.z)>-.35){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec2 vector=head.xy/(-head.z)-tail.xy/(-tail.z);
        float extent=length(vector);
        vec2 dir=extent<1.e-7?vec2(1.,0.):vector/extent;
        float size=length(basis[0].xyz);
        float depth=-.5*(head.z+tail.z);
        float width=max(size,.0026*depth);
        float u=position.y*.5+.5;
        vec3 eye=mix(tail,head,u);
        eye.xy+=width*(position.x*vec2(-dir.y,dir.x)+position.y*dir);
        span=extent*depth/width;
        point=vec2(position.x,mix(-1.,span+1.,u));
        ink=instanceColor*min(1.,size/width)*smoothstep(.48,2.5,depth);
        gl_Position=projectionMatrix*vec4(eye,1.);
      }`,fragmentShader:`
      varying vec3 ink;
      varying vec2 point;
      varying float span;
      void main(){
        float t=clamp((point.y+.4)/(span+.8),0.,1.);
        float d=length(vec2(point.x,point.y-clamp(point.y,0.,span)));
        float core=1.-smoothstep(.0,.35,d);
        float glow=1.-smoothstep(.0,1.,d);
        float fade=mix(.18+.82*t,1.,1.-smoothstep(.0,2.,span));
        gl_FragColor=vec4((ink*(1.18*core+.43*glow*glow)+.12*max(ink.r,max(ink.g,ink.b))*core*core)*fade,1.);
        #include <colorspace_fragment>
      }`})}function nC(e,t){let n=w1(256,256,e=>{let t=e.createRadialGradient(128,128,8,128,128,124);t.addColorStop(0,`#100e0bed`),t.addColorStop(.47,`#201b16bf`),t.addColorStop(.76,`#33201458`),t.addColorStop(1,`#30281600`),e.fillStyle=t,e.fillRect(0,0,256,256);for(let t=0;t<3750;t++){let t=Math.random()*Math.PI*2,n=Math.random()*119;e.fillStyle=`rgba(12,9,6,`+(1-n/120)*Math.random()*.69+`)`,e.fillRect(128+n*Math.cos(t),128+n*Math.sin(t),1+Math.random()*9,1+Math.random()*4)}}),r=new da,i=new gi(new Float32Array(3456),3).setUsage(or),a=new gi(new Float32Array(2304),2);r.setAttribute(`position`,i),r.setAttribute(`uv`,a),r.setDrawRange(0,0);let o=new _a({map:n,transparent:!0,opacity:.89,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1});o.forceSinglePass=!0;let s=new W(r,o);s.frustumCulled=!1,e.add(s);let c=0;return(e,n,o)=>{let s=t.point(n),l=t.at(n),u=e.clone().sub(s);if(u.dot(l.u)>3.1)return;let d=u.dot(l.r),f=o*.86,p=Math.max(-9.19,d-f),m=Math.min(9.19,d+f);if(p>=m)return;let h=c++%24*48;for(let e=0;e<8;e++)for(let[r,s]of[[p,0],[m,0],[m,1],[p,0],[m,1],[p,1]]){let c=(e+s)/8,l=n+o*(c*2-1),u=t.point(l,r,t.at(l).dirt?.041:.017);i.setXYZ(h,u.x,u.y,u.z),a.setXY(h++,.5+.5*(r-d)/f,c)}i.needsUpdate=a.needsUpdate=!0,r.setDrawRange(0,Math.min(24,c)*48)}}var rC=V;function iC(e,t){let n=new Float32Array(e.cars.length),r=new U,i=new U(2235932);return(a,o,s,c)=>{let l=a.burn||a.ignite,u=a.id!==0,d=function(e,t,n){return(G.smoothstep(e,.36,1)*16+(t?7:0))*(n?.42:1)}(s,l,u);if(!d){n[a.id]=0;return}let f=u&&Math.abs(e.gap(e.player,a))>55;if(n[a.id]+=Math.min(c,.1)*d*(f?.36:1),n[a.id]<1)return;let p=l?.26+.74*s:s,m=Math.min(1,Math.abs(a.v)/55),h=r.set(0xb7bdc0).lerp(i,1-(1-p)**2).getHex();for(;n[a.id]>=1;){n[a.id]--;let r=e.pos(a,a.height*.76+(l?.47+.29*p:.19)).addScaledVector(o.f,(a.ignite?-1.52:1.32)-a.v*n[a.id]/d).addScaledVector(o.r,(Math.random()-.5)*.84),i=o.f.clone().multiplyScalar(a.v*(.62+.11*Math.random())).addScaledVector(o.r,Math.random()*1.65-.825+a.side*.17).addScaledVector(o.u,1.82+p*3.64+Math.random()*1.2-m*1.07);t.puff(r,i,(.63+p*1.08)*(.87+Math.random()*.26),(.17+p*.61)*(u?1:1-m*.37),h,(.54+p*.93)*(f?.58:1))}}}function aC(e,t,n){let r=iC(t,n),i=new wr(1,16,14).rotateX(Math.PI/2),a=new ci(new Float32Array(680),4).setUsage(or);i.setAttribute(`fx`,a);let o=new tr({uniforms:{clock:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
 uniform float clock;
 attribute vec4 fx;
 varying vec3 local;
 varying vec4 props;
 void main(){
 local=position; props=fx;
 vec3 p=position;
 float tip=.5+.5*p.z;
 float wave=sin(fx.x*16.+p.z*4.-clock*27.);
 p.xy*=1.+.13*wave+.14*sin(13.*p.y+clock*31.+fx.x);
 p.xy+=vec2(wave,cos(clock*23.+p.z*5.))*.23*tip;
 if(fx.z>.5){
   // Reuse the stream batch, but anchor the inlet cap to the
   // aperture. Only the downstream part curls in the slipstream.
   float inner=step(.8,fx.y);
   vec2 radial=position.xy/max(.045,length(position.xy));
   float scale=mix(1.,.68,inner);
   float phase=tip*mix(22.,14.,inner)+fx.x*.73+.22*sin(clock*19.);
   float open=1.-smoothstep(.15,1.,tip);
   float spread=(.89+1.32*smoothstep(.0,.38,tip))*(.91+.105*cos(phase))*open;
   float flutter=tip*tip;
   p.xy=radial*spread*scale;
   p.xy+=vec2(wave,.87*cos(clock*23.+p.z*5.+fx.x))*flutter*.46;
   p.z=position.z/1.22;
   local.xy=radial;
 }
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
 }`,fragmentShader:`
 uniform float clock;
 varying vec3 local;
 varying vec4 props;
 float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+33.33);return fract((p.x+p.y)*p.z);}
 float noise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec2 a=vec2(1.,0.);
 return mix(mix(mix(hash(i),hash(i+a.xyy),f.x),mix(hash(i+a.yxy),hash(i+a.xxy),f.x),f.y),
 mix(mix(hash(i+a.yyx),hash(i+a.xyx),f.x),mix(hash(i+a.yxx),hash(i+a.xxx),f.x),f.y),f.z);}
 void main(){
 vec3 p=local*vec3(2.9,2.9,2.2)+vec3(props.x*4.,0.,-clock*9.);
 float n=.59*noise(p)+.28*noise(p*2.19)+.13*noise(p*4.72);
 float t=clamp(.51+props.y+n*1.59-.72-local.z*.41-length(local.xy)*.41,0.,1.);
 vec3 c=mix(vec3(.59,.022,.001),vec3(2.84,.25,.005),smoothstep(.12,.45,t));
 c=mix(c,vec3(2.51,.68,.038),smoothstep(.43,.77,t));
 c=mix(c,vec3(3.,1.88,.63),smoothstep(.91,1.,t));
 if(props.z>.5){
   float axial=local.z*.5+.5;
   float inner=step(.8,props.y);
   float phase=axial*mix(22.,14.,inner)+props.x*.73+.26*sin(clock*17.);
   float cells=pow(.5+.5*cos(phase+.9*n),3.);
   float hot=clamp(1.04-.91*axial+.48*(n-.47)+.24*cells,0.,1.);
   vec3 border=mix(vec3(.12,.017,.58),vec3(.018,.41,1.91),hot);
   vec3 core=mix(vec3(.024,.53,2.16),vec3(1.65,2.47,3.06),
      smoothstep(.49,1.,hot+.18*cells));
   c=mix(border,core,inner);
   float breakup=smoothstep(.12,.55,n+.61-.92*axial);
   float transmission=mix(.56,.87,inner)*(.55+.41*hot+.31*cells);
   gl_FragColor=vec4(c,props.w*transmission*breakup*(1.-smoothstep(.57,.99,axial)));
   #include <colorspace_fragment>
   return;
 }
 gl_FragColor=vec4(c,props.w*smoothstep(.035,.49,t));
 #include <colorspace_fragment>
 }`}),s=new vr(i,o,170);s.frustumCulled=!1,s.count=0,s.renderOrder=3,s.instanceMatrix.setUsage(or),e.add(s);let c=new Sr(1477631,0,5,1.6),l=new Sr(0xff690d,0,8,1.7);e.add(c,l);let u=new Sa,d=new rC(0,0,1),f=new rC,p=new rC,m=new rC,h=new rC;function g(e,t,n,r,i,o,c){let l=s.count;l>=170||(f.subVectors(t,e),u.position.lerpVectors(e,t,.5),u.scale.set(n,n,f.length()*.61),u.quaternion.setFromUnitVectors(d,f.normalize()),u.updateMatrix(),s.setMatrixAt(l,u.matrix),a.setXYZW(l,c,i,r,o),s.count++)}let _=new Si,v={power:0,points:Array.from({length:4},()=>new rC)},y=new Map;return{event:function(e,n){if(e===`shot`&&n.kind===`flame`){let e=y.get(n.owner),t=e&&e.t<.15;y.set(n.owner,{e:n,t:0,range:t?Math.min(15,e.range+1.6):15,age:t?e.age:0})}let r=n.owner||n.source,i=y.get(r);if((e===`hit`||e===`impact`||e===`block`)&&n.kind===`flame`&&i){let e=n.impact||n.p;e&&(i.range=Math.min(i.range,t.pos(r,1).distanceTo(e)-1.92))}},render:function(e,i){s.count=0;let u=o.uniforms.clock.value+=e;c.intensity=l.intensity=0,v.power=0;for(let[n,r]of y){if(n.dead||!i[n.id].visible){y.delete(n);continue}let{e:a}=r;r.t+=e,r.age+=e;let o=Math.max(.5,Math.min(r.range,r.age*74)),s=t.track.at(a.owner.s),c=G.clamp(1-(r.t-.09)*6,0,1),d=t.muzzle(a.owner,a.side);for(let e of[-1,1]){let n=t.muzzle(a.owner,e),r=t=>n.clone().lerp(d,Math.min(1,t*1.35)).addScaledVector(a.d,o*t).addScaledVector(s.u,t*(.76+.32*Math.sin(10*t-u*13+e))).addScaledVector(s.r,.29*t*Math.sin(t*14-u*11+e));for(let t=0;t<14;t++){let n=t/14;g(r(n),r(n+.123),(.194+n*.97)*c,0,.395-n*.385,c*(1-n*.42),t+e*.71)}}l.position.copy(d).addScaledVector(a.d,o*.46),l.intensity=31*c,c<=0&&y.delete(n)}for(let n of t.cars){let a=i[n.id];if(!a.visible||n.dead)continue;let o=t.track.at(n.s);if(n.thrust>.06){let e=n.thrust,r=n.id&&Math.abs(t.gap(t.player,n))>36,i=a.userData.nozzle;T9(n,a.userData,_),i&&a.userData.shell.updateWorldMatrix(!0,!1);let s=(.99+.62*e+.11*Math.sin(u*41+n.id))*e,l=Math.min(.36,Math.max(-.36,n.side*.016));for(let t of[-1,1]){let{x:d,y:f,z:y,w:b}=_,x=p.set(d*t,f,y),S=m.set(d*t-l*s,f+.073*s,y+s*(1+t*.058*Math.sin(u*27)));if(i?(x.applyMatrix4(a.userData.shell.matrixWorld),S.applyMatrix4(a.userData.shell.matrixWorld)):(x.applyQuaternion(a.quaternion).add(a.position),S.applyQuaternion(a.quaternion).add(a.position)),g(x,S,b,1,r?.67:.449,.94*e,t+n.id*.97),r||g(x,h.lerpVectors(x,S,.64),b,1,.91,Math.min(1,1.65*e),t+n.id*.97),!n.id){let n=t<0?0:2;v.points[n].copy(x),v.points[n+1].lerpVectors(x,S,1.41),v.power=e,a.userData.exhaustHeat=v,t<0?c.position.copy(x):c.position.lerp(x,.5).addScaledVector(o.f,-.47),c.intensity=(5.8+.83*Math.sin(u*33))*e}}}let s=1-n.hp/n.maxHP;if(r(n,o,s,e),n.burn||n.ignite||s>.63){let e=n.ignite?1:n.burn?.61+.44*s:.29;for(let r=0;r<5;r++){let i=r%2?1:-1,a=t.pos(n,n.height*.713).addScaledVector(o.f,n.ignite?-1.52:1.38).addScaledVector(o.r,i*(.27+r%3*.14));g(a,a.clone().addScaledVector(o.u,(.97+.41*Math.sin(18*u+r))*e).addScaledVector(o.f,-e*(.47+n.v*.019)),(.24+r%3*.058)*e,0,.18,.89,r),r!==0||n.id&&l.intensity!==0||(l.position.copy(a).addScaledVector(o.u,.46),l.intensity=e*(15+Math.random()*17))}}}for(let r of t.bullets)if(r.rocket||r.kind===`shell`){let t=r.p.clone().addScaledVector(r.d,-.55);g(t,t.clone().addScaledVector(r.d,-2.31),.213,0,.66,1,u);for(let i=0;i<3;i++)n.puff(t.clone().addScaledVector(r.d,-r.speed*e*i/3),new rC(0,.81,0),.68,.61,0xc8bca9,.64)}if(s.count)for(let e of[s.instanceMatrix,a])e.clearUpdateRanges(),e.addUpdateRange(0,s.count*e.itemSize),e.needsUpdate=!0}}}var oC=V,sC=Math.random,cC=new oC(0,0,1),lC=new oC,uC=new U,dC=new Sa,fC=class{constructor(e,t,n){this.mark=nC(e,t.track),this.jet=aC(e,t,n),this.wake=n,this.pulses=[],this.blasts=[],this.track=t.track,this.race=t,this.chips=[],this.pool=(t,n,r)=>{let i=new vr(t,n,r);return i.instanceMatrix.setUsage(or),i.setColorAt(0,uC),i.instanceColor.setUsage(or),i.frustumCulled=!1,i.userData.launchDraw=!0,i.count=0,e.add(i),i},this.aura=this.pool(new wr(1,12,8),new tr({blending:2,transparent:!0,depthWrite:!1,vertexShader:`
        varying vec3 rgb;varying vec3 surface;varying vec3 eye;
        void main(){
          vec4 center=modelViewMatrix*instanceMatrix[3];
          mat3 basis=mat3(modelViewMatrix*instanceMatrix);
          vec3 axes=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
          eye=(-center.xyz*basis)/max(vec3(.00001),axes);
          surface=position;
          rgb=instanceColor;
          gl_Position=projectionMatrix*(center+vec4(basis*position,0.));
        }`,fragmentShader:`
        varying vec3 rgb;varying vec3 surface;varying vec3 eye;
        void main(){
          float a=max(0.,dot(normalize(surface),normalize(eye-surface)));
          gl_FragColor=vec4(rgb,.46*pow(a,4.)+.39*pow(a,18.));
        }`}),156),this.bright=this.pool(new ni(1),new _a({blending:2,transparent:!0,depthWrite:!1}),1200),this.beams=this.pool(new mi(1,1,1,10).rotateX(Math.PI/2),this.bright.material,64),this.ring=this.pool(new ei(1,.025,5,48),new _a({transparent:!0,depthWrite:!1,blending:2}),12),this.missiles=this.pool(new mi(.095,.158,1,14).rotateX(Math.PI/2),new Ti({metalness:.8,roughness:.31}),32),this.shard=this.pool(new ta(1,1,1),new Ti({metalness:.72,roughness:.39}),400),this.strokes=this.pool(new cr(2,2),tC(),680),this.strokes.name=`spark-strokes`,this.strokes.userData.skipProbe=!0,this.fires=_6(this.pool),this.flare=new Sr(0xff8b29,0,9,1.75),e.add(this.flare)}chip(e,t,n,r,i,a,o){this.chips.length<680&&this.chips.push({p:e.clone(),v:t,s:n,type:r,life:i,t:0,k:o??sC(),tint:a})}flame(e,t,n,r){this.fires.emit({p:e,dir:new oC(0,1.23,0),size:t,age:0,duration:.21,flow:n.clone().multiplyScalar(r*.84)})}event(e,t){if(this.jet.event(e,t),(e!==`hit`||t.kind!==`rocket`&&t.kind!==`shell`&&t.kind!==`blast`)&&(e!==`hit`||t.kind!==`burn`&&t.kind!==`flame`)&&(e!==`shot`||t.kind!==`flame`)){if(e===`shot`){this.pulses.push({e:t,t:0});let{p:e,d:n,owner:r,s:i}=t,a=this.track.at(i);if(this.flare.intensity=r.id?12:31,this.flare.position.copy(e).addScaledVector(n,.3),[`gun`,`scatter`,`twin`].includes(t.kind)){let n=e.clone().addScaledVector(a.f,-.51);this.chip(n,a.f.clone().multiplyScalar(r.v*.86).addScaledVector(a.r,3.4*t.side).addScaledVector(a.u,2.6),i,`brass`,.92)}for(let a=0;a<(t.kind===`gun`?5:0);a++){let t=n.clone().multiplyScalar(r.v+12+sC()*10).add(new oC(sC()*6-3,sC()*6-3,sC()*6-3));this.chip(e,t,i,`flash`,.054+sC()*.048)}}else if(e===`wreck`||e===`impact`||e===`hit`){let n=e===`wreck`,r=n||t.rocket||t.kind===`shell`,i=t.c?.s??t.s,a=this.track.at(i),o=t.impact||t.p||this.race.pos(t.c,n?.88:.57),s=z((t.amount||0)/31,.17,1);if(!n&&!t.impact&&t.c){let e=(t.part===`left`?-1:+(t.part===`right`))*t.c.halfWidth,n=(t.part===`rear`?-1:+(t.part===`front`))*(t.c.halfLength??2.325),r=Math.cos(t.c.yaw),i=Math.sin(t.c.yaw);o.addScaledVector(a.r,e*r+n*i).addScaledVector(a.f,n*r-e*i)}if(e===`hit`&&t.kind===`contact`){if(t.source&&t.source.id<t.c.id&&!t.c.dead)return;let e=t.part===`left`||t.part===`right`,n=e?a.f:a.r,r=(t.c.v+(t.source?.v||0))*.36;for(let t=0;t<7+s*28;t++){let c=a.f.clone().multiplyScalar(r).addScaledVector(n,(e?-sC():sC()-.5)*(14+21*s)).addScaledVector(a.u,sC()*(2+7*s)).addScaledVector(a.r,sC()*4-2);this.chip(o,c,i,t%7==0?`steel`:`spark`,.12+sC()*(.19+.32*s))}this.wake.puff(o.clone(),a.f.clone().multiplyScalar(r*.55),.58+s,.32,this.track.id===2?0xb1c0c7:0x9f9185,.31),this.chip(o,a.f.clone().multiplyScalar(r),i,`hit`,.053+.07*s,0xffad50);return}if(r){let e=t.c?.spec?.style===`tank`,r=[`pulse`,`rail`,`laser`].includes(t.kind),s=t.kind===`shell`,c=(e?3.64:n?2.84:t.secondary?1.43:s?1.76:2.08)*(.92+.16*sC()),l=sC()*Math.PI*2,u=e?1.48:n?1.02:s?.49:t.secondary?.56:.78,d=r?new U(.37,1.45,4):new U(4,1.52,.32);this.blasts.push({p:o.clone(),t:0,size:c,u:a.u,color:d}),this.mark(o,i,c*1.16);for(let e=0;e<(n?23:13);e++){let t=l+e*2.4,n=a.r.clone().multiplyScalar(Math.cos(t)).addScaledVector(a.f,Math.sin(t)),r=this.track.point(i,o.clone().sub(a.p).dot(a.r),.092);this.wake.puff(r.addScaledVector(n,.62),n.multiplyScalar(8+sC()*9).addScaledVector(a.u,.39+sC()),1.16+sC()*1.29,.37,this.track.id===3?0xc0d4e3:this.track.id===2?9940415:a.dirt?0xae7952:6971993,.49+sC()*.35)}for(let e=0;e<(n?12:6);e++){let e=a.u.clone().multiplyScalar(5+11*sC()).addScaledVector(a.r,sC()*21-10.5).addScaledVector(a.f,sC()*22-11+(t.c?.v||0)*.64);this.chip(o,e,i,`ember`,.75+sC()*.73)}for(let e=0;e<13;e++){let t=a.r.clone().multiplyScalar(sC()*21-10).addScaledVector(a.f,sC()*19-9).addScaledVector(a.u,1+sC()*6);this.wake.puff(o.clone(),t,1.32+sC()*2.33,.48,e%3?3681319:0x9d6948,.74+sC()*1.32)}let f=e?12:n?9:t.secondary?4:6;for(let n=0;n<f;n++){let i=l+n*2.4,d=n===0?.04:.39+sC()*.64,f=a.r.clone().multiplyScalar(Math.cos(i)*d).addScaledVector(a.f,Math.sin(i)*d).addScaledVector(a.u,e?.6+sC()*1.27:s?.09+sC()*.31:sC()*.97);t.d&&f.addScaledVector(t.d,.32),this.fires.emit({p:o.clone(),dir:f,drift:a.f.clone().multiplyScalar((t.c?.v||0)*.47),size:c*(n===0?.93:.42+sC()*.49),age:-n*(e?.036:.017),duration:u*(.82+.39*sC()),rise:e?1.4:s?.68:1,arc:r&&n<4?1:0})}}if(!r&&t.impact){let e=t.impact.clone().sub(a.p).dot(a.u)>t.c.height*.62;if(e||t.amount>=19)for(let n=0;n<14;n++){let n=a.f.clone().multiplyScalar(t.c.v*.65-sC()*8).addScaledVector(a.r,sC()*13-6.5).addScaledVector(a.u,sC()*6);this.chip(o,n,i,e?`glass`:`steel`,.41+.53*sC())}let n=o.clone().sub(this.race.pos(t.c,t.c.height*.46)).normalize(),r=a.f.clone().multiplyScalar((t.c.v||0)*.72).addScaledVector(n,4.6*s).addScaledVector(a.u,2);this.wake.puff(o.clone(),r,.89,.63,8550508,.42),this.chip(o,r.clone(),i,`hit`,t.amount>15?.178:.111,{laser:6208255,rail:0xbc4cff,pulse:2228189}[t.kind]||0xff8624);for(let e=0;e<6;e++)this.chip(o,r.clone().addScaledVector(a.r,sC()*31-15).addScaledVector(a.u,sC()*13).addScaledVector(a.f,-sC()*17).addScaledVector(n,7+12*s),i,`spark`,.18+sC()*.18,{laser:7332863,rail:0xc690ff,pulse:4915151}[t.kind])}for(let e=0;e<(n?140:r?59:t.amount>12?44:14);e++){let r=a.f.clone().multiplyScalar((t.c?.v||0)*.57-sC()*22).add(new oC(sC()*20-10,sC()*(n?15:8),sC()*20-10));this.chip(o,r,i,e%4?`spark`:`steel`,sC()*.55+(n?.72:.25))}}}}render(e,t,n){this.jet.render(e,t),this.flare.intensity*=Math.exp(-e*33);let r=this.bright,i=this.shard;this.strokes.count=this.beams.count=this.aura.count=this.ring.count=this.missiles.count=r.count=i.count=0;function a(e,t,n,r,i,a,o){e.count>=e.instanceMatrix.count||(dC.position.copy(t),n.isEuler?dC.rotation.copy(n):dC.quaternion.setFromUnitVectors(cC,lC.copy(n).normalize()),dC.scale.set(r,i,a),dC.updateMatrix(),e.setMatrixAt(e.count,dC.matrix),e.setColorAt(e.count++,uC.set(o)))}this.blasts=this.blasts.filter(t=>{let n=(t.t+=e)/.42;if(n>=1)return!1;let r=t.size*(.4+Math.sqrt(n)*2.23);return a(this.ring,t.p,t.u,r,r,1,new U(.36,.17,.051).multiplyScalar((1-n)**4)),n<.32&&a(this.aura,t.p,t.u,r*1.35,r*1.35,r*1.13,t.color.clone().multiplyScalar(1-n/.32)),!0}),this.pulses=this.pulses.filter(t=>{let n=t.e,i=n.rocket||n.kind===`shell`||n.kind===`scatter`,o=(t.t+=e)/(i?.161:n.kind===`gun`?.088:.121);if(o>=1)return!1;let s=n.special?this.race.socket(n.owner,n.socket):this.race.muzzle(n.owner,n.side),c=this.track.at(n.owner.s),l=[`laser`,`rail`,`pulse`].includes(n.kind),u=n.kind===`rail`?new U(1.1,.18,3.2):n.kind===`pulse`?new U(.07,2,1.37):l?new U(.21,1.51,4):new U(4,1.36,.149),d=(i?.56:l?.44:.33)*Math.sqrt(1-o)*(n.owner.id?.74:1);a(this.aura,s.clone().addScaledVector(n.d,d*2.1),n.d,d*2.48,d*2.48,d*4.6,u.clone().multiplyScalar(.72)),(i||l)&&a(this.ring,s.clone().addScaledVector(n.d,o*3.45),n.d,.25+o*.93,.25+o*.93,1,u.clone().multiplyScalar(1-o));for(let e=0;e<6;e++){let t=n.d.clone().multiplyScalar(.72).addScaledVector(c.r,.74*Math.cos(e*1.047)).addScaledVector(c.u,.74*Math.sin(e*1.047));a(r,s.clone().addScaledVector(t,d*1.54),t,d*.37,d*.37,d*2.36,u)}return a(r,s.clone().addScaledVector(n.d,d*2),n.d,d,d,d*3.94,u),this.flare.color.copy(u),this.flare.position.copy(s).addScaledVector(c.u,.22),this.flare.intensity=(i?38:16)*(1-o),!0});for(let e of this.race.trails){let t=e.kind===`laser`||e.kind===`rail`,n=t?e.socket===void 0?this.race.muzzle(e.owner,e.side):this.race.socket(e.owner,e.socket):e.from,i=e.to.clone().sub(n),o=i.length();if(o<.001||t&&i.dot(e.to.clone().sub(e.from))<=0)continue;let s=t||e.kind===`pulse`,c=(t?.168:e.kind===`scatter`?.048:e.kind===`twin`?.108:.081)*Math.sqrt(1-e.age/e.life)*(e.player?1:.72);if(t){let t=e.kind===`rail`?new U(1.07,.034,2.08):e.socket===void 0?new U(.009,.376,1.37):new U(.02,1.6,1.38),r=n.clone().lerp(e.to,.5);a(this.aura,r,i,c*4.9,c*4.9,o*.5,t.clone().multiplyScalar(.95)),a(this.beams,r,i,c,c,o,t),a(this.beams,r,i,c*.41,c*.41,o,0xeeffff);for(let r=1;r<=4;r++)a(this.ring,n.clone().lerp(e.to,e.age/e.life*.61+r*.073),i,c*(2+r*.51),c*(2+r*.51),1.21,t)}else a(r,e.from.clone().lerp(e.to,.5),i,c,c,o*.57,s?e.kind===`rail`?0xa648ff:3735505:e.age<.02?0xffdb68:0xff7926)}for(let e of this.race.bullets){if(e.kind===`flame`)continue;let t=e.kind===`scatter`?.175:e.kind===`pulse`?.89:e.rocket||e.kind===`shell`?.54:.345;if(a(this.aura,e.p,e.d,t,t,t*3.6,e.kind===`pulse`?4325335:0xff7b1a),e.rocket||e.kind===`shell`){a(this.missiles,e.p,e.d,1,1,.99,4740449),a(this.missiles,e.p.clone().addScaledVector(e.d,.509),e.d,.61,.61,.21,0xff641c);let t=e.p.clone().addScaledVector(e.d,-.368);a(i,t,e.d,.059,.613,.338,3487290),a(i,t,e.d,.607,.059,.338,3487290)}else if(e.kind===`pulse`){let t=e.pulseIndex===2,n=t?.64:.51;a(this.ring,e.p,e.d,n,n,1.4,7798748),a(r,e.p,e.d,.29,.29,t?.85:.61,t?0xddfff9:7667693)}else a(r,e.p,e.d,.054,.054,1.9,0xffd65c),a(r,e.p,e.d,.025,.025,2.1,0xfffeeb)}for(let t of this.chips){if(t.t+=e,t.type===`spark`||t.type===`pickup`){TS(t,e,this.track),eC(t,a,this.strokes);continue}t.v.y-=e*19,t.p.addScaledVector(t.v,e);let n=this.track.at(t.s);t.s+=e*t.v.dot(n.f);let o=t.p.clone().sub(n.p).dot(n.u);o<.04&&t.v.dot(n.u)<0&&(t.v.addScaledVector(n.u,-t.v.dot(n.u)*1.42).multiplyScalar(.73),t.p.addScaledVector(n.u,.04-o));let s=z(t.t/t.life);if(t.type===`ember`){s<.68&&sC()<e*28&&this.wake.puff(t.p.clone(),new oC(0,1.5,0),.27+.54*s,.55,2564899,.84);let n=.073*(1-s*.73);a(i,t.p,new xr(t.t*14,t.k*7,t.t*5),.096,.058,.196,2564900),s<.68&&a(r,t.p,t.v,n,n,.29*(1-s),new U(4,1.13,.098).multiplyScalar(1-s))}else if(t.type===`glass`)a(i,t.p,new xr(t.t*29,t.t*18,t.k*8),.024+t.k*.056,.004,.08,t.k>.5?0xa7bdc2:4681849);else if(t.type===`hit`){let e=(t.life>.12?.73:.42)*(1-s);a(this.aura,t.p,t.v,e*2.61,e*2.61,e*2.61,t.tint),a(r,t.p,t.v,e,e,e*1.7,new U(3,1.4,.39))}else if(t.type===`flash`){let e=(1-s)*.137;a(r,t.p,t.v,e,e,.5*(1-s),s<.55?0xfff6bf:0xff8c20)}else{let e=t.type===`brass`?.035:.085;a(i,t.p,new xr(t.t*18,t.t*24,t.k*6),e,.017,e*1.65,t.type===`brass`?0xc68c36:3815476)}}this.chips=this.chips.filter(e=>e.t<e.life);for(let e of[r,i,this.strokes,this.aura,this.beams,this.ring,this.missiles])if(e.count)for(let t of[e.instanceMatrix,e.instanceColor])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0;this.fires.draw(e,n)}};function pC(e){let t=Array.from({length:2},()=>new la(1,1,{type:Ca,depthBuffer:!1,minFilter:ba,magFilter:ba})),n={light:{value:e},prior:{value:null},elapsed:{value:0}},r=new tr({uniforms:n,vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    uniform sampler2D light,prior;
    uniform float elapsed;
    void main(){
      float lod=max(0.,log2(float(textureSize(light,0).y))-3.3);
      // Average the approach to the next bend. Clamp each zone relative
      // to the surrounding frame before weighting the centre of the road.
      float wide=textureLod(light,vec2(.5),16.).a;
      float lane=0.;
      for(int j=-1;j<=1;j++)for(int i=-2;i<=2;i++){
        vec2 p=vec2(.5,.51)+vec2(float(i)*.119,float(j)*.113);
        float w=(3.-abs(float(i)))*(2.-abs(float(j)));
        float l=textureLod(light,p,lod).a;
        lane+=w*clamp(l,wide-.24,wide+.18);
      }
      float target=clamp((.394-mix(wide,lane/36.,.54))*2.76,-.51,.92);
      vec2 ev=vec2(target);
      if(elapsed>0.){
        vec2 old=texelFetch(prior,ivec2(0),0).rg;
        float slow=mix(old.g,target,1.-exp(-elapsed*.45));
        // Entering full sun is faster than adjusting to darkness.
        float fast=mix(old.r,target,1.-exp(-elapsed*(target<old.r?6.8:2.45)));
        ev=vec2(clamp(fast,slow-.48,slow+.39),slow);
      }
      gl_FragColor=vec4(ev,wide,1.);
    }`}),i=new aa;i.add(new W(new cr(2,2),r));let a=0;return(e,r,o)=>{n.prior.value=t[1-a].texture,n.elapsed.value=o>0&&o<.2?o:0;let s=t[a];return e.setRenderTarget(s),e.render(i,r),a=1-a,s.texture}}var mC=`
 float rangeWeight(float x){return 1./(1.+x*x*78.);}
 float sceneGain(vec2 uv,vec3 color,float level){
   float l=dot(max(color,vec3(0.)),vec3(.2126,.7152,.0722));
   float stop=log2(1.+64.*min(l,1.5))/7.;
   float fine=textureLod(brightMap,uv,max(0.,level-2.45)).a;
   vec2 r=vec2(.016,.029);
   vec4 taps=vec4(textureLod(brightMap,uv+r,level).a,
                  textureLod(brightMap,uv-r,level).a,
                  textureLod(brightMap,uv+vec2(-r.x,r.y),level).a,
                  textureLod(brightMap,uv+vec2(r.x,-r.y),level).a);
   vec4 delta=taps-fine;
   vec4 weight=1./(1.+delta*delta*78.);
   float base=(dot(weight,taps)+fine*.58)/(.58+dot(weight,vec4(1.)));
   float region=mix(base,dot(taps,vec4(.25)),.34);
   float balance=clamp((.405-region)*.31,-.125,.15);
   // Keep the silhouettes of cables, cars and branches free of halos.
   float textureContrast=clamp((fine-region)*1.73+(stop-fine)*.78,-.28,.24);
   float matchLight=rangeWeight(stop-fine);
   return exp2((balance+textureContrast*matchLight)*smoothstep(.009,.062,l)
             *(1.-smoothstep(1.25,3.,l)));
 }
`,hC=`
  uniform vec2 sliceAxis;
  uniform vec4 sunView;
  vec3 deltaAt(vec2 pixels,vec3 p,float d){
    vec2 offset=pixels*texel;
    float z=1./(invProjection[2].w*(2.*d-1.)+invProjection[3].w);
    vec2 xy=(p.xy/(-p.z)+2.*offset*vec2(invProjection[0].x,invProjection[1].y))*z;
    return vec3(xy,-z)-p;
  }
  // Use the more continuous side of a depth edge for the receiver plane.
  vec3 surfaceAxis(vec2 dir,vec3 p,vec2 depths){
    vec3 a=deltaAt(dir,p,depths.x),b=-deltaAt(-dir,p,depths.y);
    return abs(a.z)<abs(b.z)?a:b;
  }
  // Contact shadows resolve gaps below the cascaded light's texel scale.
  // Compare the front surface to the ray in metres. The normal-plane test
  // rejects self-shadowing on slopes, and thickness limits foreground halos.
  float contactShade(vec3 p,vec3 n){
    float incidence=dot(n,sunView.xyz);
    if(incidence<.035 || p.z< -32. || sunView.w<=0.)return 0.;
    vec2 scale=.5/vec2(invProjection[0].x,invProjection[1].y);
    vec2 axis=scale*(sunView.xy+sunView.z*p.xy/(-p.z));
    float footprint=max(.0001,length(axis/texel));
    float pixel=-p.z/footprint;
    float shadow=0.;
    float seed=fract(dot(v/texel,vec2(.75487766,.5698403))+sliceAxis.y);
    for(int i=0;i<6;i++){
      float u=(float(i)+.4+seed*.74)/6.;
      float r=1.4*pixel+.51*u*u;
      vec2 offset=round((axis/(max(.01,-p.z-r*sunView.z)*texel))*r);
      vec2 at=v+offset*texel;
      if(any(greaterThan(abs(at-.5),vec2(.499))))break;
      vec3 delta=deltaAt(offset,p,textureLod(depthMap,at,0.).r);
      float front=delta.z-r*sunView.z;
      float bias=max(.004,.51*pixel);
      float valid=smoothstep(bias,bias*2.4,front)
                 *(1.-smoothstep(.076+.18*r,.14+.32*r,front));
      valid*=smoothstep(.003,.021,dot(n,delta));
      shadow=max(shadow,valid*(1.-.76*u*u));
    }
    return shadow*sunView.w*smoothstep(.035,.46,incidence)*
           (1.-smoothstep(17.,32.,-p.z))*(1.-smoothstep(.03,.065,pixel));
  }
  float horizon(vec3 p,vec3 eye,vec2 axis,float ground,float limit,float px,out vec2 source){
    float h=ground;
    source=vec2(0.);
    for(int i=0;i<3;i++){
      float f=float(i)*.38+.16;
      vec2 offset=round(axis*(1.26+px*f*f));
      vec3 d=deltaAt(offset,p,textureLod(depthMap,v+offset*texel,0.).r);
      float d2=max(.0000001,dot(d,d));
      float along=dot(d,eye);
      float front=max(0.,along);
      float attenuation=1.-smoothstep(.09,1.,(d2+.73*front*front)*limit);
      float angle=along*inversesqrt(d2);
      float candidate=mix(ground,angle,attenuation);
      if(candidate>h){
        h=candidate;
        source=offset;
      }
    }
    return clamp(h,-1.,1.);
  }
  // Integral of sin(theta)*cos(theta-normalAngle) from the visible
  // horizon up to the receiver plane. s and c describe the projected normal.
  // acos(-s)-acos(h) = asin(s)+asin(h). Opposing horizons share
  // the receiver's tilt with opposite signs.
  float blockedArc(float h,float s,float c,float tilt){
    float arc=tilt+asin(h);
    return max(0.,.5*(c*h*h+s*(arc+h*sqrt(max(0.,1.-h*h)))));
  }
  // Each newly hidden arc sees a neighbouring surface instead of open
  // sky. Use only the winning depth sample, with an HDR shoulder to
  // bound the energy from lamps, flashes and reflected solar highlights.
  vec3 reflectedArc(vec2 source,float arc){
    if(arc<.008)return vec3(0.);
    vec2 uv=v+source*texel;
    if(any(greaterThan(abs(uv-.5),vec2(.499))))return vec3(0.);
    vec3 incoming=max(vec3(0.),textureLod(currentFrame,uv,0.).rgb);
    float peak=max(incoming.r,max(incoming.g,incoming.b));
    return incoming*(arc/(.85+1.18*peak));
  }
  vec3 occlusion(vec3 p,vec3 color,vec4 depths,out vec3 bounced){
    bounced=vec3(0.);
    float z=-p.z;
    float emission=max(color.r,max(color.g,color.b));
    if(z>=155.||emission>=1.75)return vec3(1.);
    vec3 eye=normalize(-p);
    vec3 n=cross(surfaceAxis(vec2(1.,0.),p,depths.xy),surfaceAxis(vec2(0.,1.),p,depths.zw));
    n*=inversesqrt(max(1e-20,dot(n,n)));
    float radius=min(4.8,.53+z*.054);
    float px=clamp(radius/(2.*z*invProjection[1].y*texel.y),4.,58.);
    vec2 axis=sliceAxis;
    float limit=1./(radius*radius);
    float blocked=0.;
    for(int i=0;i<2;i++){
      vec3 line=vec3(axis,0.);
      vec3 tangent=normalize(line-eye*dot(eye,line));
      vec2 projected=vec2(dot(n,tangent),max(.001,dot(n,eye)));
      float weight=length(projected);
      float s=clamp(projected.x/weight,-1.,1.);
      float c=projected.y/weight;
      float tilt=asin(s);
      vec2 srcA,srcB;
      float a=horizon(p,eye,axis,-s,limit,px,srcA);
      float b=horizon(p,eye,-axis,s,limit,px,srcB);
      float arcA=weight*blockedArc(a,s,c,tilt);
      float arcB=weight*blockedArc(b,-s,c,-tilt);
      blocked+=arcA+arcB;
      if(z<56.)bounced+=reflectedArc(srcA,arcA)+reflectedArc(srcB,arcB);
      axis=vec2(-axis.y,axis.x);
    }
    float nearField=1.-smoothstep(28.,56.,z);
    // Estimate diffuse reflectance from the receiver without lifting
    // black rubber. A saturated door can tint nearby asphalt but cannot
    // light itself recursively: currentFrame precedes this resolve.
    vec3 receiver=sqrt(min(color,vec3(.67)));
    bounced*=receiver*(.29*nearField/(1.+.37*blocked))*(1.-smoothstep(.48,1.4,emission));
    float obscured=clamp((blocked-.038)*(.44+.112*nearField),0.,.73)*(1.-smoothstep(91.,155.,z));
    // Bright sources are self-lit. Preserve some colour bounce on saturated trim.
    obscured+=contactShade(p,n)*(.37-.27*obscured);
    obscured*=1.-smoothstep(.52,1.75,emission);
    return vec3(1.)-obscured*(vec3(1.,.97,.91)-.34*min(color,vec3(.85)));
  }
`,gC=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]],_C=11,vC=`
  uniform int movingCount;
  uniform vec3 movingCentre[${_C}];
  uniform vec4 movingExtent[${_C}];
  uniform vec3 movingMin,movingMax;
  uniform mat4 movingSpace[${_C}],movingClip[${_C}];
  vec4 reprojectCars(vec3 view,vec4 background){
    if(movingCount==0 || any(lessThan(view,movingMin)) || any(greaterThan(view,movingMax)))return background;
    for(int i=0;i<${_C};i++){
      if(i>=movingCount)break;
      vec3 delta=view-movingCentre[i];
      vec4 box=movingExtent[i];
      if(dot(delta,delta)>box.w)continue;
      vec4 p=movingSpace[i]*vec4(view,1.);
      if(all(lessThan(abs(p.xyz-vec3(0.,box.y+.08,0.)),box.xyz)))
        return movingClip[i]*p;
    }
    return background;
  }
`;function yC(){let e=e=>Array.from({length:_C},e),t=e(()=>new V),n=e(()=>new Si),r=e(()=>new bi),i=e(()=>new bi),a={value:0},o=new V,s=new V,c=new V,l=new V,u=new WeakMap,d=[],f=0;function p(e,d,p,m,h){let g=(e.userData.shell||e).matrixWorld,_=u.get(e);if(_||(_={last:new bi,frame:-1},u.set(e,_)),m&&_.frame===f-1&&a.value<_C){let e=h?h.halfWidth+.12:1.28,u=h?h.height*.5:1.14,f=h?h.halfLength+.09:2.95,m=h?Math.hypot(e,u,f):3.5,v=c.setFromMatrixPosition(g).distanceToSquared(l.setFromMatrixPosition(_.last));if(l.set(0,u+.08,0).applyMatrix4(g).applyMatrix4(d.matrixWorldInverse),v<144&&l.z<m&&l.z>-109){let h=a.value++;t[h].copy(l),n[h].set(e,u,f,m*m),o.min(c.copy(l).addScalar(-m)),s.max(c.copy(l).addScalar(m)),r[h].copy(g).invert().multiply(d.matrixWorld),i[h].multiplyMatrices(p,_.last)}}_.frame=f,_.last.copy(g)}return{uniforms:{movingCount:a,movingMin:{value:o},movingMax:{value:s},movingCentre:{value:t},movingExtent:{value:n},movingSpace:{value:r},movingClip:{value:i}},update(e,t,n,r,i){f++,a.value=0,o.setScalar(1e6),s.setScalar(-1e6);for(let i=1;i<(e?.length??0);i++){let a=e[i];a?.visible&&!(a.userData.fade>.25)&&p(a,t,n,r)}if(i){d.length=0;for(let e of i){let{root:n,car:r}=e;if(!n.visible||r.material.opacity<.75||(c.setFromMatrixPosition(r.matrixWorld).applyMatrix4(t.matrixWorldInverse),c.z>7||c.z<-109))continue;let i=d.length;for(;i&&d[i-1].depth>-c.z;)d[i]=d[i-1],i--;e.depth=-c.z,d[i]=e}for(let{car:e,c:i}of d)p(e,t,n,r,i);d.length=0}}}}function bC(e,t=yC()){let n=_c(),r=Array.from({length:2},()=>new la(1,1,{type:Ca,depthBuffer:!1,minFilter:Ci,magFilter:Ci})),i=new bi,a=new bi,o=new bi,s=new bi,c=new bi,l=new V,u=new V,d=new aa,f={...t.uniforms,...n.uniforms,currentFrame:{value:e.texture},previousFrame:{value:null},depthMap:{value:e.depthTexture},sliceAxis:{value:new Tr},sunView:{value:new Si},texel:{value:new Tr},invProjection:{value:new bi},previousClip:{value:new bi},carSpace:{value:new bi},previousCar:{value:new bi},validHistory:{value:!1},jitter:{value:new Tr},screenDoor:te},p=new tr({uniforms:f,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
     varying vec2 v;
     uniform vec2 texel;
     uniform mat4 invProjection,previousClip,carSpace,previousCar;
     uniform bool validHistory;
     uniform float screenDoor;
     uniform sampler2D currentFrame,previousFrame,depthMap;
     ${vc}
     ${hC}
     ${vC}
     uniform vec2 jitter;
     // Luminance-weighted YCoCg. The clip box follows edges in brightness
     // rather than the red, green and blue axes, so it stays tight.
     vec3 pack(vec3 c){c/=1.+dot(c,vec3(.25,.5,.25));return vec3(dot(c,vec3(.25,.5,.25)),.5*(c.r-c.b),dot(c,vec3(-.25,.5,-.25)));}
     vec3 unpack(vec3 c){float t=c.x-c.z;vec3 rgb=max(vec3(0.),vec3(t+c.y,c.x+c.z,t-c.y));return rgb/max(.001,1.-dot(rgb,vec3(.25,.5,.25)));}
     // Bicubic history. Bilinear reads blur a moving road a little more on
     // every frame until only sharpening halos are left.
     vec3 cubicHistory(vec2 uv){
       vec2 q=uv/texel-.5,f=fract(q),tc=(floor(q)+.5)*texel;
       vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);
       vec2 w=w1+w2,mid=tc+w2/w*texel,lo=tc-texel,hi=tc+2.*texel;
       vec4 sum=vec4(textureLod(previousFrame,vec2(mid.x,lo.y),0.).rgb,1.)*(w.x*w0.y)
         +vec4(textureLod(previousFrame,vec2(lo.x,mid.y),0.).rgb,1.)*(w0.x*w.y)
         +vec4(textureLod(previousFrame,mid,0.).rgb,1.)*(w.x*w.y)
         +vec4(textureLod(previousFrame,vec2(hi.x,mid.y),0.).rgb,1.)*(w3.x*w.y)
         +vec4(textureLod(previousFrame,vec2(mid.x,hi.y),0.).rgb,1.)*(w.x*w3.y);
       return max(vec3(0.),sum.rgb/sum.a);
     }
     vec3 viewPoint(vec2 uv,float d){vec4 q=invProjection*vec4(2.*uv-1.,2.*d-1.,1.);return q.xyz/q.w;}
     void main(){
       float d=texture2D(depthMap,v).r;
       vec3 p=viewPoint(v,d);
       vec4 sampleNow=texture2D(currentFrame,v);
       vec3 raw=max(vec3(0.),sampleNow.rgb);
       int wheel=int(round(sampleNow.a))-2;
       bool rotating=wheel>=0 && wheel<6 && abs(sampleNow.a-round(sampleNow.a))<.05;
       if(rotating)raw=rollingExposure(raw,p,wheel,sampleNow.a);
       if(screenDoor>.5&&-p.z<14.){
         // Only pixels whose neighbourhood alternates between the near car
         // and the scene behind it belong to the mask.
         vec3 sum=vec3(0.);
         float total=0.,holes=0.;
         for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
           vec2 q=v+texel*vec2(i,j);
           float z=texture2D(depthMap,q).r;
           holes+=step(.06*(1.-d),abs(z-d));
           float w=exp(-.3*float(i*i+j*j));
           sum+=w*min(texture2D(currentFrame,q).rgb,vec3(8.));total+=w;
         }
         raw=mix(raw,sum/total,smoothstep(.5,3.,holes));
       }
       // The horizon plane and velocity dilation use the same cross.
       vec4 depths=vec4(textureLod(depthMap,v+vec2(texel.x,0.),0.).r,
                        textureLod(depthMap,v-vec2(texel.x,0.),0.).r,
                        textureLod(depthMap,v+vec2(0.,texel.y),0.).r,
                        textureLod(depthMap,v-vec2(0.,texel.y),0.).r);
       vec3 bounce;
       vec3 shade=occlusion(p,raw,depths,bounce);
       gl_FragColor=vec4(raw*shade+bounce,-p.z);
       if(!validHistory)return;
       // Read the neighbourhood once: colour bounds, the nearest surface and
       // the reconstruction of this frame around the unjittered centre.
       vec3 mean=vec3(0.),square=vec3(0.),lo=vec3(9.),hi=vec3(-9.),now=vec3(0.);
       float total=0.,nearest=d;
       vec2 lead=vec2(0.);
       for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
         vec2 o=vec2(i,j);
         vec3 c=i==0&&j==0?raw:max(vec3(0.),textureLod(currentFrame,v+o*texel,0.).rgb);
         c=pack(c*shade+bounce);
         mean+=c;square+=c*c;lo=min(lo,c);hi=max(hi,c);
         vec2 r=o+jitter;
         float w=exp(-2.29*dot(r,r));
         now+=c*w;total+=w;
         float z=i==0?(j==0?d:(j==1?depths.z:depths.w)):j==0?(i==1?depths.x:depths.y):textureLod(depthMap,v+o*texel,0.).r;
         if(z<nearest){nearest=z;lead=o;}
       }
       now/=total;
       // Only the centre sample has had its shutter integrated. Unfiltered
       // neighbours otherwise stamp sharp spokes back onto fast wheels.
       float shutter=0.;
       if(rotating){
         shutter=smoothstep(.035,.26,sweepAngle[wheel]);
         now=mix(now,pack(raw*shade+bounce),.91*shutter);
       }
       // Edges travel with the surface in front, not the scenery behind it.
       vec2 at=v+lead*texel;
       vec3 front=viewPoint(at,nearest);
       vec4 prior=previousClip*vec4(front,1.);
       // Reproject the player's sprung shell, including roll and pitch.
       // Reject the exposed road below the car and the surrounding air.
       vec3 body=(carSpace*vec4(front,1.)).xyz;
       bool car=all(lessThan(abs(body-vec3(0.,1.19,0.)),vec3(1.33,1.14,3.19)));
       if(rotating){
         prior=hubClip[wheel]*(hubSpace[wheel]*vec4(p,1.));
         at=v;
       }
       else if(car) prior=previousCar*vec4(body,1.);
       else prior=reprojectCars(front,prior);
       gl_FragColor=vec4(max(vec3(0.),unpack(now)),-front.z);
       vec2 travel=.5+.5*prior.xy/max(prior.w,.001)-at;
       vec2 old=v+travel;
       if(prior.w<.15||any(greaterThan(abs(old-.5),vec2(.4999))))return;
       float motion=length(travel/texel);
       // The stored distance is dilated as well. A surface that was hidden
       // reads nearer in the last frame than its own reprojection.
       float gap=prior.w-textureLod(previousFrame,old,0.).a;
       float trust=1.-smoothstep(.12+prior.w*.03,.5+prior.w*.12,gap);
       trust=max(trust,.9*(1.-smoothstep(.09,.69,motion)));
       if(trust<.001)return;
       vec3 past=pack(cubicHistory(old));
       mean/=9.;
       vec3 spread=sqrt(max(vec3(0.),square/9.-mean*mean));
       float still=1.-smoothstep(.4,4.,motion);
       // Clip to the variance of the neighbourhood, within its true range.
       // A still view may keep all of that range for thin rails and twigs.
       vec3 extent=min(spread*mix(1.15,2.6,still),max(hi-mean,mean-lo))+.0015+.012*still;
       vec3 ratio=abs((past-mean)/extent);
       float clip=max(1.,max(max(ratio.x,ratio.y),ratio.z));
       past=mean+(past-mean)/clip;
       float keep=mix(.875,.94,still)*trust*mix(1.,.72,smoothstep(1.5,6.,clip));
       keep*=1.-.66*shutter;
       gl_FragColor.rgb=max(vec3(0.),unpack(mix(now,past,keep)));
     }`});d.add(new W(new cr(2,2),p));let m=0,h=null;function g(p,g,_,v,y,b,x,S,C=0,w){let{width:T,height:E}=e;if(T!==r[0].width||E!==r[0].height){for(let e of r)e.setSize(T,E);f.texel.value.set(1/T,1/E),h=null}l.setFromMatrixPosition(_.matrixWorld);let D=h===g.id&&b>0&&b<.1&&_.matrixWorld.elements[8]*o.elements[8]+_.matrixWorld.elements[9]*o.elements[9]+_.matrixWorld.elements[10]*o.elements[10]>.91&&l.distanceToSquared(u)<81,O=b>0?m%8:0,[k,A]=gC[O];f.jitter.value.set(k,A).multiplyScalar(b>0?1/16:0);let j=Math.PI/16*(O*3%8+.5);f.sliceAxis.value.set(Math.cos(j),Math.sin(j)),s.copy(_.projectionMatrix),c.copy(_.projectionMatrixInverse);try{b>0&&(_.projectionMatrix.elements[8]+=k/(T*8),_.projectionMatrix.elements[9]+=A/(E*8),_.projectionMatrixInverse.copy(_.projectionMatrix).invert()),p.setRenderTarget(e),I.value=b>0?1+m%64:0,p.render(g,_),I.value=0,f.validHistory.value=D,t.update(x,_,i,D,w),n.update(y,_,i,D,b),f.previousFrame.value=r[1-(m&1)].texture,f.invProjection.value.copy(c);let O=f.sunView.value;S&&O.set(S.x,S.y,S.z,0).applyMatrix4(_.matrixWorldInverse).normalize(),O.w=S?Math.min(1,Math.max(0,C*.29)):0,f.previousClip.value.multiplyMatrices(i,_.matrixWorld),f.previousCar.value.multiplyMatrices(i,a);let j=y.userData.shell||y;f.carSpace.value.copy(j.matrixWorld).invert().multiply(_.matrixWorld);let M=r[m&1];return p.setRenderTarget(M),p.render(d,v),te.value=0,i.multiplyMatrices(s,_.matrixWorldInverse),o.copy(_.matrixWorld),u.copy(l),a.copy(j.matrixWorld),h=g.id,m++,M.texture}finally{I.value=0,_.projectionMatrix.copy(s),_.projectionMatrixInverse.copy(c)}}return g.reset=()=>{h=null},g}function xC(){let e=new Float32Array(65536),t=e=>e*e*(3-2*e);for(let n=4;n<=64;n*=2){let r=Float32Array.from({length:n*n},(e,t)=>Math.abs(Math.sin(t*37.137+n*7.1)*47622.39)%1);for(let i=0;i<256;i++)for(let a=0;a<256;a++){let o=a*n/256,s=i*n/256,c=o|0,l=s|0,u=t(o-c),d=t(s-l),f=e=>r[e*n+c]*(1-u)+r[e*n+(c+1)%n]*u;e[i*256+a]+=(f(l)*(1-d)+f((l+1)%n)*d)*(2/n)}}let n=new _i(Uint8Array.from(e,e=>e*255),256,256,ya);return n.wrapS=n.wrapT=vi,n.magFilter=n.minFilter=Ci,n.needsUpdate=!0,n}function SC(e,t){let n=new la(1,1,{depthBuffer:!1,type:t?Ca:li,minFilter:ua,generateMipmaps:!0}),r=new tr({uniforms:{frame:{value:e},texel:{value:new Tr}},vertexShader:`varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D frame;uniform vec2 texel;varying vec2 coord;
    vec4 bright(vec2 offset){
      vec3 c=max(texture2D(frame,coord+offset*texel).rgb,vec3(0.));
      float peak=max(c.r,max(c.g,c.b));
      // Meter the scene in stops. A few hot pixels from a muzzle flash
      // should contribute to glare without closing the entire iris.
      float meter=log2(1.+64.*min(1.5,dot(c,vec3(.2126,.7152,.0722))))/7.;
      return vec4(min(c,vec3(7.))*smoothstep(.66,1.63,peak),meter);
    }
    void main(){
      gl_FragColor=.25*(bright(vec2(-1.,-1.))+bright(vec2(1.,1.))+bright(vec2(1.,-1.))+bright(vec2(-1.,1.)));
    }`}),i=new aa;return i.add(new W(new cr(2,2),r)),{texture:n.texture,draw(t,a,o,s,c=e){r.uniforms.frame.value=c,n.setSize(Math.max(1,o>>2),Math.max(1,s>>2)),r.uniforms.texel.value.set(1/o,1/s),t.setRenderTarget(n),t.render(i,a)}}}var CC=`
 uniform bool lean;
 #ifdef ADAPT_EYE
 uniform sampler2D eyeState;
 #endif
 uniform sampler2D brightMap;
 varying vec2 v;
 varying float exposure;
 // Meter a centre-weighted area around the road ahead. Match the footprint
 // at different resolutions without another render pass or CPU readback.
 float exposureScale(){
    float level=log2(float(textureSize(brightMap,0).y)) - 1.8;
    float lane=textureLod(brightMap,vec2(.5,.49),level).a;
    float frame=textureLod(brightMap,vec2(.5),16.).a;
    float meter=mix(lane,frame,.63);
    return exp2(clamp((.388-meter)*2.34,-.29,.76));
 }
 void main(){
    #ifdef ADAPT_EYE
    exposure=lean?1.:exp2(texelFetch(eyeState,ivec2(0),0).r);
    #else
    exposure=lean?1.:exposureScale();
    #endif
    v=uv;
    gl_Position=vec4(position.xy,0.,1.);
 }
`,wC=`
 uniform sampler2D brightMap;
 varying float exposure;
 uniform mat4 lens,invLens,motion,toChassis;
 uniform float shutter;
 vec3 viewAt(vec2 uv,float depth){
    vec4 p=invLens*vec4(uv*2.-1.,1.,1.);
    return p.xyz*(-depth/p.z);
 }
 vec2 projectView(vec3 view){
    vec4 clip=lens*vec4(view,1.);
    return .5+.5*clip.xy/max(.001,clip.w);
 }
 uniform samplerCube localScene;
 uniform float probeWeight;
 vec3 reflectionAt(vec3 color,vec3 pos,vec3 surface,float film,mat3 toWorld){
   bool ocean=film<0.;
   film=abs(film);
   vec3 eye=normalize(pos);
   float cosine=abs(dot(surface,eye));
   vec3 ray=reflect(eye,surface);
   if(ray.z>-.09||cosine<.041||cosine>.84)return color;
   float confidence=smoothstep(.041,.108,cosine)*(1.-smoothstep(.65,.84,cosine))*smoothstep(.09,.22,-ray.z);
   // Fade reflections leaving the screen into the same environment as the paint.
   vec3 worldRay=toWorld*ray;
   float fresnel=.075+.925*pow(1.-cosine,4.);
   float specular=confidence*probeWeight*film*(.105+.58*fresnel)*smoothstep(.015,.12,worldRay.y);
   vec3 fallback=color;
   if(!ocean && probeWeight>0.){
     vec3 local=textureLod(localScene,worldRay,1.35+2.6*(1.-film)).rgb;
     fallback=mix(color,min(local,vec3(2.)),specular);
   }
   #ifdef TABLET
   // Only resolved pools trace the scene. Between them the existing
   // filtered local reflection supplies the rough wet sheen.
   float low=.06;
   float stride=clamp(-pos.z*.071,.4,1.35);
   float travel=stride;
   const int STEPS=7, REFINE=2;
   #else
   // A thin, rough film scatters the reflection beyond a legible image.
   // Fade to the filtered track probe before abandoning the depth trace.
   if(film<.205 && probeWeight>.99)return fallback;
   float low=.08;
   float stride=ocean?clamp(-pos.z*.027,.68,2.9):clamp(-pos.z*.027,.17,1.1);
   float travel=stride;
   const int STEPS=18, REFINE=5;
   #endif
   for(int i=0;i<STEPS;i++){
     vec3 nextPoint=pos+ray*travel;
     vec2 uv=projectView(nextPoint);
     if(any(greaterThan(abs(uv-.5),vec2(.499))))break;
     float diff=-nextPoint.z-distanceAt(uv);
     if(diff>0.){
       float hi=travel;
       for(int j=0;j<REFINE;j++){
         float mid=.5*(low+hi);
         vec3 pt=pos+mid*ray;
         if(-pt.z>distanceAt(projectView(pt)))hi=mid;
         else low=mid;
       }
       vec3 hit=pos+ray*hi;
       uv=projectView(hit);
       float err=abs(hit.z+distanceAt(uv));
       float fade=(1.-smoothstep(.32,1.35,err))*(1.-smoothstep(22.,46.,hi));
       if(ocean){
         float height=(toWorld*(hit-pos)).y;
         fade=(1.-smoothstep(.58,3.8,err))*(1.-smoothstep(71.,135.,hi))*
           smoothstep(.31,1.3,height)*(1.-smoothstep(124.,184.,-pos.z));
       }
       fade*=confidence*(1.-smoothstep(.425,.5,max(abs(uv.x-.5),abs(uv.y-.5))));
       if(fade<.015)break;
       vec2 blur=stepUV*vec2(.76,2.28)*clamp(hi*.21,.54,2.8)*(1.6-film);
       #ifdef TABLET
       vec3 bounce=.5*(textureLod(screen,uv+blur,0.).rgb+textureLod(screen,uv-blur,0.).rgb);
       #else
       fade*=mix(1.,smoothstep(.205,.43,film),probeWeight);
       // Rough ice and damp asphalt scatter a reflected object over a
       // wider cone than still water does. Keep reflections on the ocean.
       if(!ocean)blur*=1.+2.6*(1.-film)*(1.-film);
       vec3 bounce=textureLod(screen,uv,0.).rgb*.4+
         .15*(textureLod(screen,uv+blur,0.).rgb+textureLod(screen,uv-blur,0.).rgb+
            textureLod(screen,uv+vec2(blur.x,-blur.y),0.).rgb+
            textureLod(screen,uv+vec2(-blur.x,blur.y),0.).rgb);
       if(!ocean){
         // Ripples smaller than a pixel spread a lamp into a soft column.
         // Read that energy from the glare pyramid, already filtered, and
         // keep the mirror image for everything below lamp brightness.
         float hot=max(bounce.r,max(bounce.g,bounce.b));
         bounce*=min(1.,.42/max(hot,.001)+.12);
         bounce+=.34*(textureLod(brightMap,uv,1.6).rgb+textureLod(brightMap,uv+blur*4.,2.6).rgb);
       }
       #endif
       if(ocean) return mix(fallback,min(bounce,vec3(1.6))*vec3(.73,.91,.96),fade*(.21+.49*fresnel));
       // Replace the environment estimate at a confirmed hit, so the
       // distant skyline cannot shine through the reflected vehicle.
       float resolved=film*(.21+.79*fresnel);
       return mix(fallback,mix(color,min(bounce,vec3(3.)),resolved),fade);
     }
     low=travel;
     stride*=STEPS==7?1.51:1.23;
     travel+=stride;
   }
   return fallback;
 }
 // Reproject the static world to the last camera pose. The central car
 // travels with the camera and is excluded from the scenery smear.
 vec3 exposeMotion(vec3 col,vec3 pos,float power,float rush){
    if(shutter<=0.)return col;
    // A chase camera can look at the car from the side or above. Keep
    // the shell in focus in those shots too, even outside screen centre.
    vec3 body=(toChassis*vec4(pos,1.)).xyz;
    if(all(lessThan(abs(body-vec3(0.,1.22,0.)),vec3(1.38,1.18,3.18))))return col;
    vec4 old=motion*vec4(pos,1.);
    #ifdef ADAPT_EYE
    old=reprojectCars(pos,old);
    #endif
    vec2 delta=(.5+.5*old.xy/max(.01,old.w)-v)*shutter;
    // Keep details at the vanishing point crisp. Limit exposure in pixels
    // so high-resolution views do not turn kerbs into long streaks.
    float span=length(delta/stepUV);
    float amount=mix(.25,.91,smoothstep(.014,.39,power))+rush*.58;
    amount=min(.98,amount)*smoothstep(1.1,5.2,span)*(1.-smoothstep(110.,220.,span));
    if(span<1.1||amount<.02||old.w<0.)return col;
    delta*=min(1.,(21.+8.*rush)/span);
    vec3 sum=vec3(0.);
    float weights=0.;
    // Centre the shutter on the current pose. A tapered interval keeps
    // repeated rail posts from splitting into equally bright copies.
    int taps=span<5.?2:span<10.?4:8;
    for(int i=1;i<=taps;i++){
       float t=(float(i)-.5)/float(taps)-.5;
       vec2 uv=v+delta*t;
       float ratio=distanceAt(uv)/(-pos.z);
       float weight=(1.-1.65*t*t)*smoothstep(.84,.985,ratio);
       // Prevent distant sky or road colours from bleeding into a
       // near silhouette. Occluders still replace their own background.
       weight*=1.-smoothstep(1.09,1.53,ratio);
       sum+=textureLod(screen,uv,0.).rgb*weight;
       weights+=weight;
    }
    // Keep the local exposure and water reflection computed for this
    // pixel. Only apply the motion difference from the ungraded source.
    vec3 center=textureLod(screen,v,0.).rgb;
    // Transfer radiance as a ratio on the wet road. Subtraction alone
    // can punch black holes through dark reflected shapes.
    vec3 diff=(sum-weights*center)*(amount/max(1.,weights));
    return max(vec3(0.),col+diff*min(vec3(1.),(col+.012)/(center+.012)));
 }
 vec3 grade(vec3 rgb){
    #ifndef TABLET
    
 const mat3 rec2020=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956);
 const mat3 rec709=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
 const mat3 inset=mat3(.856627153,.137318973,.11189821,.0951212405,.761241991,.0767994187,.0482516061,.101439037,.811302369);
 const mat3 outset=mat3(1.1271005818,-.1413297635,-.1413297635,-.1106066431,1.157823702,-.1106066431,-.0164939387,-.0164939387,1.2519364066);
 vec3 x=inset*(rec2020*max(rgb*1.62,vec3(0.)));
 x=clamp((log2(max(x,vec3(1e-10)))+12.47393)/16.5,0.,1.);
 vec3 x2=x*x,x4=x2*x2;
 x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;
 // Print contrast around middle grey.
 x=pow(max(x,vec3(0.)),vec3(1.24));
 float density=dot(x,vec3(.2126,.7152,.0722));
 // Shape midtones in log-display space. Hold detail in the bottom
 // stops and taper chroma at the shoulder so clouds don't clip to dye.
 float mid=smoothstep(.035,.28,density)*(1.-smoothstep(.55,.94,density));
 // Increase separation around middle grey without burying dark rubber.
 float contrast=1.+.49*mid*(density-.46);
 vec3 balance=mix(vec3(.945,1.,1.057),vec3(1.022,1.006,.982),smoothstep(.18,.68,density));
 x=(density+(x-density)*mix(1.14,1.01,smoothstep(.52,.91,density)))*contrast;
 x*=mix(vec3(1.),balance,mid);
 x=outset*x;
 return clamp(rec709*pow(max(x,vec3(0.)),vec3(2.2)),vec3(0.),vec3(1.));

    #else
    // Luminance-preserving shoulder with gradual highlight desaturation.
    vec3 c=max(vec3(0.),rgb*1.29-.0014);
    float peak=max(max(c.r,c.g),c.b);
    float shoulder=max(0.,peak-.39);
    c*=min(1.,(.39+.61*shoulder/(shoulder+.61))/max(peak,.00001));
    float y=dot(c,vec3(.2126,.7152,.0722));
    // Cross-channel compression keeps blue snow and orange rock neutral
    // in strong sunlight without washing out brake lamps and race paint.
    float sat=1.-min(c.r,min(c.g,c.b))/max(.005,max(c.r,max(c.g,c.b)));
    c=mix(vec3(y),c,1.-.045*smoothstep(.18,.69,sat)-.46*smoothstep(1.2,6.,peak));
    c*=mix(vec3(.965,.998,1.035),vec3(1.022,1.006,.988),smoothstep(.005,.38,y));
    // S-curve with a shallow toe to keep rubber and shaded metal distinct.
    // Restore local contrast in the middle of the shoulder. Separate
    // deep reflected blues from the warmer directly illuminated surfaces.
    float key=smoothstep(.026,.33,y);
    c*=mix(vec3(.81,.83,.86),vec3(1.17,1.15,1.14),key);
    c*=1.-.125*smoothstep(.56,.94,y);
    return pow(max(c,vec3(0.)),vec3(1.067,1.064,1.058))+.0007;
    #endif
 }
`,TC=`
 #ifndef TABLET
 ${_n}
 uniform bool hasDeck;
 #endif
 uniform mat4 cameraWorld;
 uniform vec3 towardSun,airTint;
 uniform float hazeStrength,time;
 uniform sampler2D clouds;
 #ifndef TABLET
 uniform float lensRain;
 // Water pinned to the protective glass. Work in screen-height units so
 // the caps stay round at any aspect ratio. The centre stays clear.
 vec3 behindGlass(vec3 col,vec2 xy){
    vec2 scale=vec2(stepUV.y/stepUV.x,1.);
    vec2 p=(xy-.5)*scale;
    float border=smoothstep(.36,.62,length(p*vec2(.84,1.22)));
    if(border<=0.)return col;
    vec2 grid=mat2(.93,.368,-.368,.93)*p*12.8;
    vec3 seed=fract(floor(grid).xyx*vec3(.1031,.1089,.1379));
    seed+=dot(seed,seed.yzx+23.17);
    vec3 key=fract((seed.xxy+seed.yzz)*seed.zyx);
    float cycle=time*(.32+.47*key.z)+key.y;
    float t=fract(cycle);
    vec2 place=fract(key.xy+floor(cycle)*vec2(.618,.373));
    vec2 q=fract(grid)-(.26+.48*place);
    q=mat2(.93,-.368,.368,.93)*q;
    float size=.028+.119*key.z*key.z;
    float travel=smoothstep(.22,1.,t)*key.z;
    q.y+=.115*travel-.047;
    q.x+=.013*sin(21.*q.y+key.x*17.);
    q.y*=1.-.22*travel;
    vec2 d=q/size;
    float r2=dot(d,d);
    if(r2>1.6||key.x>.39)return col;
    float wet=border*lensRain*smoothstep(0.,.051,t)*(1.-smoothstep(.55,1.,t));
    float edge=1.-smoothstep(.21,1.58,r2);
    // Gather a defocused patch through the convex meniscus. The top
    // edge reflects the sky while the opposing edge focuses that light.
    vec2 tap=xy-.035*d/scale;
    vec2 r=vec2(.003,-.004)/scale;
    vec3 bend=.5*(textureLod(screen,tap+r,0.).rgb+textureLod(screen,tap-r,0.).rgb);
    float rim=smoothstep(.13,.82,r2);
    vec3 sky=textureLod(screen,vec2(xy.x,.92),0.).rgb;
    vec3 sheen=min(sky,vec3(1.3))*rim*(.15+.73*max(0.,d.y));
    float caustic=max(0.,1.-length(d+vec2(.18,.63))*2.8);
    vec3 bead=bend*(.88-.54*rim)+sheen+caustic*vec3(.42,.5,.62);
    return mix(col,bead,wet*edge*.78);
 }
 #endif
 uniform float coverStrength;
 uniform sampler2D terrainHeight;
 uniform highp sampler2DShadow terrainShadow;
 uniform mat4 terrainLight;
 uniform float terrainStrength;
 uniform bool volumeLight;
 vec3 terrainVisibility(vec3 surface,float dist){
    vec2 uv=(surface.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5;
    float envelope=1.-smoothstep(.45,.49,max(abs(uv.x-.5),abs(uv.y-.5)));
    float nearHill=textureLod(terrainHeight,uv,2.).r*191.25-48.;
    float ridge=textureLod(terrainHeight,uv,4.4).r*191.25-48.;
    float canopy=smoothstep(.35,8.,nearHill-surface.y);
    float valley=smoothstep(.6,13.,ridge-surface.y);
    float occlusion=(.29*canopy+.26*valley)*envelope;
    // A lateral sample separates the skyline-facing slopes from sheltered
    // cuts. Warm rock light bounces into the base of the cut.
    vec2 toward=vec2(towardSun.x,-towardSun.z);
    float shoulder=textureLod(terrainHeight,uv+toward*.012,3.5).r*191.25-48.;
    float pocket=smoothstep(.8,12.,shoulder-surface.y-10.*towardSun.y)*envelope;
    // Crossfade outside the moving 64m shadow frustum. Use hardware
    // depth comparisons on the static map, with a metre-scale bias.
    vec3 light=(terrainLight*vec4(surface,1.)).xyz*.5+.5;
    float reach=smoothstep(23.,50.,dist);
    float shade=0.;
    if(reach>0. && max(abs(light.x-.5),abs(light.y-.5))<.498){
      light.z-=.00061;
      vec2 delta=vec2(.00022,.00044);
      float sun=.25*(texture(terrainShadow,light+vec3(delta,0.))+
                     texture(terrainShadow,light-vec3(delta,0.))+
                     texture(terrainShadow,light+vec3(delta.x,-delta.y,0.))+
                     texture(terrainShadow,light+vec3(-delta.x,delta.y,0.)));
      shade=reach*(1.-sun);
    }
    vec3 direct=mix(vec3(1.09,1.056,1.018),vec3(.39,.51,.665),shade);
    vec3 sky=mix(vec3(1.04,1.015,.995),vec3(.72,.82,.94),pocket);
    vec3 bounce=vec3(.167,.103,.061)*pocket*valley;
    return (sky*direct+bounce)*(1.-occlusion*vec3(1.,.93,.83));
 }
 vec3 aerial(vec3 col,vec3 pos,float litAir){
    float distanceToCamera=length(pos);
    if(distanceToCamera>3800.)return col;
    // The air between the ridges is painted with them. Beyond the valley the
    // frame adds less and less of its own.
    if(distanceToCamera>420.)distanceToCamera=420.+469.*(1.-420./distanceToCamera);
    vec3 dir=mat3(cameraWorld)*normalize(pos);
    vec3 surface=cameraWorld[3].xyz+dir*distanceToCamera;
    if(!volumeLight && terrainStrength>0. && distanceToCamera<355.){
      float factor=terrainStrength*(1.-smoothstep(140.,355.,distanceToCamera));
      factor*=1.-smoothstep(.76,1.64,max(col.r,max(col.g,col.b)));
      col*=mix(vec3(1.),terrainVisibility(surface,distanceToCamera),factor);
    }
    // Intersect the sunlight ray with a moving cloud deck. Adjacent hills,
    // bodywork and road share one shadow even as the camera turns.
    float opening;
    #ifndef TABLET
    if(hasDeck)opening=.19+.81*sunOpening(surface,towardSun,time);
    else
    #endif
    {
    vec2 q=surface.xz+(94.-surface.y)*towardSun.xz/max(.14,towardSun.y);
    q=(q+time*vec2(1.36,.56))*.0037;
    float density=.75*textureLod(clouds,q,0.).r+.25*textureLod(clouds,q*3.65,0.).r;

    opening=1.-smoothstep(.408,.61,density);
    }
    float strength=(1.-smoothstep(125.,430.,distanceToCamera))*coverStrength;
    strength*=1.-smoothstep(.65,1.4,max(col.r,max(col.g,col.b)));
    vec3 direct=mix(vec3(.396,.516,.686),vec3(1.38,1.29,1.175),opening);
    col*=mix(vec3(1.),direct,strength);
    if(distanceToCamera<18.)return col;
    vec3 posWorld=cameraWorld[3].xyz+dir*min(distanceToCamera,205.)*.72;
    float low=exp(-max(.0,dir.y*min(distanceToCamera,164.)+1.)*.059);
    vec2 drift=posWorld.xz*vec2(.047,.073)+vec2(time*.047,time*.036);
    float mist=.41+1.11*textureLod(clouds,drift*.074,0.).r;
    float facing=max(.0,dot(towardSun,dir));
    float shafts=pow(facing,11.);
    // Thin, shaded air stays clear. The forward lobe scatters sunlight
    // through openings over the valley, leaving ridges in distinct layers.
    float path=1.-exp(-(distanceToCamera-18.)*.009);
    // Direct scattering depends on the illuminated path through a cut.
    float weight=low*mist*hazeStrength*path*(.26+.68*opening)*(.42+.58*litAir);
    // Cool distant ridges recede even where a valley opens below them.
    float skyline=smoothstep(56.,295.,distanceToCamera)*(1.-smoothstep(430.,765.,distanceToCamera));
    float veil=skyline*hazeStrength*(.17+.35*mist)*(.57+.43*litAir);
    vec3 skyAir=airTint*vec3(.59,.83,1.17);
    col=mix(col,skyAir,veil*(1.-shafts));
    vec3 light=mix(skyAir,vec3(.98,.73,.47),shafts*.89);
    col=mix(col,light,weight*(1.-smoothstep(390.,720.,distanceToCamera)));
    // Less air above the road on exposed ridges. In a low cutting
    // only illuminated pockets of mist scatter the warm key light.
    float forward=shafts*weight*(.13+2.41*opening*litAir);
    float rim=pow(facing,37.)*min(.34,weight*2.35)*litAir;
    return col+light*forward+vec3(1.,.786,.57)*rim;
 }
`;function EC(e,t=!1){let n=new la(1,1,{depthBuffer:!1}),r=new tr({defines:{VALLEY_SHADOWS:+!t},uniforms:{depth:{value:e},atlas:{value:null},valleySun:{value:null},valleyMatrix:{value:null},heightField:{value:null},clouds:{value:null},valleyLayer:{value:null},time:{value:0},hasField:{value:!1},worldToLight:{value:null},inverseLens:{value:null},cameraWorld:{value:null}},vertexShader:`varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
   varying vec2 coord;
   uniform sampler2D depth;
   uniform highp sampler2DShadow atlas;
   #if VALLEY_SHADOWS
   uniform highp sampler2DShadow valleySun;
   uniform mat4 valleyMatrix;
   #endif
   uniform sampler2D clouds,heightField;
   uniform vec3 valleyLayer;
   uniform float time;
   uniform bool hasField;
   const int steps=${t?10:18};
   uniform mat4 worldToLight,inverseLens,cameraWorld;
   void main(){
     float d=texture2D(depth,coord).r;
     vec4 point=inverseLens*vec4(coord*2.-1.,d*2.-1.,1.);
     vec3 ray=mat3(cameraWorld)*(point.xyz/point.w);
     float distanceToEye=length(ray);
     float dist=min(43.,distanceToEye);
     vec3 start=(worldToLight*cameraWorld[3]).xyz;
     vec3 stepLight=mat3(worldToLight)*normalize(ray)*(dist/float(steps));
     float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
     float flux=0.;
     for(int i=0;i<steps;i++){
       vec3 p=start+stepLight*(phase+float(i));
       float margin=max(abs(p.x-.5),abs(p.y-.5));
       flux+=textureLod(atlas,p,0.)*(1.-smoothstep(.416,.498,margin));
     }
     // Store the valley layer in the spare channel. The march, wind
     // and height lookup share a single downsampled depth reconstruction.
     float density=0.;
     if(hasField && distanceToEye>18. && distanceToEye<520.){
       vec3 p=cameraWorld[3].xyz+normalize(ray)*min(87.,distanceToEye*.62);
       vec2 q=(p.xz+vec2(time*valleyLayer.x,.32*time))*.0062;
       float bank=textureLod(clouds,q,0.).r;
       vec2 uv=(p.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5;
       float h=textureLod(heightField,uv,2.6).r*191.25-48.;
       float dy=p.y-h;
       density=smoothstep(.36,.71,bank+.13*textureLod(clouds,q*3.71+p.y*.024,0.).r);
       density*=smoothstep(-6.,.9,dy)*(1.-smoothstep(1.,valleyLayer.y+8.*bank,dy));
     }
     float incoming=1.;
     #if VALLEY_SHADOWS
     // Continue past the live shadow frustum in the static circuit map.
     // Weight near segments more heavily, where the suspended particles
     // still show sharp shadows. The atlas is already resident.
     if(hasField && distanceToEye>12. && distanceToEye<3800.){
       vec3 origin=(valleyMatrix*cameraWorld[3]).xyz*.5+.5;
       float extent=min(distanceToEye,168.);
       vec3 span=mat3(valleyMatrix)*normalize(ray)*(.5*extent);
       float lightSum=0.,weights=0.;
       for(int i=0;i<10;i++){
         float t=(float(i)+phase)*.1;
         vec3 q=origin+span*t;
         float edge=max(abs(q.x-.5),abs(q.y-.5));
         float w=1.-t*.66;
         float lit=textureLod(valleySun,q-vec3(0.,0.,.00019),0.);
         lightSum+=w*mix(lit,1.,smoothstep(.472,.498,edge));
         weights+=w;
       }
       incoming=mix(1.,lightSum/weights,smoothstep(12.,28.,extent));
     }
     #endif
     gl_FragColor=vec4(flux*dist/(43.*float(steps)),dist/43.,density,incoming);
   }`}),i=new aa;return i.add(new W(new cr(2,2),r)),{texture:n.texture,draw(e,a,o,s,c,l,u,d){let f=r.uniforms;t?(f.worldToLight.value||(f.worldToLight.value=new bi),f.worldToLight.value.makeScale(.5,.5,.5).setPosition(.5,.5,.5).multiply(u.matrix)):f.worldToLight.value=s.shadow.matrix,f.valleyLayer.value=d.valleyLayer.value,f.time.value=d.time.value,f.clouds.value=d.clouds.value,f.hasField.value=!!u,f.heightField.value=u?.height??null,f.inverseLens.value=o.projectionMatrixInverse,f.cameraWorld.value=o.matrixWorld,f.atlas.value=t?u.shadow:s.shadow.map.depthTexture,t||(f.valleySun.value=u?.shadow??f.atlas.value,f.valleyMatrix.value=u?.matrix??s.shadow.matrix);let p=t?5:3;n.setSize(Math.max(1,c/p|0),Math.max(1,l/p|0)),e.setRenderTarget(n),e.render(i,a)}}}var ew=[[1.42,8,.136],[.91,16,.17],[.64,12,.203],[2.41,6,.185],[.53,8,.143],[1.65,7,.116]];function tw(e,t,n,r,i=!1){let a=e.getRenderTarget(),o=r.viewport.clone(),s=e.shadowMap.autoUpdate,c=new Set,l=[];try{t.traverseVisible(e=>{if(!e.isMesh||Array.isArray(e.material))return;let t=e.material.id*4+ +!!e.isInstancedMesh+(e.instanceColor?2:0);l.push([e,e.frustumCulled,e.count,e.boundingSphere]);let n=e.name===`grass`||e.name===`loose-gravel`||e.userData.launchDraw;i&&!n||c.has(t)?e.visible=!1:(c.add(t),e.frustumCulled=!1,e.isInstancedMesh&&e.count===0&&(e.count=1))}),e.shadowMap.autoUpdate=!1,r.viewport.set(0,0,8,8),e.setRenderTarget(r),e.render(t,n)}finally{for(let[e,t,n,r]of l)e.visible=!0,e.frustumCulled=t,e.isInstancedMesh&&(e.count=n,e.boundingSphere=r);e.shadowMap.autoUpdate=s,r.viewport.copy(o),e.setRenderTarget(a)}}function nw(e,t,n,r){let i=e.getRenderTarget(),a=r.viewport.clone(),o=new Er,s=new Set;t.traverse(e=>{if(!e.isMesh||e.isSkinnedMesh||e.customDepthMaterial)return;let t=[e.material].flat()[0];if(!e.castShadow&&!(t.alphaTest>0)||t.transparent||t.isShaderMaterial)return;let n=[t.alphaTest,!!t.map,!!t.alphaMap,t.side,!!e.isInstancedMesh,!!e.instanceColor,Object.keys(e.geometry.attributes)].join();if(s.has(n))return;s.add(n);let r=e.isInstancedMesh?new vr(e.geometry,e.material,1):new W(e.geometry,e.material);e.instanceColor&&r.setColorAt(0,new U(1,1,1)),r.castShadow=!0,r.frustumCulled=!1,o.add(r)});let c=()=>t.traverse(e=>{e.isLight&&e.shadow&&(e.shadow.needsUpdate=!0)});try{t.add(o),c(),e.shadowMap.needsUpdate=!0,r.viewport.set(0,0,8,8),e.setRenderTarget(r),e.render(t,n)}finally{t.remove(o);for(let e of o.children)e.isInstancedMesh&&e.dispose();c(),e.shadowMap.needsUpdate=!0,r.viewport.copy(a),e.setRenderTarget(i)}}function rw(e,t){let n=new Set,r=t=>{if(!t?.isTexture||t.isRenderTargetTexture||n.has(t))return;n.add(t);let r=Array.isArray(t.image)?t.image[0]:t.image;r?.width&&r.complete!==!1&&e.initTexture(t)};t.traverse(t=>{if(t.material)for(let n of[t.material].flat()){Object.values(n).forEach(r);let{uniforms:t}=e.properties.get(n);for(let e of Object.values(t??{}))r(e?.value)}})}function iw(e){let t=e.extensions.has(`EXT_color_buffer_float`),n=new la(1,1,{type:t?Ca:li,colorSpace:t?na:sr,samples:k||t?0:2,depthTexture:new ri(1,1)}),r=new aa,i=new ar(-1,1,1,-1,0,1),a=SC(n.texture,t),s=!k&&t?yC():null,c=s?bC(n,s):null,l=c?pC(a.texture):null,u=EC(n.depthTexture,k),d=new bi,f,p=new tr({defines:k?{TABLET:1}:l?{ADAPT_EYE:1}:{},uniforms:{cameraWorld:{value:null},...s?.uniforms,localScene:{value:null},probeWeight:{value:0},towardSun:{value:null},airTint:{value:null},hazeStrength:{value:0},clearAir:{value:0},valleyLayer:{value:new V},clouds:{value:xC()},skyVolume:{value:null},hasDeck:{value:!1},coverStrength:{value:0},terrainHeight:{value:null},terrainShadow:{value:null},terrainLight:{value:new bi},terrainStrength:{value:0},volumeLight:{value:!1},time:{value:0},lensRain:{value:0},lean:{value:!1},focus:{value:new Tr},shaftMap:{value:u.texture},rayDensity:{value:0},eyeState:{value:null},brightMap:{value:a.texture},lens:{value:null},invLens:{value:null},motion:{value:new bi},toChassis:{value:new bi},shutter:{value:0},screen:{value:n.texture},rawScene:{value:n.texture},accumulated:{value:!1},depthTex:{value:n.depthTexture},concussion:{value:new Si(0,0,0,1)},heatPower:{value:0},plumeEnds:{value:Array.from({length:4},()=>new Si)},sunUv:{value:new V},rush:{value:0},damage:{value:0},stepUV:{value:new Tr}},vertexShader:CC,fragmentShader:`varying vec2 v;
 uniform sampler2D screen,depthTex;
 uniform sampler2D rawScene;
 uniform bool accumulated;
 float distanceAt(vec2 uv){
 float z=textureLod(depthTex,uv,0.).r;
 return ${.15*o}.0/(${o}.-z*${o-.15});
 }
 #ifndef TABLET
 uniform float heatPower;
 uniform vec4 plumeEnds[4];
 #endif
 uniform float clearAir; uniform vec4 concussion; uniform vec3 sunUv; uniform float rush,damage;uniform vec2 stepUV;
 ${s?vC:``}
 ${wC}
 ${TC}
 uniform sampler2D shaftMap;
 uniform float rayDensity;
 uniform vec3 valleyLayer;
 uniform bool lean;
 uniform vec2 focus;
 #ifndef TABLET
 ${mC}
 // Fit a plane over several pixels of water. Reject samples beyond a
 // silhouette using the plane's residual in reciprocal depth. A symmetric
 // difference is exact on a slope and softens adjacent road triangles.
 vec3 poolAxis(vec2 delta,vec3 p){
   float za=distanceAt(v+delta),zb=distanceAt(v-delta);
   vec3 a=viewAt(v+delta,za)-p,b=p-viewAt(v-delta,zb);
   float discontinuity=abs(2.+p.z*(1./za+1./zb));
   vec3 safe=abs(a.z)<abs(b.z)?a:b;
   return mix(a+b,safe,smoothstep(.003,.016,discontinuity));
 }
 // Project the depth samples onto the visible hemisphere. A flat,
 // tilted surface contributes zero even near the side of a bend.
 float contactAt(vec3 p,vec3 n,vec2 duv,float reach){
   float z=distanceAt(v+duv);
   vec3 delta=vec3((p.xy+duv*vec2(invLens[0][0],invLens[1][1])*(-2.*p.z))*(z/-p.z)-p.xy,-z-p.z);
   float r2=dot(delta,delta);
   float cosine=dot(delta,n)*inversesqrt(max(r2,.000001));
   return max(0.,cosine-.105)*max(0.,1.-r2/(reach*reach));
 }
 float shelter(vec3 p,vec3 n){
   float z=-p.z;
   float reach=min(3.6,.39+.037*z);
   float scale=clamp(reach/(2.*z*invLens[1][1]*stepUV.y),4.,46.);
   // Two interleaved rings, stable under camera motion. Short radii
   // resolve panel seams. The wider ring grounds stone, trees and cars.
   vec2 dir=vec2(.961,.276);
   float sum=0.;
   for(int i=0;i<5;i++){
     float f=float(i);
     vec2 tap=dir*stepUV*(1.35+scale*(.041+.041*f*f));
     float r=reach*(.33+.192*f);
     sum+=contactAt(p,n,tap,r)+contactAt(p,n,-tap,r);
     dir=mat2(-.309017,.951057,-.951057,-.309017)*dir;
   }
   return min(.61,sum*.206)*(1.-smoothstep(69.,122.,z));
 }
 #endif
 // Aperture in pixels scales with render height. Only blur behind the
 // subject. Depth rejection prevents dark bodywork bleeding into the sky.
 vec3 rackFocus(vec3 crisp,float z){
   float radius=focus.y*clamp(1.-(focus.x+2.7)/z,0.,1.);
   if(radius<.7)return crisp;
   vec3 total=crisp;
   float weight=1.;
   vec2 offset=vec2(.91,.413);
   for(int i=0;i<8;i++){
     vec2 uv=v+stepUV*offset*radius*(1.-.083*float(i));
     float w=smoothstep(focus.x+1.35,focus.x+3.8,distanceAt(uv));
     vec3 sampleColor=textureLod(screen,uv,0.).rgb;
     w*=1.+1.2*smoothstep(.56,1.5,sampleColor.g);
     total+=sampleColor*w;
     weight+=w;
     offset=mat2(-.7374,.6755,-.6755,-.7374)*offset;
   }
   return mix(crisp,total/weight,smoothstep(.7,2.1,radius));
 }
 // Resolve stair steps along the local edge tangent. Work in relative
 // luminance so thin dark cables and bright lane paint get equal treatment.
 vec3 resolveEdge(vec3 center){
   const vec3 luma=vec3(.2126,.7152,.0722);
   vec2 dx=vec2(stepUV.x,0.),dy=vec2(0.,stepUV.y);
   vec3 a=texture2D(screen,v+dx).rgb,b=texture2D(screen,v-dx).rgb;
   vec3 c=texture2D(screen,v+dy).rgb,e=texture2D(screen,v-dy).rgb;
   vec3 hi=max(max(a,b),max(c,e)),lo=min(min(a,b),min(c,e));
   vec3 avg=.25*(a+b+c+e);
   float edge=dot(hi-lo,luma)/(.045+dot(hi,luma));
   float blend=accumulated?0.:smoothstep(.34,.88,edge);
   vec2 slope=vec2(dot(c-e,luma),dot(b-a,luma));
   // Bound sharpening by the neighbourhood to avoid light rims on dark trim.
   vec3 detail=clamp((center-avg)*(accumulated?.78:.24),min(lo-center,vec3(0.)),max(hi-center,vec3(0.)));
   if(blend<.01) return center+detail;
   vec2 along=slope*stepUV/max(.001,max(abs(slope.x),abs(slope.y)));
   vec3 aa=.5*(textureLod(screen,v+.72*along,0.).rgb+textureLod(screen,v-.72*along,0.).rgb);
   return mix(center+detail,mix(center,aa,.72),blend);
 }
 void main(){
 vec2 d=v-vec2(.5,.57);
 float radius=length(d);
 float sides=smoothstep(.145,.48,abs(d.x));
 float power=sides*(1.-smoothstep(.61,.94,v.y))+.23*smoothstep(.38,.72,radius);
 power=clamp(power,0.,1.);
 vec4 pixel=texture2D(screen,v);
 vec3 col=resolveEdge(pixel.rgb);
 float z=distanceAt(v);
 vec3 point=viewAt(v,z);
 #ifndef TABLET
 // Restrict refraction to the expanding projection of each exhaust.
 // Compare eye depths before sampling so foreground occluders stay solid.
 if(heatPower>.05 && z<60.){
   vec2 metric=vec2(stepUV.y/stepUV.x,1.);
   float haze=0.;
   for(int j=0;j<4;j+=2){
     vec4 a=plumeEnds[j],b=plumeEnds[j+1];
     vec2 delta=(v-a.xy)*metric;
     vec2 span=(b.xy-a.xy)*metric;
     float phase=clamp(dot(delta,span)/max(1.e-6,dot(span,span)),0.,1.);
     vec2 miss=delta-span*phase;
     float size=mix(a.w,b.w,phase);
     float attenuation=1.-smoothstep(.0,size*size,dot(miss,miss));
     float plane=1./mix(1./a.z,1./b.z,phase);
     haze+=attenuation*smoothstep(plane-.09,plane+.19,z)*
       smoothstep(.02,.28,phase)*(1.-smoothstep(.73,1.,phase));
   }
   if(haze>.006){
     vec2 bend=sin(v.yx*vec2(315.,202.)+time*vec2(17.,-12.)+
       2.1*cos(v*vec2(127.,82.)+time*9.));
     vec2 shift=stepUV*bend*min(2.4,heatPower*haze*3.);
     col=mix(col,textureLod(screen,v+shift,0.).rgb,.72*min(1.,haze));
   }
 }
 vec4 airSample=vec4(0.,0.,0.,1.);
 if(rayDensity>0. && z>6. && z<430.){
   // Reject the sky behind thin geometry when upsampling the volume.
   float localPath=min(1.,length(point)/43.);
   vec4 sum=vec4(0.);
   float weightSum=0.;
   for(int i=0;i<4;i++){
     vec2 offset=vec2(i<2?-1.:1.,i%2==0?-1.:1.);
     vec4 sampleAir=textureLod(shaftMap,v+offset*stepUV*1.6,0.);
     float diff=sampleAir.y-localPath;
     float w=1./(1.+diff*diff*230.);
     sum+=sampleAir*w;
     weightSum+=w;
   }
   airSample=sum/weightSum;
   airSample.a=mix(airSample.a,1.,smoothstep(245.,430.,z));
 }
 #endif
 if(focus.y>0.)col=rackFocus(col,z);
 #ifdef TABLET
 // The road writes water coverage to alpha. Resolve only the deep
 // pools in screen space, and reuse the paint probe for damp patches.
 vec3 slopeN=cross(dFdx(point),dFdy(point));
 float film=clamp(1.-pixel.a,0.,1.);
 if(!lean && film>.66 && z<42.){
   col=reflectionAt(col,point,normalize(slopeN),film,mat3(cameraWorld));
 }else if(probeWeight>0. && film>.09 && z<74.){
   vec3 ray=mat3(cameraWorld)*reflect(normalize(point),normalize(slopeN));
   float gloss=film*probeWeight*(1.-smoothstep(40.,74.,z));
   vec3 env=textureLod(localScene,ray,1.8+2.1*(1.-film)).rgb;
   col=mix(col,min(env,vec3(1.6)),gloss*(.31+.18*film)*smoothstep(-.02,.14,ray.y));
 }
 // Reuse the once-per-course sun atlas even when live shadows are off.
 // One hardware-filtered comparison replaces a second geometry pass.
 if(z<320. && terrainStrength>0.){
   vec3 worldPos=(cameraWorld*vec4(point,1.)).xyz;
   vec3 light=(terrainLight*vec4(worldPos,1.)).xyz*.5+.5;
   if(max(abs(light.x-.5),abs(light.y-.5))<.498){
     // A smaller receiver offset anchors posts and rock toes. Keep
     // the full offset at grazing angles to avoid striping on slopes.
     vec3 wn=mat3(cameraWorld)*(slopeN*inversesqrt(max(dot(slopeN,slopeN),1e-16)));
     float bias=mix(.00112,.00047,smoothstep(.27,.94,abs(dot(wn,towardSun))));
     float shade=1.-texture(terrainShadow,light-vec3(0.,0.,bias));
     float intensity=terrainStrength*(1.-smoothstep(170.,320.,z));
     col*=1.-shade*intensity*vec3(.56,.432,.281);
   }
   if(!lean){
     float height=textureLod(terrainHeight,(worldPos.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5,3.).r*191.25-48.;
     // Compare two existing filtered footprints. This darkens crevices
     // under overhangs without placing flat shadows over the entire valley.
     float ledge=textureLod(terrainHeight,(worldPos.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5,1.2).r*191.25-48.;
     float broad=smoothstep(.8,12.,height-worldPos.y);
     float nearby=smoothstep(.51,4.3,ledge-worldPos.y);
     col*=1.-vec3(.205,.164,.118)*broad-vec3(.146,.117,.098)*nearby*(1.-.49*broad);
     // A single world-space density read ties sun patches on the pavement
     // to the same cloud crossing the cars and valley sides.
     vec2 sky=worldPos.xz+(94.-worldPos.y)*towardSun.xz/max(.14,towardSun.y);
     float cover=textureLod(clouds,(sky+time*vec2(1.36,.56))*.0037,0.).r;
     float falloff=1.-smoothstep(155.,320.,z);
     float lit=1.-smoothstep(.397,.621,cover);
     vec3 radiance=mix(vec3(.57,.689,.843),vec3(1.33,1.23,1.11),lit);
     col*=mix(vec3(1.),radiance,coverStrength*falloff*(1.-smoothstep(.54,1.35,col.g)));
     vec3 dir=mat3(cameraWorld)*normalize(point);
     float forward=pow(max(dot(dir,towardSun),0.),10.);
     float elevation=dir.y*min(128.,z);
     float lowAir=1.-smoothstep(2.,39.,elevation);
     float mist=hazeStrength*smoothstep(13.,135.,z)*falloff*(.37+.87*lowAir)*(.79+.61*cover);
     col=mix(col,airTint*vec3(.69,.84,1.06),mist*(.55-.5*forward));
     col+=mist*forward*vec3(1.,.68,.38)*(.51+.89*lit);
   }
 }
 // Reconstruct short contact shadows from opposing depth pairs.
 // Signed differences cancel first-order slopes on banked roads.
 if(!lean && z<38.){
   vec2 reach=stepUV*clamp(.092/(z*stepUV.y),2.,13.);
   vec2 u=reach*vec2(.92,.39), w=reach*vec2(-.39,.92);
   vec4 gap=z-vec4(distanceAt(v+u),distanceAt(v-u),distanceAt(v+w),distanceAt(v-w));
   vec2 seam=smoothstep(vec2(.009),vec2(.132),gap.xz+gap.yw);
   vec2 reject=1.-smoothstep(vec2(.21),vec2(.59),max(abs(gap.xz),abs(gap.yw)));
   float contact=dot(seam,reject)*(1.-smoothstep(17.,38.,z));
   // The second footprint is confined to the near field. It picks
   // up thin hardware and recesses the wide radius would miss.
   if(z<10.){
     vec2 r=reach*.39;
     vec4 fine=z-vec4(distanceAt(v+vec2(r.x,0.)),distanceAt(v-vec2(r.x,0.)),
                      distanceAt(v+vec2(0.,r.y)),distanceAt(v-vec2(0.,r.y)));
     vec2 close=smoothstep(vec2(.004),vec2(.066),fine.xz+fine.yw);
     vec2 edge=1.-smoothstep(vec2(.09),vec2(.28),max(abs(fine.xz),abs(fine.yw)));
     contact+=dot(close,edge)*.59*(1.-smoothstep(7.,10.,z));
   }
   col*=1.-vec3(.205,.186,.161)*min(contact,2.74);
 }
 // Lift the shaded side of the car without clipping the sky.
 col*=1.+.18*(1.-smoothstep(.05,.58,max(col.r,max(col.g,col.b))));
 if(!lean){
   col+=textureLod(brightMap,v,1.1).rgb*.112+textureLod(brightMap,v,3.1).rgb*.066;
 }
 #else
 // The automatic desktop fallback keeps the same linear scene target.
 // Only AA, the film curve and damage feedback are needed on this path.
 if(!lean){
 vec3 surface=cross(dFdx(point),dFdy(point));
 vec3 n=surface*inversesqrt(max(dot(surface,surface),1e-18));
 if(!accumulated && z<122.){
    float contact=shelter(point,n);
    col*=1.-contact*vec3(1.,.937,.833);
 }
 float filmAlpha=accumulated?texture2D(rawScene,v).a:pixel.a;
 float wetness=clamp((1.-filmAlpha)*1.12,0.,1.);
 // The road supplies a continuous coverage field including ripple rings
 // and tyre cuts. Tilt the reflection at the pool rim, never at silhouettes.
 // Central differences over a few pixels. Quad derivatives are constant in
 // 2x2 blocks, which showed as stair steps in puddles beside the car.
 vec2 slope=vec2(0.);
 if(filmAlpha>=0. && wetness>.07 && z<32.){
   vec2 wide=stepUV*2.5;
   slope=.4*vec2(textureLod(rawScene,v-vec2(wide.x,0.),0.).a-textureLod(rawScene,v+vec2(wide.x,0.),0.).a,
                 textureLod(rawScene,v-vec2(0.,wide.y),0.).a-textureLod(rawScene,v+vec2(0.,wide.y),0.).a);
   slope=clamp(slope,vec2(-.1),vec2(.1));
 }
 if(filmAlpha<0. && z<184.){
   float code=round(-filmAlpha*1024.)-1.;
   vec2 tilt=(vec2(mod(code,32.),floor(code/32.))-15.5)/78.;
   vec3 coastNormal=transpose(mat3(cameraWorld))*normalize(vec3(tilt.x*.49,1.,tilt.y*.49));
   col=reflectionAt(col,point,coastNormal,-1.,mat3(cameraWorld));
 }else if(filmAlpha>=0. && wetness>.07&&z<83.){
   if(z<48. && wetness>.2){
     // Depth uses NEAREST. A fractional lookup moves the reconstructed
     // endpoint away from its actual texel centre and bands the reflection.
     float reach=clamp(58./z,2.,13.);
     vec2 stride=stepUV*floor(reach);
     vec3 dx=poolAxis(vec2(stride.x,0.),point);
     vec3 dy=poolAxis(vec2(0.,stride.y),point);
     // Interpolate metric tangents, never the discontinuous depth itself.
     dx=mix(dx,poolAxis(vec2(stride.x+stepUV.x,0.),point),fract(reach));
     dy=mix(dy,poolAxis(vec2(0.,stride.y+stepUV.y),point),fract(reach));
     vec3 plane=cross(dx,dy);
     plane*=inversesqrt(max(dot(plane,plane),1e-16));
     n=mix(n,plane,smoothstep(.84,.985,dot(plane,n))*(1.-smoothstep(31.,48.,z)));
   }
   n.xy-=slope*vec2(.192,.109)*(1.-smoothstep(10.,32.,z));
   col=reflectionAt(col,point,normalize(n),wetness,mat3(cameraWorld));
 }
 if(accumulated)col*=sceneGain(v,pixel.rgb,clamp(log2(1./stepUV.y)-6.5,2.45,5.));
 col=exposeMotion(col,point,power,rush);
 col=aerial(col,point,airSample.a);
 // From the suspended course the basin lies under several hundred metres of
 // air. Take out the grey veil the low layers add up to, keep the blue
 // falloff that gives distance, and restore the colour underneath.
 if(clearAir>0.){
   float far=smoothstep(70.,330.,z)*(1.-smoothstep(3700.,4000.,z))*clearAir;
   // The valley floor still sits under humid air even above the cloud
   // layer. Clear high peaks more than low, sheltered hillsides.
   vec3 ray=mat3(cameraWorld)*point;
   float altitude=cameraWorld[3].y+ray.y;
   float valley=1.-smoothstep(2.,156.,altitude);
   float removeVeil=mix(.128,.059,valley)*far;
   vec3 veil=airTint*removeVeil;
   vec3 open=max(col-veil,col*.61)/(1.-removeVeil);
   float grey=dot(open,vec3(.2126,.7152,.0722));
   float path=far*smoothstep(130.,740.,z);
   col=mix(vec3(grey),open,1.-.16*path);
   float sunward=pow(max(0.,dot(normalize(ray),towardSun)),6.);
   vec3 scatter=mix(airTint*vec3(.56,.73,.97),airTint*vec3(1.,.87,.71),sunward);
   col=mix(max(col,vec3(0.)),scatter,path*(.046+.14*valley));
 }
 vec3 bloom=textureLod(brightMap,v,.62).rgb*.096+textureLod(brightMap,v,1.95).rgb*.062+textureLod(brightMap,v,3.37).rgb*.047;
 col+=bloom;
 // A short horizontal lens streak on bright lamps and sunlit metal.
 vec2 streak=vec2(stepUV.x*14.,0.);
 vec3 hot=textureLod(brightMap,v+streak,1.7).rgb+textureLod(brightMap,v-streak,1.7).rgb;
 col+=max(hot-vec3(.52),vec3(0.))*.036*vec3(.86,.96,1.08);
 if(lensRain>.001)col=behindGlass(col,v);
 }
 #endif
 // Clip the low-resolution shaft integral against full-resolution
 // geometry. Body panels cannot inherit the sky behind a silhouette.
 if(rayDensity>0. && z>6. && z<430.){
   #ifdef TABLET
     vec3 flux=texture2D(shaftMap,v).rgb;
   #else
     vec3 flux=airSample.rgb;
     flux.z*=.39+.61*airSample.a;
   #endif
   float path=clamp(length(point)/43.,0.,1.);
   float exposure=flux.x*min(1.,path/max(.001,flux.y));
   float phase=max(0.,dot(towardSun,mat3(cameraWorld)*normalize(point)));
   float glow=pow(phase,5.);
   float weight=smoothstep(6.,31.,z)*(1.-smoothstep(204.,430.,z));
   float veil=weight*flux.z*smoothstep(21.,108.,z)*valleyLayer.z*terrainStrength;
   vec3 tint=mix(vec3(1.,.651,.329),airTint,.33);
   col=mix(col,airTint*vec3(.74,.88,1.04)+tint*glow*.61,veil);
   col+=tint*exposure*weight*rayDensity*(.13+glow);
 }
 // March toward the projected light, with the resolved depth as sky visibility.
 // Ridges, overhead steel and the player's own roof cut off the amber shafts.
 if(sunUv.z>0. && !lean){
 vec2 delta=sunUv.xy-v;
 float r=length(vec2(delta.x*stepUV.y/stepUV.x,delta.y));
 float halo=0.;
 #ifdef TABLET
 // Four filtered depth taps near the solar disk. Only run inside the
 // shaft cone so the rest of the frame pays no scattering pass.
 if(r<.53){
    vec2 tap=delta*.187;
    vec4 shaft=vec4(texture2D(depthTex,v+tap).r,texture2D(depthTex,v+tap*2.).r,
      texture2D(depthTex,v+tap*3.).r,texture2D(depthTex,v+tap*4.).r);
    halo=dot(smoothstep(vec4(.99966),vec4(.99996),shaft),vec4(1.7,1.6,1.4,1.2))*
      (1.-smoothstep(.21,.53,r))*smoothstep(6.,48.,z);
 }
 #else
 if(r<.89 && z>4.){
    float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    for(int i=0;i<8;i++){
      vec2 sampleUV=v+delta*(float(i)+phase)*.118;
      halo+=smoothstep(.99972,.99996,textureLod(depthTex,sampleUV,0.).r);
    }
    halo*=1.25*(1.-smoothstep(.53,.89,r))*smoothstep(4.,18.,z);
 }
 #endif
 #ifdef TABLET
 float visibility=smoothstep(.99972,.99996,texture2D(depthTex,sunUv.xy).r);
 #else
 // Approximate the solid angle of the solar disc. A wire crossing the
 // centre may shade a fraction of it, never switch off the entire halo.
 vec2 rim=vec2(.0042*lens[0][0],.0042*lens[1][1]);
 float visibility=0.;
 for(int i=0;i<8;i++){
   float a=2.399963*float(i);
   vec2 pos=sunUv.xy+rim*sqrt((float(i)+.5)/8.)*vec2(cos(a),sin(a));
   visibility+=.125*smoothstep(.99994,.999998,textureLod(depthTex,pos,0.).r);
 }
 #endif
 float glow=halo*.015*exp(-r*3.5)+visibility*(.22*exp(-r*7.)+1.73*exp(-r*44.));
 col+=vec3(1.,.565,.19)*sunUv.z*glow;
 }
 col*=exposure;
 col*=1.-.09*power;
 float lightness=dot(col,vec3(.2126,.7152,.0722));
 #ifdef TABLET
 col*=mix(vec3(.958,1.005,1.056),vec3(1.026,1.003,.982),smoothstep(.04,.72,lightness));
 #endif
 col=mix(col,col*vec3(1.05,.42,.36)+vec3(.035,.002,.001),damage*power);
 if(concussion.z>0.){
 vec2 delta=v-concussion.xy;
 float distance=length(delta*vec2(stepUV.y/stepUV.x,1.));
 float t=concussion.w;
 float wave=1.-smoothstep(.005,.078,abs(distance-(.029+.54*t)));
 float intensity=concussion.z*(1.-t)*(1.-t);
 vec2 offset=delta*wave*intensity*.069;
 vec3 sampled=texture2D(screen,v-offset).rgb;
 sampled.r=texture2D(screen,v-offset*1.31).r;
 sampled.b=texture2D(screen,v-offset*.6).b;
 col=mix(col,sampled,clamp(wave*intensity,0.,1.));
 col+=intensity*vec3(.97,.44,.095)*(.16*wave+exp(-7.*distance-12.*t));
 }

 gl_FragColor=vec4(grade(col),1.);
 #include <colorspace_fragment>
 #ifndef TABLET
 // Sensor noise peaks in the shadows and hides eight-bit banding.
 float seed=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*mod(floor(time*60.),64.),vec2(.06711056,.00583715))));
 float shade=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
 gl_FragColor.rgb+=(seed-.5)*mix(.018,.006,smoothstep(.05,.7,shade));
 #endif
 #ifdef TABLET
 // Keep the centre clear and darken only behind the instruments and pad.
 // Protect control contrast at the edges without dimming the horizon
 // or the tyres in the open strip between the touch buttons.
 float corners=smoothstep(.12,.43,abs(v.x-.5));
 float hudShade=(.16+.63*corners)*(1.-smoothstep(-.03,.22,v.y))+
                (.23+.41*corners)*smoothstep(.85,1.03,v.y);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.015,.024,.046),hudShade);
 #endif
 }`});r.add(new W(new cr(2,2),p));function m(e,t){n.setSize(e,t),p.uniforms.stepUV.value.set(1/e,1/t)}let h=new Si,g=()=>(e.getViewport(h),{width:h.z,height:h.w}),_=(t,o,h,_,v,y,b,x,S,C,w,T,E,D=!1,O=null,A=null,j=0,M=null,N=null,P=!1)=>{if(!k&&!v){c?.reset(),f=null,e.render(t,o);return}let{width:F,height:I}=g();(F!==n.width||I!==n.height)&&m(F,I),p.uniforms.heatPower.value=k||D||P?0:E9(A?.userData?.exhaustHeat,o,p.uniforms.plumeEnds.value);let L=p.uniforms.concussion.value;if(L.z=0,x&&x.age<x.life){let e=x.pos.clone().project(o);e.z<1&&e.z>0&&L.set(.5+e.x*.5,.5+e.y*.5,x.strength,x.age/x.life)}let ee=p.uniforms.sunUv.value;ee.copy(y).transformDirection(o.matrixWorldInverse);let te=k?G.smoothstep(-ee.z,-.24,.43):1,ne=ee.z<-.02;ee.applyMatrix4(o.projectionMatrix).multiplyScalar(.5).addScalar(.5),ee.z=ne?Math.max(0,Math.min(1,14*ee.x,14*ee.y,14*(1-ee.x),14*(1-ee.y)))*[1,.68,.3,.46,.78,.54][b]:0,p.uniforms.lean.value=D;let re=p.uniforms.lensRain,ie=b===2&&A&&c?j:0;re.value=f===t.id?G.damp(re.value,ie,ie>re.value?3:1.4,S):ie,p.uniforms.focus.value.set(O?.focus??0,D||!O?0:Math.min(6,I*.0044)*O.weight),p.uniforms.rush.value=h,p.uniforms.damage.value=_,c&&A&&!D?(p.uniforms.screen.value=c(e,t,o,i,A,S,M,y,C?.intensity,N),p.uniforms.accumulated.value=!0):(c?.reset(),s&&(s.uniforms.movingCount.value=0),p.uniforms.screen.value=n.texture,p.uniforms.accumulated.value=!1,e.setRenderTarget(n),e.render(t,o)),p.uniforms.cameraWorld.value=o.matrixWorld,p.uniforms.localScene.value=E?.texture??null,p.uniforms.probeWeight.value=E?.weight.value??0,p.uniforms.towardSun.value=y,p.uniforms.airTint.value=t.fog.color,p.uniforms.terrainHeight.value=T?.height??null,p.uniforms.terrainShadow.value=T?.shadow??null,T&&p.uniforms.terrainLight.value.copy(T.matrix),p.uniforms.volumeLight.value=!!T?.volume,p.uniforms.terrainStrength.value=T?[1,.89,.55,.78,1,.92][b]*Math.min(1,C.intensity/1.5):0,k&&v&&(p.uniforms.terrainStrength.value*=.56),p.uniforms.hazeStrength.value=[.112,.112,.11,.098,.116,.07][b];let ae=G.smoothstep(o.matrixWorld.elements[13],26,110);p.uniforms.clearAir.value=[.66,.88,.72,.8,.86,.9][b]*ae,p.uniforms.hazeStrength.value*=1-.8*ae,p.uniforms.valleyLayer.value.fromArray(ew[b]),p.uniforms.valleyLayer.value.z*=te*(1-.72*ae),p.uniforms.hasDeck.value=!!p.uniforms.skyVolume.value,p.uniforms.time.value=w,p.uniforms.coverStrength.value=[.79,.68,.53,.69,.81,.92][b]*Math.min(1,C.intensity/1.5),b===4&&(p.uniforms.hazeStrength.value*=Math.min(1,C.intensity/2.9));let oe=[.134,.151,.062,.048,.211,.055][b],se=!D&&te>0&&(k?!!T:C.shadow.map?.depthTexture?.compareFunction!=null);p.uniforms.rayDensity.value=se?oe*te*Math.min(1,C.intensity/2.5):0,se&&u.draw(e,i,o,C,F,I,T,p.uniforms),p.uniforms.lens.value=o.projectionMatrix,p.uniforms.invLens.value=o.projectionMatrixInverse,p.uniforms.motion.value.multiplyMatrices(d,o.matrixWorld),!k&&A&&p.uniforms.toChassis.value.copy(A.matrixWorld).invert().multiply(o.matrixWorld),p.uniforms.shutter.value=A&&f===t.id&&S>0&&S<.1?Math.min(.95,.009/S):0,d.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),D||(a.draw(e,i,F,I,p.uniforms.screen.value),l&&(p.uniforms.eyeState.value=l(e,i,f===t.id?S:0))),f=D?null:t.id,e.setRenderTarget(null),e.render(r,i)};return _.prepare=(t,r)=>{let i=e.getRenderTarget();try{let i=k||e.shadowMap.enabled,a=t.getObjectByName(`site-block0`)?.material,o=!i&&t.getObjectByName(`track-landmark`)?.children[0]?.material;for(let t of[a,o])t?.map&&e.initTexture(t.map),t?.normalMap&&e.initTexture(t.normalMap);if(i){let{width:t,height:r}=g();m(t,r),e.setRenderTarget(n)}let s,c=Promise.race([e.compileAsync(t,r),new Promise(e=>s=setTimeout(e,3e4))]).finally(()=>clearTimeout(s));return i?c.then(()=>{k||rw(e,t),tw(e,t,r,n,!k),k||nw(e,t,r,n)}):c}finally{e.setRenderTarget(i)}},_.weather=p.uniforms.skyVolume,_.vapour=p.uniforms.clouds.value,_}function aw(e,t,n,r=!1){let i=r?512:1024,a=new V(298,20,-123),o=new la(i,i,{format:r?ya:_r,generateMipmaps:!0,minFilter:ua}),s=new ri(i*3,i*1.5,pi);s.compareFunction=515,s.minFilter=s.magFilter=Ci;let c=new la(i*3,i*1.5,{format:ya,depthTexture:s}),l=new ar(-512,512,512,-512,1,320);l.up.set(0,0,-1),l.position.copy(a).add(new V(0,200,0)),l.lookAt(a);let u=new ar(-576,576,312,-312,1,1600);u.position.copy(a).addScaledVector(n,800),u.lookAt(a);let d=[],f=new Map;function p(e){let t=e.map,n=e.alphaTest&&t,i=r?n||null:e;return f.has(i)||f.set(i,new tr({side:2,uniforms:{leaves:{value:t},tint:{value:e.color??new U(.24,.24,.24)}},vertexColors:!r&&!!e.vertexColors,defines:{...n?{CUTOUT:1}:{},...!r&&t?{PIGMENT:1}:{}},vertexShader:`
          varying float altitude;
          varying vec2 chart;
          varying vec3 pigment;
          uniform vec3 tint;
          void main(){
            vec4 p=vec4(position,1.);
            pigment=tint;
            #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
              pigment*=color.rgb;
            #endif
            #ifdef USE_INSTANCING_COLOR
              pigment*=instanceColor;
            #endif
            #ifdef USE_INSTANCING
              p=instanceMatrix*p;
            #endif
            p=modelMatrix*p;
            altitude=(p.y+48.)/191.25;
            chart=uv;
            gl_Position=projectionMatrix*viewMatrix*p;
          }`,fragmentShader:`
          uniform sampler2D leaves;
          varying float altitude;
          varying vec2 chart;
          varying vec3 pigment;
          void main(){
            vec3 albedo=pigment;
            #if defined(PIGMENT) || defined(CUTOUT)
              vec4 sampleColor=texture2D(leaves,chart);
              albedo*=sampleColor.rgb;
            #endif
            #ifdef CUTOUT
              if(sampleColor.a<.28)discard;
            #endif
            gl_FragColor=vec4(altitude,sqrt(clamp(albedo,.012,.69)));
          }`})),f.get(i)}let m=e.getRenderTarget(),h=e.shadowMap.autoUpdate,g=e.getClearColor(new U),_=e.getClearAlpha(),v=()=>{c.dispose(),o.dispose()};try{return t.traverseVisible(e=>{if(!e.material)return;let t=e.material;d.push([e,t,e.geometry]),!e.isMesh||e.userData.movingScenery||t.isShaderMaterial||t.transparent||e.name===`grass`||e.name===`fern`||e.name===`loose-gravel`?e.visible=!1:(e.material=p(t),e.userData.lod&&(e.geometry=e.userData.lod.far))}),e.shadowMap.autoUpdate=!1,e.setClearColor(0,1),e.setRenderTarget(o),e.render(t,l),e.setRenderTarget(c),e.render(t,u),{height:o.texture,capture:o,shadow:s,matrix:new bi().multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),dispose:v}}catch(e){throw v(),e}finally{e.setRenderTarget(m),e.setClearColor(g,_),e.shadowMap.autoUpdate=h;for(let[e,t,n]of d)e.visible=!0,e.material=t,e.geometry=n;for(let e of f.values())e.dispose()}}var ow=V,sw=Math.random,{sin:cw,cos:lw,abs:uw,min:dw,max:fw}=Math,pw=new nr;function mw(e){let t=new Set,n=new Set;e.traverse(e=>{if(e.isInstancedMesh&&e.dispose(),e.geometry&&t.add(e.geometry),e.userData.lod)for(let n of Object.values(e.userData.lod))t.add(n);e.material&&n.add(e.material)});for(let e of t)e.dispose();for(let e of n)e.map&&!g(e.map)&&!Object.values(hS).includes(e.map)&&e.map.dispose(),e.dispose()}function hw(e,t){let n=document.createElement(`canvas`);n.width=384,n.height=64;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.font=`italic bold 32px "Barlow Condensed", Arial`,r.textAlign=`center`,r.fillStyle=t,r.shadowColor=`#000`,r.shadowBlur=5,r.shadowOffsetY=2,r.fillText(e,192,44,370),n}function gw(e){let t=document.createElement(`canvas`);t.width=t.height=96;let n=t.getContext(`2d`,{willReadFrequently:!0}),r=n.createRadialGradient(48,48,0,48,48,48);return r.addColorStop(0,e),r.addColorStop(1,e+`00`),n.fillStyle=r,n.fillRect(0,0,96,96),t}function _w(e,t){if(!t.sky)return 0;let n=0;for(let r of e.sky.loops.concat(e.sky.rolls))n=fw(n,z(dw(t.station-r.start+24,r.end+24-t.station)/26));return n}var vw=new V,yw=class{async init(e=0){k||v(),w(),this.gl=new wn({canvas:document.querySelector(`#ground`),antialias:!k,alpha:!1,powerPreference:`high-performance`}),this.gl.debug.checkShaderErrors=!1,this.transparentCanvas=k&&this.gl.getContext().getContextAttributes()?.alpha,this.transparentCanvas&&(this.gl.domElement.dataset.composited=``);let t=D;await Promise.all([i_([e],t,6500),vS(!0),k?null:ce()]),k||this.warmCircuit(),a_(t).then(()=>ch(t)),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=1,this.post=iw(this.gl),this.cam=new ii(56,1,.15,o),this.sightRay=new hi,this.sightOffset=new ow,this.overlay=document.querySelector(`#actors`),this.ctx=this.overlay.getContext(`2d`),this.glows=new Map([`#ff7425`,`#ff9627`,`#6ec4ff`].map(e=>[e,gw(e)])),this.env=oe.hdr??null,this.orbit=2.57,this.lift=.28,this.free=0,this.fx=[],this.bits=[],this.shake=0,this.resize(2073600)}warmCircuit(){return this.terrainLoad??=Promise.all([Et(ie(this.gl)),k?null:_S()]).then(()=>(this.env=oe.hdr,!0)).catch(()=>(this.terrainLoad=null,!1)),this.terrainLoad}async loadCircuit(){let[e]=await Promise.all([this.warmCircuit(),k?_S():null]);if(!e)throw Error(`Course textures unavailable`)}resize(e,t=3,n=0){this.auto=n===0,k&&(this.profile=p(t,n,innerWidth*innerHeight),e=this.profile.pixels,this.leanGraphics=!this.profile.probe);let r=dw(Math.max(devicePixelRatio,e>=8294400?1.35:1),Math.sqrt(e/(innerWidth*innerHeight))),i=Math.max(1,Math.floor(innerWidth*r)),a=Math.max(1,Math.floor(innerHeight*r));k||(this.leanGraphics=this.auto&&e<=92e4),this.gl.shadowMap.enabled=k?this.profile.shadows:this.auto||e>92e4,(i!==this.w||a!==this.h)&&(this.w=i,this.h=a,this.frame(i,a),this.cam.aspect=i/a,this.cam.updateProjectionMatrix());let o=k&&!this.transparentCanvas?Math.min(1.14,devicePixelRatio):r,s=Math.max(1,Math.floor(innerWidth*o)),c=Math.max(1,Math.floor(innerHeight*o));(this.overlay.width!==s||this.overlay.height!==c)&&(this.overlay.width=s,this.overlay.height=c)}frame(e,t){let n=this.gl.domElement;if(!T||k){this.gl.setSize(e,t,!1);return}let r=innerWidth*innerHeight,i=dw(Math.max(devicePixelRatio,1),Math.sqrt(288e4/r)),a=Math.max(e,Math.floor(innerWidth*i)),o=Math.max(t,Math.floor(innerHeight*i));(n.width!==a||n.height!==o)&&this.gl.setSize(a,o,!1),this.gl.setViewport(0,0,e,t),n.style.width=100*a/e+`%`,n.style.height=100*o/t+`%`,n.style.inset=`auto auto 0 0`}retire(e){if(!this.pendingLinks?.size)return mw(e);Promise.allSettled([...this.pendingLinks]).then(()=>mw(e))}clear(){this.carShadow?.dispose(),this.carShadow=null,this.releaseLight?.(),this.releaseLight=null,this.skylight?.dispose(),this.shore?.dispose(),this.shore=null,this.skylight=null,this.post?.weather.value?.dispose(),this.post&&(this.post.weather.value=null),this.volume?.dispose(),this.volume=null,this.traffic=null,this.labels=null,this.dents=null,this.courseLight?.dispose(),this.courseLight=null,this.reflection?.dispose(),this.reflection=null,this.probe?.dispose(),this.probe=null,this.floor?.getRenderTarget().dispose(),this.floor=null,this.scene&&this.retire(this.scene),this.sun?.shadow.dispose(),this.fx=[],this.bits=[],this.shake=0,this.scene=new aa,this.scene.environment=this.env,this.scene.environmentIntensity=.82;let e=this.sun=new lr(0xffdcc1,3.55);e.castShadow=!0,e.shadow.camera.layers.enable(3),e.shadow.mapSize.setScalar(k?1024:2048),Object.assign(e.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:160}),e.shadow.bias=-32e-5,e.shadow.normalBias=.025,e.shadow.radius=2,this.scene.add(e,e.target,new rr(0xd3e7ff,0xbe765b,.74)),this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height)}garage(e,t,n={}){this.inGarage||(this.clear(),this.inGarage=!0,this.bay=vt(),this.openBay(this.bay),this.intro=0,this.orbit=2.23,this.lift=.23,this.cam.up.set(0,1,0)),this.model&&(this.scene.remove(this.model),this.retire(this.model)),this.showKit=e;let r=r_(e);if(this.model=r0(e,0,t,hS.wearplate,n,r&&{...r,probe:{texture:this.probe.texture,weight:{value:.65}}}),!r&&!D){let r=this.model;i_([e],!1,6e4).then(()=>{this.inGarage&&this.model===r&&r_(e)&&this.garage(e,t,n)})}this.model.userData.finish.tick({v:0},0,!1,this.bay===2),r&&Cl(this.model.userData.mats,this.probe.texture),this.scene.add(this.model),this.shadow(this.model);let i=this.model.userData.contactShadow;i.position.y=.004,i.material.polygonOffset=!0,this.warmBay()}linked(e,t){let n=this.gl.getRenderTarget(),r;try{this.gl.setRenderTarget(e);let n=this.pendingLinks??=new Set,i=Promise.race([this.gl.compileAsync(this.scene,t),new Promise(e=>r=setTimeout(e,2e4))]).finally(()=>{clearTimeout(r),n.delete(i)});return n.add(i),i}finally{this.gl.setRenderTarget(n)}}warmBay(){let e=this.bayTicket={},t=this.floor?.getRenderTarget?.();Promise.all([this.linked(null,this.cam),t?this.linked(t,this.cam):null]).catch(()=>{}).then(()=>{this.bayTicket===e&&(this.bayTicket=null)})}openBay(e){let t=this.scene;this.floor=e?CS(t,e):SS(t,this.sun),this.probe=new En(k?128:ie(this.gl)?512:256,{generateMipmaps:!0,minFilter:ua,type:this.gl.extensions.has(`EXT_color_buffer_float`)?Ca:li});let n=new sa(.1,40,this.probe);if(n.position.set(0,1,0),n.layers.enable(4),e){let e=this.sun.shadow;Object.assign(e.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:.25,far:28}),e.camera.updateProjectionMatrix(),e.normalBias=.008}let r=async()=>{if(t.environment=this.env,await this.linked(this.probe,n.children[0]).catch(()=>{}),t!==this.scene||!this.inGarage)return;let r=this.model;this.floor.visible=!1,r&&(r.visible=!1),t.environment=this.env,n.update(this.gl,t),this.floor.visible=!0,r&&(r.visible=!0),t.environment=this.probe.texture,t.environmentIntensity=e===1?1.2:e===2?1.78:1.54,r&&this.warmBay()};e?cn(t,this.sun,e,{active:()=>t===this.scene,capture:r,fallback:()=>{let e=this.model;t.remove(e),this.clear(),this.bay=0,this.openBay(0),this.scene.add(e)}}):r()}shadow(e,t){let n=new W(new cr(3.34,6.2),new _a({map:hS.shadow,transparent:!0,opacity:.82,depthWrite:!1,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),r=e.userData.wheels,i=Array.from({length:3},(e,t)=>{let n=r[t%(r.length/2)];return new Tr(uw(n.position.x),n.position.z)}),a=new Si(.78,1.86,0,0);if(!k){e.updateMatrixWorld(!0);let t=new ma,n=new ma,r=e.matrixWorld.clone().invert(),i=new bi;if(e.userData.shell.traverse(e=>{e.isMesh&&e.visible&&!e.isInstancedMesh&&(e.geometry.computeBoundingBox(),n.copy(e.geometry.boundingBox).applyMatrix4(i.multiplyMatrices(r,e.matrixWorld)),t.union(n))}),!t.isEmpty()){let e=z((t.max.z-t.min.z)/2,1.9,2.55);a.set(z((t.max.x-t.min.x)/2,.8,1.02)-.1,e-.12,z((t.max.z+t.min.z)/2,-.3,.3),1)}}let o=new V,s=k&&!!t?.id;s&&(e.userData.sunCast=o,n.geometry.computeBoundingSphere(),n.geometry.boundingSphere.radius+=4),n.userData.tumble=new Tr,n.material.customProgramCacheKey=()=>s?`sun-contact`:`contact`,n.material.onBeforeCompile=e=>{let t=`#include <map_fragment>
 vec2 local=(vMapUv-.5)*vec2(3.34,-6.2);`;if(s){e.uniforms.sunCast={value:o};let n=`uniform vec3 sunCast; varying vec2 patchPos;
`;e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
           vec2 extent=vec2(sunCast.x,-sunCast.y);
           transformed.xy+=extent*step(vec2(0.),extent*position.xy);
           patchPos=transformed.xy*vec2(1.,-1.);`),e.fragmentShader=n+e.fragmentShader,t=`vec2 footprint=patchPos/vec2(3.34,-6.2)+.5;
           diffuseColor*=texture2D(map,clamp(footprint,0.,1.));
           diffuseColor.a*=1.-smoothstep(.46,.50,max(abs(footprint.x-.5),abs(footprint.y-.5)));
           vec2 local=patchPos;
           // Soft-edged roof and bonnet project shorter than the underbody.
           vec2 q=abs(local-sunCast.xy*.64)-vec2(.66,1.39);
           float roof=1.-smoothstep(.08,.69,length(max(q,vec2(0.))));
           vec2 mid=abs(local-sunCast.xy*.31)-vec2(.79,1.81);
           float body=1.-smoothstep(.07,.46,length(max(mid,vec2(0.))));
           diffuseColor.a=max(diffuseColor.a,sunCast.z*max(roof*.87,body));`}e.uniforms.tumble={value:n.userData.tumble},e.uniforms.axles={value:i},e.uniforms.hull={value:a},e.fragmentShader=`uniform vec2 tumble;uniform vec2 axles[3];uniform vec4 hull;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
        ${t}
        local.x=abs(local.x);
        float contactShade=0.;
        for(int j=0;j<3;j++){
          vec2 gap=(local-axles[j])*vec2(4.6,2.59);
          contactShade=max(contactShade,exp(-dot(gap,gap)));
        }
        diffuseColor.rgb=vec3(.002,.0026,.004);
        // The belly pan shades the space between the axles, including the
        // gap under the diffuser where the track used to show through.
        vec2 shellGap=max(abs(local)-vec2(.78,1.86),vec2(0.));
        float underbody=exp(-dot(shellGap*vec2(3.9,2.55),shellGap*vec2(3.9,2.55)));
        ${k?``:`// The overhang tapers at both bumpers. Roll off sky
        // occlusion before the edge and keep the tyre cores independent.
        vec2 edge=abs(vec2(local.x,local.y-hull.z))-hull.xy;
        vec2 skirt=max(edge+vec2(.39,.51),vec2(0.));
        float reach=length(skirt*vec2(1.17,.93));
        underbody=1.-smoothstep(.37,1.01,reach);
        underbody+=.08*exp(-reach*reach*1.9);
        diffuseColor.a*=.84;`}
        diffuseColor.a=max(max(.91*diffuseColor.a,underbody*.83),contactShade*.985);
        if(tumble.x>0.){
          // Turn four separate tyre contacts into a narrower roof patch.
          // A tumbling chassis casts a softer penumbra above the ground.
          float spread=clamp(tumble.y*.56,0.,1.);
          vec2 rim=max(abs(local)-vec2(.396,.91),vec2(0.));
          float roof=exp(-dot(rim,rim)*(3.1-1.82*spread));
          float penumbra=roof*(.88-.59*spread);
          diffuseColor.a=mix(diffuseColor.a,penumbra,smoothstep(0.,.26,tumble.x));
        }
        ${s?``:`// Let the penumbra reach zero inside the card, or its corners show.
        vec2 border=abs(vMapUv-.5);
        diffuseColor.a*=(1.-smoothstep(.31,.49,border.x))*(1.-smoothstep(.36,.49,border.y));`}
      `)},n.rotation.x=-Math.PI/2,n.position.y=.057,e.userData.contactShadow=n,e.add(n)}showroom(e,t=!1,n=!1){if(this.bayTicket)return;this.intro+=e;let r=this.cam.aspect<1,i=this.intro,a=Math.exp(-i*2.25);this.inspectTime=Math.max(0,(this.inspectTime||0)-e),t||this.drag||this.inspectTime||(this.orbit+=e*.22);let o=t?2.36+.238*cw(i*.32)-.49*a:this.orbit,s=t||r?0:this.shopEdge||.42,c=t?(r?5.85:Math.max(7.05,10.29/this.cam.aspect))-.42*a:r?Math.max(5.5,8.8*this.cam.aspect):Math.max(7.22,7.45/((1-s)*this.cam.aspect));this.cam.position.set(c*cw(o),t?1.37+.46*lw(i*.45)+.6*a:.73+this.lift*c,c*lw(o)),this.cam.lookAt(0,this.showKit===6?1.18:.73,0),this.cam.fov=r?Math.min(111,2*Math.atan(.574/this.cam.aspect)*180/Math.PI):t?39:42,this.cam.setViewOffset(this.w,this.h,r?t?.045*this.w:0:-this.w*(t?.144:s*.5),r?this.h*(n?.247:t?.15:innerHeight<=650?.28:.254):0,this.w,this.h),this.model.userData.shell.position.y=.002*cw(i*31),this.model.userData.updateSprings?.(!1),this.cam.updateProjectionMatrix(),this.gl.render(this.scene,this.cam),this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height)}async start(e,t,n,r){this.clear(),this.inGarage=!1,this.model=null,this.race=e,this.dents=m0();let i=e.track,a=Promise.all([i_([e.player.kit],D,3e4),i_(e.cars.map(e=>e.kit),D,j?25e3:9e3)]),o=yh(e.traffic.map(e=>e.spec),D,j?2e4:9e3);this.sunVector=new ow(...ee[i.id]).normalize();let s=!k&&ie(this.gl)?this.post.weather:null;s&&(s.value=yn(this.post.vapour,this.sunVector,i.id)),this.land=await xS(this.scene,i.ground,this.sunVector,this.gl.capabilities.maxTextureSize,this.post.vapour,s,n),this.skyway=v4(i,hS.tar),c4(this.scene,i,this.land.road),tt(this.scene,i,this.sunVector,this.land.clock,s),this.scene.traverse(e=>{!e.isMesh||e.renderOrder||[e.material].flat()[0].transparent||(e.name===`outcrop`?e.renderOrder=3:e.name.startsWith(`site-`)?e.renderOrder=2:e.userData.trackStrip&&(e.renderOrder=1))}),this.scene.add(this.skyway.group),this.haze=this.scene.fog.density,this.clouds=T3(i,this.sunVector,await new yr().loadAsync(e6)),this.scene.add(this.clouds),this.stream=o6(this.scene,i,k),this.spectacle=E6(this.scene,i,hS.tar,k,this.skyway.spill),this.altitude=0,r&&await r,this.land.cull=lb(this.scene,this.sun),this.courseLight=wl(this.gl,this.land.sky,i.id,k?128:256),this.courseLight&&(this.scene.environment=this.courseLight.texture),(k||this.gl.shadowMap.enabled&&ie(this.gl))&&(this.skylight=aw(this.gl,this.scene,this.sunVector,k)),this.land.shore&&this.skylight&&(this.land.shore.value=this.shore=rn(this.gl,this.skylight.capture,x3[i.id]??(i.id===3?-8:-3),i.ground.frames.filter((e,t)=>t%6==0&&i.ground.at(t).deck).map(e=>[e.p.x,e.p.z]))),this.sun.shadow.radius=[1.28,1.52,2.45,1.86,1.74,1.29][i.id],this.sun.shadow.normalBias=.019;let c=new ow().crossVectors(this.sun.up,this.sunVector).normalize();if(this.shadowAxes=[c,new ow().crossVectors(this.sunVector,c)],this.scene.environmentIntensity=.59,this.sun.intensity=k?3.98:4.7,this.sun.color.set(0xffc893),i.id>0&&(this.scene.environmentIntensity=i.id===2?k?.51:.86:k?.46:.6,this.sun.color.set(i.id===2?0xdce8ff:k?0xffb36b:0xffcb94),this.sun.intensity=i.id===2?1.48:k?2.72:3.9),i.id>=3&&(this.sun.color.set([0xd3eaff,0xffdfa1,0xfff4da][i.id-3]),this.sun.intensity=(k?[2.18,3.22,3.31]:[3.05,3.7,4.4])[i.id-3],!k&&i.id===3&&(this.sun.intensity=3.9),this.scene.environmentIntensity=(k?[.68,.67,.72]:[.64,.86,.66])[i.id-3],this.scene.children.find(e=>e.isHemisphereLight).groundColor.set([0xa6d7f9,6848604,0xfbdd99][i.id-3]),this.darkness=0),i.id===2){let e=this.scene.children.find(e=>e.isHemisphereLight);e.color.set(0xd1e3ff),e.groundColor.set(4807020),e.intensity=.93}this.wake=x8(this.scene,i,this.post.vapour,ie(this.gl),this.sunVector),this.ordnance=new fC(this.scene,e,this.wake),this.shock=null,this.kickback=0,this.kickRate=0,this.recoilYaw=0,this.muzzleLight=null,this.lean=0,this.corner=0,this.reducedMotion=matchMedia(`(prefers-reduced-motion: reduce)`).matches,this.cam.clearViewOffset(),this.cam.fov=52+fw(0,1-this.cam.aspect)*18,this.labels=e.cars.map(e=>e.id?[hw(e.name,`#fff`),hw(e.name,`#77efff`)]:null),this.bodies=e.cars.map(re),this.models=[],await a;let l={texture:null,weight:{value:0}},u=e=>{let t=r_(e);return t&&{...t,probe:l}},d=performance.now();for(let n of e.cars){k&&performance.now()-d>50&&(await new Promise(requestAnimationFrame),d=performance.now());let r=r0(n.kit,n.id,n.id?t===n.id?0:n.id:t,hS.wearplate,n.id?n.equipped:e.equipped,u(n.kit));if(n.special&&r.userData.roofTips&&(n.special.tips=r.userData.roofTips),n.id||(n.primaryTip=r.userData.primaryTip),n.id){let e=new Set;r.traverse(t=>{t.isMesh&&e.add(t.material)});for(let t of e){let e=t.onBeforeCompile.bind(t),n=t.customProgramCacheKey();t.customProgramCacheKey=()=>n+`-occlusion`,t.onBeforeCompile=(t,n)=>{e(t,n),t.fragmentShader=t.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
              #include <clipping_planes_fragment>
              if(opacity<.999 && fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)))>opacity)discard;
            `)}}r.userData.occluders=e,r.userData.detail??=hb(r,ie(this.gl))}d0(r.userData.shell),r.userData.syncPanels=_b(r,k),this.shadow(r,n),n.id||r.traverse(e=>{e.isMesh&&!e.material.transparent&&(e.renderOrder=-1)}),this.scene.add(r),this.models.push(r)}this.cam.up.set(0,1,0),this.light=new Sr(0xff6a10,0,18,1.65),this.scene.add(this.light),k&&(this.carShadow=wy(this.models[0],this.land.road,this.gl)),this.faceBudget=dt(),this.reflection=Tl(this.gl,this.scene,this.land,this.models,ie(this.gl)),l.texture=this.reflection.texture,l.weight=this.reflection.weight,this.traffic=g8(this.scene,e,hS,this.reflection,await o),this.items=c0(this.scene,e,this.models,this.sunVector),!k&&this.skylight&&(this.volume=n2(this.gl,this.skylight,this.sunVector,i.id),this.releaseLight=a2(this.scene,this.volume,this.skylight,i.id),this.skylight.volume=!0),this.lastLook=null,this.camX=e.player.x,this.pull=this.pullRate=0,this.lastV=0,this.rush=0,this.ignition=0,this.effectsTime=0,await this.post.prepare(this.scene,this.cam),this.draw(0,!1)}spark(e,t,n,r,i){this.fx.length>420||this.fx.push({pos:e.clone(),v:t,kind:n,duration:r,size:i,age:0,seed:sw()})}event(e,t){this.ordnance.event(e,t);let n=this.race,r=t.c;if(e===`boost`&&r===n.player&&(this.ignition=1),e===`impact`&&(t.rocket||t.kind===`shell`)){let e=t.p.distanceTo(n.pos(n.player));e<53&&(this.shock={pos:t.p.clone(),age:0,life:.329,strength:1.43*Math.max(.23,1-e/55)}),this.shake=Math.max(this.shake,.35*Math.max(0,1-e/41)),this.light.intensity=154,this.light.color.set(0xff9621),this.light.position.copy(t.p).addScaledVector(n.track.at(t.s).u,1.13)}if(!r&&e!==`shot`)return;if(r?.spec){e===`hit`&&this.traffic.hit(t),e===`wreck`&&uw(n.gap(n.player,r))<52&&(this.light.color.set(0xff6015),this.light.position.copy(n.pos(r,1.8)),this.light.intensity=140,this.shock={pos:n.pos(r),age:0,life:.4,strength:1.33});return}let i=this.models[r?.id??t.owner.id];if(e===`respawn`&&(this.bodies[r.id]=re(r)),e===`hit`&&t.kind!==`burn`&&gn(this.bodies[r.id],r,t.part,t.amount),e===`activate`&&this.items.activate(r,t.type),e===`pickup`){let e=t.pad?.s??r.s,i=t.pad?.x??r.x,a=n.track.at(e),o=n.track.point(e,i,.28),s={weapon:0xffad2f,repair:6617488,shield:4505343,emp:0xb886ff}[t.type];this.light.color.set(s),this.light.position.copy(o).addScaledVector(a.u,.46),this.light.intensity=19;let c=this.reducedMotion?8:28;for(let t=0;t<c;t++){let o=(t+.4*sw())*Math.PI*2/c,l=lw(o),u=cw(o),d=n.track.point(e+u*1.04,i+l*1.04,.12),f=a.f.clone().multiplyScalar(r.v*(.47+.3*sw())+u*3).addScaledVector(a.u,2.1+sw()*5.3).addScaledVector(a.r,l*(4.1+sw()*4.7));this.ordnance.chip(d,f,e+u*1.04,`pickup`,.24+sw()*.21,s)}}if(e===`block`&&(this.items.block(r,t.impact,t.source),this.light.color.set(5487871),this.light.position.copy(t.impact||n.pos(r,1.9)),this.light.intensity=21),e===`shed`){let e=t.wheel??i.userData.parts[t.part];if(!e||!e.visible)return;if(!t.wheel){let n=i.userData;if(e.userData.buckled&&r.hp>0&&(t.part===`hood`||(r.wounds[t.part]||0)<70))return;if(!ub(e,n.lastHit??new ow(.22,.9,-1.35),n.lastKind,r.wounds[t.part]||0,!r.hp)||t.part===`hood`&&r.hp>0){e.userData.buckled=!!r.hp;return}}let a=db(e);e.visible=!1,i.updateMatrixWorld(!0),e.getWorldPosition(a.position),e.getWorldScale(a.scale),e.getWorldQuaternion(a.quaternion),this.scene.add(a);let o=n.track.at(r.s),s=t.part===`left`?-1:t.part===`right`||sw()>.5?1:-1,c=o.f.clone().multiplyScalar(r.v*.74).addScaledVector(o.r,s*(2+sw()*4)).addScaledVector(o.u,(t.wheel?8:3)+sw()*5);this.bits.push({owner:r,part:a,v:c,s:r.s,age:0,spin:new ow(sw()*8-4,s*5,sw()*7-3)});return}if(e===`respawn`){this.bits=this.bits.filter(e=>e.owner!==r||(this.scene.remove(e.part),!1)),i.userData.lost=0,i.userData.finish.reset(),i.userData.wreckOrigin=i.userData.lastHit=i.userData.lastKind=null,this.dents.reset(i),g0(i),i.userData.syncPanels?.(!0);return}if(e===`shot`){if(t.special){if(t.owner.id)return;this.kickRate=t.rocket?13:t.kind===`gun`?2.3:4,this.shake=Math.max(this.shake,t.rocket?.16:.035);return}if(!t.rocket){let e=i.userData.guns[t.side];e.position.z=e.userData.home+(t.kind===`flame`?.014:{gun:.176,twin:.23,scatter:.29,shell:.32,rail:.28}[t.kind]||.19),e.quaternion.copy(i.quaternion).invert().multiply(new nr().setFromUnitVectors(new ow(0,0,-1),t.d))}if(!t.owner.id){this.kickRate=t.rocket?15:{flame:1.05,gun:7.5,scatter:16,rail:16,shell:18,laser:10,pulse:t.pulseIndex===2?11:7,twin:11}[t.kind]||5.2,this.shake=fw(this.shake,t.rocket?.104:.032);let e=this.kickRate/18;this.recoilYaw=z(this.recoilYaw+e*t.side*.008,-.012,.012),this.muzzleLight={age:0,side:t.side,power:e,kind:t.kind}}return}let a=n.pos(r);if(e===`hit`||e===`wreck`){r.id?t.source===n.player&&(this.shake=fw(this.shake,.113*r.hitForce)):this.shake=e===`wreck`?.49:r.hitForce*.235;let o=n.track.at(r.s);if(e===`hit`){if(t.source===n.player&&r.id&&t.kind!==`flame`){let e=z(t.amount/34,.23,1);this.shock={pos:t.impact||a,age:0,life:.157+e*.096,strength:.24+e*.74},this.kickRate=fw(-5,this.kickRate-Math.min(4,.91+e*3.6))}if(a.addScaledVector(o.r,t.part===`left`?-1:+(t.part===`right`)),a.addScaledVector(o.f,t.part===`front`?2:t.part===`rear`?-2:0),i.position.copy(n.pos(r,0)),i.quaternion.copy(o.q),i.rotateY(-r.yaw),i.updateMatrixWorld(!0),i.userData.lost=Math.min(r.maxHP-r.hp,(i.userData.lost||0)+t.amount),t.kind!==`burn`){let e=t.part===`left`||t.part===`right`;!t.impact&&t.source&&Number.isFinite(t.source.s)&&(e?a.addScaledVector(o.f,z(n.gap(r,t.source)*.5,-1.6,1.6)):a.addScaledVector(o.r,z((t.source.x-r.x)*.5,-.87,.87)));let s=t.impact||a,c=n.pos(r,r.height*.49),l=f0(i.userData.shell,s,c),u=i.userData.shell.worldToLocal(l.clone());i.userData.lastHit=u,i.userData.lastKind=t.kind;let d=e?(r.v-(t.source?.v??0))/26:(r.side-(t.source?.side??0))/8;i.userData.finish.hit(u,t.kind,t.amount,d),t.kind!==`flame`&&t.kind!==`pulse`&&p0(i,l,t.amount,t.part,t.kind,this.dents)}r.hp&&r.parts.includes(t.part)&&r.wounds[t.part]>=70&&this.event(`shed`,{c:r,part:t.part}),(t.amount>15||t.impact)&&(this.light.position.copy(t.impact||a),this.light.color.set({laser:3792895,rail:0xc494ff,pulse:4784086}[t.kind]||0xff9947),this.light.intensity=t.kind===`contact`?3:t.amount>14?18:4)}else{a.distanceTo(n.pos(n.player))<51&&(this.shock={pos:a.clone(),age:0,life:.423,strength:1.54});let e=i.userData;e.wreckOrigin=e.finish.wreck(t.kind);for(let[t,n]of Object.entries(e.parts))n.visible&&n.userData.buckled&&(n.userData.buckled=!1,this.event(`shed`,{c:r,part:t}));r.id&&e.detail(0,!1,!0);let s=fb(e.wheels,e.wreckOrigin,t.kind);if(s){this.event(`shed`,{c:r,wheel:s});let t=e.knuckle,n=Math.sign(s.position.x);t.position.copy(s.position),t.position.y-=.078,t.rotation.set(.1,n>0?.12:Math.PI-.12,n*-.29),t.scale.setScalar((s.userData.radius||s.position.y)/.442),t.visible=!0}for(let t of Object.values(e.guns))this.event(`shed`,{c:r,wheel:t});this.light.color.set(0xff6015),this.light.position.copy(a).addScaledVector(o.u,2),this.light.intensity=160}}}runoutCamera(e,t,n){let r=this.race.player,i=this.cam,a=G.smoothstep(r.runout,.26,3.98),o=z((1.22-i.aspect)/.76),s=r.finishLane<0?1:-1,c=this.race.pos(r,r.height*.53),l=1+o*.74+fw(0,r.height-1.6)*.185,u=c.clone().addScaledVector(n.f,-(5.96-2.25*a)*l).addScaledVector(n.r,s*(4.96-o*.82)*a).addScaledVector(n.u,.66+.82*o+.57*(1-a));return e.lerp(u,a),t.lerp(c.addScaledVector(n.f,.45),1-(1-a)**4),a}aimPoint(e,t){let n=this.race.player,r=this.sightRay;r.setFromCamera({x:e*2-1,y:1-t*2},this.cam);let i=r.ray,a=this.race.track,o=new ow,s=n.s;for(let e=this.follow+3;e<=this.follow+105;e+=1){i.at(e,o);let t=a.at(s),n=this.sightOffset.subVectors(o,t.p);if(s+=n.dot(t.f),n.dot(t.u)<.91)return o}return i.at(this.follow+85,o)}direction(e,t,n=!1,r=this.aimPoint(e,t)){let i=this.race.player,a=!n&&i.special?.selected?this.race.socket(i,0):this.race.muzzle(i,n?0:i.barrel);return new ow().subVectors(r,a).normalize()}stunt(e,{c:t,mega:n}){let r=this.race,i=t===r.player,a=r.track.at(t.s);if(e===`booster`)this.light.color.set(o4[r.track.id].lamp),this.light.position.copy(r.pos(t,.42)).addScaledVector(a.f,-1.65),this.light.intensity=i?11:5;else if(this.spectacle.stunt(e,{c:t,mega:n},i),e===`launch`&&n)i&&(this.kickRate=14,this.shake=Math.max(this.shake,.12),this.light.color.set(0xff8a34),this.light.position.copy(r.pos(t,2)).addScaledVector(a.f,-2),this.light.intensity=90),this.scatter(t,26,3);else if(e===`land`&&n){if(this.scatter(t,i?90:34,8),!i)return;this.shake=Math.max(this.shake,.46),this.kickRate=-6,this.shock={pos:r.pos(t,.2),age:0,life:.46,strength:1.5},this.light.color.set(0xffa45c),this.light.position.copy(r.pos(t,.7)),this.light.intensity=96}else e===`loopExit`&&this.scatter(t,18,3)}scatter(e,t,n){let r=this.race,i=r.track.at(e.s);for(let a=0;a<t;a++){let t=(sw()*2-1)*.92;this.ordnance.chip(r.track.point(e.s-1.6+sw()*3,e.x+t,.12),i.f.clone().multiplyScalar(e.v*(.45+.42*sw())).addScaledVector(i.r,t*n+(sw()-.5)*3).addScaledVector(i.u,1+sw()*n*.9),e.s,`spark`,.22+sw()*.62)}}touchdown({c:e,impact:t,dirt:n}){let r=this.bodies[e.id];r.liftRate=-1.1-3.27*t,r.pitchRate=-.26-.68*t;let i=this.race.track.at(e.s);for(let r of[-1,1])for(let a of[-1,1]){let o=this.race.track.point(e.s+a*1.39,e.x+r*.89,.13),s=i.r.clone().multiplyScalar(r*(2+t*3)).addScaledVector(i.u,.92+t*1.44).addScaledVector(i.f,e.v*.18);this.wake.puff(o,s,n?2.78:1.64,(n?.43:.21)*t,n?0xdba67a:0xbec8d2,n?.61:.33)}}draw(e,t,n=!1){let r=this.gl.shadowMap.enabled&&!this.leanGraphics,i=this.auto&&(k?this.profile.probe>0:r);if(!k){let e=this.sun.shadow;e.autoUpdate=!this.leanGraphics||!e.map,e.intensity=+!this.leanGraphics,e.autoUpdate||(e.matrix.elements.fill(0),e.matrix.elements[12]=2,e.matrix.elements[15]=1)}let a=i?performance.now():0;this.dents.draw(1.45);let o=this.race,c=o.track,l=o.player,u=c.at(l.s),f=o.pos(l,0),p=this.cam;this.shake*=Math.exp(-9*e),this.light.intensity*=Math.exp(-5*e),this.light.intensity<.37&&(this.light.intensity=0);for(let t of o.cars){let i=this.models[t.id],{wheels:a,shell:u,mats:m}=i.userData,h=t.wreck||t,g=c.at(h.s);i.position.copy(c.point(h.s,h.x)),i.position.y+=t.air,i.quaternion.copy(g.q).slerp(c.at(h.s+1).q,h.s-Math.floor(h.s)),t.flight&&i.rotateX(t.flight.angle-Math.asin(g.f.y));let _=i.userData.contactShadow;if(_.visible=!t.flight&&!(i.userData.fade>.45),_.material.polygonOffset=!!g.sky,t.spinAir){let e=t.height*.46;i.translateY(e),i.rotateZ(-t.spinAir),i.translateY(-e)}i.rotateY(-h.yaw);let v=i.userData.sunCast;if(v){let e=this.sunVector.dot(g.u),n=-Math.min(4,t.height/Math.max(.18,e)),i=n*this.sunVector.dot(g.r),a=n*this.sunVector.dot(g.f),o=lw(h.yaw),s=cw(h.yaw);v.set(i*o-a*s,-a*o-i*s,r||t.dead||g.cave?0:.62*z(e*6)*z(this.sun.intensity/3)),v.z||v.setScalar(0)}let y=o.gap(l,h);if(i.visible=(!t.finish||t.runout<9)&&(!t.id||uw(y)<200),t.id){let e=n?y:-y,r=vn(e,h.x-l.x,t.halfWidth);i.userData.fade=Math.max(r,t.finish?z((t.runout-8)*1.15):0);for(let e of i.userData.occluders)e.opacity=1-.88*i.userData.fade}i.userData.equip(t.weapon);for(let n of Object.values(i.userData.guns))n.position.z+=(n.userData.home-n.position.z)*z(e*16),n.quaternion.slerp(pw,z(e*6)),n.visible=!t.dead;let b=g.dirt,x=this.bodies[t.id];if(s(x,t,g,fn[t.kit].travel*(i.userData.damping??1),e,c.id===3),t.dead){let e=2.25-t.dead;yy(i,t),xy(i,t,c,this.ordnance,this.wake),e>.42&&!i.userData.secondary&&(i.userData.secondary=!0,this.ordnance.event(`impact`,{rocket:!0,secondary:!0,s:t.s,p:u.localToWorld(i.userData.wreckOrigin.clone())}))}else i.userData.secondary=!1;if(t.burn&&!t.dead&&i.visible&&sw()<e*29){let e=i.userData.lastHit?u.localToWorld(i.userData.lastHit.clone()):o.track.point(t.s+1.16,t.x+.54,1.08);this.ordnance.flame(e,.241+sw()*.17,g.f,t.v)}if(!t.dead&&t.parts.length>1&&i.visible&&sw()<e*19&&t.v>19){let e=o.track.point(t.s-2.07,t.x+.72*t.hitSide,.132);for(let n=0;n<4;n++)this.ordnance.chip(e,g.f.clone().multiplyScalar(t.v*.28).addScaledVector(g.u,sw()*2.6).addScaledVector(g.r,sw()*4-2),t.s-2,`spark`,.13+sw()*.26)}if(u.rotation.z=x.roll,u.rotation.x=x.pitch,u.position.y=x.lift,i.userData.accessories?.(t,e),t.id||(i.userData.heat.value=t.dead?0:t.heat),t.id){let e=(this.follow&&this.lastLook===n?i.position.distanceTo(p.position):i.position.distanceTo(f))*(k?this.leanGraphics?3.8:2.82:this.leanGraphics?2.6:1.32);i.userData.rackDetail?.(e,!!t.dead),i.userData.detail(e,!t.dead&&t.parts.length===0,!!t.dead)}i.visible&&u.visible&&i.userData.syncPanels?.(),i.userData.finish.tick(t,e,b&&c.id!==3,c.id===2,g,c.id),i.userData.wear.value=1-t.hp/t.maxHP,t.damage||(i.userData.lost=fw(0,(i.userData.lost||0)-e*97));let S=i.userData.wear.value;m.paint.color.setScalar(t.dead?.48:1-.12*S),m.trim.color.setScalar(t.dead?.54:1-.16*S),m.glass.color.setScalar(t.dead?.58:1-.09*S),i.userData.setLamps(t,i.userData.fade||0),m.paint.emissive.set(t.ghost?1144729:0);let C=i.visible&&!t.flight&&!t.dead&&!t.air&&i.position.distanceToSquared(p.position)<19600;if(!t.id){let{tyreState:n,roadFilm:r}=i.userData;n.set(g.u.x,g.u.y,g.u.z,+!!C);let a=c.id===2,o=b||t.off;if(o){let e=El[c.id];r.x=e.r*.65,r.y=e.g*.65,r.z=e.b*.65}C&&(r.w=G.lerp(r.w,a?-1:o?.71:0,1-Math.exp(-Math.abs(t.v)*e/(a?4:o?12:55))))}let w=0;if(C){for(let e of a)w+=(e.userData.ground=nb(c,i,g,h,e.position))/a.length;i.position.addScaledVector(vw.set(0,1,0).applyQuaternion(i.quaternion),w)}t.dead||by(i,w);for(let n of a){if(n.rotation.order=`YXZ`,n.rotation.y=n.position.z<0?-d(t,fn[t.kit],n.position.x):0,t.dead){let e=n.userData.bend||0;n.rotation.y+=e*.61,n.rotation.z=e}let r=n.userData.radius??=n.position.y,i=fn[t.kit].travel,a=t.s-n.position.z,o=t.flight?0:b&&c.id!==3?.021:.0035,s=t.flight?Math.min(1,Math.max(0,t.air)*1.38)*.108*i:0,l=o*dw(1,t.v/17)*(.5-.5*cw(.72*a+.48*(t.x+n.position.x)))*dw(1.2,i);n.position.y=r-s-l+(C?n.userData.ground-w:0);let u=t.v*(1-g.k*n.position.x),f=n.position.z>0?t.scrub*.13+t.thrust*.024:0;n.userData.rollRate=u*(1+f)/r,n.rotation.x=(n.rotation.x-e*n.userData.rollRate)%(Math.PI*2);let p=n.getObjectByName(`caliper`);p&&(p.rotation.x=-n.rotation.x,p.position.set(p.position.x,.196*Math.sin(n.rotation.x),.196*Math.cos(n.rotation.x)))}i.visible&&i.userData.updateRims?.(),i.userData.updateSprings?.(t.dead),t.dead&&Math.random()<e*30&&this.spark(u.localToWorld(i.userData.wreckOrigin.clone()),new ow(0,3,0),`smoke`,1.5,3.4),i.position.distanceToSquared(f)<6400&&this.wake.tyres(t,e,i)}this.lastLook=n,this.traffic.draw(e,n),this.wake.traffic(this.traffic.fleet,this.models[0],e),this.items.update(e),this.land.line(o,this.models,this.traffic.fleet),this.skyway.update(o.t),this.stream.update(l,u,e,!!(n||l.dead||l.finish||this.reducedMotion)),this.spectacle.update(o,this.models,this.sunVector,e,this.reducedMotion),c.id===4&&(this.darkness+=(ye(c.groundAt(l.s))-this.darkness)*(1-Math.exp(-e*11)),this.sun.intensity=G.lerp(k?3.22:3.7,.09,this.darkness),this.scene.environmentIntensity=G.lerp(k?.67:.86,.2,this.darkness),this.scene.fog.color.set(8887955).multiplyScalar(1-.92*this.darkness));let m=!n&&!l.finish&&!l.dead&&!this.reducedMotion&&t,h=o.t<-.5&&!n&&!this.reducedMotion,g=z(l.v/84),_=t?this.shake+g*(u.dirt?.032:.006):0,v=l.launcher>0,y=z((l.v-this.lastV)/fw(.008,e)/20,-1,+!v);this.lastV=l.v;let x=14/Math.sqrt(l.mass),S=Math.exp(-e*x),C=this.pull-y,w=this.pullRate+x*C;this.pull=y+(C+e*w)*S,this.pullRate=(this.pullRate-x*e*w)*S;let T=v?4.5-3.45*G.smoothstep(l.launcher,0,.36):4.5;this.rush+=(g*g-this.rush)*z(e*T),this.ignition*=Math.exp(-e*5.3);let E=t&&!n&&l.turbo?this.ignition*l.thrust:0,D=Math.exp(-e*34),O=this.kickRate+34*this.kickback;this.kickback=(this.kickback+e*O)*D,this.kickRate=(this.kickRate-34*e*O)*D,this.lean+=(l.tail-this.lean)*dw(1,e*5),this.camX+=(l.x-this.camX)*-Math.expm1(-e*9);let A=l.dead||l.finish||n?0:z(l.yaw*2.45+l.steer*.37*z(l.v/15),-1,1);this.corner+=(A-this.corner)*-Math.expm1(-e*10);let j=n?0:this.corner*dw(1,p.aspect*1.2),M=n?-1:1;this.follow=6.72+.29*uw(j)+uw(this.lean)*.91+(t?this.kickback:0)+(l.dead?2.5:0)+fw(0,l.height-1.6)*.93-.62*this.rush+.56*this.pull+l.thrust*.25+E*.94+z(1.32-p.aspect)*4;let N=2.74+.37*uw(j)+fw(0,l.height-1.48)*1.37-.42*this.rush-.21*this.pull+.26*g+(l.dead?1.35:0),P=c.point(l.s-this.follow*M,z(l.x+z((this.camX-l.x)*.22,-.32,.32)+j*.42+this.lean*1.05,-7.68,7.68),N),F=!n&&!l.flight&&!l.inLoop?z(l.steer*u.k*84)*g:0,I=c.point(l.s+M*(11+5*g+3.7*F),l.x*.965+l.side*.044-j*.33,.52-.16*g),L=fw(c.stunt?.span?z(Math.min((ge(l.s,c.length)-c.stunt.start+21)/23,(c.stunt.start+c.stunt.span+21-ge(l.s,c.length))/23)):0,_w(c,u));if(L){let e=f.clone().addScaledVector(u.f,M*9).addScaledVector(u.u,.84);I.lerp(e,L)}if(l.flight?.guided)P.addScaledVector(u.u,l.air),I.addScaledVector(u.u,l.air);else if(l.flight){let e=z((l.s-l.flight.lip)/8),t=z(l.air/2.6);P.y+=(f.y+N+.7-P.y)*e*t,I.y+=(f.y-1.53-I.y)*e*t,l.flight.miss&&(P.y=Math.max(P.y,f.y+4),I.y=f.y)}let ee=m?u.sky?y2(c,l,u,f,P,I,p.aspect):c2(c,l,u,f,P,I,p.aspect):null,te=h?rb(c,l,o.t,p.aspect,P,I):null,ne=l.finish?this.runoutCamera(P,I,u):0;p.position.copy(P).addScaledVector(u.r,_*(.4*cw(o.t*68)+.24*cw(o.t*95))*l.hitSide).addScaledVector(u.u,_*(.34*cw(o.t*79)+.21*cw(o.t*121))+(t?this.bodies[l.id].lift*.27:0)),p.up.lerp(u.u,Math.max(L,z(e*7+.01))).normalize(),p.lookAt(I),this.recoilYaw*=Math.exp(-e*18),t&&(p.rotateX(.051*this.kickback+this.bodies[l.id].pitch*.136),p.rotateY(this.recoilYaw)),p.rotateZ((ee?.roll??0)-l.side*.0015-j*.018-this.lean*.064+(t?this.bodies[l.id].roll*.19+l.hitSide*l.damage*l.hitForce*.052:0));let re=48.5+(ee?.zoom??0)+19.5*this.rush+3.4*this.pull+l.thrust*10+E*8+fw(0,1-p.aspect)*18;p.fov+=(G.lerp(re,40+fw(0,1-p.aspect)*40,ne)-p.fov)*z(e*6),te&&(p.fov=G.lerp(re,te.fov,te.weight)),p.updateProjectionMatrix(),p.updateMatrixWorld(),this.land.sky.position.copy(p.position),this.clouds.userData.sort(p.position,e),this.scene.fog.density=this.haze*(1-.74*G.smoothstep(p.position.y,40,150)),l.lap===o.laps&&!this.land.final&&(this.land.final=!0,this.land.panels[1].map.dispose(),this.land.panels[1].map=this.land.panels[0].map),this.sun.target.position.copy(f).addScaledVector(u.f,12);let ie=64/this.sun.shadow.mapSize.x;for(let e of this.shadowAxes){let t=this.sun.target.position.dot(e);this.sun.target.position.addScaledVector(e,Math.round(t/ie)*ie-t)}this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunVector,85);for(let e of this.land.hills.children){let t=e.userData.lod;if(!t)continue;let n=(k?142:235)+(e.geometry===t.near?35:0);e.geometry=t.near.boundingBox.distanceToPoint(p.position)<n?t.near:t.far}let ae=c.groundAt(l.s),oe=c.ground.length;for(let e of this.land.chunks){let{group:t,first:i,span:a=0}=e,o;if(ae===null){let e=c.ground.at(i+42+a/2).p;o=Math.hypot(e.x-p.position.x,e.z-p.position.z),o=n?-o-42:o-42}else o=ge(i-ae+oe/2,oe)-oe/2;let s=this.profile?.reach??324,l=k||this.leanGraphics;if(t.visible=ae===null?uw(o+42)-a<(l?470:940):l?n?o>-s-53-a&&o<75:o>-111-a&&o<s:n?o>-520-a&&o<90:o>-156-a&&o<490,c.stunt?.span&&(c.ground.at(i).deck||c.ground.at(i+83).deck)&&uw(o)<510&&(t.visible=!0),t.visible){for(let e of t.children)if(e.name===`loose-gravel`||e.name===`fern`||e.name===`grass`){let t=(n?-1:1)*(o+(e.userData.center??42));e.visible=t>-52&&t<(this.leanGraphics?35:e.name===`fern`?69:92)}else if(e.name===`outcrop`||e.name.startsWith(`site-`)){let t=e.userData.lod,n=Math.abs(o+(e.userData.center??42));if(t){let i=e.name===`outcrop`||e.name===`site-headland0`,a=k?!this.leanGraphics&&!!t.near.attributes.rockReturn&&n<(e.name===`outcrop`?38:58)+(e.geometry===t.near?9:0):n<(r?i?c.id===2?226:158:99:82);if(a&&e.userData.rockBounds){let n=c.id===2?186:112,r=k?e.geometry===t.near?25:19:e.geometry===t.near?n+14:n;a=!1;for(let t of e.userData.rockBounds)if(t.distanceToPoint(this.cam.position)<r){a=!0;break}}b(e,a,r,n<(e.geometry===t.dense?70:62)&&!this.leanGraphics),e.visible=this.leanGraphics?n<s-22:i||n<(k?172:313)}else e.castShadow=n<137}else if(e.name===`strata`&&e.userData.lod){let{near:t,far:n}=e.userData.lod,r=e.geometry===t?102:86;e.geometry=t.boundingBox.distanceToPoint(p.position)<r?t:n}else if(e.name===`bank-cover`)e.visible=Math.abs(o+42)<(this.leanGraphics?108:198);else if(e.name===`evergreen`||e.name===`timber`){let t=o+e.userData.center,i=n?-t:t;e.visible=i>-84&&i<(k?this.leanGraphics?95:158:302);let a=e.userData.lod;if(a){let n=k?e.name===`evergreen`&&!this.leanGraphics&&Math.abs(t)<50:Math.abs(t)<(r?78:64);e.name===`timber`||a.shadow?b(e,n,r):(e.geometry=n?a.near:a.far,e.castShadow=n)}}}}for(let t of this.bits){t.age+=e,t.v.y-=e*17,t.v.multiplyScalar(Math.exp(-.47*e)),t.part.position.addScaledVector(t.v,e);let n=c.at(t.s);t.s+=t.v.dot(n.f)*e;let r=t.part.position.clone().sub(c.point(t.s)).dot(n.u);r<.24&&t.v.dot(n.u)<0&&(t.v.addScaledVector(n.u,-t.v.dot(n.u)*1.38),t.part.position.addScaledVector(n.u,.24-r),t.spin.multiplyScalar(.73)),t.part.rotateX(t.spin.x*e),t.part.rotateY(t.spin.y*e),t.part.rotateZ(t.spin.z*e),t.age>3.1&&this.scene.remove(t.part)}if(this.bits=this.bits.filter(e=>e.age<=3.1),this.ordnance.render(e,this.models,p.position),this.wake.draw(e),this.carShadow){let e=!r&&!l.dead&&!l.ghost&&!u.cave;this.carShadow.update(this.gl,this.sunVector,e?z(this.sun.intensity/2.9)*z(u.u.dot(this.sunVector)*6):0,l)}let se=k?this.profile.probe:r?36:0,ce=i?this.faceBudget(se,e,performance.now()-a):se,le=e>0&&this.reflection.capture(o.pos(l,1.37),ce<0?se:ce,e,p,ce<0);this.models[0].userData.showWheelFaces?.(p,l.dead),le||this.land.cull(p,r,!1);let ue=this.scene.matrixWorldAutoUpdate;le&&(this.scene.matrixWorldAutoUpdate=!1);try{this.post(this.scene,p,(this.rush*1.48+l.thrust*.52+E*.91)*(1-ne*.84),l.damage*3.1*l.hitForce,this.gl.shadowMap.enabled,this.sunVector,c.id,t?this.shock:null,e,this.sun,o.t,this.skylight,this.reflection,this.leanGraphics,te,this.models[0],this.land.clock.rainfall,this.models,this.traffic.fleet,this.reducedMotion)}finally{this.scene.matrixWorldAutoUpdate=ue}this.shock&&(this.shock.age+=e),this.effects(e,n)}screen(e){let t=e.clone().project(this.cam);return[(t.x+1)*.5,(1-t.y)*.5,t.z]}project(e){let t=e.clone().project(this.cam);return[(t.x+1)*.5*this.overlay.width,(1-t.y)*.5*this.overlay.height,t.z]}effects(e,t){this.effectsTime+=e;let n=this.ctx,r=this.overlay.width,i=this.overlay.height,a=this.race,o=a.player,s=i*.5/Math.tan(this.cam.fov*Math.PI/360);this.transparentCanvas?(n.globalCompositeOperation=`copy`,n.drawImage(this.gl.domElement,0,0),n.globalCompositeOperation=`source-over`):n.clearRect(0,0,r,i);let c=(e,t,r,i,a)=>{if(r<.5||a<.002)return;let o=this.glows.get(i);o||(o=gw(i),this.glows.set(i,o)),n.globalAlpha=a,n.drawImage(o,e-r,t-r,2*r,2*r),n.globalAlpha=1};if(this.muzzleLight){let t=this.muzzleLight;t.age+=e;let[r,s,l]=this.project(a.muzzle(o,t.side));if(l>0&&l<1){let e={laser:`#53cbff`,rail:`#bf63ff`,pulse:`#62ffd6`}[t.kind]||`#ff9627`,a=Math.exp(-t.age*26)*t.power;n.save(),n.globalCompositeOperation=`lighter`,c(r,s,i*.22,e,a*.33),n.translate(r,s),n.scale(1,.077),c(0,0,i*.31,e,a*.49),n.restore()}t.age>.18&&(this.muzzleLight=null)}for(let e of a.cars){let t=this.models[e.id];if(!t.visible||e.dead||t.userData.fade>.28)continue;let r=t.position.distanceTo(this.cam.position);if(r>95||e.id&&uw(a.gap(o,e))>95)continue;let l=s/r,[u,d,f]=this.project(a.pos(e,e.height+.44));if(!(f>1||f<0)){if(!o.finish&&!e.finish&&e.id&&r>10&&r<47&&a.t>-.85&&uw(e.x-o.x)<9){n.save();let r=z(l*.42,10*i/720,15*i/720);n.drawImage(this.labels[e.id][+!!e.ghost],u-6*r,d-1.375*r,12*r,2*r),n.fillStyle=`#11191ad1`,n.fillRect(u-1.48*r,d+4,2.96*r,3),n.fillStyle=`#ff471b`,n.fillRect(u-1.48*r,d+4,2.96*r*dw(1,(e.hp+(t.userData.lost||0))/e.maxHP),4),n.fillStyle=e.hp>e.maxHP*.28?`#ffad4a`:`#ff391f`,n.fillRect(u-1.48*r,d+4,2.96*r*e.hp/e.maxHP,3),n.restore()}if(e.damage>.085&&e.hitForce>.15&&t.userData.lost>0){let r=(e.damage-.085)/.195,[i,o]=this.project(t.userData.lastHit?t.userData.shell.localToWorld(t.userData.lastHit.clone()):a.pos(e,e.height*.55));n.save(),n.globalCompositeOperation=`lighter`,c(i,o,l*(.14+e.hitForce*.46),e.jam?`#6ec4ff`:`#ff7425`,r*.17),n.restore()}}}for(let t of this.fx){t.age+=e;let r=z(t.age/t.duration);t.pos.addScaledVector(t.v,e);let[i,a,o]=this.project(t.pos);if(o>1||o<0)continue;let l=s/fw(2,this.cam.position.distanceTo(t.pos));c(i,a,t.size*l*(r+.18),t.kind===`dust`?`#cc8c4e`:t.kind===`tire`||t.kind===`rocket`?`#ddd8cd`:`#2a2526`,(.49-.46*r)*(t.kind===`smoke`?1:t.kind===`tire`?.28:.54)),n.globalAlpha=1}if(this.fx=this.fx.filter(e=>e.age<e.duration),!this.reducedMotion&&!o.dead&&!o.finish&&(o.thrust>.04||o.v>56)){let e=o.thrust,a=.5+(t?0:this.corner*.046);n.save(),n.globalCompositeOperation=`lighter`,n.lineWidth=fw(1,i*.00125),n.strokeStyle=e>.1?`#85dfff`:`#fff3ce`;for(let t=0;t<40;t++){let s=t*2.39996,c=lw(s),l=cw(s),u=(t*.61803+this.effectsTime*(1.42+t%5*.13))%1,d=(.33+u*.22)/fw(uw(c),uw(l)),f=d+(.026+.092*e)*(.66+t%4*.15);n.globalAlpha=cw(u*Math.PI)*(.043*z((o.v-56)/22)+.17*e+.16*e*this.ignition),n.beginPath(),n.moveTo(r*(a+c*d),i*(.45+l*d)),n.lineTo(r*(a+c*f),i*(.45+l*f)),n.stroke()}n.restore()}}};k&&(document.documentElement.dataset.tablet=``);var bw=[null,ts,ns,rs,is,as],X=e=>document.querySelector(e),xw=X(`main`),Sw=X(`#hud`),Cw={flag:`M4 22V3m1 1c6-6 9 5 16-1v12c-7 6-10-5-16 1z M10 4v10m6-8v10M5 10c6-6 9 5 16-1`,wrench:`M21 5l-5 5-3-3 5-5a7 7 0 0 0-9 9L2 18l4 4 7-7a7 7 0 0 0 8-10Z`,keys:`M2 5h20v14H2z M6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15h8`,gear:`M10 2h4l1 3 3-1 3 4-2 2v4l2 2-3 4-3-1-1 3h-4l-1-3-3 1-3-4 2-2v-4L3 8l3-4 3 1z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0`,sound:`M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14`,mute:`M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6`,full:`M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6`,cup:`M6 3h12v5q0 8-6 8T6 8z M6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 16v5M8 21h8`,next:`M4 5l6 7-6 7m9-14 6 7-6 7`,pause:`M6 4h3v16H6zM15 4h3v16h-3z`,back:`M10 5l-7 7 7 7M4 12h17`,shield:`M12 2l9 4q0 12-9 16Q3 18 3 6z`,bolt:`M14 2L4 14h7l-1 8 10-12h-7z`,rocket:`M6 13Q11 2 22 2q0 11-11 16zM7 11l-5 1 3-5 7-2M13 17l-1 5 5-3 2-7M7 17l-4 4`,home:`M2 12l10-9 10 9M5 10v11h14V10`,retry:`M4 10a8 8 0 1 1 1 7M4 4v7h7`};function ww(e){return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="`+Cw[e]+`"/></svg>`}var Tw=function(){try{return bs(JSON.parse(localStorage.getItem(ys)))}catch{return bs()}}(),Z={music:82,sfx:82,mixVersion:1,mute:!1,shake:!0,quality:0,difficulty:0,automatic:!0,buttons:!0,assist:!0,steering:100,aimSpeed:100,kit:0,color:1,course:0,records:{},wins:0,cup:null},Ew,eT=``,tT=``,nT=!1,rT;Z.keys=_s();function iT(e){Ew=e,Object.assign(Z,e.state),Z.keys=_s(Z.keys),bo(e.handle,(e,t)=>{Ew.guest||(Ew.gold=e.gold,document.querySelectorAll(`[data-gold]`).forEach(t=>t.textContent=e.gold.toLocaleString(`ko-KR`)+` G`),t===rT&&X(`#prize`)&&(X(`#prize`).textContent=e.reward?`+`+e.reward+B(` G 지급 완료`):B(`정산 종료 · 잔액 `)+e.gold+` G`))}),nE.apply(),yE(`home`),SE()}var aT=e=>ms(Z.keys[e]),oT=new Ts,sT=new Cs,cT=oT.held,lT=null,uT=k||matchMedia(`(pointer:coarse)`).matches,dT=uT,fT=`home`;function pT(e){Ew&&xo(Z,e)}var mT,hT,gT;function _T(){Q===`play`&&($.switchWeapon($.player)?nE.event(`select`):$.player.special?.cool?$.message(B(`특수 무기 충전 중 · `)+Math.ceil($.player.special.cool)+B(`초`),1):$.player.pickupWeapon===null&&$.message(B(`주황색 무기 보급품을 획득하세요`),1.1))}var vT;function yT(e){let t=$.t;(!gT||gT.c!==e.c||t-gT.time>.62)&&(gT={sum:0,count:0,c:e.c}),gT.sum+=e.amount,gT.count++,gT.time=t;let n=X(`#damageReadout`),r=e.breach||!e.c.hp;n.style.color=r?`#ff6232`:`#fff3ca`,n.textContent=(e.breach?B(`관통  `):``)+`−`+gT.sum+(gT.count>1?`  ×`+gT.count:``),vT?(vT.currentTime=0,vT.play()):vT=n.animate([{opacity:1,transform:`translateY(0)`},{opacity:1,transform:`translateY(-.13rem)`,offset:.66},{opacity:0,transform:`translateY(-.8rem)`}],{duration:650});let i=X(`#sight`);i.classList.add(`confirmed`),clearTimeout(hT),hT=setTimeout(()=>i.classList.remove(`confirmed`),110)}function bT(e,t){let n=X(`#feedback`);n.textContent=e,n.style.color=t,n.style.opacity=1,clearTimeout(mT),mT=setTimeout(()=>n.style.opacity=0,710)}var Q=`loading`,xT=`home`,$,ST,CT=0,wT=0,TT=0,ET=!1,eE=N(),tE=l(),nE=new _y(Z),rE=(e,t,n,r=!1)=>`<button class="menu ${r?`hot`:``}" data-go="${e}">${ww(t)}<span>${n}</span>${r?ww(`next`):``}</button>`,iE=(e,t,n)=>`<button class="tool" data-go="${e}" aria-label="${n}" title="${n}">${ww(t)}</button>`,aE=()=>`<aside>${iE(`mute`,Z.mute?`mute`:`sound`,Z.mute?B(`소리 켜기`):B(`음소거`))}${iE(`full`,`full`,B(`전체 화면`))}</aside>`,oE=(e,t,n,r=!0)=>`<section><small>${e}</small><h2>${t}</h2>${n}${r?rE(`back`,`back`,B(`돌아가기`)):``}</section>`,sE=[],cE=e=>sE[e]??=new sn(e),lE={x:.5,y:.41},uE=!1,dE=!1,fE=[],pE,mE,hE;function gE(e,t=[]){let n=e.frames.filter((e,t)=>t%6==0),r=n.map(e=>e.p),i=Math.min(...r.map(e=>e.x)),a=Math.max(...r.map(e=>e.x)),o=Math.min(...r.map(e=>e.z)),s=Math.max(...r.map(e=>e.z)),c=172/Math.max(a-i,s-o),l=e=>[100+(e.x-(a+i)/2)*c,100+(e.z-(s+o)/2)*c];e.mapCoord=l;let u=r.map(e=>l(e).join(`,`)).join(` `),d=[[],[]];for(let e of n)e.sky&&(e.gap?d[1]:d[!!d[1].length*2]??=[]).push(e.p);let[f,p]=l(r[0]);return`<svg class="mini" viewBox="0 0 200 200"><polygon points="${u}" stroke="#060a0e" stroke-width="13"/><polygon points="${u}" stroke="#e4ded2" stroke-width="6"/>${d.map((e,t)=>`<polyline points="${e.map(e=>l(e).join(`,`)).join(` `)}" fill="none" stroke="${t===1?`#48c9ff`:`#ff6a14`}" stroke-width="6" ${t===1?`stroke-dasharray="3 5"`:``}/>`).join(``)}<rect x="${f-5}" y="${p-5}" width="10" height="10" fill="#fa600b" stroke="#111"/>${t.slice().reverse().map(t=>{let[n,r]=l(e.point(t.s));return`<circle id="dot`+t.id+`" cx="`+n+`" cy="`+r+`" r="`+(t.id?4:7)+`" fill="`+(t.id?`#fff`:`#ff5712`)+`" stroke="#121519"/>`}).join(``)}</svg>`}var _E=e=>Ew.guest?B(`게스트`):B(`골드 `)+x[e]+`%`;function vE(){return`<div class="difficulty" role="group" aria-label="${B(`CPU 난이도와 골드 지급률`)}">${_.map((e,t)=>`<button data-go="level${t}" aria-pressed="${Z.difficulty===t}">${e}${Ew.guest?``:`<b>${_E(t)}</b>`}</button>`).join(``)}</div>`}function yE(e){SD(Q===`staging`&&e===`play`),lT=null,(Q=e)===`play`&&(aD(uT),bE()),Sw.hidden=Q!==`play`;let t=[`login`,`home`,`play`,`garage`,`pause`,`result`,`ending`].includes(Q)||Q===`options`&&xT===`pause`;if(document.body.className=(t?`road `:``)+Q,xw.hidden=Q===`play`||Q===`ending`,xw.hidden)xw.innerHTML=``;else if(Q===`login`){ST.garage(Z.kit,Z.color),xw.innerHTML=`<div class="tongues" role="group" aria-label="한국어 / English">${[[`ko`,`한국어`],[`en`,`English`]].map(([e,t])=>`<button type="button" lang="${e}" data-tongue="${e}" aria-pressed="${ct===e}">${t}</button>`).join(``)}</div><section class="signin">
    <div class="entryStrip"><i></i> MOTORSPORT　 /　 COMBAT SERIES</div><h1>WRECK<span>FANG</span></h1>
    <form><label for="handle">${B(`드라이버 ID`)} <span>DRIVER　/　01</span></label><div class="idField"><b>27</b>
    <input id="handle" name="handle" autocomplete="username" placeholder="${B(`아이디 입력 · 4자 이상`)}" maxlength="24" spellcheck="false" autocapitalize="off"><i></i></div>
    <div class="idField"><b>✳</b><input type="password" aria-label="${B(`비밀번호`)}" id="password" name="password" placeholder="${B(`비밀번호 · 4자 이상`)}" maxlength="128" autocomplete="current-password"><i></i></div>
    <div class="idField" hidden><b>✓</b><input type="password" aria-label="${B(`비밀번호 확인`)}" id="confirmPassword" placeholder="${B(`비밀번호 확인`)}" maxlength="128" autocomplete="new-password"><i></i></div>
    <p role="status"></p>
    <button type="submit" class="menu hot"></button>
    <button type="button" id="authMode"></button>
    <button class="menu" type="button" id="guest">${ww(`flag`)}${B(`게스트로 시작`)}</button>
    <p>${B(`완주 기록과 ID는 공개됩니다. 골드 획득과 상점 이용은 회원 전용입니다.`)}</p></form><a class="makingLink" href="/making-of/" target="_blank" rel="noopener">${B(`게임 소개 · 제작 노트 ↗`)}</a></section>`,X(`#handle`).value=tT;let e=!1,t=nT;function n(){X(`#confirmPassword`).parentElement.hidden=!(e||t),X(`#password`).autocomplete=e||t?`new-password`:`current-password`,X(`#handle`).readOnly=t,X(`.signin .hot`).innerHTML=B(t?`비밀번호 등록`:e?`회원가입`:`로그인`)+ww(`next`),X(`#authMode`).textContent=B(e||t?`로그인으로 돌아가기`:`새 ID로 회원가입`),X(`.signin [role=status]`).textContent=t?B(`기존 ID입니다. 새 비밀번호를 두 번 입력하세요.`):e?B(`ID는 문자·숫자·_·- 4~24자입니다.`):eT||B(`기존 회원은 첫 로그인에서 비밀번호를 등록하세요.`)}n(),X(`#authMode`).onclick=()=>{e=!t&&!e,t=!1,X(`#confirmPassword`).value=X(`#password`).value=``,e&&(X(`#handle`).value=``),n(),X(`#handle`).focus()};let r=async r=>{let i=X(`.signin form`),a=X(`.signin [role=status]`),o=X(`#handle`).value.trim().normalize(`NFC`);if(!r&&(!/^[\p{L}\p{N}_-]{4,24}$/u.test(o)||/^guest[0-9]+$/i.test(o))){a.textContent=B(`문자·숫자·_·- 4~24자 · Guest 번호는 전용 ID입니다.`);return}let s=X(`#password`).value;if(!r&&[...s.trim()].length<4)a.textContent=B(`비밀번호를 4자 이상 입력하세요.`);else if(!r&&(t||e)&&s!==X(`#confirmPassword`).value)a.textContent=B(`비밀번호가 일치하지 않습니다.`);else if(!i.inert){i.inert=!0,a.textContent=B(`드라이버 확인 중…`),nE.unlock();try{iT(await so(o,r,r?{}:{password:s,register:e,setup:t}))}catch(e){if(i.inert=!1,e.status===428){t=!0,n(),X(`#confirmPassword`).focus();return}a.textContent={401:B(`ID 또는 비밀번호를 확인하세요.`),403:B(`이전에 로그인했던 기기에서 비밀번호를 설정하세요.`),409:B(`이미 사용 중인 ID입니다.`),429:B(`잠시 후 다시 시도해 주세요.`)}[e.status]||B(`로그인 실패 · 서버 연결을 확인해 주세요.`)}}};X(`form`).onsubmit=e=>{e.preventDefault(),r(!1)},X(`#guest`).onclick=()=>r(!0)}else if(Q===`records`)xw.innerHTML=oE(`TIMING　/　03`,B(`기록`),`
      <div class="recordCourses" role="group" aria-label="${B(`서킷별 기록`)}"><button data-course="-1">${B(`전체`)}</button>${it.map(([e],t)=>`<button data-course="${t}">${gE(cE(t))}<span>${e}</span></button>`).join(``)}</div>
      <div class="listTools">
        <div class="tabs"><button data-list="all">${B(`전체 기록`)}</button><button data-list="mine">${B(`내 이력`)}</button></div>
        <div class="recordBest"></div>
        <select name="order" aria-label="${B(`정렬`)}"><option value="fast">${B(`빠른 기록순`)}</option><option value="latest">${B(`최신순`)}</option></select>
      </div>
      <div class="rankNote">${B(`코스별 개인 최고 기록에 순위를 표시합니다.`)}</div>
      <div class="timing timingHead"><span>${B(`순위`)}</span><span>${B(`드라이버`)}</span><span>${B(`차종`)}</span><span>${B(`서킷`)}</span><span>${B(`완주 일시`)}</span><span>${B(`완주 기록`)}</span><span>${B(`베스트 랩`)}</span></div>
      <div class="timings" aria-live="polite"></div>
      <div class="pager"><button data-list="prev">${B(`‹ 이전`)}</button><span class="pageNumber">1</span><button data-list="next">${B(`다음 ›`)}</button></div>
    `),To(X(`.records section`),Ew.handle,ww,Z.course,Z.records);else if(Q===`home`)ST.garage(Z.kit,Z.color,Ew.equipped),ST.warmCircuit(),xw.innerHTML=`${aE()}${Ew.guest?``:`<strong id="gold" data-gold>${Ew.gold.toLocaleString(`ko-KR`)} G</strong>`}<button data-go="logout" id="driverName"><strong></strong>　${B(`로그아웃`)}</button>
 <div id="mark"><h1>WRECK<span>FANG<i></i></span></h1></div>
 <nav>${[[`select`,B(`레이스 시작`)],[`cup`,Z.cup?B(`챔피언십 계속`):B(`챔피언십`)],Ew.guest?[`swapCar`,B(`차량 변경`)]:[`garage`,B(`상점`)],[`records`,B(`기록`)],[`guide`,B(`조작법`)],[`options`,B(`설정`)]].map(([e,t],n)=>`<button data-go="`+e+`"><i>0`+(1+n)+`</i><span>`+t+`</span>`+ww(`next`)+`</button>`).join(``)}</nav>
 <div class="pitplate"><b>${me(Ew.equipped)}</b><div>${nt[Z.kit][0]}<small>${B(`통산 우승`)}　${Z.wins}</small></div></div>`,X(`#driverName strong`).textContent=Ew.handle;else if(Q===`garage`)S0(xw,ST,Ew,Z,pT,nE),SE();else if(Q===`cup`){let e=Z.cup?.round||0;xw.innerHTML=oE(`CHAMPIONSHIP　/　ROUND 0`+(e+1),B(`챔피언십`),vE()+rE(`cupStart`,`flag`,it[e][0]+B(` 출발`),!0))}else if(Q===`select`)xw.innerHTML=oE(`QUICK RACE　/　8 DRIVERS`,B(`서킷 선택`),vE()+`<div class="routes">`+it.map(([e,t],n)=>{let r=cE(n),i=Z.records[n],a=n===2?os:n<3?P([`vista`,`refinery`,`storm`][n]+`.webp`):n===4?es:Eo,o=[B(`비포장`),B(`비포장`),B(`비포장`),B(`빙판`),B(`숲길`),B(`모래`)][n];return`<button data-go="track${n}" class="circuit" style="--image:url(${a});--strip:${[72,72,72,0,50,100][n]}%;--tint:${[`#ff7434`,`#ffc04b`,`#e9aaba`,`#7ae4ff`,`#a6eb80`,`#5ceade`][n]}"><span><small>0${n+1}　 /　 ${ct===`en`&&r.stunt?B(r.stunt.name):t+(r.stunt?`　·　`+B(r.stunt.name):``)}</small><strong>${e}</strong>${(r.length/1e3).toFixed(2)} km · 3 LAPS · ${o} ${Math.round(r.frames.filter(e=>e.dirt).length/r.length*100)}%<br>${B(`베스트 랩`)}　${ot(i?.lap)}</span>${gE(r)}</button>`}).join(``)+`</div>`);else if(Q===`guide`){let e=dT?`<div class="rows">
      <label>${B(`좌우 조향`)}<button data-go="buttons">${Z.buttons?B(`좌우 버튼`):B(`슬라이드`)}</button></label>
      <label>${B(`코너 보조`)}<button data-go="assist" aria-pressed="${Z.assist}">${Z.assist?B(`켜짐`):B(`꺼짐`)}</button></label>
      <label>${B(`터치 자동 가속`)}<button data-go="automatic" aria-pressed="${Z.automatic}">${Z.automatic?B(`켜짐`):B(`꺼짐`)}</button></label>
      <label>${B(`조향 패드 위치`)}<button data-go="right">${Tw.right?B(`오른쪽`):B(`왼쪽`)}</button></label>
      <label>${B(`자동 조준`)}<button data-go="autoAim" aria-pressed="${Tw.autoAim}">${Tw.autoAim?B(`켜짐`):B(`꺼짐`)}</button></label>
      <label>${B(`조준하며 발사`)}<button data-go="dragFire" aria-pressed="${Tw.dragFire}">${Tw.dragFire?B(`켜짐`):B(`꺼짐`)}</button></label>
      <label>${B(`버튼 크기`)}<input type="range" data-layout="size" min="85" max="125" step="5" value="${Tw.size}"><output>${Tw.size}%</output></label>
      <label>${B(`버튼 높이`)}<input type="range" data-layout="lift" min="0" max="100" step="5" value="${Tw.lift}"><output>${Tw.lift}%</output></label>
      <label>${B(`이 기기에서만 저장`)}<button data-go="resetLayout">${B(`배치 초기화`)}</button></label>
      <label>${B(`조향 감도`)}<input type="range" data-volume="steering" min="65" max="145" step="5" value="${Z.steering}"><output>${Z.steering}</output></label>
      <label>${B(`조준 감도`)}<input type="range" data-volume="aimSpeed" min="40" max="160" step="5" value="${Z.aimSpeed}"><output>${Z.aimSpeed}</output></label>
      </div><p>${Z.buttons?B(`방향 버튼을 짧게 누르면 조금, 길게 누르면 크게 돕니다. 손을 떼지 않고 반대쪽으로 밀어도 됩니다.`):B(`조향 패드 중앙에서 멀어질수록 크게 돕니다.`)} ${B(`조향 중 위로 밀면 드리프트하고 내리면 풀립니다.`)}</p>
      <p>${B(`코너 보조는 손을 뗄 때 쏠림을 줄이고 자동 가속 중 급커브 앞에서 감속합니다. 드리프트 중에는 꺼집니다.`)}</p>
      <p>${B(`자동 조준은 앞쪽에서 가장 가까운 차를 따라갑니다. 조준 패드를 밀면 직접 조준하고, 손을 떼면 다시 따라갑니다.`)}</p>
      <p>${B(`조준하며 발사를 켜면 조준 패드를 밀면서 주무기를 쏩니다. 손을 떼면 사격이 멈추고 조준점은 유지됩니다. 두 번 탭하면 중앙으로 돌아옵니다.`)}</p>
      <p>${B(`발사를 누른 채 밀어도 조준할 수 있습니다. 제동과 가속, 니트로 사이를 손을 떼지 않고 이동할 수 있습니다.`)}</p>`:`<div class="bindGrid">${Object.entries(us).map(([e,[t]])=>`<button data-bind="${e}" class="${lT===e?`listening`:``}">${t}<kbd>${lT===e?B(`입력…`):aT(e)}</kbd></button>`).join(``)}</div>
      <div class="bindingHelp"><span role="status">${B(lT?`원하는 키를 누르세요 · ESC 취소`:`키를 눌러 변경 · 중복 시 서로 교환`)}</span><button data-go="resetKeys">${B(`기본값 복원`)}</button></div>
      <p>${B(`방향키로도 운전할 수 있습니다. 마우스로 조준하고 왼쪽 버튼으로 발사합니다. 우클릭은 로켓, 휠은 무기 전환, 휠 클릭은 조준 초기화입니다. ESC로 일시정지합니다.`)}</p>`;xw.innerHTML=oE(`RACE SCHOOL`,B(`조작법`),`<div class="guideBody"><div class="tabs"><button data-go="pcGuide" aria-pressed="${!dT}">${B(`PC 키 설정`)}</button><button data-go="touchGuide" aria-pressed="${dT}">${B(`터치 설정`)}</button></div>
      ${e}<p>${B(`신호가 켜지기 직전 0.5초 안에 가속이나 니트로를 새로 누르면 퍼펙트 스타트로 튀어 나갑니다. 일반 차량을 닿을 듯 비켜 가면 니트로를 받고, 마주 오는 차는 두 배입니다. 묘기로 FANG 게이지를 채우면 6초 동안 니트로가 무제한이고 공격력이 25% 오릅니다. 경기마다 주어지는 미션 3개를 달성하면 니트로가 가득 찹니다.`)}</p><p>${B(`로켓은 최대 3발까지 장전됩니다. 누를 때마다 한 발씩 발사하고, 5.5초마다 한 발씩 자동 충전됩니다.`)}</p><p>${B(`노면 화살표가 주황색이면 감속을 준비하고 빨간색에서 제동하세요. 8초 안에 클린 코너나 추월을 이어 가면 두 번째부터 니트로가 8씩 추가됩니다. 충돌하거나 코스를 벗어나면 연속 기록이 끊깁니다.`)}</p><p>${B(`앞차 뒤에서 ‘추월 준비’가 뜨면 2.5초 안에 부딪히지 않고 앞질러 보세요. 니트로가 25 충전되고 3초 동안 니트로 가속이 강해집니다.`)}</p><p>${B(`주황색 보급품으로 다른 차의 무기를 얻으세요.`)} ${dT?B(`무기 이름을 눌러`):ct===`en`?`Press `+aT(`weapon`):aT(`weapon`)+` 키로`} ${B(`고유 무기, 상점에서 장착한 특수 무기, 보급 무기 순으로 전환합니다. 특수 무기는 발사 종료 후 30초 동안 충전됩니다. 파괴되면 보급 무기를 잃습니다.`)}</p><p>${B(`레드록 패스와 아주르 코스트에서 경사로를 밟아 점프하세요. 교량은 시속 140km 이상을 권장합니다. 착지하면 니트로 15를 받습니다. 아이언 밸리의 360° 루프에서는 가속을 유지하세요.`)}</p></div>`)}else if(Q===`options`)xw.innerHTML=oE(`SETTINGS`,B(`설정`),`<div class="rows">
 ${[[`music`,B(`음악`)],[`sfx`,B(`효과음`)]].map(([e,t])=>`<label>${t}<input type="range" data-volume="${e}" value="${Z[e]}"><output>${Z[e]}</output></label>`).join(``)}
 <label>${B(`소리`)}<button data-go="mute">${Z.mute?B(`꺼짐`):B(`켜짐`)}</button></label>
 <label>${B(`화면 흔들림`)}<button data-go="shake">${Z.shake?B(`켜짐`):B(`꺼짐`)}</button></label>
 <label>${B(`그래픽 품질`)}<button data-go="quality">‹　${[B(`자동`),ct===`en`?`Low`:B(`성능`),B(`균형`),B(`고화질`)][Z.quality]}　›</button></label>
 <label>${B(`언어`)}<select id="language">${[[`auto`,B(`자동`)+(on===`auto`?` · `+ct.toUpperCase():``)],[`ko`,`한국어`],[`en`,`English`]].map(([e,t])=>`<option value="${e}" ${on===e?`selected`:``}>${t}</option>`).join(``)}</select></label></div>`+rE(`guide`,`keys`,B(`조작 설정`))+B(`<a class="makingLink" href="/making-of/" target="_blank" rel="noopener">게임 소개 · 제작 노트 ↗</a>`));else if(Q===`pause`)xw.innerHTML=oE(`PAUSED`,B(`일시정지`),rE(`resume`,`next`,B(`계속하기`),!0)+rE(`start`,`retry`,B(`다시 시작`))+rE(`guide`,`keys`,B(`조작 설정`))+rE(`options`,`gear`,B(`설정`))+rE(`home`,`home`,B(`메인 메뉴`)),!1);else if(Q===`result`){let e=ET?mE===it.length-1?B(hE?`챔피언 등극`:`최종 순위`):B(`라운드 결과`):B(pE===1?`우승`:`레이스 완주`);xw.innerHTML=oE(ET?`CHAMPIONSHIP　 /　 ROUND 0`+(mE+1):`FINISH　 /　 `+it[mE][1],e,`<p>${_[$.difficulty]} · ${_E($.difficulty)}　${B(`/　클린 코너`)} ${$.player.clean}　${B(`·　추월`)} ${$.player.passes}　${B(`·　격파`)} ${$.player.destroyed}　${B(`·　아찔한 통과`)} ${$.flair.near}　${B(`·　미션`)} ${$.flair.goals.filter(e=>e.done).length}/3${$.bestChain>1?`　·　BEST ×`+$.bestChain:``}<br>${St(pE)}　·　${Ew.guest?B(`골드 보상은 회원 전용입니다`):`<b id="prize">+${pe(pE,$.difficulty)} ${B(`G 정산 중`)}</b>`}　·　${ot($.player.finish)}　·　BEST LAP　${ot(Math.min(...$.player.splits))} ${uE||dE?` ★`:``}</p>
 <div class="standings">${fE.map((e,t)=>`<div class="`+(e.id?``:`mine`)+`"><strong>`+(t+1)+`</strong><span>`+e.name+`</span>`+ot(e.finish)+(ET?`　 `+e.points+` PTS`:``)+`</div>`).join(``)}</div>`+(ET&&mE<it.length-1?rE(`cup`,`flag`,B(`다음 경기`),!0):rE(`start`,`retry`,B(`다시 달리기`),!0))+rE(`home`,`home`,B(`메인 메뉴`)),!1)}}function bE(){CT=wT=TT=0,eE.reset(),tE.reset(),hO=performance.now()+1200}function xE(){ST.resize([tE.pixels,884736,1536e3,8294400][Z.quality],eE.level,Z.quality)}function SE(){Q!==`loading`&&(Q===`garage`&&(ST.shopEdge=X(`.shop`).getBoundingClientRect().right/innerWidth),Q===`play`&&bE(),ST&&xE(),ST?.race&&document.body.classList.contains(`road`)&&!ST.inGarage&&ST.draw(0,!1))}function CE(e,t){if(e===`count`){nE.ping(t?440:990,.4,0,t?.14:.54);return}if(e===`near`||e===`goal`||e===`fang`){nE.event(e===`near`?`overtake`:`clean`,{...t,side:t.side??0}),e===`goal`&&t.all&&bT(B(`모든 미션 완료`),`#ffd23e`);return}if(e===`overtake`){nE.event(e,t);return}if(e===`lap`){nE.event(`repair`);return}if([`land`,`loop`,`inverted`,`loopExit`,`recover`,`launch`,`booster`,`trick`,`act`].includes(e)){e===`land`&&(!t.c.id||Math.abs($.gap($.player,t.c))<55)&&ST.touchdown(t),e!==`act`&&Math.abs($.gap($.player,t.c))<90&&ST.stunt(e,t),t.c.id||(e===`recover`?nE.event(`repair`):e!==`act`&&nE.stunt(e,t));return}if(e===`finish`){t.c.id||(nE.event(`pit`),ST.spectacle.finish(t.c));return}if(e===`hit`&&t.kind===`burn`)return;ST.event(e,t);let n=t.c||t.owner;if(!(n&&Math.abs($.gap($.player,n))>75)){if((e===`activate`||e===`pickup`||e===`clean`||e===`jam`||e===`block`||e===`shift`)&&(n.id&&t.source!==$.player||nE.event(e,t),e===`block`&&n.id&&t.source===$.player&&bT(`BLOCK  `+t.amount,`#69dbff`)),e===`hit`&&t.source===$.player&&n.id&&(t.impact?yT(t):bT(`RAM  `+t.amount+`   `+n.name,`#fff4cb`)),e===`shed`&&!t.wheel&&(!n.id||Math.abs($.gap($.player,n))<21)&&nE.event(`shed`,t),e===`shed`&&t.source===$.player&&n.hp&&bT(n.name+B(`  /  외장 파손`),`#ff9a43`),e===`shot`){if(t.owner.id&&ev(nE,t,Math.abs($.gap($.player,t.owner)),z((t.owner.x-$.player.x)*.125,-.84,.84)))return;if(t.special){if(t.owner.id){if(!t.socket&&t.owner.special.shots===1){let e=Math.abs($.gap($.player,t.owner)),n=nE.play(t.special,.33/(1+e*.04),.93,!1,0,nE.fx,z((t.owner.x-$.player.x)*.11,-.8,.8));n&&n.src.stop(nE.ac.currentTime+1.25)}}else t.special===`swarm`&&!t.socket&&nE.event(`swarm`,t);return}t.owner.id?nE.play({laser:nE.buffers?.phantom?`phantom`:`laser`,rail:`railLaunch`,pulse:`pulseLaunch`,rocket:`slug`,scatter:`report`,flame:`torchRoar`,twin:`bolt`,shell:nE.buffers?.siege?`siege`:`cannon`}[t.kind]||`punch`,(t.kind===`flame`?.021:.19)/(1+Math.abs($.gap($.player,n))*.052),.85+Math.random()*.36,!1,0,nE.fx,z((n.x-$.player.x)*.125,-.84,.84)):nE.event(t.kind,t)}e===`boost`&&!n.id&&nE.event(`boost`),e===`hit`&&(n.id?t.source===$.player&&t.impact&&(!$.nextHitSound||$.t>=$.nextHitSound)&&($.nextHitSound=$.t+.055,nE.event(`strike`,{...t,distance:t.impact.distanceTo($.pos($.player)),lateral:n.x-$.player.x})):nE.event(t.impact?`strike`:t.amount<9?`metal`:`damage`,t)),e===`wreck`&&(nE.event(`blast`,{dist:$.pos($.player).distanceTo($.pos(n)),lateral:n.x-$.player.x,kind:t.kind,tanker:n.spec?.style===`tank`}),t.source===$.player&&bT(n.name+(t.rewarded?`    `+B(`격파 부스트`):`    WRECKED`),t.rewarded?`#a9ff56`:`#ff7929`)),e===`impact`&&(t.rocket||t.kind===`shell`)&&t.p.distanceTo($.pos($.player))<95&&nE.event(`detonate`,{kind:t.kind,special:t.special,pulseIndex:t.pulseIndex,dist:t.p.distanceTo($.pos($.player)),lateral:t.p.clone().sub($.pos($.player)).dot($.track.at($.player.s).r)}),e===`respawn`&&!n.id&&nE.event(`repair`)}}function wE(e,t){if(Q=`staging`,SD(),document.body.className=`staging`,Sw.hidden=!0,xw.hidden=!1,xw.innerHTML=`<section class="gridLoad"><small>0${e+1}　/　${it[e][1]}</small><strong>${it[e][0]}</strong><i class="loadBar" role="progressbar" aria-label="${B(`불러오는 중`)}"><b></b></i><span>${_[Z.difficulty]}　·　${_E(Z.difficulty)}　${B(`/　출발 준비 중`)}</span></section>`,bw[e]){let t=new Image;t.className=`courseArtwork`,t.alt=``,t.decoding=`async`,t.fetchPriority=`high`,t.onload=()=>t.classList.add(`readyArt`),t.onerror=()=>t.remove(),xw.prepend(t),t.src=bw[e]}requestAnimationFrame(()=>requestAnimationFrame(()=>TE(e,t).catch(EE)))}async function TE(e,t){r();let n=ro(X(`.gridLoad .loadBar`)),i=dn(e),a=ST.loadCircuit(),[o]=await io(n,.04,.6,[mt(e,ST.gl,a),a]);if(Q===`staging`){ET=t,TT=CT=wT=0,mE=e,Z.course=e,pT(),rT=Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),n(.6,.97,5);try{if(!await So())throw Error(`sync`);await lo(Ew.handle,rT,e,Z.kit,Z.difficulty)}catch{xw.innerHTML=`<section class="gridLoad"><span>${B(`출발 등록 실패 · 연결을 확인해 주세요.`)}</span><button class="menu hot" data-go="start">${B(`다시 시도`)}</button><button class="menu" data-go="home">${B(`메인 메뉴`)}</button></section>`;return}$=new we(cE(e),Z.kit,CE,Math.random,3,Ew.equipped,Z.difficulty),mn($.flair,Math.floor(Math.random()*512)),gT=null,vT?.cancel(),X(`#feedback`).textContent=``,lE.x=.5,lE.y=.41,xE(),await ST.start($,Z.color,i,o?.uploads),wD&&(wD.textContent=``),yE(`play`),mO()}}function EE(e){console.warn(`Grid setup failed`,e),document.body.className=Q=`staging`,xw.hidden=!1,Sw.hidden=!0,xw.innerHTML=`<section class="gridLoad"><span>`+(ct===`en`?`Unable to load circuit.`:`코스를 불러오지 못했습니다.`)+`</span>`+rE(`select`,`retry`,B(`서킷 선택`),!0)+rE(`home`,`home`,B(`메인 메뉴`))+`</section>`}function eD(){if(!$.settle())return;fE=$.order,(pE=fE.indexOf($.player)+1)===1&&Z.wins++;let e=Z.records[mE]??={lap:1/0,race:1/0},t=Math.min(...$.player.splits);if(uE=$.player.finish<e.race,dE=t<e.lap,e.lap=Math.min(t,e.lap),e.race=Math.min($.player.finish,e.race),ET){let e=Z.cup.points;fE.forEach((t,n)=>t.points=e[t.id]+=[15,12,10,8,6,4,2,1][n]),Z.cup.round++,mE===it.length-1&&(fE.sort((e,t)=>t.points-e.points),hE=!fE[0].id,Z.cup=null)}pT({id:rT,course:mE,kit:Z.kit,color:Z.color,cup:ET,place:pE,clean:$.player.clean,wrecks:$.player.destroyed,laps:$.player.splits.map(e=>Math.round(e*1e3)),standings:$.order.map(e=>({kit:e.kit,ms:Math.round((e.finish??$.t)*1e3)}))}),yE(`result`)}async function tD(e){if(!(e===`garage`&&Ew?.guest)){if(e===`swapCar`&&Ew?.guest)Z.kit=+(Z.kit===0),pT(),yE(`home`);else if(nE.unlock(),e!==`mute`&&nE.event(`select`),e===`logout`){if(Ew.guest&&!confirm(B(`로그아웃하면 이 게스트로 다시 접속할 수 없습니다. 공개 기록은 남습니다. 로그아웃할까요?`))||!await So())return;try{await uo(),location.reload()}catch{alert(B(`로그아웃하지 못했습니다. 다시 시도해 주세요.`))}}else if(e===`guide`)fT=Q,dT=uT,yE(`guide`);else if(e===`back`&&Q===`guide`)yE(fT);else if(e===`pcGuide`||e===`touchGuide`)dT=e===`touchGuide`,yE(`guide`);else if([`right`,`dragFire`,`autoAim`,`resetLayout`].includes(e)){e===`resetLayout`?Object.assign(Tw,bs()):Tw[e]=!Tw[e],xs(Tw);let t=X(`.guideBody`).scrollTop;yE(Q),X(`.guideBody`).scrollTop=t}else if([`automatic`,`buttons`,`assist`].includes(e)){Z[e]=!Z[e],pT();let t=X(`.guideBody`).scrollTop;yE(Q),X(`.guideBody`).scrollTop=t}else if(e===`resetKeys`)Z.keys=fs(),pT(),yE(Q);else if(e===`start`)wE(mE,ET&&!!Z.cup);else if(e.startsWith(`track`))wE(Number(e[5]),!1);else if(e.startsWith(`level`)){Z.difficulty=Number(e[5]);for(let[e,t]of document.querySelectorAll(`.difficulty button`).entries())t.setAttribute(`aria-pressed`,e===Z.difficulty);pT()}else if(e===`cup`)xT=`home`,yE(`cup`);else if(e===`cupStart`)Z.cup??={round:0,points:Array(8).fill(0)},wE(Z.cup.round,!0);else if(e===`full`){let e=document.documentElement;document.fullscreenElement||document.webkitFullscreenElement?(document.exitFullscreen||document.webkitExitFullscreen)?.call(document):(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)?.catch(()=>{})}else e===`back`?yE(xT):e===`resume`?yE(`play`):[`mute`,`shake`,`quality`].includes(e)?(e===`quality`?(Z.quality=(Z.quality+1)%4,TT=CT=wT=0,SE()):Z[e]=!Z[e],nE.apply(),pT(),Q!==`play`&&yE(Q)):(xT=Q===`staging`?`home`:Q,yE(e))}}document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-bind]`);if(t){lT=lT===t.dataset.bind?null:t.dataset.bind;for(let e of document.querySelectorAll(`[data-bind]`))e.classList.toggle(`listening`,e.dataset.bind===lT),e.querySelector(`kbd`).textContent=e.dataset.bind===lT?B(`입력…`):aT(e.dataset.bind);X(`.bindingHelp span`).textContent=B(lT?`원하는 키를 누르세요 · ESC 취소`:`키를 눌러 변경 · 중복 시 서로 교환`);return}let n=e.target.closest(`[data-tongue]`)?.dataset.tongue;if(n&&Q===`login`){if(n===ct)return;let e=X(`#handle`).value;Ce(n),yE(`login`),X(`#handle`).value=e,X(`[data-tongue="${n}"]`).focus({preventScroll:!0});return}let r=e.target.closest(`[data-go]`)?.dataset.go;r&&tD(r)}),document.addEventListener(`change`,e=>{if(e.target.id!==`language`||Q!==`options`)return;let t=e.target.closest(`section`).scrollTop;Ce(e.target.value),xT===`pause`&&(ST.items?.refreshLabels(),$.toast=0,X(`#feedback`).textContent=``,mO()),yE(`options`),X(`#language`).closest(`section`).scrollTop=t,X(`#language`).focus({preventScroll:!0})}),document.addEventListener(`input`,e=>{let t=e.target.dataset.layout;if(t===`size`||t===`lift`){Tw[t]=e.target.valueAsNumber,e.target.nextElementSibling.value=Tw[t]+`%`,xs(Tw);return}let n=e.target.dataset.volume;if(!n)return;if(nE.unlock(),Z[n]=Number(e.target.value),e.target.nextElementSibling.value=Z[n],n===`steering`||n===`aimSpeed`)return pT();Z.mute=!1,nE.apply(),pT();let r=X(`[data-go=mute]`);r&&(r.textContent=B(`켜짐`))});var nD=X(`#pad [data-key=steer]`),rD=new Map,iD=-1/0;function aD(e){uT=e,sT.reset();let t=e&&Z.automatic;Sw.classList.toggle(`touch`,e),Sw.classList.toggle(`auto`,t),Sw.classList.toggle(`arrows`,Z.buttons),Sw.classList.toggle(`steerRight`,Tw.right),Sw.style.setProperty(`--pad-scale`,Tw.size/100),Sw.style.setProperty(`--pad-lift`,Tw.lift/100);let n=X(`#pad [data-key=aim]`);n.querySelector(`span`).textContent=Tw.dragFire?B(`밀어서 발사`):B(`밀어서 조준`),n.setAttribute(`aria-label`,Tw.dragFire?B(`밀어서 조준하며 발사, 두 번 탭하면 중앙으로`):B(`밀어서 조준, 두 번 탭하면 중앙으로`)),Sw.classList.remove(`slowing`),oT.automatic=t,oT.merge()}function oD(){lE.x=.5,lE.y=.41}var sD=null,cD=0,lD=0,uD=()=>uT&&Tw.autoAim&&!cT.look&&performance.now()>=lD;function dD(e){if(!uD()){sD=null;return}let t=$;((cD-=e)<=0||sD?.dead||sD?.finish)&&(cD=.12,sD=y0(t,sD,e=>{let[t,n,r]=ST.screen(e);return r<1&&t>.04&&t<.96&&n>.08&&n<.8}));let n=.5,r=.41;sD&&([n,r]=ST.screen(_0(t,sD,v0(t))));let i=1-Math.exp(-e*(sD?13:3));hD(lE.x+(n-lE.x)*i,lE.y+(r-lE.y)*i)}function fD(e=!1){let t=$;if(sD&&uD()){let n=_0(t,sD,v0(t,e),e||t.player.special?.selected?0:t.player.barrel),[r,i]=ST.screen(n);if(Math.hypot(r-lE.x,i-lE.y)<.09)return ST.direction(lE.x,lE.y,e,n)}return ST.direction(lE.x,lE.y,e)}function pD(){cT.look||$.fire($.player,fD())}function mD(e){e===`weapon`&&_T(),e===`item`&&$.tryItem($.player),e===`rocket`&&!cT.look&&$.fire($.player,fD(!0),!0),e===`center`&&oD(),e===`fire`&&pD()}addEventListener(`keydown`,e=>{if(Q!==`loading`&&Q!==`ending`){if(lT){if(e.repeat)return;if(e.preventDefault(),e.code!==`Escape`){if(!vs(Z.keys,lT,e.code)){X(`.bindingHelp span`).textContent=B(`문자 키를 선택하세요 · M은 음소거 전용`);return}pT()}yE(`guide`)}else if(e.code===`Escape`&&!e.repeat){if(X(`.shop`)?.inert)return;Q===`play`?tD(`pause`):Q===`pause`?tD(`resume`):[`select`,`cup`,`garage`,`guide`,`options`,`records`].includes(Q)&&tD(`back`)}else if(!(e.ctrlKey||e.metaKey||e.altKey)){if(Q===`play`||Q===`staging`){let t=hs(Z.keys,e.code);if(t){e.preventDefault(),e.repeat||Q!==`play`&&t!==`gas`||([`gas`,`brake`,`left`,`right`].includes(t)&&uT&&!rD.size&&aD(!1),oT.press(e.code,{[t]:!0}),Q===`play`&&mD(t));return}}if(!(e.target.matches(`input,select`)||e.repeat)&&(Q===`home`&&e.code===`Enter`&&!e.target.matches(`button`)&&tD(`select`),e.code===`KeyM`&&[`home`,`play`,`pause`].includes(Q)&&tD(`mute`),Q!==`play`&&[`ArrowDown`,`ArrowUp`].includes(e.code))){let t=[...document.querySelectorAll(`main button:not(.tool)`)];t.length&&t[(t.indexOf(document.activeElement)+(e.code===`ArrowDown`?1:-1)+t.length)%t.length].focus()}}}}),addEventListener(`keyup`,e=>oT.release(e.code)),addEventListener(`wheel`,e=>{if(Q!==`play`||e.ctrlKey||!e.deltaY)return;e.preventDefault();let t=performance.now();t-iD>170&&_T(),iD=t},{passive:!1});function hD(e,t){lE.x=z(e,.01,.99),lE.y=z(t,.01,.99)}function gD(){let e=cT.steer||0;nD.style.setProperty(`--travel`,e*155+`%`),nD.classList.toggle(`left`,e<0),nD.classList.toggle(`right`,e>0),nD.classList.toggle(`pressed`,cT.steer!==void 0),X(`#slide`).classList.toggle(`pressed`,!!cT.drift)}function _D(e,t){oT.press(e.pointerId,Ss(e.clientX,e.clientY,t,Z)),Z.buttons&&e.type===`pointerdown`&&t.key===`steer`&&$.t>=0?sT.tapDirection(cT.steer):(t.drift||cT.steer!==sT.tap)&&sT.tapDirection(0),gD()}var vD=-1/0;function yD(){for(let e of bD){let t=e.dataset.key;e.classList.toggle(`pressed`,!!cT[t]&&(t!==`gas`||!oT.automatic))}}var bD=[...document.querySelectorAll(`#pad [data-key="gas"], #pad [data-key="boost"], #pad [data-key="brake"]`)];function xD(e){let t=rD.get(e.pointerId);t&&(rD.delete(e.pointerId),oT.release(e.pointerId),t.key===`aim`&&(t.button?.classList.remove(`shooting`),t.button?.style.removeProperty(`--dx`),t.button?.style.removeProperty(`--dy`),e.type===`pointerup`&&t.button&&!t.moved&&e.timeStamp-t.start<245?e.timeStamp-vD<305?(oD(),vD=-1/0):vD=e.timeStamp:vD=-1/0),t.button?.classList.toggle(`pressed`,Array.from(rD.values()).some(e=>e.button===t.button)),t.pedals&&yD(),t.box&&((e.type!==`pointerup`||cT.steer!==void 0)&&sT.tapDirection(0),gD()))}function SD(e=!1){vD=-1/0;for(let e of rD.keys())xD({pointerId:e});oT.reset(e),sT.reset(),ST&&(ST.drag=!1)}addEventListener(`pointerdown`,e=>{if(e.pointerType===`touch`&&!uT&&aD(!0),e.target.closest(`[data-go],input`)||(Q===`garage`&&!e.target.closest(`button,.shop`)&&(ST.drag=!0),Q!==`play`))return;let t=e.target.closest(`[data-key]`);if(!t&&e.target.closest(`#pad`)&&e.pointerType!==`mouse`){let n=9;for(let r of e.target.closest(`#pad`).querySelectorAll(`[data-key]`)){let i=r.getBoundingClientRect();if(!i.width)continue;let a=Math.hypot(Math.max(0,i.left-e.clientX,e.clientX-i.right),Math.max(0,i.top-e.clientY,e.clientY-i.bottom));a<n&&(n=a,t=r)}}if(!t&&e.pointerType===`mouse`)return;e.preventDefault();let n=t?.dataset.key||`aim`,r={button:t,key:n,x:e.clientX,y:e.clientY},i=t||Sw;try{i.setPointerCapture(e.pointerId)}catch{}rD.set(e.pointerId,r),bD.includes(t)&&(r.pedals=bD.map(e=>({key:e.dataset.key,box:e.getBoundingClientRect()})).filter(e=>e.box.width)),n===`steer`||n===`drift`?(r.box=nD.getBoundingClientRect(),_D(e,r)):(t?.classList.add(`pressed`),(n===`aim`||n===`fire`)&&(r.originX=r.x,r.originY=r.y,r.start=r.time=e.timeStamp,n===`aim`)||(oT.press(e.pointerId,{[n]:!0}),r.pedals&&yD(),mD(n)))}),addEventListener(`mousedown`,e=>{if(!(Q!==`play`||e.target.closest(`button`)||e.sourceCapabilities?.firesTouchEvents)){if(e.preventDefault(),e.button===1)return oD();hD(e.clientX/innerWidth,e.clientY/innerHeight),e.button===2&&mD(`rocket`),e.button===0&&(oT.press(`mouse`,{fire:!0}),pD())}}),addEventListener(`mouseup`,e=>{e.button===0&&oT.release(`mouse`)}),addEventListener(`pointermove`,e=>{if(Q===`garage`&&ST.drag&&(ST.orbit-=e.movementX*.009,ST.lift=z(ST.lift+e.movementY*.003,.04,.64)),Q!==`play`)return;let t=rD.get(e.pointerId);if(t?.box)return _D(e,t);if(t?.pedals){let n=function(e,t,n){return n.find(({box:n})=>e>=n.left+4&&e<=n.right-4&&t>=n.top-6&&t<=n.bottom+6)}(e.clientX,e.clientY,t.pedals);n&&n.key!==t.key&&(t.key=n.key,oT.press(e.pointerId,{[t.key]:!0}),yD())}else if(t?.key===`fire`||t?.key===`aim`){let n=e.clientX-t.originX,r=e.clientY-t.originY;if(!t.moved&&Math.hypot(n,r)<3)return;t.moved=!0,lD=performance.now()+900;let i=ws(e.clientX-t.x,e.clientY-t.y,e.timeStamp-t.time,innerWidth,innerHeight,Z.aimSpeed,t.key===`fire`);hD(z(lE.x+i.x,.045,.955),z(lE.y+i.y,.13,.76)),t.key===`aim`&&t.button&&(Tw.dragFire&&!t.shooting&&Math.hypot(n,r)>=11&&(t.shooting=!0,t.button.classList.add(`shooting`),oT.press(e.pointerId,{fire:!0}),pD()),t.button.style.setProperty(`--dx`,z(n,-32,32)+`px`),t.button.style.setProperty(`--dy`,z(r,-17,17)+`px`)),t.time=e.timeStamp,t.x=e.clientX,t.y=e.clientY}else!t&&e.pointerType===`mouse`&&!e.target.closest(`button`)&&hD(e.clientX/innerWidth,e.clientY/innerHeight)});for(let e of[`lostpointercapture`,`pointercancel`,`pointerup`])addEventListener(e,e=>{xD(e),e.type===`pointercancel`&&e.pointerType===`mouse`&&oT.release(`mouse`),ST&&(ST.drag=!1)});addEventListener(`contextmenu`,e=>{Q===`play`&&e.preventDefault()});function CD(){SD(),Q===`play`&&yE(`pause`),nE.update($,!1)}addEventListener(`blur`,CD),document.addEventListener(`visibilitychange`,()=>{document.hidden?(CD(),nE.ac?.suspend()):nE.ac?.resume()}),addEventListener(`resize`,SE),matchMedia(`(orientation: landscape)`).addEventListener(`change`,()=>{Q===`play`&&uT&&SD()}),X(`#pause`).innerHTML=ww(`pause`);var wD=k?document.createElement(`span`):null;wD&&(wD.id=`frameRate`,Sw.append(wD));var TD=X(`#speed`);TD.innerHTML=`<i class="gear"></i> <b>000</b> KM/H<div class="velocity"><i></i></div><div class="revs"><i></i></div><div class="rocket"></div>`;var ED=X(`#speed .gear`),eO=X(`#speed b`),tO=X(`#speed .velocity i`),nO=X(`#speed .revs i`);function rO(e,t){let n=e.v<.2?`N`:String(e.gear),r=String(Math.round(t)).padStart(3,`0`);eO.textContent!==r&&(eO.textContent=r),ED.textContent!==n&&(ED.textContent=n),tO.style.transform=`scaleX(`+z(t/450)+`)`,nO.style.transform=`scaleX(`+z(e.rev)+`)`,TD.classList.toggle(`redline`,e.rev>.925),TD.classList.toggle(`slowing`,e.braking)}var iO={element:X(`#route`)},aO=X(`#status`);aO.innerHTML=`<div>${ww(`shield`)} HP <b></b></div><div class="bar"><div></div></div><div>${ww(`bolt`)}<span></span><kbd></kbd></div><div class="bar"><div></div></div><div class="fangRow">${ww(`bolt`)}<span></span></div><div class="bar fangBar"><div></div></div>`;var oO=aO.querySelector(`b`),sO=aO.querySelector(`span`),cO=aO.querySelector(`kbd`),lO=aO.querySelector(`.fangRow span`),[uO,dO,fO]=aO.querySelectorAll(`.bar div`);function pO(e,t,n){let r=n.active?B(`팽 모드`)+` `+n.active.toFixed(1)+`s`:`FANG `+Math.floor(n.meter)+`%`;lO.textContent!==r&&(lO.textContent=r),fO.style.transform=`scaleX(`+z(n.meter/100)+`)`,Sw.classList.toggle(`fang`,n.active>0);let i=e.hp+` / `+e.maxHP,a=n.active?`NITRO ∞`:e.wreckBoost>0?B(`격파 부스트`)+` `+e.wreckBoost.toFixed(1)+`s`:e.surge>0?`SURGE `+e.surge.toFixed(1):t?.ready?B(`추월 `)+t.remaining.toFixed(1):e.turbo&&e.boost<1?B(`지속 분사`):`NITRO`,o=aT(`boost`);oO.textContent!==i&&(oO.textContent=i),sO.textContent!==a&&(sO.textContent=a),cO.textContent!==o&&(cO.textContent=o),uO.style.transform=`scaleX(`+z(e.hp/e.maxHP)+`)`,dO.style.transform=`scaleX(`+z(e.boost/100)+`)`,uO.style.backgroundColor=e.hp>e.maxHP*.28?`#fff1dc`:`#ff4122`,dO.style.backgroundColor=e.wreckBoost>0||e.surge>0?`#a9ff56`:t?.ready?`#ffb343`:`#75e4ff`}function mO(){let e=$,t=e.player,n=e.rank;function r(e,t){let n=X(e);n.val!==t&&(n.innerHTML=t,n.val=t)}let i=(e,t)=>`<div class="bar"><div style="width:${Math.round(z(e)*100)}%;background:${t}"></div></div>`;r(`#score`,`<small>POSITION</small><b>${n}</b><strong> / 8</strong><div class="lap">LAP　${t.lap} / 3</div>`);let a=ot(Math.min(Z.records[mE]?.lap??1/0,...t.splits));(iO.track!==mE||iO.best!==a)&&(iO.track=mE,iO.best=a,iO.element.innerHTML=`<small>${it[mE][1]}</small>　<span></span> ${i(1,`#ff6b18`)}<div class="split">BEST　${a}</div>`,iO.clock=iO.element.querySelector(`span`),iO.fill=iO.element.querySelector(`.bar div`),iO.fill.style.transformOrigin=`left`),iO.clock.textContent=ot(e.t),iO.fill.style.transform=`scaleX(`+z(t.s/e.goal)+`)`,pO(t,e.tow,e.flair),Sw.classList.toggle(`briefing`,e.t<4),r(`#goals`,`<small>${B(`레이스 미션`)}</small>`+e.flair.goals.map(e=>`<div class="${e.done?`done`:``}"><i></i>${bn(e)}<b>${Math.floor(e.value)}/${e.target}${e.unit||``}</b></div>`).join(``)),rO(t,e.speed);let o=t.rockets+`/3`,s=t.rocket?(Math.ceil(t.rocket*10)/10).toFixed(1)+`s`:``;r(`#speed .rocket`,ww(`rocket`)+` ROCKET `+o+(s?` · `+s:``)+` <kbd>`+aT(`rocket`)+`</kbd>`);let c=e.toast?e.notice:t.ghost?B(`복귀 보호　`)+t.ghost.toFixed(1):t.hot?B(`주무기 과열`):t.drift?`DRIFT `+Math.round(t.charge*100)+`%`:t.surge>0?(t.turbo?`SURGE `:B(`니트로 강화 `))+t.surge.toFixed(1)+` s`:e.tow?.ready?B(`추월 준비　`)+e.tow.remaining.toFixed(1):t.turbo?`NITRO`:t.draft?`SLIPSTREAM`:e.track.at(t.s).dirt?[`GRAVEL`,`GRAVEL`,`GRAVEL`,`ICE`,`FOREST`,`SAND`][mE]:``,l=e.corner(t),u=t.item?a0[t.item]:[B(`빈 슬롯`),0xa0aab4],d=X(`#item`);d.style.color=`#`+u[1].toString(16),r(`#item`,ww({shield:`shield`,emp:`bolt`,repair:`wrench`}[t.item]||`shield`)+` `+u[0]+`<kbd>${aT(`item`)}</kbd>`),r(`#turn`,l&&l.distance<Math.max(83,t.v*2.34)&&e.t>0&&!t.dead?`<span class="${l.brake?`braking`:``}">${l.dir<0?`❮❮ `:``}${l.brake?B(`제동`):B(`코너`)}　${Math.round(l.speed*3.6)} <small>km/h</small> ${l.dir>0?` ❯❯`:``}</span> <em>${Math.max(0,Math.round(l.distance))} m</em>`:``),r(`#warning`,t.dead?``:t.off?B(`코스 이탈`):t.jam?`EMP　`+t.jam.toFixed(1):t.slide>.24?B(`접지력 상실`):t.shield?B(`실드 `)+t.shield+`　`+t.guard.toFixed(1)+`s`:t.burn?B(`엔진 화재`):t.charge>.52?B(`드리프트 가속 준비`):``);let f=uT?(Z.automatic?B(`자동 가속`):B(`가속 버튼 누르기`))+(Z.buttons?B(`　·　◀ ▶ 길게 눌러 회전`):B(`　·　좌우로 밀어 조향`)):B(`가속　`)+aT(`gas`)+` / ↑`;uT&&(Sw.classList.toggle(`slowing`,sT.braking),r(`[data-key=rocket]`,B(`로켓`)+`<small>`+o+(s?` +`+s:``)+`</small>`)),c=t.v<2&&!t.dead?f:Ee(e.track,t)||ln(e.track,t)||c;let p=e.chain&&!e.toast&&!t.dead&&!t.ghost&&!c?`CLEAN ×`+e.chain+`　`+Math.max(0,e.chainUntil-e.t).toFixed(1)+` s`:``;r(`#note`,e.t>1?c||p:``);let m=X(`#note`);m.classList.toggle(`streak`,!!e.chain&&!t.dead&&!t.ghost),e.chain&&m.style.setProperty(`--remaining`,z((e.chainUntil-e.t)/8)),r(`#start`,e.t<0?`<div class="lights">${[0,1,2].map(t=>`<i class="`+(Ta(e.t)>t?`red`:``)+`"></i>`).join(``)}</div><span>${f}</span>`:e.t<.85?`GO!`:t.dead?`RESPAWN　`+t.dead.toFixed(1):``);let h=t.special,g=h?.recoil?B(` · 반동 −`)+Math.round(10*h.recoil.elapsed/h.recoil.duration)+`%`:``;X(`#weapon`).classList.toggle(`special`,!!h?.selected);let _=ht[t.weapon===t.pickupWeapon?fn[t.kit].weapon:t.pickupWeapon],v=uT?``:`<kbd>${aT(`weapon`)}</kbd>`,y=ht[t.weapon],b=y.name+(y.kind===`rail`?` `+t.railCells+`/`+y.capacity+(t.railTimer?` · `+(Math.ceil(t.railTimer*10)/10).toFixed(1)+`s`:``):y.rounds?` ×`+y.rounds:``);r(`#weapon`,h?.selected?h.spec.name+v+`<span>`+(h.active?h.active.toFixed(1)+B(`초`)+g:B(`발사 준비`))+`</span>`:b+(h||_?v:B(`<small>고유</small>`))+(_?`<small>⇄ `+_.name+`</small>`:``)+(h?`<span class="cool">`+h.spec.name+(h.cool?` · `+Math.ceil(h.cool)+B(`초`)+g:B(` · 준비`))+`</span>`:``));let x=X(`#damageReadout`);x.style.left=Math.min(lE.x*100+3.4,76)+`%`,x.style.top=lE.y*100-2.9+`%`;let S=X(`#sight`);S.hidden=!!(t.dead||t.ghost||t.jam||cT.look||e.t<0),S.style.setProperty(`--spread`,t.heat*1.9+`rem`),S.style.setProperty(`--heat`,t.heat*100+`%`);let C=S.hidden?null:ST.aimPoint(lE.x,lE.y),w=S.hidden?null:e.sight(sD?fD():ST.direction(lE.x,lE.y,!1,C)),T=S.hidden||!t.rockets?null:e.sight(sD?fD(!0):ST.direction(lE.x,lE.y,!0,C),!0);S.dataset.rocket=T?T.shield?`shield`:`hit`:``,S.classList.toggle(`onTarget`,!!w),S.style.color=w?w.shield?`#33dcff`:`#ff232b`:t.hot?`#ffaa32`:`white`,S.dataset.target=w?w.shield?`shield`:`hit`:``,uT&&(Sw.dataset.contact=S.dataset.target),S.style.left=lE.x*100+`%`,S.style.top=lE.y*100+`%`,X(`#map`).course!==e.track&&(X(`#map`).course=e.track,X(`#map`).innerHTML=gE(e.track,e.cars));for(let t of e.cars){let[n,r]=e.track.mapCoord(e.track.point(t.s,t.x)),i=X(`#dot`+t.id);i.setAttribute(`cx`,n),i.setAttribute(`cy`,r)}}var hO=0,gO=0,_O=0,vO=0;function yO(e){let t=(e-gO)/1e3;gO=e;let n=z(t,0,.085);if(Q===`play`){let r=$;(cT.aimLeft||cT.aimRight||cT.aimUp||cT.aimDown)&&hD(lE.x+(+!!cT.aimRight-!!cT.aimLeft)*n*.58*innerHeight/innerWidth,lE.y+(+!!cT.aimDown-!!cT.aimUp)*n*.58),dD(n);let i=r.player.special;i?.active&&i.spec.id===`avenger`&&!cT.look&&i.aim.copy(fD()),cT.fire&&!cT.look&&!r.player.gun&&!i?.active&&r.fire(r.player,fD());let a=n;for(;a>0&&!r.player.finish;){let e=Math.min(a,.01);r.step(e,uT?sT.sample(r,cT,Z,e):cT),a-=e}if(ST.draw(n,Z.shake,cT.look),r.player.finish?(yE(`ending`),X(`#shade`).dataset.result=St($.rank)+`　 /　 `+ot($.player.finish),X(`#shade`).style.setProperty(`--fade`,0)):e-_O>32&&(mO(),_O=e),(k||!Z.quality)&&!document.hidden&&e>hO&&t>0&&t<.35&&(CT++,t>.025&&wT++,(TT+=t)>(k?1.05:2))){let t=CT/TT,n=r.t>=4;n&&pt();let i=wT/CT;k?(wD.textContent=Math.round(t)+` FPS`,!Z.quality&&eE.sample(t,i,n)&&(xE(),hO=e+450)):tE.sample(t,i,n,ST.w*ST.h)&&(xE(),hO=e+450),CT=wT=TT=0}}else if(Q===`ending`){if($.player.runout<4.45){for(let e=n;e>0;e-=.01)$.step(Math.min(e,.01));ST.draw(n,Z.shake),X(`#shade`).style.setProperty(`--fade`,z(($.player.runout-4)/.45))}else eD()}else(Q===`garage`||Q===`home`||Q===`login`)&&(vO+=n,Q===`garage`&&!k||vO>=(k?.047:.032))&&(ST.showroom(vO,Q!==`garage`,Q===`login`),vO=0);nE.update($,Q===`play`||Q===`ending`&&!$.settling),requestAnimationFrame(yO)}function bO(){for(let e=0;e<(k?12:42);e++){let e=document.createElement(`i`);e.style.cssText=`left:`+Math.random()*100+`%;bottom:`+Math.random()*42+`%;animation-delay:-`+Math.random()*8+`s;animation-duration:`+(Math.random()*4+2)+`s;`,X(`#embers`).append(e)}}addEventListener(`pagehide`,pt);function xO(e){e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),r(),removeEventListener(`pagehide`,pt),SD(),Q=`loading`,Sw.hidden=!0,xw.hidden=!1,xw.innerHTML=`<section class="gridLoad"><span>${B(`브라우저가 그래픽 장치를 해제했습니다. 가벼운 설정으로 다시 시작합니다.`)}</span><button class="menu hot">${B(`다시 시작`)}</button></section>`,xw.querySelector(`button`).onclick=()=>location.reload()})}yt(),(async()=>{let e=ro(X(`.loading .loadBar`));try{ST=new yw,Co(),xO(X(`#ground`));let[t]=await io(e,.35,1,[oo().catch(()=>(eT=B(`서버 연결을 확인하고 다시 시도해 주세요.`),{})),ST.init(Z.kit),document.fonts.load(`100px Anton`),document.fonts.load(`700 60px "Barlow Condensed"`)]);bO(),t.guest&&t.handle?iT(t):(tT=t.legacy||t.handle||``,nT=!!t.legacy,yE(`login`)),SE(),requestAnimationFrame(yO)}catch(e){console.error(e),xw.textContent=B(`게임을 불러오지 못했습니다. 인터넷 연결과 브라우저 하드웨어 가속을 확인한 뒤 다시 시도해 주세요.`)}})();