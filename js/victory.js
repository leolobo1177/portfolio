/* V76: title and emblem share one damped pointer, with independent depth planes. */
(()=>{
'use strict';
const hero=document.querySelector('.hero-inner'),brand=document.querySelector('#brand');
if(!hero)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(pointer:fine)');
let response=120;
let x=0,y=0,tx=0,ty=0,raf=0,last=0,visible=true;
const clamp=v=>Math.max(-1,Math.min(1,v));
const active=()=>visible&&!document.hidden&&!document.body.classList.contains('is-loading')&&!document.body.classList.contains('project-opened')&&!document.body.classList.contains('about-opened')&&!document.body.classList.contains('skill-open')&&!document.documentElement.classList.contains('hero-covered')&&!reduced.matches;
const comic=document.getElementById('comic-hero');
function apply(){
 comic?.style.setProperty('--tilt-x',x.toFixed(4));
 comic?.style.setProperty('--tilt-y',y.toFixed(4));
 hero.style.setProperty('--mx',x.toFixed(4));hero.style.setProperty('--my',y.toFixed(4));
 brand?.style.setProperty('--brand-mx',x.toFixed(4));brand?.style.setProperty('--brand-my',y.toFixed(4));
}
function reset(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;tx=ty=x=y=0;apply();}
function frame(now){
 raf=0;if(!active()){reset();return;}
 const dt=last?Math.min(50,Math.max(1,now-last)):16.7;last=now;
 const alpha=1-Math.exp(-dt/response);
 x+=(tx-x)*alpha;y+=(ty-y)*alpha;
 if(Math.abs(tx-x)+Math.abs(ty-y)<.0015){x=tx;y=ty;apply();last=0;return;}
 apply();raf=requestAnimationFrame(frame);
}
function wake(){if(active()&&!raf){last=0;raf=requestAnimationFrame(frame);}}
function track(e){
 if(!e.isPrimary||!active())return;
 response=e.pointerType==="touch"?85:120;
 const r=hero.getBoundingClientRect();if(!r.width||!r.height)return;
 tx=clamp((e.clientX-r.left)/r.width*2-1);ty=clamp((e.clientY-r.top)/r.height*2-1);wake();
}
function center(){response=195;tx=ty=0;wake();}
window.addEventListener('scroll',()=>{if(tx||ty)center();},{passive:true});
hero.addEventListener('pointerdown',track,{passive:true});
hero.addEventListener('pointermove',track,{passive:true});
hero.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')center();});
hero.addEventListener('pointerleave',center);
hero.addEventListener('pointercancel',center);
if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(!visible)reset();}).observe(hero);
document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
window.addEventListener('blur',reset);
reduced.addEventListener('change',reset);fine.addEventListener('change',reset);
apply();
})();
