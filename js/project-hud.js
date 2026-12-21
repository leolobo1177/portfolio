/* Optional GSAP: native CSS/JS animation fallback if the CDN is unavailable. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const states = new WeakMap();
  function items(card) {
    return { paths:[...card.querySelectorAll('[data-draw]')], pieces:[...card.querySelectorAll('[data-detail]')], cover:card.querySelector('.hud-card__cover'), labels:[...card.querySelectorAll('.hud-card__title,.hud-card__button')] };
  }
  function stop(card) { const old=states.get(card); if(old){old.cancel();states.delete(card);} }
  function reset(card) {
    stop(card);const {paths,pieces,cover,labels}=items(card);
    card.classList.remove('is-ready');card.classList.add('is-animating');
    paths.forEach(p=>{p.style.transition='none';p.style.strokeDasharray='1';p.style.strokeDashoffset='1';});
    [...pieces,cover,...labels].filter(Boolean).forEach(el=>{el.style.transition='none';el.style.opacity='0';el.style.transform='';});
  }
  function finish(card) {
    const {paths,pieces,cover,labels}=items(card);
    paths.forEach(p=>{p.style.removeProperty('stroke-dasharray');p.style.removeProperty('stroke-dashoffset');p.style.removeProperty('transition');});
    [...pieces,cover,...labels].filter(Boolean).forEach(el=>{el.style.removeProperty('opacity');el.style.removeProperty('transform');el.style.removeProperty('transition');el.style.removeProperty('visibility');});
    card.classList.remove('is-animating');card.classList.add('is-ready');states.delete(card);
  }
  function play(card) {
    if(!card)return;reset(card);if(reduced.matches){finish(card);return;}
    const {paths,pieces,cover,labels}=items(card);
    if(window.gsap){
      const tl=gsap.timeline({onComplete:()=>finish(card)});
      tl.to(paths[0],{strokeDashoffset:0,duration:1.15,ease:'power2.inOut'},0)
        .to(paths.slice(1),{strokeDashoffset:0,duration:.8,stagger:.07,ease:'power2.out'},.24)
        .to(cover,{opacity:1,duration:.75,ease:'power2.out'},.33)
        .to(pieces,{opacity:1,duration:.3,stagger:.035},.64)
        .fromTo(labels,{opacity:0,y:9},{opacity:1,y:0,duration:.4,stagger:.12,ease:'power2.out'},.95);
      states.set(card,{cancel:()=>tl.kill()});
    } else {
      let timer;let raf=requestAnimationFrame(()=>{raf=requestAnimationFrame(()=>{
        paths.forEach((p,i)=>{p.style.transition=`stroke-dashoffset ${i===0?1150:800}ms cubic-bezier(.2,.7,.3,1) ${i===0?0:240+(i-1)*70}ms`;p.style.strokeDashoffset='0';});
        cover.style.transition='opacity 750ms ease 330ms';cover.style.opacity='1';
        pieces.forEach((el,i)=>{el.style.transition=`opacity 300ms ease ${640+i*35}ms`;el.style.opacity='1';});
        labels.forEach((el,i)=>{el.style.transform='translateY(9px)';el.getBoundingClientRect();el.style.transition=`opacity 400ms ease ${950+i*120}ms,transform 400ms ease ${950+i*120}ms`;el.style.opacity='1';el.style.transform='translateY(0)';});
        timer=setTimeout(()=>finish(card),Math.max(1600,640+pieces.length*35+300,240+paths.length*70+800));
      });});
      states.set(card,{cancel:()=>{cancelAnimationFrame(raf);clearTimeout(timer);}});
    }
  }
  // The portfolio's existing project observer drives the entrance.
  window.HUDCard={play,reset,complete(card){stop(card);finish(card);}};
})();
