/* V79 — three-plane parallax in an organic-height, non-clipping scene.
   Scroll positions are reversible; pointer motion uses the opening's damping. */
(()=>{
  'use strict';
  const section=document.querySelector('#respiro-sobre');
  const stage=section?.querySelector('.statement-city-stage');
  const copy=stage?.querySelector('.statement-composition');
  const world=stage?.querySelector('.statement-city-world');
  const secondary=world?.querySelector('.statement-city-plane--secondary');
  const primary=world?.querySelector('.statement-city-plane--primary');
  const pose=world?.querySelector('.statement-city-plane--pose');
  if(!section||!stage||!copy||!world||!secondary||!primary||!pose)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(pointer:fine)');
  const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v));
  const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
  const lerp=(a,b,t)=>a+(b-a)*t;
  let raf=0,last=0,visible=true,needsMeasure=true,g=null;
  let mx=0,my=0,tx=0,ty=0;
  const painted=new Map();
  const set=(key,v)=>{if(painted.get(key)!==v){painted.set(key,v);stage.style.setProperty(key,v)}};
  const px=(key,v)=>set(key,v.toFixed(2)+'px');
  function measure(){
    const w=world.clientWidth,vh=document.documentElement.clientHeight||innerHeight;
    if(w<1||vh<1)return;
    const mobile=stage.clientWidth<=719;
    const copyH=copy.offsetHeight;
    const copyStart=mobile?clamp(vh*.10,34,82):clamp(vh*.12,48,130);
    const gap=mobile?clamp(w*.035,10,18):clamp(w*.012,11,22);
    const base=copyStart+copyH+gap;
    const artH=[934,1135,1140].map(h=>h*w/2048);
    // Each source has a different canvas height. Align the visible skyline
    // against the foreground ledge instead of forcing shared aspect ratios.
    const starts=[base+w*.065,base-w*.035,base+w*.04];
    const ends=[
      starts[0]-Math.min(w*.052,125),
      starts[1]-Math.min(w*.008,24),
      starts[2]-Math.min(w*.035,86)
    ];
    const copyEnd=Math.max(copyStart,ends[2]+artH[2]*.73);
    const bottomPad=mobile?clamp(w*.075,22,40):clamp(w*.025,30,66);
    const maxBottom=Math.max(...starts.map((y,i)=>Math.max(y,ends[i])+artH[i]),copyEnd+copyH);
    // Reserve the entire tallest layer and the pointer depth travel.
    const sceneH=Math.ceil(maxBottom+bottomPad+(fine.matches&&!reduced.matches?20:0));
    const distance=Math.max(120,Math.min(vh*.65,sceneH*.65));
    g={w,vh,copyStart,copyEnd,starts,ends,sceneH,distance};
    px('--city-stage-height',sceneH);
    needsMeasure=false;
  }
  function blocked(){return document.hidden||document.body.classList.contains('project-opened')||document.body.classList.contains('about-opened')||document.body.classList.contains('skill-open')}
  function wake(){if(!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
  function frame(now){
    raf=0;
    if(needsMeasure||!g)measure();
    if(!g)return;
    const r=section.getBoundingClientRect(),vh=g.vh;
    const inRange=r.bottom>0&&r.top<vh;
    // No pinning or fixed-height clipping. Begin as the section approaches
    // the viewport, and finish while enough of the architecture is visible.
    const p=reduced.matches?0:clamp((vh*.15-r.top)/(vh*.15+g.distance));
    const depth=ease(p);
    const travel=ease((p-.17)/.70);
    px('--city-secondary-y',lerp(g.starts[0],g.ends[0],depth));
    px('--city-primary-y',lerp(g.starts[1],g.ends[1],depth));
    px('--city-pose-y',lerp(g.starts[2],g.ends[2],depth));
    px('--city-copy-y',lerp(g.copyStart,g.copyEnd,travel));
    // The text is physically covered by the opaque image layers; fade only
    // the final exposed fragments to avoid isolated text in transparent gaps.
    set('--city-copy-opacity',(1-ease((p-.88)/.12)).toFixed(4));
    const pointerActive=visible&&inRange&&fine.matches&&!reduced.matches&&!blocked();
    if(!pointerActive){mx=my=tx=ty=0;last=0}
    else{
      const dt=last?clamp(now-last,1,50):16.7;last=now;
      const alpha=1-Math.exp(-dt/180);
      mx+=(tx-mx)*alpha;my+=(ty-my)*alpha;
      if(Math.abs(tx-mx)+Math.abs(ty-my)<.0015){mx=tx;my=ty;last=0}
    }
    // Keep motion within the 2% overscan on either side.
    const strength=Math.min(1,g.w*.018/(16+g.w*g.w*.000009));
    set('--city-x',(mx*strength).toFixed(4));
    set('--city-my',(my*strength).toFixed(4));
    if(pointerActive&&last)wake();
  }
  stage.addEventListener('pointermove',e=>{
    if(!fine.matches||reduced.matches||e.pointerType==='touch'||blocked())return;
    const r=stage.getBoundingClientRect();
    if(!r.width||!r.height)return;
    tx=clamp((e.clientX-r.left)/r.width*2-1,-1,1);
    // Follow the currently visible slice of tall compositions.
    const visibleTop=Math.max(0,r.top),visibleBottom=Math.min(g?.vh||innerHeight,r.bottom);
    ty=clamp((e.clientY-visibleTop)/Math.max(1,visibleBottom-visibleTop)*2-1,-1,1);
    wake();
  },{passive:true});
  stage.addEventListener('pointerleave',()=>{tx=ty=0;wake()},{passive:true});
  const resize=()=>{needsMeasure=true;wake()};
  addEventListener('scroll',wake,{passive:true});
  addEventListener('resize',resize,{passive:true});
  addEventListener('pageshow',resize);
  addEventListener('blur',()=>{tx=ty=0;wake()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;last=0;tx=ty=mx=my=0}else wake()});
  reduced.addEventListener?.('change',resize);
  fine.addEventListener?.('change',resize);
  if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;section.classList.toggle('city-in-view',visible);
    if(!visible)tx=ty=0;
    wake();
  }).observe(section);
  if('ResizeObserver'in window){const ro=new ResizeObserver(resize);[copy,world].forEach(e=>ro.observe(e))}
  world.querySelectorAll('img').forEach(img=>img.addEventListener('load',resize,{once:true}));
  document.fonts?.ready.then(resize);
  frame(performance.now());
})();
