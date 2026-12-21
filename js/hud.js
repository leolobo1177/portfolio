/* V20: cruzes independentes, brilho e ruído localizado. */
(()=>{
 'use strict';
 const canvas=document.querySelector('#hud-canvas'), hero=document.querySelector('#inicio'), ctx=canvas.getContext('2d');if(!ctx)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let w=1,h=1,dpr=1,cells=[],points=[],bars=[],pointer=null,visible=true,raf=0,last=0,noiseAt=0;
 const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
 function resize(){const r=canvas.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);dpr=Math.min(1.5,devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const gap=w<700?40:49;cells=[];for(let y=gap/2,i=0;y<h+gap;y+=gap,i++)for(let x=gap/2,j=0;x<w+gap;x+=gap,j++)cells.push({x,y,size:i%4===0&&j%4===0?8:2.4,phase:rnd(0,Math.PI*2),speed:rnd(.3,1.1),rot:Math.random()<.18});points=Array.from({length:24},()=>({x:rnd(0,w),y:rnd(0,h),phase:rnd(0,8),period:rnd(3,8)}));bars=Array.from({length:9},()=>({x:rnd(0,w),y:rnd(0,h),phase:rnd(0,7),period:rnd(4,9)}));draw(0);wake();}
 function cross(x,y,r,angle,color,glow=0){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.strokeStyle=color;ctx.lineWidth=r>4?1.2:1;ctx.shadowColor='#4ac8ff';ctx.shadowBlur=glow;ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.moveTo(0,-r);ctx.lineTo(0,r);ctx.stroke();ctx.restore();}
 function draw(now){const t=now/1000;ctx.clearRect(0,0,w,h);const p=pointer;const radius=w<700?105:155;let affected=0;for(const c of cells){const dist=p?Math.hypot(c.x-p.x,c.y-p.y):Infinity;const wave=Math.max(0,Math.sin(c.x*.008+c.y*.006-t*.8));const pulse=Math.pow(wave,9);const local=dist<radius&&!motion.matches;let x=c.x,y=c.y,r=c.size,angle=c.rot&&!motion.matches?Math.sin(t*c.speed+c.phase)*.8:0;let alpha=c.size>4?.46:.23;alpha+=pulse*.26;if(local){affected++;const a=1-dist/radius;x+=rnd(-7,7)*a;y+=rnd(-5,5)*a;angle+=rnd(-1,1)*a;alpha=Math.min(.95,alpha+a*.55);if(Math.random()<a*.18)continue;if(Math.random()<a*.32){ctx.fillStyle=`rgba(92,208,255,${a*.65})`;ctx.fillRect(x+rnd(-8,8),y,rnd(2,19),rnd(1,3));}}cross(x,y,r,angle,`rgba(${local?'174,235,255':'111,192,243'},${alpha})`,local?6:pulse>0.65?5:0);}
 for(const q of points){const phase=(t+q.phase)%q.period;if(!motion.matches&&phase<.32){ctx.fillStyle='#b8edff';ctx.shadowColor='#48aaff';ctx.shadowBlur=7;ctx.fillRect(q.x,q.y,2,2);ctx.shadowBlur=0;}}
 for(const q of bars){const phase=(t+q.phase)%q.period;if(!motion.matches&&phase<.15){ctx.save();ctx.translate(q.x,q.y);ctx.rotate(-Math.PI/4);ctx.globalAlpha=.5;ctx.fillStyle='#c7f1ff';ctx.shadowColor='#4dbbff';ctx.shadowBlur=8;ctx.fillRect(-10,-2,20,4);ctx.restore();}}
 if(p&&!motion.matches){for(let i=0;i<37;i++){const a=rnd(0,Math.PI*2),d=Math.sqrt(Math.random())*radius,x=p.x+Math.cos(a)*d,y=p.y+Math.sin(a)*d,opacity=(1-d/radius)*rnd(.15,.6);ctx.fillStyle=`rgba(115,213,255,${opacity})`;ctx.fillRect(x,y,rnd(1,18),rnd(1,2.6));}}
 canvas.dataset.hover=String(!!p);canvas.dataset.affected=String(affected);
 }
 function frame(now){raf=0;if(!visible||document.hidden||document.documentElement.classList.contains('hero-covered'))return;if(now-last>=32){draw(now);last=now;}if(!motion.matches)raf=requestAnimationFrame(frame);}
 function wake(){if(visible&&!document.hidden&&!raf&&!document.documentElement.classList.contains('hero-covered')){raf=requestAnimationFrame(frame);}}
 hero.addEventListener('pointermove',e=>{if(motion.matches||e.pointerType==='touch'||document.body.classList.contains('is-loading'))return;const r=canvas.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};wake();});
 hero.addEventListener('pointerleave',()=>{pointer=null;wake();});
 if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();else{pointer=null;cancelAnimationFrame(raf);raf=0;}}).observe(hero);
 document.addEventListener('hero-coverage',()=>{pointer=null;if(document.documentElement.classList.contains('hero-covered')){cancelAnimationFrame(raf);raf=0;}else wake();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else wake();});
 motion.addEventListener('change',()=>{pointer=null;draw(0);wake();});
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(canvas);else addEventListener('resize',resize);resize();
})();
