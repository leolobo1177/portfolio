/* V56: original implementation of a 16-frame, left-to-right pixel sweep.
   No dependency, no global animation loop, one tiny canvas only per active control. */
(() => {
  'use strict';
  const config={duration:380,frames:16,rows:5,ragged:.24};
  const selector='button:not(.about-card):not(.skill-card), #project-modal-link, .project-brach-link, .projects-footer a, a.contact-button';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const states=new WeakMap(), active=new Set();
  const hash=(x,y)=>{let n=Math.imul(x+41,374761393)^Math.imul(y+17,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;};
  const surface=b=>b.classList.contains('hud-card__hit')?b.querySelector('.hud-card__button'):b;
  function control(el){return el instanceof Element?el.closest(selector):null;}
  function usable(b){return b&&b.isConnected&&!b.disabled&&!b.closest('[hidden]')&&(!b.closest('dialog')||b.closest('dialog').open);}
  function get(b){let s=states.get(b);if(!s){s={b,el:surface(b),hover:false,focus:false,touch:false,on:false,raf:0,canvas:null,roll:[]};states.set(b,s);}return s;}
  function clean(s){cancelAnimationFrame(s.raf);s.raf=0;s.canvas?.remove();s.canvas=null;s.roll.forEach(a=>a.cancel());s.roll=[];s.el?.classList.remove('pw-painted','pw-on');s.on=false;s.hover=s.focus=s.touch=false;active.delete(s);}
  function labelMotion(s){if(reduced.matches||!s.el.animate||s.el.matches('#skill-dots button,.case-scroll-trigger'))return;
    s.roll.forEach(a=>a.cancel());s.roll=[];
    // Wrap only direct text nodes, never rewrite innerHTML or touch text-effect units.
    if(!s.el.querySelector('fx-unit,fx-ink,fx-source')&&!s.el.hasAttribute('data-text-fx-state')){
      for(const n of [...s.el.childNodes])if(n.nodeType===Node.TEXT_NODE&&n.textContent.trim()){
        const label=document.createElement('span');label.className='pw-label';n.before(label);label.append(n);
      }
    }
    for(const el of s.el.querySelectorAll(':scope > .pw-label,:scope > .case-theme-label')){
      s.roll.push(el.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-75%)',opacity:0,offset:.36},{transform:'translateY(75%)',opacity:0,offset:.37},{transform:'translateY(0)',opacity:1}],{duration:320,easing:'cubic-bezier(.33,.05,.25,1)'}));
    }
    for(const el of s.el.querySelectorAll(':scope > svg,:scope > span[aria-hidden="true"]')){
      if(el.classList.contains('case-theme-icon'))continue;
      s.roll.push(el.animate([{translate:'0 0'},{translate:'5px 0',opacity:0,offset:.42},{translate:'-5px 0',opacity:0,offset:.43},{translate:'0 0',opacity:1}],{duration:330,easing:'ease-in-out'}));
    }
  }
  function sweep(s,on){
    if(!s.el||!usable(s.b)){clean(s);return;}
    if(s.on===on&&s.el.classList.contains('pw-painted'))return;
    if(!on&&!s.el.classList.contains('pw-painted'))return;
    const el=s.el;el.classList.add('pw-surface');
    const rect=el.getBoundingClientRect();if(rect.width<1||rect.height<1){clean(s);return;}
    const style=getComputedStyle(el),base=style.getPropertyValue('--pw-base').trim(),target=style.getPropertyValue('--pw-target').trim();
    const previous=s.on?target:base,colour=on?target:base;
    cancelAnimationFrame(s.raf);s.raf=0;s.on=on;active.add(s);
    if(reduced.matches){s.canvas?.remove();s.canvas=null;el.classList.toggle('pw-painted',on);el.classList.toggle('pw-on',on);if(!on)active.delete(s);return;}
    const rows=config.rows,cols=Math.max(1,Math.min(160,Math.round(rect.width/rect.height*rows)));
    let canvas=s.canvas, fresh=!canvas||!canvas.isConnected||canvas.width!==cols||canvas.height!==rows;
    if(fresh){canvas?.remove();canvas=document.createElement('canvas');canvas.className='pw-canvas';canvas.setAttribute('aria-hidden','true');canvas.width=cols;canvas.height=rows;el.prepend(canvas);s.canvas=canvas;}
    const ctx=canvas.getContext('2d');if(!ctx){clean(s);return;}
    if(fresh){ctx.clearRect(0,0,cols,rows);ctx.fillStyle=previous;ctx.fillRect(0,0,cols,rows);}
    // Background is the destination; the canvas covers it with the outgoing colour.
    el.classList.add('pw-painted');el.classList.toggle('pw-on',on);
    const start=performance.now();let last=-1;
    const cells=[];for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)cells.push({x,y,t:Math.max(1,Math.min(config.frames,Math.ceil(((x+.5)/cols*(1-config.ragged)+hash(x,y)*config.ragged)*config.frames)))});
    labelMotion(s);
    function draw(now){
      if(!usable(s.b)||!canvas.isConnected){clean(s);return;}
      const frame=Math.min(config.frames,Math.floor((now-start)/config.duration*config.frames));
      if(frame!==last){ctx.fillStyle=colour;for(const c of cells)if(c.t>last&&c.t<=frame){ctx.clearRect(c.x,c.y,1,1);ctx.fillRect(c.x,c.y,1,1);}last=frame;}
      if(frame<config.frames){s.raf=requestAnimationFrame(draw);return;}
      s.raf=0;canvas.remove();s.canvas=null;if(!s.on){el.classList.remove('pw-painted','pw-on');active.delete(s);}
    }
    s.raf=requestAnimationFrame(draw);
  }
  function sync(s){const on=s.hover||s.focus||s.touch;if(on!==s.on||on&&!s.el.classList.contains('pw-painted'))sweep(s,on);}
  document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const b=control(e.target);if(!usable(b)||b.contains(e.relatedTarget))return;const s=get(b);s.hover=true;sync(s);});
  document.addEventListener('pointerout',e=>{const b=control(e.target);if(!b||b.contains(e.relatedTarget))return;const s=states.get(b);if(s){s.hover=false;sync(s);}});
  document.addEventListener('focusin',e=>{const b=control(e.target);if(!usable(b)||!b.matches(':focus-visible'))return;const s=get(b);s.focus=true;sync(s);});
  document.addEventListener('focusout',e=>{const b=control(e.target),s=b&&states.get(b);if(s){s.focus=false;sync(s);}});
  document.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;const b=control(e.target);if(!usable(b))return;const s=get(b);s.touch=true;sync(s);},{passive:true});
  function release(){for(const s of [...active])if(s.touch){s.touch=false;sync(s);}}
  document.addEventListener('pointerup',release,{passive:true});document.addEventListener('pointercancel',release,{passive:true});
  document.addEventListener('close',e=>{for(const s of [...active])if(e.target.contains(s.b))clean(s);},true);
  // Pagination can disable a hovered button; discard its transient visual state.
  new MutationObserver(records=>{if(!active.size)return;for(const {target} of records){if(target instanceof Element){for(const s of [...active])if((!s.b.isConnected||target===s.b||target.contains(s.b))&&!usable(s.b))clean(s);}}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['disabled','hidden']});
  const reset=()=>{for(const s of [...active])clean(s);};
  window.addEventListener('blur',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});reduced.addEventListener('change',reset);
})();
