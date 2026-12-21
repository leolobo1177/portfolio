/* V67: one-shot blue/white fracture when the original Hero portrait enters About. */
(()=>{'use strict';
 const art=document.querySelector('#sobre .profile-art'),image=art?.querySelector('.profile-persona');
 if(!image||!window.PortfolioFracture||!('IntersectionObserver' in window))return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');let raf=0,active=false,played=false,canvas,fx;
 function stop(){cancelAnimationFrame(raf);raf=0;active=false;art.classList.remove('is-profile-glitch');canvas?.remove();canvas=null;fx=null;}
 async function play(){if(played||motion.matches||document.hidden)return;played=true;
  try{await image.decode();if(motion.matches||document.hidden||art.getBoundingClientRect().bottom<=0||art.getBoundingClientRect().top>=innerHeight)return;
   const ir=image.getBoundingClientRect(),ar=art.getBoundingClientRect(),ratio=image.naturalWidth/image.naturalHeight;
   const w=Math.min(ir.width,ir.height*ratio),h=w/ratio;if(w<1)return;
   canvas=document.createElement('canvas');canvas.className='profile-glitch-canvas';canvas.setAttribute('aria-hidden','true');
   const pad=.12;canvas.style.cssText=`width:${w*(1+2*pad)}px;height:${h*(1+2*pad)}px;left:${ir.left-ar.left+(ir.width-w)/2-w*pad}px;top:${ir.bottom-ar.top-h-h*pad}px`;
   art.append(canvas);fx=new PortfolioFracture(canvas,[image],pad,1);const d=Math.min(1,560/w);fx.resize(w*d,h*d);fx.render(0,0,0,{entry:true,seed:71});art.classList.add('is-profile-glitch');active=true;
   const start=performance.now();let last=0;function tick(now){if(!active||motion.matches||document.hidden){stop();return;}const t=(now-start)/620;if(t>=1){stop();return;}if(now-last>=32){last=now;try{fx.render(0,0,t,{entry:true,seed:71});}catch(e){stop();return;}}raf=requestAnimationFrame(tick);}raf=requestAnimationFrame(tick);
  }catch(e){stop();}
 }
 const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting&&entry.intersectionRatio>=.25){play();if(played)observer.disconnect();}else if(active)stop();},{threshold:[0,.25]});observer.observe(art);
 addEventListener('resize',()=>{if(active)stop();},{passive:true});motion.addEventListener('change',()=>{if(motion.matches)stop();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
})();
