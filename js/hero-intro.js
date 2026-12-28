// Entrada em camadas. Preserva os textos e as transformações originais dos paths.
(()=>{
 const hero=document.querySelector('#inicio');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!hero||reduced.matches||!Element.prototype.animate)return;
 const glyphs=[...hero.querySelectorAll('.victory-name-art path')];
 const units=glyphs.map((node,i)=>({node,delay:100+Math.abs(i-(glyphs.length-1)/2)*43,glyph:true}));
 for(const [selector,start] of [['.victory-micro span',60],['.victory-specialties p',390],['.victory-bottom span,.victory-edition',490]]){
   hero.querySelectorAll(selector).forEach((node,i)=>units.push({node,delay:start+42*i}));
 }
 const animations=[];
 let started=false;
 hero.dataset.heroEntry='pending';
 for(const {node} of units)node.style.opacity='0';
 function complete(){
   started=true;
   hero.dataset.heroEntry='complete';
   for(const animation of animations)animation.cancel();
   for(const {node} of units)node.style.removeProperty('opacity');
 }
 function play(){
   if(started)return;
   started=true;
   if(reduced.matches){complete();return;}
   hero.dataset.heroEntry='playing';
   for(const {node,delay,glyph} of units){
     const frames=glyph
       ? [{opacity:0,translate:'0 28%'},{opacity:1,translate:'0 -2%',offset:.75},{opacity:1,translate:'0 0'}]
       : [{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}];
     try{
       animations.push(node.animate(frames,{delay,duration:glyph?500:380,easing:'cubic-bezier(.2,.75,.22,1)',fill:'both'}));
     }catch{node.style.removeProperty('opacity');}
   }
   Promise.all(animations.map(a=>a.finished.catch(()=>{}))).then(complete);
 }
 const loader=document.getElementById('loader');if(loader){const observer=new MutationObserver(()=>{if(['opening','logo-center','logo-flight','navbar','typing','complete'].includes(loader.dataset.phase)){observer.disconnect();play();}});observer.observe(loader,{attributes:true,attributeFilter:['data-phase']});}
 document.addEventListener('portrait-intro',play,{once:true});if(document.documentElement.classList.contains('intro-complete'))play();setTimeout(play,11500);reduced.addEventListener('change',()=>{if(reduced.matches)complete();});
})();
