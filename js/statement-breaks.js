/* V66 | One continuous background, scroll-linked palette and shared clock. */
(()=>{
 'use strict';
 const main=document.querySelector('#main'),layer=main?.querySelector('.continuous-trace');
 const sections=[...document.querySelectorAll('.statement-break')];
 if(!layer||sections.length!==2)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const [first,second]=sections,projects=document.querySelector('#projetos');
 const phone=matchMedia('(max-width:767px), (max-width:1100px) and (orientation:portrait)'),about=document.querySelector('#sobre'),skills=document.querySelector('#habilidades');
 const colors={hero:[5,8,12],silver:[237,237,237],skills:[9,39,90]};
 // Text animation for statement lines is delegated to text-effects.js so the respiro titles behave like the other section titles.
 const clamp=v=>Math.max(0,Math.min(1,v));
 const ease=p=>p*p*(3-2*p);
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const lum=c=>c.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 let raf=0,last=0,position=null,painted=-1;
 function progress(s,vh){const r=s.getBoundingClientRect(),stage=s.querySelector('.statement-inner');const run=Math.max(1,r.height-(stage?.offsetHeight||vh));
  return motion.matches?clamp((vh-r.top)/(r.height+vh)):clamp(-r.top/run);
 }
 function paint(now){
  raf=0;const vh=document.documentElement.clientHeight||innerHeight;
  // V78: begin the first silver transition as the artwork enters the view,
  // completing it before the text passes behind the silhouette. The second
  // respiro retains its former palette timing.
  const firstRect=first.getBoundingClientRect();
  const firstStage=first.querySelector('.statement-inner');
  const firstRun=Math.max(1,firstRect.height-(firstStage?.offsetHeight||vh));
  const enter=el=>clamp((vh*.66-el.getBoundingClientRect().top)/(vh*.66));
  const p1=phone.matches?enter(about):motion.matches?progress(first,vh):clamp((vh*.64-firstRect.top)/(vh*.64+firstRun*.16));
  const p2=phone.matches?enter(skills):progress(second,vh);
  const  projectTop=projects.getBoundingClientRect().top;
  const pProjects=clamp((vh*.72- projectTop)/(vh*.72));
  // The statement starts in exactly the previous section's palette; no independent entrance fade.
  const target=pProjects>0?2+pProjects:p2>0?1+p2:p1;
  const dt=last?Math.min(100,now-last):16.7;last=now;
  if(position===null||motion.matches||Math.abs(target-position)>1.05)position=target;
  else {position+=(target-position)*(1-Math.exp(-dt/120));if(Math.abs(target-position)<.0007)position=target;}
  if(position!==painted){
   painted=position;const index=Math.min(2,Math.floor(position)),t=ease(clamp(position-index));
   const names=['hero','silver','skills','silver'];const from=names[index],to=names[index+1],bg=mix(colors[from],colors[to],t);
   const l=lum(bg),light=l>=.19;
   main.style.setProperty('--site-bg',`rgb(${bg.map(v=>v.toFixed(2)).join(',')})`);
   main.style.setProperty('--site-ink',light?'#07162c':'#f4f7fc');
   main.style.setProperty('--site-accent',light?'#123d83':l>.10?'#d2edff':'#79c9ff');
   if(layer.dataset.paletteFrom!==from)layer.dataset.paletteFrom=from;
   if(layer.dataset.paletteTo!==to)layer.dataset.paletteTo=to;
   layer.dataset.paletteProgress=t.toFixed(5);
  }
  if(position!==target)raf=requestAnimationFrame(paint);else last=0;
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(paint);}
 function configure(){sections.forEach(s=>s.classList.toggle('statement-scroll-enabled',!motion.matches&&!phone.matches));position=null;painted=-1;schedule();}
 if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('statement-play');io.unobserve(e.target);}},{threshold:.20});sections.forEach(s=>io.observe(s));}else{sections.forEach(s=>s.classList.add('statement-play'));}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('pageshow',schedule);document.addEventListener('visibilitychange',schedule);
 motion.addEventListener?.('change',configure);
 phone.addEventListener?.('change',configure);
 if('ResizeObserver'in window)new ResizeObserver(schedule).observe(main);
 configure();
})();
