/* V22: mesmo motor de fragmentação para retrato e logo, sem hover. */
(() => {
'use strict';
const stage=document.querySelector('#portrait-stage'),photo=document.querySelector('#portrait-static'),canvas=document.querySelector('#portrait-fallback');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const helmet=new Image(),energy=new Image();helmet.src='assets/helmet.webp';energy.src='assets/energy.webp';
const images=[photo,helmet,energy];let fx,raf=0,last=0,elapsed=0,entry=0,requested=false,visible=true,ready=false,lastKey='';
const ENTRY=760,HOLD=1450,PRE=170,BURST=210,PERIOD=HOLD+PRE+BURST;
function fallback(e){console.warn('Retrato: imagem estática de segurança',e);ready=false;pause();stage.classList.remove('is-ready');canvas.hidden=true;stage.dataset.renderer='static';}
function resize(){try{const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.25,850/Math.max(r.width,1));fx.resize(r.width*d,r.height*d);lastKey='';draw();wake();}catch(e){fallback(e);}}
function draw(){
  if(motion.matches){fx.clean(0);stage.dataset.state='normal';stage.dataset.glitch='false';stage.dataset.entry='false';return;}
  if(requested&&entry<ENTRY){fx.render(0,0,entry/ENTRY,{entry:true,seed:71});stage.dataset.entry='true';stage.dataset.glitch='true';stage.dataset.state='normal';lastKey='';return;}
  stage.dataset.entry='false';const cycle=Math.floor(elapsed/PERIOD),t=elapsed%PERIOD,from=cycle%3,to=(from+1)%3;
  const pre=t>=HOLD&&t<HOLD+PRE,burst=t>=HOLD+PRE;let base=from;
  if(pre){fx.render(from,to,(t-HOLD)/PRE,{pre:true,seed:cycle});lastKey='';}
  else if(burst){const p=(t-HOLD-PRE)/BURST;base=p<.46?from:to;fx.render(from,to,p,{seed:cycle});lastKey='';}
  else if(lastKey!==String(base)){fx.clean(base);lastKey=String(base);}
  stage.dataset.glitch=String(pre||burst);stage.dataset.state=['normal','capacete','energia'][base];
}
function allowed(){return ready&&visible&&!document.hidden&&!document.documentElement.classList.contains('hero-covered');}
function frame(now){raf=0;if(!allowed())return;if(last&&now-last<1000/30-1){raf=requestAnimationFrame(frame);return;}const dt=last?Math.min(80,now-last):16;last=now;if(requested&&!motion.matches&&!document.body.classList.contains('is-loading')){if(entry<ENTRY)entry=Math.min(ENTRY,entry+dt);else elapsed+=dt;}try{draw();}catch(e){fallback(e);return;}if(!motion.matches)raf=requestAnimationFrame(frame);}
function wake(){if(allowed()&&!raf){last=0;raf=requestAnimationFrame(frame);}}
function pause(){cancelAnimationFrame(raf);raf=0;}
document.addEventListener('portrait-intro',()=>{requested=true;entry=0;elapsed=0;lastKey='';if(ready){try{draw();}catch(e){fallback(e);}}wake();});
document.addEventListener('hero-coverage',()=>{if(allowed())wake();else pause();});
document.addEventListener('visibilitychange',()=>document.hidden?pause():wake());
if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;visible?wake():pause();}).observe(stage);
motion.addEventListener('change',()=>{entry=ENTRY;elapsed=0;lastKey='';wake();});
let initializing=false;function initPortrait(){if(initializing)return;initializing=true;Promise.all(images.map(i=>i.decode())).then(()=>{fx=new PortfolioFracture(canvas,images);ready=true;requested=document.documentElement.classList.contains('intro-complete');resize();if(!ready)return;canvas.hidden=false;canvas.classList.add('is-active');stage.classList.add('is-ready');stage.dataset.renderer='canvas2d';if('ResizeObserver'in window)new ResizeObserver(resize).observe(stage);else addEventListener('resize',resize);wake();}).catch(fallback);}
if(document.documentElement.classList.contains('intro-complete'))initPortrait();else document.addEventListener('portrait-intro',initPortrait,{once:true});
})();
