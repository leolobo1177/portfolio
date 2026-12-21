(() => {
'use strict';
const brand=document.querySelector('#brand'),img=document.querySelector('#brand-fill'),canvas=document.querySelector('#brand-glitch'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let fx=null,raf=0,requested=false,last=0;const DURATION=880;
function stop(){cancelAnimationFrame(raf);raf=0;brand.classList.remove('is-fracturing');}
function play(){stop();requested=true;if(motion.matches||!fx||document.hidden)return;const r=brand.getBoundingClientRect();const w=Math.min(650,Math.max(240,r.width*Math.min(devicePixelRatio||1,1.5))),h=w*1061.36/1415.82;try{fx.resize(w,h);fx.render(0,0,0,{entry:true,seed:31});}catch(e){console.warn('Logo glitch:',e);stop();return;}brand.classList.add('is-fracturing');last=0;const start=performance.now();function frame(now){if(last&&now-last<31){raf=requestAnimationFrame(frame);return;}last=now;const t=Math.min(1,(now-start)/DURATION);if(t>=1||motion.matches){stop();return;}try{fx.render(0,0,t,{entry:true,seed:31});}catch(e){console.warn('Logo glitch:',e);stop();return;}raf=requestAnimationFrame(frame);}raf=requestAnimationFrame(frame);}
document.addEventListener('logo-intro',play);document.addEventListener('logo-flight',stop);motion.addEventListener('change',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});addEventListener('scroll',()=>{if(scrollY>30&&raf)stop();},{passive:true});
img.decode().then(()=>{fx=new PortfolioFracture(canvas,[img],.18);if(requested&&document.querySelector('#loader').dataset.phase==='logo-center')play();}).catch(()=>{});
})();
