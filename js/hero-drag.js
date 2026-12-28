/* V76 | Bounded honeycomb portal with a short, self-erasing trail. */
(()=>{
'use strict';
const root=document.documentElement,hero=document.querySelector('#inicio'),inner=hero?.querySelector('.hero-inner'),layer=document.querySelector('#comic-hero'),clip=document.querySelector('#comic-reveal-clip');
if(!hero||!inner||!layer||!clip)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),NS='http://www.w3.org/2000/svg',motion=window.HeroComicMotion;
const type=layer.querySelector('.comic-type');
for(const selector of ['.victory-name','.victory-specialties']){
 let clone=hero.querySelector(selector)?.cloneNode(true);
 if(!clone)continue;
 if(clone.tagName==='H1'){const div=document.createElement('div');div.className=clone.className;div.append(...clone.childNodes);clone=div;}
 clone.removeAttribute('aria-label');clone.querySelectorAll('.hero-entry-char,.hero-entry-glyph').forEach(el=>el.classList.remove('hero-entry-char','hero-entry-glyph'));type.append(clone);
}
// The original brand is position:fixed/z50. Only the clipped alternate artwork
// goes above it; outside the portal, the original logo is never dimmed or replaced.
document.body.append(layer);
inner.setAttribute('tabindex','0');
inner.setAttribute('role','group');
inner.setAttribute('aria-keyshortcuts','Enter Space ArrowUp ArrowDown ArrowLeft ArrowRight');
inner.setAttribute('aria-label',root.lang==='en'?'Hold Enter or Space to reveal the illustration and use the arrow keys to move.':'Visual interativo. Mantenha Enter ou Espaço pressionado para revelar uma área; use as setas para mover a área.');
let bounds={left:0,top:0,width:1,height:1},radius=1,hexR=1,tiles=[],lastKeys='',gesture=null,keyHeld=null;
let point={x:0,y:0},pressedAt=0,frameId=0,active=false,trailLimit=90;
const cells=new Map();
const HOLD_MS=250, JITTER_MS=100, OPEN_MS=86, CLOSE_MS=125, RELEASE_MS=85, APERTURE_MS=155;
const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const ready=()=>root.classList.contains('intro-complete')&&!document.hidden&&!document.body.classList.contains('project-opened')&&!document.body.classList.contains('about-opened')&&scrollY<hero.offsetHeight*.24&&bounds.width>0&&bounds.height>0;
function visible(show){
 layer.dataset.comicVisible=String(show);hero.dataset.comicVisible=String(show);
 if(show&&!active){active=true;motion?.play();}
 else if(!show&&active){active=false;motion?.pause();}
}
function clear(){
 layer.style.removeProperty("clip-path");
 cells.clear();clip.replaceChildren();lastKeys='';visible(false);
}
function layout(){
 stopCycle();
 bounds=inner.getBoundingClientRect();
 const w=Math.max(1,bounds.width),h=Math.max(1,bounds.height),small=w<=700;
 radius=small?clamp(Math.min(w,h)*.29,66,122):clamp(Math.min(w,h)*.31,128,305);
 // Exactly the flat-top honeycomb geometry used by effects/trace-reveal.js.
 hexR=w<600?25:Math.max(28,Math.min(43,w/30));
 const dx=1.5*hexR,dy=Math.sqrt(3)*hexR;
 trailLimit=Math.max(12,Math.ceil(Math.PI*radius*radius/(Math.sqrt(3)*1.5*hexR*hexR)*3.15));
 layer.style.left=bounds.left+'px';layer.style.top=bounds.top+'px';layer.style.width=w+'px';layer.style.height=h+'px';
 tiles=[];clear();
 const angles=Array.from({length:6},(_,k)=>[Math.cos(k*Math.PI/3),Math.sin(k*Math.PI/3)]);
 // Shared normalized vertices. Only the scale changes during the wave.
 const vertices=angles.map(([ax,ay])=>((hexR+.35)*ax/w)+','+((hexR+.35)*ay/h)).join(' ');
 for(let i=-1;i<w/dx+2;i++)for(let j=-1;j<h/dy+2;j++){
   const cx=i*dx,cy=(j+((i%2+2)%2)*.5)*dy;
   if(cx+hexR<0||cx-hexR>w||cy+hexR<0||cy-hexR>h)continue;
   const el=document.createElementNS(NS,'polygon'),seed=((i*73856093)^(j*19349663))>>>0;
   el.setAttribute('points',vertices);
   const origin='translate('+cx/w+' '+cy/h+')';
   const t={el,cx,cy,noise:(seed%1009)/1009,lastScale:-1};
   t.setScale=scale=>{
     if(Math.abs(t.lastScale-scale)<.002&&scale!==0&&scale!==1)return;
     if(t.lastScale===scale)return;
     t.lastScale=scale;
     el.setAttribute('transform',origin+' scale('+scale+')');
   };
   tiles.push(t);
 }
 if(gesture||keyHeld)request();else scheduleCycle();
}
function render(now=performance.now()){
 if(!ready()){clear();return false;}
 const held=!!(gesture||keyHeld),inHero=held&&inside(point.x,point.y),instant=reduce.matches;
 const x=point.x-bounds.left,y=point.y-bounds.top,wanted=new Set();
 let needsFrame=false;
 if(inHero){
   const open=instant?1:smooth((now-pressedAt)/APERTURE_MS),r=radius*open;
   if(open<1)needsFrame=true;
   if(r>0)for(let i=0;i<tiles.length;i++){
     const t=tiles[i],dx=t.cx-x,dy=t.cy-y;
     if(Math.abs(dx)>r||Math.abs(dy)>r)continue;
     const d=Math.sqrt(dx*dx+dy*dy);
     if(d>r||d+hexR*.22*t.noise>r+hexR*.06)continue;
     wanted.add(i);
     let c=cells.get(i);
     if(!c){c={inside:true,scale:instant?1:0,from:0,opened:now,lastSeen:now,hideAt:Infinity};cells.set(i,c);}
     else if(!c.inside){c.inside=true;c.from=c.scale;c.opened=now;c.hideAt=Infinity;}
     c.lastSeen=now;
   }
 }
 for(const [i,c] of cells){
   const t=tiles[i];
   if(wanted.has(i)){
     const p=instant?1:clamp((now-c.opened)/OPEN_MS);
     c.scale=c.from+(1-c.from)*smooth(p);
     if(p<1&&c.scale<1)needsFrame=true;
     continue;
   }
   if(instant){cells.delete(i);continue;}
   if(c.inside){
     c.inside=false;c.from=c.scale;
     // Retire cells individually after a short, staggered hold while dragging.
     // On release the remaining cells close more promptly.
     c.hideAt=now+(inHero?HOLD_MS+t.noise*JITTER_MS:RELEASE_MS*t.noise);
   }
   if(now<c.hideAt){needsFrame=true;continue;}
   const p=clamp((now-c.hideAt)/CLOSE_MS);
   c.scale=c.from*(1-smooth(p));
   if(p>=1||c.scale<.002)cells.delete(i);else needsFrame=true;
 }
 // Even extremely fast looping gestures cannot paint the whole hero:
 // retain the current window plus at most a short, size-bounded tail.
 if(cells.size>trailLimit){
   const old=[...cells.entries()].filter(([i])=>!wanted.has(i)).sort((a,b)=>a[1].lastSeen-b[1].lastSeen);
   while(cells.size>trailLimit&&old.length)cells.delete(old.shift()[0]);
 }
 const keys=[],polys=[];
 for(const [i,c] of cells){
   if(c.scale<.002)continue;
   const t=tiles[i];t.setScale(c.scale);keys.push(i);polys.push(t.el);
 }
 const code=keys.join(',');
 if(code!==lastKeys){clip.replaceChildren(...polys);lastKeys=code;}
 visible(polys.length>0);
 return needsFrame;
}
function tick(now){frameId=0;if(render(now))request();}
function request(){if(!frameId)frameId=requestAnimationFrame(tick);}
function setPoint(x,y){point={x,y};request();}
function open(){stopCycle();pressedAt=performance.now();if(reduce.matches)render(pressedAt);else request();}
function inside(x,y){return x>=bounds.left&&x<bounds.left+bounds.width&&y>=bounds.top&&y<bounds.top+bounds.height;}
function releaseCapture(id){try{if(inner.hasPointerCapture?.(id))inner.releasePointerCapture(id);}catch{}}
function close(immediate=false){
 stopCycle();
 const previous=gesture;gesture=null;keyHeld=null;hero.dataset.comicDragging='false';
 if(previous)releaseCapture(previous.id);
 if(immediate||reduce.matches){
   if(frameId)cancelAnimationFrame(frameId);frameId=0;clear();
 }else{
   const now=performance.now();
   for(const [i,c] of cells)if(!c.inside&&c.hideAt>now)c.hideAt=Math.min(c.hideAt,now+RELEASE_MS*tiles[i].noise);
   request();
 }
}
// One center-out hex wave every ten seconds. No idle animation frames.
const touch=matchMedia('(pointer:coarse), (any-pointer:coarse) and (max-width:1366px)');
const automatic=()=>touch.matches || (navigator.maxTouchPoints>1 && /Macintosh|iPad/.test(navigator.userAgent));
let timer=0,wave=0,alternate=false,returning=false;
function revealLogo(){
 if(returning || !active || !automatic() || reduce.matches)return;
 clearTimeout(timer);timer=0;
 cancelAnimationFrame(wave);
 layer.style.removeProperty('clip-path');
 returning=true;
 root.classList.add('logo-returning');
 alternate=false;
 const start=performance.now();
 for(const t of tiles)t.initial=Math.max(0,t.lastScale);
 function retract(now){
   const dt=now-start;
   for(const t of tiles)t.setScale(t.initial*(1-smooth((dt-t.delay*.42)/205)));
   if(dt<520 && scrollY>0 && !document.hidden && scrollY<bounds.height)
     wave=requestAnimationFrame(retract);
   else {stopCycle();scheduleCycle();}
 }
 wave=requestAnimationFrame(retract);
}
function eligible(){
 return automatic() && !reduce.matches && scrollY<=0 && !gesture && !keyHeld && ready();
}
function stopCycle(){
 returning=false;
 root.classList.remove('logo-returning');
 clearTimeout(timer);timer=0;
 cancelAnimationFrame(wave);wave=0;
 if(automatic() && active || alternate || hero.dataset.autoWave==='true')clear();
 alternate=false;hero.dataset.autoWave='false';
}
function scheduleCycle(){
 if(returning)return;
 if(scrollY>0 && automatic() && active && !gesture && !keyHeld && !reduce.matches){revealLogo();return;}
 if(!eligible()){if(timer||wave||alternate)stopCycle();return;}
 if(timer)return;
 timer=setTimeout(()=>{
   timer=0;
   if(!eligible()){scheduleCycle();return;}
   const start=performance.now(),x=bounds.width/2,y=bounds.height/2;
   layer.style.removeProperty('clip-path');
   alternate=!alternate;
   hero.dataset.autoWave='true';
   const reach=Math.hypot(x,y)+hexR;
   for(const t of tiles)t.delay=640*Math.hypot(t.cx-x,t.cy-y)/reach+65*t.noise;
   clip.replaceChildren(...tiles.map(t=>t.el));
   function draw(now){
     if(!eligible()){scheduleCycle();return;}
     const elapsed=now-start;
     for(const t of tiles){
       const progress=smooth((elapsed-t.delay)/210);
       t.setScale(alternate?progress:1-progress);
     }
     visible(true);
     if(elapsed<940)wave=requestAnimationFrame(draw);
     else {wave=0;hero.dataset.autoWave='false';if(!alternate)clear();else layer.style.clipPath='none';}
   }
   draw(start);
   scheduleCycle();
 },10000);
}
function resetCycle(){stopCycle();scheduleCycle();}
touch.addEventListener('change',resetCycle);
new MutationObserver(scheduleCycle).observe(root,{attributes:true,attributeFilter:['class']});
new MutationObserver(scheduleCycle).observe(document.body,{attributes:true,attributeFilter:['class']});
window.addEventListener('focus',scheduleCycle);
window.addEventListener('pageshow',scheduleCycle);
window.addEventListener('pagehide',stopCycle);
function onDown(e){
 if(e.pointerType==='touch')return;
 if(!ready()||e.isPrimary===false||e.button!==0||gesture||keyHeld)return;
 gesture={id:e.pointerId};hero.dataset.comicDragging='true';
 setPoint(e.clientX,e.clientY);
 try{inner.setPointerCapture?.(e.pointerId);}catch{}
 open();
}
function onMove(e){
 if(!gesture||e.pointerId!==gesture.id)return;
 if(e.pointerType==='mouse'&&e.buttons===0){close();return;}
 setPoint(e.clientX,e.clientY);
 if(reduce.matches)render(performance.now());
}
function onEnd(e){if(gesture&&e.pointerId===gesture.id)close();}
inner.addEventListener('pointerdown',onDown);
inner.addEventListener('pointermove',onMove,{passive:true});
window.addEventListener('pointerup',onEnd);
window.addEventListener('pointercancel',e=>{if(gesture?.id===e.pointerId)close(true);});
inner.addEventListener('lostpointercapture',onEnd);
inner.addEventListener('dragstart',e=>e.preventDefault());
// Keyboard access uses the same bounded aperture; it also closes on key release.
inner.addEventListener('keydown',e=>{
 if(e.target!==inner||!ready())return;
 if(e.key==='Enter'||e.key===' '){
   e.preventDefault();if(e.repeat||keyHeld||gesture)return;
   keyHeld=e.key;setPoint(bounds.left+bounds.width*.5,bounds.top+bounds.height*.4);open();return;
 }
 if(!keyHeld)return;
 const d={ArrowLeft:[-45,0],ArrowRight:[45,0],ArrowUp:[0,-45],ArrowDown:[0,45]}[e.key];
 if(d){e.preventDefault();setPoint(clamp(point.x+d[0],bounds.left,bounds.left+bounds.width-1),clamp(point.y+d[1],bounds.top,bounds.top+bounds.height-1));}
});
window.addEventListener('keyup',e=>{if(keyHeld&&e.key===keyHeld){e.preventDefault();close();}});
inner.addEventListener('blur',()=>{if(keyHeld)close();});
window.addEventListener('scroll',()=>{if(gesture||keyHeld||cells.size)close(true);
 if(!active&&!timer&&scrollY>bounds.height*.25)return;
 bounds=inner.getBoundingClientRect();layer.style.top=bounds.top+'px';layer.style.left=bounds.left+'px';scheduleCycle();},{passive:true});
window.addEventListener('resize',()=>{if(automatic() && inner.getBoundingClientRect().width===bounds.width && scrollY>0)return; close(true);layout();},{passive:true});
document.addEventListener('portrait-intro',layout);
document.addEventListener('visibilitychange',()=>{if(document.hidden)close(true);else scheduleCycle();});
window.addEventListener('blur',()=>close(true));
reduce.addEventListener('change',()=>{close(true);scheduleCycle();});
if('ResizeObserver'in window)new ResizeObserver(()=>{if(!returning)layout();}).observe(inner);
layout();visible(false);
})();
