/* V47 — HEX GRID 1.5 / Trace Reveal, derivado dos dois presets enviados.
 * Os dois presets usam Canvas 2D no original. Agendamento limitado e pausa fora da tela. */
(()=>{'use strict';
const presets={"neon": {"theme": "neon", "bg": "#05080c", "hover": null, "trace": null, "mode": "reveal", "fillOpacity": 1, "strokeOpacity": 1, "animationSpeed": 4.75, "playing": true}, "silver": {"theme": "silver", "bg": "#ededed", "hover": "#383838", "trace": "#3d3d3d", "mode": "reveal", "fillOpacity": 1, "strokeOpacity": 1, "animationSpeed": 1, "playing": true}};
presets.skills={theme:"ice",bg:"#09275a",hover:"#79c9ff",trace:"#438fdf",mode:"reveal",fillOpacity:.55,strokeOpacity:.65,animationSpeed:1.5,playing:true};
presets.statement={...presets.skills, bg:"#07162c",fillOpacity:1,strokeOpacity:1,animationSpeed:1,playing:true};
presets.profile={...presets.silver}; // Último preset Silver enviado: #ededed / #383838 / #3d3d3d.
presets.hud={theme:'neon',bg:'#0b1b30',hover:'#78caff',trace:'#408fe2',mode:'reveal',fillOpacity:0,strokeOpacity:.5,animationSpeed:4.75,playing:true};
// Todos os presets usam o relógio do Hero, inclusive as fichas dos cases.
for(const preset of Object.values(presets))preset.animationSpeed=presets.neon.animationSpeed;
presets.continuous={...presets.neon};
const SQ=Math.sqrt(3),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
const rgb=s=>s.match(/\w\w/g).map(x=>parseInt(x,16)/255),css=c=>`rgb(${c.map(x=>Math.round(clamp(x)*255)).join(',')})`;
const themes={
 neon:{bg:'191c20',tile:'26292e',edge:'414955',light:'168dff',core:'b5e3ff',glow:1,boost:1},
 ice:{bg:'09285e',tile:'123f88',edge:'437ac3',light:'91ccff',core:'f0fbff',glow:1.12,boost:1},
 silver:{bg:'aeb4bd',tile:'d5d8dd',edge:'959ca6',light:'383e47',core:'242a32',glow:0,boost:.8},
 black:{bg:'070809',tile:'111315',edge:'2d3035',light:'727780',core:'777d86',glow:0,boost:.85}
};

const motion=matchMedia('(prefers-reduced-motion: reduce)');
const loader=document.querySelector('#loader');
function mount(stage,config){
 const isStatement=stage.dataset.tracePreset==='statement',continuous=stage.dataset.tracePreset==='continuous';
 const fps=20;
 const canvas=stage.querySelector('canvas'),ctx=canvas.getContext('2d');if(!ctx)return;
 const interaction=stage.closest('dialog')||stage.parentElement, isCase=interaction.matches('dialog'),isHero=interaction.matches('.hero-inner');
 const state={...themes[config.theme]};for(const k of ['bg','tile','edge','light','core'])state[k]=rgb(state[k]);
 if(config.bg){const c=rgb(config.bg.slice(1));state.tile=state.tile.map((v,i)=>clamp(c[i]+v-state.bg[i]));state.bg=c;}
 if(config.trace){state.light=rgb(config.trace.slice(1));state.core=state.light.map(v=>mix(v,1,.65));}
 state.hover=config.hover?rgb(config.hover.slice(1)):[...state.light];
 let caseTheme='';function syncPalette(){if(!interaction.matches('.project-dialog'))return;const next=interaction.dataset.caseTheme||'light';if(next===caseTheme)return;caseTheme=next;const dark=next==='dark';const colors=dark?{bg:'061327',tile:'0c2340',edge:'234c7a',light:'368fe1',core:'b6e3ff',hover:'78caff'}:{bg:'ededed',tile:'ffffff',edge:'959ca6',light:'3d3d3d',core:'b5b5b5',hover:'383838'};for(const k of Object.keys(colors))state[k]=rgb(colors[k]);state.glow=dark?.45:0;stage.dataset.theme=dark?'neon':'silver';dirty=true;}
 const {fillOpacity,animationSpeed}=config;stage.dataset.animationSpeed=String(animationSpeed); const strokeOpacity=config.strokeOpacity*Number(stage.dataset.traceOpacity||1);
 const pointer={x:-1000,y:-1000,power:0},pulse={x:-1000,y:-1000,r:0,a:0};let target={...pointer};
 let width=1,height=1,revealEdges=[],revealCells=[],time=0,pulseStart=-1,raf=0,last=0,lastDraw=0,dirty=true,intersecting=false,allocated=false;
 stage.dataset.theme=config.theme;stage.dataset.mode='reveal';stage.dataset.engine='Canvas 2D / Trace Reveal';
 function active(){return !document.hidden&&(isCase?interaction.open&&!interaction.classList.contains('is-travel'):intersecting&&!document.body.classList.contains('project-opened')&&!document.body.classList.contains('skill-open')&&!document.body.classList.contains('about-opened')&&(!isHero||!document.documentElement.classList.contains('hero-covered')));}
 function intro(){return document.body.classList.contains('is-loading');}
 function warm(){return intro()&&!['opening','logo-center','logo-flight','navbar','typing','complete'].includes(loader?.dataset.phase);}
 function resize(){if(!active())return;const rect=stage.getBoundingClientRect();if(rect.width<1||rect.height<1)return;
  const w=rect.width,h=rect.height,dpr=Math.min(devicePixelRatio||1,1.25,Math.sqrt(1100000/(w*h)));
  const cw=Math.max(1,Math.round(w*dpr)),ch=Math.max(1,Math.round(h*dpr));
  if(allocated&&width===w&&height===h&&canvas.width===cw&&canvas.height===ch)return;
  width=w;height=h;canvas.width=cw;canvas.height=ch;ctx.setTransform(cw/w,0,0,ch/h,0,0);buildReveal();allocated=true;dirty=true;
 }
 function hash(a,b){const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)}
function buildReveal(){
 revealEdges=[];revealCells=[];const seen=new Set(),r=width<600?25:Math.max(28,Math.min(43,width/30)),dx=1.5*r,dy=SQ*r;
 const key=(x,y)=>`${Math.round(x*100)},${Math.round(y*100)}`;
 for(let i=-2;i<width/dx+2;i++)for(let j=-2;j<height/dy+2;j++){
  const x=i*dx,y=(j+((i%2+2)%2)*.5)*dy,points=[],path=new Path2D();
  for(let k=0;k<6;k++){const a=k*Math.PI/3,px=x+r*Math.cos(a),py=y+r*Math.sin(a);points.push([px,py]);k?path.lineTo(px,py):path.moveTo(px,py);}path.closePath();revealCells.push({x,y,path,seed:hash(i,j)});
  for(let k=0;k<6;k++){const a=points[k],b=points[(k+1)%6],id=[key(...a),key(...b)].sort().join('|');if(seen.has(id))continue;seen.add(id);const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;revealEdges.push({a,b,x:mx,y:my,seed:hash(mx/r,my/r)});}
 }
}
function smooth(a,b,x){const f=clamp((x-a)/(b-a));return f*f*(3-2*f);}
// V65: same Trace Reveal geometry, with a live palette and transparent base in the statement.
 const statementDark={tile:rgb('123f88'),light:rgb('438fdf'),core:rgb('c2e5ff'),hover:rgb('79c9ff')};
 const statementSilver={tile:rgb('ffffff'),light:rgb('3d3d3d'),core:rgb('9e9e9e'),hover:rgb('383838')};
 function statementPalette(){
  if(!isStatement)return;
  const t=clamp(Number(interaction.dataset.statementColor||0));
  // Darker strokes arrive before the surface is fully silver.
  const edgeT=smooth(.22,.72,t);
  for(const k of ['tile','light','core','hover'])state[k]=statementDark[k].map((v,i)=>mix(v,statementSilver[k][i],k==='tile'?t:edgeT));
  state.glow=.42*(1-edgeT);
 }
 // A paleta muda sem reiniciar a geometria, o relógio ou o canvas.
 const palettes={
 hero:{tile:rgb('101316'),light:rgb('168dff'),core:rgb('b5e3ff'),hover:rgb('168dff'),glow:1,strength:1,fill:1},
 skills:{tile:rgb('123f88'),light:rgb('438fdf'),core:rgb('bddeff'),hover:rgb('79c9ff'),glow:1.12,strength:.52,fill:.55},
 silver:{tile:rgb('ffffff'),light:rgb('3d3d3d'),core:rgb('b5b5b5'),hover:rgb('383838'),glow:0,strength:1,fill:1}
 };
 let strength=1,surfaceFill=1;
 function continuousPalette(){
  if(!continuous)return;
  const a=palettes[stage.dataset.paletteFrom]||palettes.hero,b=palettes[stage.dataset.paletteTo]||a,t=clamp(Number(stage.dataset.paletteProgress)||0);
  for(const k of ['tile','light','core','hover'])state[k]=a[k].map((v,i)=>mix(v,b[k][i],t));
  state.glow=mix(a.glow,b.glow,t);strength=mix(a.strength,b.strength,t);surfaceFill=mix(a.fill,b.fill,t);
 }
 function drawReveal(){
 statementPalette();continuousPalette();
 ctx.clearRect(0,0,width,height);ctx.globalAlpha=1;
 if(!isStatement&&!continuous){ctx.fillStyle=css(state.bg);ctx.fillRect(0,0,width,height);}
 const rect=stage.getBoundingClientRect(), margin=110, y0=Math.max(-margin,-rect.top-margin), y1=Math.min(height+margin,innerHeight-rect.top+margin);
 const t=time*.38,span=Math.min(width,height),rx=Math.max(105,width*.18),ry=Math.max(140,height*.37),zones=[[-.035+.16*Math.sin(t*.68),.43+.28*Math.sin(t*.79+1)],[.82+.17*Math.sin(t*.65+1.6),.48+.29*Math.sin(t*.89+2.8)],[.48+.23*Math.sin(t*.52+3.4),.36+.32*Math.cos(t*.81)]];
 function field(x,y){let v=0;for(let i=0;i<zones.length;i++){const [zx,zy]=zones[i],dx=(x-zx*width)/rx,dy=(y-zy*height)/ry;v=Math.max(v,Math.exp(-(dx*dx+dy*dy)*.85)*(i===2?.68+.22*Math.sin(t*1.2):1));}const noise=.13*Math.sin(x*.024+y*.015+t*1.4)+.10*Math.sin(x*.013-y*.025-t*.9);const local=pointer.power>.001?Math.exp(-((x-pointer.x)**2+(y-pointer.y)**2)/(2*120**2))*pointer.power:0;const ring=pulse.a>.001?Math.exp(-((Math.hypot(x-pulse.x,y-pulse.y)-pulse.r)**2)/(2*48**2))*pulse.a:0;return {v:clamp(v+noise+local*.95+ring*.8),local:clamp(local)};}
 // Reveal a little surface texture only in illuminated regions. Base and lines remain independent.
 if(fillOpacity>0){ctx.fillStyle=css(state.tile);for(const c of revealCells){if(c.y<y0||c.y>y1)continue;const f=field(c.x,c.y).v;ctx.globalAlpha=(isStatement?.08:.12)*surfaceFill*smooth(.42,.95,f);if(ctx.globalAlpha>0)ctx.fill(c.path);}ctx.globalAlpha=1;}
 if(fillOpacity<1){ctx.globalCompositeOperation='destination-in';ctx.globalAlpha=fillOpacity;ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;}
 if(strokeOpacity<=0)return;
 ctx.lineCap='round';
 for(const e of revealEdges){if(e.y<y0||e.y>y1)continue;const f=field(e.x,e.y),v=clamp(f.v+(e.seed-.5)*.14),amount=smooth(.26,.62,v),energy=smooth(.42,.96,v);if(amount<.015)continue;
  // The path grows and retracts along each edge, instead of fading a whole hexagon in.
  const a=e.seed>.5?e.a:e.b,b=e.seed>.5?e.b:e.a,ex=mix(a[0],b[0],amount),ey=mix(a[1],b[1],amount);
  const light=state.light.map((c,i)=>mix(c,state.hover[i],f.local)),col=light.map((c,i)=>mix(c,mix(state.core[i],state.hover[i],f.local),energy*.62));
  ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(ex,ey);ctx.strokeStyle=css(col);ctx.lineWidth=1+energy*.65;
  ctx.globalAlpha=strokeOpacity*strength*(.09+energy*.84)*amount;
  if(state.glow>.01){ctx.shadowColor=css(light);ctx.shadowBlur=(2+energy*8)*state.glow;}
  ctx.stroke();ctx.shadowBlur=0;
  if(energy>.62&&state.glow>.01){ctx.globalAlpha=strokeOpacity*strength*(energy-.62)*.9;ctx.lineWidth=.65;ctx.strokeStyle=css(state.core);ctx.stroke();}
  if(energy>.36&&e.seed>.57){const d=(.5+.5*Math.sin(time*.9+e.seed*67))*amount;ctx.globalAlpha=strokeOpacity*strength*.45*energy;ctx.fillStyle=css(light);ctx.beginPath();ctx.arc(mix(a[0],b[0],d),mix(a[1],b[1],d),.8,0,Math.PI*2);ctx.fill();}
 }
 ctx.globalAlpha=1;ctx.lineCap='butt';
}

 function frame(now){raf=0;if(!active())return;if(!allocated)resize();if(!allocated)return;
  const animate=config.playing&&!motion.matches&&!warm();
  const dt=last?Math.min((now-last)/1000,.12):0;last=now;
  if(animate){time+=dt*animationSpeed;const f=1-Math.exp(-dt*8);for(const k of ['x','y','power'])pointer[k]=mix(pointer[k],target[k],f);
   if(pulseStart>=0){const p=clamp((now-pulseStart)/1500);pulse.r=Math.hypot(width,height)*.78*(1-(1-p)**2);pulse.a=(1-p)**2;if(p===1)pulseStart=-1;}dirty=true;}
  if(dirty&&(lastDraw===0||now-lastDraw>=1000/fps-1)){drawReveal();lastDraw=now;dirty=false;}
  if(animate||dirty)raf=requestAnimationFrame(frame);
 }
 function sync(){syncPalette();if(!active()){cancelAnimationFrame(raf);raf=0;last=0;target.power=pointer.power=0;pulseStart=-1;pulse.a=0;return;}resize();if(!raf){last=0;lastDraw=0;raf=requestAnimationFrame(frame);}}
 function pos(e){const r=stage.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
 function skip(e){return e.target.closest?.('button,input,textarea,select,a');}
 interaction.addEventListener('pointermove',e=>{if(motion.matches||skip(e)){target.power=0;return;}const p=pos(e);if(target.power===0&&pointer.power<.03)Object.assign(pointer,p);target={...p,power:1};},{passive:true});
 interaction.addEventListener('pointerleave',()=>target.power=0);
 interaction.addEventListener('pointerdown',e=>{if(motion.matches||skip(e))return;Object.assign(pulse,pos(e),{r:0,a:1});pulseStart=performance.now();},{passive:true});
 interaction.addEventListener('pointerup',e=>{if(e.pointerType==='touch')target.power=0;});interaction.addEventListener('pointercancel',()=>target.power=0);
 if(!isCase){if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{intersecting=e.isIntersecting;sync();}).observe(stage);else intersecting=true;}
 else new MutationObserver(sync).observe(interaction,{attributes:true,attributeFilter:['open','class','data-case-theme']});
 new ResizeObserver(()=>{if(active()){resize();sync();}}).observe(stage);
 if(continuous)new MutationObserver(()=>{dirty=true;if(active()&&!raf)raf=requestAnimationFrame(frame);}).observe(stage,{attributes:true,attributeFilter:['data-palette-from','data-palette-to','data-palette-progress']});
 const scrollTarget=isCase?interaction:window;scrollTarget.addEventListener('scroll',()=>{if(active()){dirty=true;if(!raf)raf=requestAnimationFrame(frame);}},{passive:true});
 document.addEventListener('visibilitychange',sync);document.addEventListener('hero-coverage',sync);
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
 if(loader)new MutationObserver(sync).observe(loader,{attributes:true,attributeFilter:['data-phase']});
 motion.addEventListener('change',()=>{target.power=pointer.power=0;pulse.a=0;pulseStart=-1;dirty=true;sync();});sync();
}
 const finale=document.querySelector('.portfolio-finale'), projects=document.querySelector('#projetos'), footerCard=document.querySelector('#contato .contact-card');
 if(finale&&projects&&footerCard){const syncHeight=()=>finale.style.setProperty('--finale-trace-height',`${Math.ceil(projects.offsetHeight+footerCard.offsetHeight*48/780+2)}px`);syncHeight();new ResizeObserver(syncHeight).observe(projects);new ResizeObserver(syncHeight).observe(footerCard);}
 document.querySelectorAll('[data-trace-preset]').forEach(layer=>{try{mount(layer,presets[layer.dataset.tracePreset]);}catch(e){console.warn('Trace Reveal:',e);}});
})();
