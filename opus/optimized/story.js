
(() => {
  // A LP controla o progresso dos dois formatos sem capturar roda ou toque.
  for (const suffix of ['', '-mobile']) {
    const section = document.getElementById('opus-story-section'+suffix);
    const frame = document.getElementById('opus-story-frame'+suffix);
    if (!frame || !section) continue;
    let pending=0, range=0, observer;
    function sync(){
      pending=0;
      if (!range || !section.offsetWidth) return;
      const y=Math.min(range,Math.max(0,-section.getBoundingClientRect().top));
      if (frame._storyY===y) return;
      frame._storyY=y;
      frame.contentWindow.scrollTo(0,y);
    }
    function queue(){if(!pending)pending=requestAnimationFrame(sync)}
    function measure(){
      if (!section.offsetWidth) return;
      const doc=frame.contentDocument;
      if (!doc?.body) return;
      const h=window.innerHeight;
      frame.style.height=h+'px';
      frame._storyY=null;
      range=Math.max(0,doc.documentElement.scrollHeight-h);
      section.style.height=(range+h)+'px';
      queue();
    }
    function setup(){
      observer?.disconnect();
      if(!frame.hasAttribute('srcdoc'))return;
      const doc=frame.contentDocument;
      if(!doc?.body){section.classList.add('story-active');return}
      observer=new ResizeObserver(measure);
      observer.observe(doc.body);
      observer.observe(frame);
      measure();
    }
    frame.addEventListener('load',setup);
    window.addEventListener('scroll',queue,{passive:true});
    window.addEventListener('resize',measure);
    const mq=matchMedia('(max-width:767px)');
    function selectFormat(){
      if (mq.matches === Boolean(suffix)) {
        section.style.overflow='clip';
        frame.style.position='sticky';
        frame.style.top='0';
        frame.srcdoc=frame.dataset.story;
      } else {
        observer?.disconnect();
        range=0;
        frame.removeAttribute('srcdoc');
      }
    }
    mq.addEventListener('change',selectFormat);
    selectFormat();
  }
})();
