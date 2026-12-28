/* V88: live local LPs in an independent responsive viewport. */
(()=>{
 'use strict';
 let active=null;
 const modes=[{key:'desktop',label:'Desktop',width:1280},{key:'mobile',label:'Celular',width:390}];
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
  const url=src+'?v=106';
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
  const restart=document.createElement('button');restart.type='button';restart.className='lp-preview-restart';restart.innerHTML='<svg class="restart-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg> Reiniciar';restart.setAttribute('aria-label','Reiniciar demonstração');
  const hint=document.createElement('p');hint.className='lp-preview-hint';hint.textContent='Role e interaja dentro da página.';
  viewport.append(frame,status);stage.append(viewport);bar.append(group,restart);element.append(bar,stage,hint);
  gallery.append(element);
  const state={element,frame,controller,resize:null,intersection:null,loaded:false,manual:false,mode:matchMedia('(max-width:900px)').matches?'mobile':'desktop'};
  active=state;
  function size(){
   if(active!==state)return;
   const w=stage.clientWidth,h=stage.clientHeight;if(w<1||h<1)return;
   const virtual=state.mode==='desktop'?1280:390;
   const scale=Math.min(w/virtual,1);
   const width=virtual*scale;
   const key=[virtual,w,h].join('/');
   if(state.sizeKey===key)return;
   state.sizeKey=key;
   viewport.style.width=width+'px';
   frame.style.width=virtual+'px';
   frame.style.height=Math.ceil(h/scale)+'px';
   frame.style.transform='scale('+scale+')';
  }
  function choose(key,manual=false){
   if(manual)state.manual=true;
   const reload=state.loaded && state.mode!==key && ['opus/darwin.html','opus/linhas-genesis.html','opus/linha-spot-mimet.html','milami/index.html','brach/index.html'].includes(src);
   state.mode=key;element.dataset.mode=key;
   for(const button of group.children)button.setAttribute('aria-pressed',String(button.dataset.mode===key));
   size();
   if(reload){status.hidden=false;frame.src=url;}
  }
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
  const mq=matchMedia('(max-width:900px)');
  mq.addEventListener('change',()=>{if(!state.manual)choose(mq.matches?'mobile':'desktop');else size();},{signal});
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
