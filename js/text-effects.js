/* V33 — Anime.js 4.5.0 (scrambleText) + revelação azul em duas fases.
   Fallback nativo independente quando o CDN não estiver disponível.
   Os elementos originais são preservados; apenas as camadas temporárias animam. */
(() => {
  'use strict';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const config={blue:'#1376ed', title:920, paragraph:1350, barIn:330, barOut:390, stagger:75};
  document.documentElement.style.setProperty('--text-reveal-blue',config.blue);
  const mainRules=[
    ['scramble','.about-lead,#skills-title,.neo-lead,.statement-line'],
    ['scramble','.skills-head>p:last-child,.projects-heading>p,.contact-copy'],
    ['bar','#sobre .eyebrow,.skills-kicker,.projects-eyebrow,.contact-kicker,.skill-hint,.projects-footer>p'],
    ['bar','.contact-side-label,.contact-side a'],
    // A entrada da abertura é controlada exclusivamente por hero-intro.js.
  ];
  const caseRules=[['scramble','#project-modal-title,#project-modal-description,.case-section-head h3,.case-objective-card p'],['bar','#project-modal-area,.project-modal-scope h3,.project-modal-scope li,#project-link-note,.case-navigation-label,.case-section-number,.case-small-label']];
  const skillRules=[['scramble','#detail-title,#detail-heading,#detail-caption,#detail-description'],['bar','.detail-side-label,.detail-overline,.detail-tools li,.radar-heading>span:first-child,.detail-art-caption']];
  const records=new Map();
  const rootObservers=new Map();
  const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const api=()=>window.anime;
  const scrambleAPI=()=>api()?.scrambleText||api()?.text?.scrambleText;
  const setEngine=(value)=>{document.documentElement.dataset.textFxEngine=value;};
  function nativeScramble(ink,text,duration,finish){
    const chars=Array.from(text),start=performance.now();let id=0,last=-100;
    function frame(now){const progress=Math.min(1,(now-start)/duration);if(progress===1){ink.textContent=text;finish();return;}
      if(now-last>=38){last=now;const revealed=Math.floor(chars.length*progress);ink.textContent=chars.map((ch,i)=>i<revealed||!/[\p{L}\p{N}]/u.test(ch)?ch:alphabet[Math.floor(Math.random()*alphabet.length)]).join('');}
      id=requestAnimationFrame(frame);
    }id=requestAnimationFrame(frame);return()=>cancelAnimationFrame(id);
  }
  function scramble(ink,text,duration,done){
    const fn=scrambleAPI(),a=api();
    if(typeof a?.animate==='function'&&typeof fn==='function'){
      try{const anim=a.animate(ink,{innerHTML:fn({text,chars:'uppercase',override:true,from:'left',duration,settleDuration:220,settleRate:28}),duration,ease:'linear',onComplete:done});setEngine('animejs');return()=>anim.cancel();}catch(e){console.warn('ScrambleText fallback:',e);}
    }
    setEngine('native-fallback');return nativeScramble(ink,text,duration,done);
  }
  function sweep(bar,from,to,duration,done){
    const a=api();
    if(typeof a?.animate==='function'){
      try{const anim=a.animate(bar,{scaleX:{from,to},duration,ease:'inOutCubic',onComplete:done});return()=>anim.cancel();}catch(e){console.warn('Blue reveal fallback:',e);}
    }
    const anim=bar.animate([{transform:`scaleX(${from})`},{transform:`scaleX(${to})`}],{duration,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'});
    anim.finished.then(()=>{bar.style.transform=`scaleX(${to})`;anim.cancel();done();},()=>{});return()=>anim.cancel();
  }
  function getNodes(el){const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode(node){return /\S/.test(node.nodeValue)&&!node.parentElement.closest('svg,script,style,[aria-hidden="true"],fx-unit')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});const arr=[];while(walker.nextNode())arr.push(walker.currentNode);return arr;}
  function makeUnit(node,el,mode){
    const raw=node.nodeValue;const start=raw.match(/^\s*/)[0],end=raw.match(/\s*$/)[0];const text=raw.slice(start.length,raw.length-end.length||undefined);
    const unit=document.createElement('fx-unit'),source=document.createElement('fx-source');source.textContent=text;unit.append(source);
    // Parágrafos de uma única linha DOM conservam a largura e a quebra responsiva.
    if(mode==='scramble'&&text.length>48&&node.parentElement===el&&el.childNodes.length===1&&/^(P|H[1-6])$/.test(el.tagName))unit.classList.add('fx-block');
    const frag=document.createDocumentFragment();if(start)frag.append(document.createTextNode(start));frag.append(unit);if(end)frag.append(document.createTextNode(end));node.replaceWith(frag);
    return{unit,source,text,restore(){if(unit.isConnected)unit.replaceWith(document.createTextNode(text));}};
  }
  function finish(rec){
    if(rec.done)return;rec.done=true;rec.observer?.unobserve(rec.el);clearTimeout(rec.watchdog);rec.cleanups.forEach(fn=>{try{fn();}catch{}});rec.units.forEach(u=>u.restore());rec.el.classList.remove('fx-svg-host','fx-svg-concealed');rec.el.removeAttribute('data-text-fx-state');records.delete(rec.el);
  }
  function later(rec,fn,ms){const timer=setTimeout(()=>{if(!rec.done)fn();},ms);rec.cleanups.push(()=>clearTimeout(timer));}
  function play(rec){
    if(rec.done||rec.started)return;rec.started=true;rec.observer?.unobserve(rec.el);const el=rec.el;
    if(reduced.matches||!el.isConnected){finish(rec);return;}
    try{
      if(rec.mode==='svg'){
        const bar=document.createElement('fx-bar');bar.setAttribute('aria-hidden','true');el.classList.add('fx-svg-host','fx-svg-concealed');el.append(bar);rec.cleanups.push(()=>bar.remove());el.removeAttribute('data-text-fx-state');
        rec.cleanups.push(sweep(bar,0,1,config.barIn,()=>{if(rec.done)return;el.classList.remove('fx-svg-concealed');bar.style.transformOrigin='right center';rec.cleanups.push(sweep(bar,1,0,config.barOut,()=>finish(rec)));}));
      }else{
        rec.units=getNodes(el).map(node=>makeUnit(node,el,rec.mode));
        if(!rec.units.length){finish(rec);return;}
        let remaining=rec.units.length;const complete=()=>{if(--remaining===0)finish(rec);};
        rec.units.forEach((u,i)=>{
          u.unit.classList.add('fx-concealed');
          if(rec.mode==='scramble'){
            const ink=document.createElement('fx-ink');ink.setAttribute('aria-hidden','true');ink.textContent='';u.unit.append(ink);
            later(rec,()=>{const duration=u.text.length>48?config.paragraph:config.title;rec.cleanups.push(scramble(ink,u.text,duration,()=>{if(rec.done)return;u.unit.classList.remove('fx-concealed');ink.remove();complete();}));},i*config.stagger);
          }else{
            const bar=document.createElement('fx-bar');bar.setAttribute('aria-hidden','true');u.unit.append(bar);
            later(rec,()=>{rec.cleanups.push(sweep(bar,0,1,config.barIn,()=>{if(rec.done)return;u.unit.classList.remove('fx-concealed');bar.style.transformOrigin='right center';rec.cleanups.push(sweep(bar,1,0,config.barOut,()=>{if(rec.done)return;bar.remove();complete();}));}));},i*config.stagger);
          }
        });
        el.removeAttribute('data-text-fx-state');
      }
      rec.watchdog=setTimeout(()=>finish(rec),Math.max(config.paragraph,config.barIn+config.barOut)+rec.units.length*config.stagger+1200);
    }catch(e){console.warn('Text effect:',e);finish(rec);}
  }
  function observer(root){if(rootObservers.has(root))return rootObservers.get(root);const ob=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){const rec=records.get(entry.target);if(rec)play(rec);}});},{root,rootMargin:'0px 0px -5% 0px',threshold:.1});rootObservers.set(root,ob);return ob;}
  function prepare(scope,rules,scrollRoot=null,observe=true){if(reduced.matches)return;const ob=observer(scrollRoot);for(const [mode,selector] of rules)for(const el of scope.querySelectorAll(selector)){
      if(records.has(el)||el.closest('[hidden]')||(!el.textContent.trim()&&mode!=='svg'))continue;
      const rec={el,mode,observer:ob,started:false,done:false,units:[],cleanups:[],watchdog:0};records.set(el,rec);el.dataset.textFxState='pending';if(observe)ob.observe(el);
    }}
  function activate(scope){for(const rec of records.values())if(scope.contains(rec.el)&&!rec.started)rec.observer.observe(rec.el);}
  function clear(scope){for(const rec of [...records.values()])if(scope.contains(rec.el))finish(rec);}
  window.PortfolioTextFX={prepareCase(dialog){prepare(dialog,caseRules,dialog,false);},prepareCasePanel(dialog,panel){prepare(panel,caseRules,dialog,false);activate(panel);},prepareSkill(detail){prepare(detail,skillRules,detail,false);},activate,clear};
  // Links continuam acessíveis pelo teclado mesmo antes de entrarem na viewport.
  document.addEventListener('focusin',e=>{for(const rec of records.values())if(rec.el===e.target||rec.el.contains(e.target)||e.target.contains(rec.el)){if(e.target.matches('button,a,input,select'))finish(rec);}});
  reduced.addEventListener('change',()=>{if(reduced.matches)for(const rec of [...records.values()])finish(rec);});
  const main=document.querySelector('#main');
  if(!reduced.matches&&main&&'IntersectionObserver'in window){prepare(main,mainRules,null,false);const start=()=>activate(main);if(document.body.classList.contains('is-loading')){document.addEventListener('portrait-intro',start,{once:true});setTimeout(start,16000);}else start();}
})();
if('IntersectionObserver' in window){
 const pen=new IntersectionObserver((entries,io)=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('writing');io.unobserve(e.target)}
 }),{threshold:.4});
 document.querySelectorAll('.neo-word').forEach(svg=>{svg.classList.add('waiting');pen.observe(svg)});
}
