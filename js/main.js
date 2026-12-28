(() => {
  'use strict';
  const config={ load:1.2, hold:.08, meta:.16, open:.70, logoIn:.48, logoHold:.06, flight:.86, nav:.7, typing:.64, cdnWait:650 };
  const $=s=>document.querySelector(s);
  const loader=$('#loader'), meta=$('#loader-meta'), counter=$('#loader-percent'), code=$('#boot-text'), status=$('#boot-status'), brand=$('#brand'), dock=$('#dock-bar'), hero=$('.hero-inner');
  const background=window.PortfolioLoadBackground;
  const openBackground=p=>{try{if(background){background.setOpen(p);return;}}catch(e){console.warn('Neo Load:',e);}loader.style.opacity=String(1-p);};
  const stopBackground=()=>{try{background?.destroy();}catch(e){console.warn('Neo Load:',e);}};
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const lines=['// BOOT: PORTFOLIO_CORE','// LOAD: VISUAL_ASSETS','// INIT: RENDER_PIPELINE','// SYNC: MOTION_ENGINE','// CHECK: INTERFACE_READY','// STATUS: ACCESS_GRANTED'];
  const boot=lines.join('\n');
  const glyphs={"0":{"d":"M593 538 199 143H183V538ZM811 538V143H401L796 538ZM955 681H40V0H955V681Z","w":995},"1":{"d":"M381 681V0H238V538L142 442L40 543L178 681H381Z","w":421},"2":{"d":"M338 269H954V681H40V538H811V412H279L40 173V0H954V143H213L338 269Z","w":994},"3":{"d":"M954 681H40V538H781L656 412H183V269H656L781 143H40V0H954V173L787 341L954 508V681Z","w":994},"4":{"d":"M811 412H512L243 681H40L452 269H811V0H955V681H811V412Z","w":995},"5":{"d":"M656 269H40V681H954V538H183V412H715L954 173V0H40V143H781L656 269Z","w":994},"6":{"d":"M184 412H716L955 173V0H40V681H955V538H184V412ZM656 269H184V143H782L656 269Z","w":995},"7":{"d":"M40 538H752L426 212V0H569V152L955 538V681H40V538Z","w":995},"8":{"d":"M656 269C698 227 740 185 782 143H213C255 185 297 227 339 269C444 269 550 269 656 269ZM787 341 955 508C955 566 955 624 955 681C650 681 345 681 40 681C40 624 40 566 40 508L207 341L40 173C40 116 40 58 40 0C345 0 650 0 955 0V173L787 341ZM656 412C550 412 444 412 339 412C297 454 255 496 213 538H782C740 496 698 454 656 412Z","w":995},"9":{"d":"M812 269H279L40 508V681H955V0H40V143H812V269ZM339 412H812V538H213L339 412Z","w":995},"%":{"d":"M233 203V-9H376V143L532 299V0H955V412H646L762 529V672H619V588L463 433V681H40V269H300L233 203ZM320 538V412H184V538ZM812 269V143H675V269Z","w":995}};
  const ns='http://www.w3.org/2000/svg';
  let started=false,finished=false,engine='native',timeline,previous=-1;

  const phase=s=>{loader.dataset.phase=s;if(s==='logo-flight')document.dispatchEvent(new Event('logo-flight'));};
  document.body.classList.add('is-loading');
  $('main').inert=true; $('#dock').inert=true; brand.tabIndex=-1;
  function updateProgress(p){
    p=Math.max(0,Math.min(1,p));
    const number=Math.floor(p*100), value=String(number).padStart(2,'0');
    if(number!==previous){
      previous=number;
      const width=[...value].reduce((a,c)=>a+glyphs[c].w,0);
      const total=width+glyphs['%'].w*.34+105;
      let x=0;
      counter.replaceChildren();
      for(const c of value){
        const g=document.createElementNS(ns,'path');g.setAttribute('d',glyphs[c].d);g.setAttribute('transform',`translate(${x} 696) scale(1 -1)`);counter.append(g);x+=glyphs[c].w;
      }
      const g=document.createElementNS(ns,'path');g.setAttribute('d',glyphs['%'].d);g.setAttribute('transform',`translate(${x+105} 696) scale(.34 -.34)`);counter.append(g);
      counter.setAttribute('aria-label',`${number}%`);
      code.textContent=boot.slice(0,Math.floor(boot.length*Math.min(1,p*1.075)));
      status.textContent=p>=1?'SYSTEM ONLINE':p>.69?'VERIFYING':p>.28?'EXECUTING':'INITIALIZING';
    }
  }
  function finish(){
    if(finished)return;finished=true;clearTimeout(window.portfolioBootGuard);clearTimeout(watchdog);try{timeline?.kill();}catch{}phase('complete');try{updateProgress(1);}catch{}
    loader.style.display='none';
    stopBackground();
    for(const el of [brand,dock,meta])el.getAnimations?.().forEach(a=>a.cancel());
    brand.style.visibility='visible';brand.style.opacity='1';brand.style.transform='none';
    dock.style.opacity='0';dock.style.transform='none';dock.style.clipPath='inset(-35% 50% -35% 50%)';dock.classList.remove('is-forming');hero.style.opacity='1';hero.style.transform='none';
    window.scrollTo({top:0,left:0,behavior:'instant'});
    document.body.classList.remove('is-loading');document.documentElement.classList.add('intro-complete');
    $('main').inert=false;$('#dock').inert=true;brand.removeAttribute('tabindex');
    try{syncNav();}catch(e){dock.classList.add('labels-ready','labels-complete');console.warn('Navbar:',e);}
    document.dispatchEvent(new Event('portrait-intro'));
    document.documentElement.dataset.animationEngine=engine;
    requestAnimationFrame(()=>syncNav());
  }
  // Contornos apenas das quatro palavras, na Technos do contador; sem distribuir arquivo de fonte.
  const navGlyphs={"U":{"w":995,"d":"M40 682H184V144H811V682H955V0H40Z"},"K":{"w":995,"d":"M40 682H184V413H535L804 682H955V630L666 341L955 52V0H804L535 269H184V0H40Z"},"A":{"d":"M812 413V538H184V413H812ZM955 0H812V269H184V0H40V682H955V0Z","w":995},"B":{"d":"M656 269 781 144H183V269ZM656 413H183V538H781L656 413ZM955 682H40V0H955V173L787 341L955 509V682Z","w":995},"C":{"d":"M40 682H955V538H184V144H955V0H40V682Z","w":995},"D":{"d":"M183 538H811V299L656 144H183V538ZM954 682H40V0H715L954 240V682Z","w":994},"E":{"d":"M40 682H954V538H183V413H811V269H183V144H954V0H40V682Z","w":994},"H":{"d":"M811 269H183V0H40V682H183V413H811V682H955V0H811V269Z","w":995},"I":{"d":"M40 682H184V0H40V682Z","w":224},"J":{"d":"M955 682H497V538H811V299L656 144H40V0H716L955 240V682Z","w":995},"L":{"d":"M40 0H954V144H183V682H40V0Z","w":994},"N":{"d":"M811 682H955V0H737L183 554V0H40V682H258L811 128V682Z","w":995},"O":{"d":"M183 538V144H811V538ZM40 682H955V0H40V682Z","w":995},"P":{"d":"M183 269H715L954 509V682H40V0H183V269ZM656 413H183V538H781L656 413Z","w":994},"R":{"d":"M183 269H483L752 0H955L686 269H715L955 509V682H40V0H183V269ZM656 413H183V538H781L656 413Z","w":995},"S":{"d":"M40 682H954V538H183V413H954V0H40V144H811V269H40V682Z","w":994},"T":{"d":"M955 538H569V0H426V538H40V682H955V538Z","w":995},"_":{"d":"M40 0H470V-143H40V0Z","w":510}};
  const labels=[...document.querySelectorAll('.dock-label')];
  const words=labels.map(el=>el.textContent.toUpperCase());
  function renderLabel(el,word,shown){
    if([...word].some(c=>!navGlyphs[c])){el.textContent=shown;return;}
    const width=[...word].reduce((a,c)=>a+navGlyphs[c].w,0);
    const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',`40 -6 ${width-80} 710`);svg.setAttribute('preserveAspectRatio','xMidYMid meet');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','currentColor');
    let x=0;for(const c of shown){const gl=navGlyphs[c];const path=document.createElementNS(ns,'path');path.setAttribute('d',gl.d);path.setAttribute('transform',`translate(${x} 681) scale(1 -1)`);svg.append(path);x+=gl.w;}
    el.style.removeProperty('width');el.style.setProperty('--glyph-ratio',String((width-80)/710));el.replaceChildren(svg);
  }
  function finishLabels(){labels.forEach((el,i)=>renderLabel(el,words[i],words[i]));dock.classList.add('labels-ready','labels-complete');}
  function labelProgress(p){dock.classList.add('labels-ready');labels.forEach((el,i)=>{const t=Math.max(0,Math.min(1,(p-i*.085)/.745));const count=Math.floor(t*words[i].length);renderLabel(el,words[i],words[i].slice(0,count)+(t<1?'_':''));});}
  function heroBrandPose(h=innerHeight,w=document.documentElement.clientWidth||innerWidth){
    // Match the enlarged hero logo in both the loading reveal and the scroll-driven pose.
    const mobile=w<=700, short=h<550&&!mobile;
    const portraitTablet=w>700 && w<=1100 && h>=w;
    return {width:Math.min(750,w*(mobile ? .86 : portraitTablet ? .74 : .43),h*(short ? .49 : .58)*1.333),y:h*(mobile ? .40 : short ? .35 : .40)};
  }
  function centerPose(){const r=brand.getBoundingClientRect(),pose=heroBrandPose();return {x:innerWidth/2-r.left-r.width/2,y:pose.y-r.top-r.height/2,scale:pose.width/r.width};}
  function nativeIntro(){
    engine='native';phase('loading');hero.style.opacity='1';hero.style.transform='none';brand.style.visibility='hidden';brand.style.opacity='0';
    const animate=(el,frames,sec,ease='cubic-bezier(.65,0,.2,1)')=>el.animate(frames,{duration:sec*1000,easing:ease,fill:'forwards'}).finished;
    const wait=s=>new Promise(r=>setTimeout(r,s*1000));
    const progressFor=(sec,fn)=>new Promise((resolve,reject)=>{const start=performance.now();let last=-Infinity;function tick(now){if(finished){resolve();return;}const t=Math.min(1,(now-start)/(sec*1000));try{if(t===1||now-last>=32){fn(t);last=now;}}catch(e){reject(e);return;}if(t<1)requestAnimationFrame(tick);else resolve();}requestAnimationFrame(tick);});
    async function transition(){
      await progressFor(config.load,updateProgress);if(finished)return;updateProgress(1);phase('loaded');await wait(config.hold);if(finished)return;
      await animate(meta,[{opacity:1},{opacity:0}],config.meta,'ease-out');if(finished)return;phase('opening');
      await progressFor(config.open,p=>openBackground(p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2));
      if(finished)return;loader.style.display='none';stopBackground();phase('logo-center');const pose=centerPose(),center=`translate(${pose.x}px,${pose.y}px) scale(${pose.scale})`;
      brand.style.transform=center;brand.style.visibility='visible';brand.style.opacity='1';document.dispatchEvent(new Event('logo-intro'));await animate(brand,[
        {opacity:0,transform:center+' translateY(6%) scale(.84)'},
        {opacity:1,transform:center+' translateY(-.8%) scale(1.018)',offset:.72},
        {opacity:1,transform:center}
      ],config.logoIn,'cubic-bezier(.22,.68,.3,1)');await wait(config.logoHold);if(finished)return;
      finish();
    }
    transition().catch(e=>{console.warn('Intro:',e);finish();});
  }
  // A introdução nunca depende de CDN ou do ticker GSAP. Proteção instalada antes de iniciar.
  let watchdog=setTimeout(()=>finish(),9500);
  window.portfolioFinishIntro=finish;
  function start(){if(started||finished)return;started=true;try{if(motion.matches){engine='reduced-motion';finish();return;}if(brand.animate)nativeIntro();else finish();}catch(e){console.warn('Intro:',e);finish();}}
  updateProgress(0);
  // Após a inicialização dos controles, inicia a contagem por tempo real.
  setTimeout(start,0);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!finished&&performance.now()-bootStarted>9500)finish();});
  const bootStarted=performance.now();
  const links=[...document.querySelectorAll('.dock a')],sections=[...document.querySelectorAll('#main .screen')];
  const contactSlot=$('#contact-brand-slot'), dockNav=$('#dock');
  let lastLabelStep=-1;
  const clamp01=v=>Math.max(0,Math.min(1,v));
  const smooth=v=>{v=clamp01(v);return v*v*(3-2*v);};
  // One logo, three poses: hero -> dock -> contact. Scroll is the only flight driver.
  function syncContactBrand(){
    if(!finished||!contactSlot||!dockNav||!brand.offsetWidth)return;
    const h=document.documentElement.clientHeight||innerHeight;
    const target=contactSlot.getBoundingClientRect();
    const bw=$('.dock-space').offsetWidth||brand.offsetWidth;
    const ratio=1061.36/1415.82,bottom=parseFloat(getComputedStyle(brand).bottom)||0;
    const bx=document.documentElement.clientWidth/2,by=h-bottom-bw*ratio/2;
    const heroHeight=$('#inicio').offsetHeight;
    // Allow the emblem to settle before it travels to the navigation bar.
    const lead=matchMedia('(any-pointer:coarse)').matches&&!motion.matches?heroHeight*.08:0;
    let heroP=clamp01((scrollY-lead)/Math.max(100,heroHeight*.58-lead));
    const ty=target.top+target.height/2,tx=target.left+target.width/2;
    const remaining=Math.max(0,document.documentElement.scrollHeight-h-scrollY);
    const start=h+Math.min(120,h*.16);
    const end=Math.min(start-60,Math.max(h*.62,ty-remaining+2));
    let p=target.width&&target.height?clamp01((start-ty)/(start-end)):0;
    if(motion.matches){heroP=heroP>=.55?1:0;p=p>=.75?1:0;}
    document.documentElement.classList.add('contact-brand-managed');
    // First the emblem travels; then the HUD opens from the middle and labels resolve.
    let width,x,y,opening,labelValue,state;
    if(heroP<1){
      const flight=smooth(heroP/.76),pose=heroBrandPose(h),big=pose.width,heroY=pose.y;
      width=big+(bw-big)*flight;x=0;y=heroY+(by-heroY)*flight;
      opening=smooth((heroP-.46)/.54);labelValue=clamp01((heroP-.66)/.34);
      state=heroP===0?'hero':'forming';
    }else if(p>0){
      const flight=smooth((p-.20)/.80);
      width=bw+(target.width-bw)*flight;x=(tx-bx)*flight;
      y=by+((p===1?ty:Math.min(by,ty))-by)*flight;
      opening=1-smooth((p-.16)/.44);labelValue=1-clamp01(p/.30);state=p===1?'footer':'leaving';
    }else{width=bw;x=0;y=by;opening=1;labelValue=1;state='dock';}
    // Preserve base width for normal navigation and compute transform from its untransformed center.
    brand.style.width=state==='dock'?'':`${width}px`;
    // End the flight with the in-flow link. It moves with the CTA even during iOS rubber-banding.
    if(state==='leaving') y=Math.min(y,target.bottom-width*ratio/2);
    const actualWidth=brand.offsetWidth;
    brand.style.transform=`translate(${x}px,${y-(h-bottom-actualWidth*ratio/2)}px)`;
    dock.style.clipPath=opening>=1?'none':`inset(-35% ${50-55*opening}% -35% ${50-55*opening}%)`;
    dock.style.opacity=String(opening);
    const active=opening>=.98&&labelValue>=.98;
    dockNav.inert=!active;dockNav.classList.toggle('contact-dock-hidden',!active);
    dock.classList.toggle('is-forming',opening>0&&opening<1);
    const labelStep=Math.round(labelValue*100);
    if(labelStep!==lastLabelStep){lastLabelStep=labelStep;if(labelStep===100)finishLabels();else labelProgress(labelStep/100);dock.classList.toggle('labels-complete',labelStep===100);}
    document.documentElement.dataset.brandState=state;
  }
  let scrollPending=false;
  function syncNav(){scrollPending=false;syncContactBrand();let current=sections[0];for(const section of sections){if(section.offsetHeight && section.getBoundingClientRect().top<=innerHeight*.5)current=section;}
    links.forEach(a=>a.hash===`#${current.id}`?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
    const covered=sections.find((section,i)=>i>0 && section.offsetHeight>0)?.getBoundingClientRect().top<=0;
    if(document.documentElement.classList.contains('hero-covered')!==covered){document.documentElement.classList.toggle('hero-covered',covered);document.dispatchEvent(new Event('hero-coverage'));}
  }
  function scheduleNav(){if(!scrollPending){scrollPending=true;requestAnimationFrame(syncNav);}}
  for(const a of [...links,brand,...document.querySelectorAll('#contato a[href^="#"]')])a.addEventListener('click',e=>{if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const index=sections.findIndex(section=>`#${section.id}`===a.hash);if(index<0)return;e.preventDefault();if(a.dataset.contactFilter){document.querySelector(`.project-filters [data-filter="${a.dataset.contactFilter}"]`)?.click();}const top=sections[index].getBoundingClientRect().top+scrollY;window.scrollTo({top,behavior:motion.matches?'instant':'smooth'});try{history.pushState(null,'',a.hash);}catch{} });
  window.visualViewport?.addEventListener('resize',scheduleNav);
  addEventListener('scroll',scheduleNav,{passive:true});addEventListener('resize',scheduleNav);motion.addEventListener('change',scheduleNav);if(contactSlot&&'ResizeObserver'in window){const ro=new ResizeObserver(scheduleNav);ro.observe(contactSlot);ro.observe($('#main'));}syncNav();
})();
