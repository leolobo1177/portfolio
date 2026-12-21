/* V52 — entrada de todos os caracteres do hero, incluindo as microlegendas. */
(()=>{'use strict';
 const hero=document.querySelector('#inicio');if(!hero)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');if(reduced.matches||!Element.prototype.animate)return;
 const groups=[...hero.querySelectorAll('.victory-micro span,.victory-specialties p>span,.victory-bottom span,.victory-edition')];
 const glyphs=[...hero.querySelectorAll('.victory-name-art path')];
 const units=[];let started=false;
 // Mantém o texto, espaços, quebras, semântica e layout originais.
 function split(el){const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);const parts=[];for(const node of nodes){if(!node.nodeValue.trim())continue;const frag=document.createDocumentFragment();for(const c of Array.from(node.nodeValue)){if(/\s/u.test(c)){frag.append(document.createTextNode(c));continue;}const span=document.createElement('span');span.className='hero-entry-char';span.textContent=c;frag.append(span);parts.push(span);}node.replaceWith(frag);}return parts;}
 // Microtextos e títulos entram em etapas, sem depender da CDN.
 groups.forEach((el,i)=>{const base=el.closest('.victory-micro')?50+i*45:el.closest('.victory-specialties')?330:el.closest('.victory-bottom')?480+i*22:690;split(el).forEach((node,j)=>units.push({node,delay:base+j*12,svg:false}));});
 glyphs.forEach((node,i)=>{node.classList.add('hero-entry-glyph');units.push({node,delay:150+i*44,svg:true});});
 hero.dataset.heroEntry='pending';
 function complete(){hero.dataset.heroEntry='complete';units.forEach(({node})=>node.getAnimations().forEach(a=>a.cancel()));}
 function play(){if(started)return;started=true;if(reduced.matches){complete();return;}hero.dataset.heroEntry='playing';for(const {node,delay,svg} of units){const frames=svg?[{opacity:0},{opacity:.86,offset:.31},{opacity:.27,offset:.45},{opacity:1}]:[{opacity:0,transform:'translateY(5px)'},{opacity:.85,transform:'translateY(-1px)',offset:.48},{opacity:1,transform:'translateY(0)'}];try{const a=node.animate(frames,{delay,duration:svg?480:270,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'});a.finished.catch(()=>{});}catch{node.style.opacity='1';}}setTimeout(complete,Math.max(...units.map(u=>u.delay),0)+540);}
 // Os caracteres aparecem durante a revelação, antes da chegada do logo ao navbar.
 const loader=document.getElementById('loader');if(loader){const observer=new MutationObserver(()=>{if(['opening','logo-center','logo-flight','navbar','typing','complete'].includes(loader.dataset.phase)){observer.disconnect();play();}});observer.observe(loader,{attributes:true,attributeFilter:['data-phase']});}
 document.addEventListener('portrait-intro',play,{once:true});if(document.documentElement.classList.contains('intro-complete'))play();setTimeout(play,11500);reduced.addEventListener('change',()=>{if(reduced.matches)complete();});
})();
