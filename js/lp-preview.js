/* V88: live local LPs in an independent responsive viewport. */
(()=>{
 'use strict';
 let active=null;
 const modes=[{key:'desktop',label:'Desktop',width:1280},{key:'tablet',label:'iPad',width:834,height:1194},{key:'mobile',label:'Celular',width:390,height:844}];
 function dispose(){
  if(!active)return;
  active.controller.abort();
  active.resize?.disconnect();
  active.intersection?.disconnect();
  active.frame?.remove();
  active.element.remove();
  active=null;
 }
 function mount(gallery,{src,title,dialog}){
  dispose();
  const url=src+'?v=107';
  const controller=new AbortController(),signal=controller.signal;
  const element=document.createElement('section');
  element.className='lp-preview';element.id='lp-preview';element.setAttribute('aria-label','Demonstração interativa: '+title);
  const bar=document.createElement('div');bar.className='lp-preview-toolbar';
  const group=document.createElement('div');group.className='lp-preview-modes';group.setAttribute('role','group');group.setAttribute('aria-label','Tamanho da demonstração');
  const stage=document.createElement('div');stage.className='lp-preview-stage';
  const viewport=document.createElement('div');viewport.className='lp-preview-viewport';
  const frame=document.createElement('iframe');frame.className='lp-preview-frame';frame.title='Demonstração de '+title;
  frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
  frame.setAttribute('allow','autoplay; fullscreen');frame.setAttribute('allowfullscreen','');
  const status=document.createElement('p');status.className='lp-preview-status';status.setAttribute('role','status');status.textContent='Carregando demonstração…';
  const restart=document.createElement('button');restart.type='button';restart.className='lp-preview-restart';restart.innerHTML='<svg class="restart-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg> <span>Reiniciar</span>';restart.setAttribute('aria-label','Reiniciar demonstração');
  const rotate=document.createElement('button');
  rotate.type='button';rotate.className='lp-rotate';
  rotate.innerHTML='<svg width="19" height="19" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><rect x="7" y="4" width="10" height="16" rx="2" transform="rotate(-45 12 12)"/><path d="M14 2a8 8 0 0 1 8 8l-3-3m-9 15a8 8 0 0 1-8-8l3 3"/></svg><span>Girar</span>';
  const actions=document.createElement('div');actions.className='lp-actions';actions.append(rotate,restart);
  const hint=document.createElement('p');hint.className='lp-preview-hint';hint.textContent='Role e interaja dentro da página.';
  viewport.append(frame,status);stage.append(viewport);bar.append(group,actions);element.append(bar,stage,hint);
  gallery.append(element);
  const defaultMode=()=>innerWidth<700?'mobile':innerWidth<=1024 || (navigator.maxTouchPoints>1 && innerWidth<=1366)?'tablet':'desktop';
  const state={element,frame,controller,resize:null,intersection:null,loaded:false,manual:false,landscape:false,mode:defaultMode()};
  active=state;
  function size(){
   if(active!==state)return;
   const w=stage.clientWidth,h=stage.clientHeight;if(w<1||h<1)return;
   const device=modes.find(m=>m.key===state.mode);
   const pad=device.height?32:0;
   const virtual=state.landscape?device.height:device.width;
   const tall=state.landscape?device.width:device.height;
   const scale=Math.min(Math.max(1,w-pad)/virtual,tall?Math.max(1,h-pad)/tall:1,1);
   const key=[virtual,tall,w,h].join('/');
   if(state.sizeKey===key)return;
   state.sizeKey=key;
   viewport.style.width=virtual*scale+'px';
   viewport.style.height=(tall?tall*scale:h)+'px';
   frame.style.width=virtual+'px';
   frame.style.height=(tall||Math.ceil(h/scale))+'px';
   frame.style.transform='scale('+scale+')';
  }
  function choose(key,manual=false,turn=false){
   if(manual)state.manual=true;
   const reload=state.loaded && (state.mode!==key||turn);
   if(turn)state.landscape=!state.landscape;
   else if(state.mode!==key)state.landscape=false;
   rotate.hidden=key==='desktop';
   rotate.title=state.landscape?'Girar para vertical':'Girar para horizontal';
   rotate.setAttribute('aria-label',rotate.title);
   element.dataset.orientation=state.landscape?'horizontal':'vertical';
   const label=modes.find(m=>m.key===key).label;
   hint.textContent=label+(rotate.hidden?'':' '+element.dataset.orientation)+' · Role e interaja dentro da página.';
   state.mode=key;element.dataset.mode=key;
   for(const button of group.children)button.setAttribute('aria-pressed',String(button.dataset.mode===key));
   size();
   if(reload){status.hidden=false;frame.src=url;}
  }
  rotate.addEventListener('click',()=>choose(state.mode,true,true),{signal});
  for(const mode of modes){
   const button=document.createElement('button');button.type='button';button.dataset.mode=mode.key;button.textContent=mode.label;
   button.addEventListener('click',()=>choose(mode.key,true),{signal});group.append(button);
  }
  function load(){
   if(active!==state||state.loaded)return;
   state.loaded=true;state.intersection?.disconnect();status.hidden=false;status.textContent='Carregando demonstração…';frame.src=url;
  }
  window.addEventListener('message',event=>{
   if(active===state && event.source===frame.contentWindow && event.data==='lp-ready')status.hidden=true;
  },{signal});
  frame.addEventListener('load',()=>{if(state.loaded&&frame.hasAttribute('src'))status.hidden=true;},{signal});
  restart.addEventListener('click',()=>{
   if(!state.loaded){load();return;}
   status.hidden=false;frame.src=url;
  },{signal});
  window.addEventListener('resize',()=>{if(!state.manual && state.mode!==defaultMode())choose(defaultMode());},{signal});
  let resizeFrame;
  signal.addEventListener('abort',()=>cancelAnimationFrame(resizeFrame));
  state.resize=new ResizeObserver(()=>{
   cancelAnimationFrame(resizeFrame);
   resizeFrame=requestAnimationFrame(size);
  });state.resize.observe(stage);
  if('IntersectionObserver'in window){
   state.intersection=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){size();load();}},{root:dialog,rootMargin:'420px 0px',threshold:0});
   state.intersection.observe(stage);
  }else load();
  choose(state.mode);
  // Start only the selected page, after the dialog has a measurable viewport.
  if(!navigator.connection?.saveData)requestAnimationFrame(()=>{size();load();});
 }
 function focus(){
  if(!active)return;
  const toolbar=active.element.querySelector('.lp-preview-toolbar');
  toolbar.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});
  toolbar.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
 }
 window.PortfolioLPPreview={mount,dispose,focus};
})();
