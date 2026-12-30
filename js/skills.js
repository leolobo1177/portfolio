(() => {
  'use strict';

  const specialties = [
    {
      name: 'Designer',
      word: 'DESIGN',
      caption: 'Identidade visual e direção criativa.',
      heading: 'Ideias que ganham forma.',
      description: 'Crio logotipos e identidades visuais. Para campanhas, desenvolvo a arte principal e adapto o conceito para posts, carrosséis, banners e e-mails.',
      tools: ['Photoshop', 'Illustrator', 'Direção de arte'],
      softwareLevels: [['Photoshop', 70], ['Illustrator', 68], ['Figma', 56]],
      labels: ['Conceito', 'Composição', 'Tipografia', 'Cor', 'Identidade', 'Estratégia'],
      values: [92, 94, 87, 93, 90, 85]
    },
    {
      name: 'UX/UI Designer',
      word: 'UX/UI',
      caption: 'Experiências digitais claras e intuitivas.',
      heading: 'Interfaces feitas para pessoas.',
      description: 'Desenho fluxos de navegação e wireframes. No Figma, monto protótipos interativos de sites e aplicativos para testar tarefas como buscar um produto e finalizar uma compra.',
      tools: ['Figma', 'Prototipação', 'Design de interfaces'],
      softwareLevels: [['Figma', 70], ['Adobe XD', 58], ['Miro', 52]],
      labels: ['Interface', 'Fluxos', 'Protótipos', 'Sistemas', 'Usabilidade', 'Estratégia'],
      values: [94, 86, 91, 84, 88, 85]
    },
    {
      name: 'Motion Designer',
      word: 'MOTION',
      caption: 'Animação, ritmo e narrativa visual.',
      heading: 'Movimento que comunica.',
      description: 'Edito vídeos para Reels, anúncios e apresentações de produtos. Animo logotipos, textos e ilustrações e sincronizo cortes e transições com o áudio.',
      tools: ['After Effects', 'Premiere', 'Blender'],
      softwareLevels: [['After Effects', 70], ['Premiere', 64], ['Blender', 52]],
      labels: ['Animação', 'Ritmo', 'Narrativa', 'Edição', 'Composição', 'Expressão'],
      values: [92, 92, 87, 90, 91, 88]
    },
    {
      name: 'Desenvolvedor Web',
      word: 'WEB',
      caption: 'Do layout à experiência interativa.',
      heading: 'Código que dá vida ao design.',
      description: 'Desenvolvo sites institucionais, landing pages e vitrines de e-commerce com WordPress, HTML, CSS e JavaScript. Adapto menus, formulários e animações para celular, tablet e desktop.',
      tools: ['HTML / CSS / JS', 'WordPress', 'GSAP / Three.js'],
      softwareLevels: [['HTML / CSS / JS', 68], ['WordPress', 70], ['GSAP / Three.js', 58]],
      labels: ['Front-end', 'Animação', 'Responsivo', 'WordPress', 'Interação', 'Performance'],
      values: [92, 90, 93, 94, 92, 84]
    }
  ];

  const english=document.documentElement.lang==='en';
  if(english){
    const copy=[
      ['Designer','Visual identity and creative direction.','Ideas take shape.','I design logos and visual identities. For campaigns, I create the key visual and adapt it for social posts, carousels, banners and emails.','Concept,Composition,Typography,Color,Identity,Strategy'],
      ['UX/UI Designer','Clear, intuitive digital experiences.','Interfaces for people.','I map user flows and sketch wireframes. In Figma, I build interactive website and app prototypes to test tasks like finding a product and checking out.','Interface,Flows,Prototypes,Systems,Usability,Strategy'],
      ['Motion Designer','Animation, rhythm and visual storytelling.','Motion with meaning.','I edit videos for Reels, ads and product demos. I animate logos, type and illustrations, timing cuts and transitions to the audio.','Animation,Rhythm,Storytelling,Editing,Composition,Expression'],
      ['Web Developer','From layout to interaction.','Code brings design to life.','I build company websites, landing pages and online storefronts with WordPress, HTML, CSS and JavaScript. I adapt menus, forms and animations for phones, tablets and desktops.','Front-end,Animation,Responsive,WordPress,Interaction,Performance']
    ];
    copy.forEach(([name,caption,heading,description,labels],i)=>Object.assign(specialties[i],{name,caption,heading,description,labels:labels.split(',')}));
  }
  const section = document.getElementById('habilidades');
  if (!section) return;

  const tabs = [...section.querySelectorAll('.skills-tab')];
  const prevBtn = section.querySelector('.skill-prev');
  const nextBtn = section.querySelector('.skill-next');
  const current = section.querySelector('#skill-current');
  const roleTitle = section.querySelector('#skills-role-title');
  const roleCaption = section.querySelector('#skills-role-caption');
  const tools = section.querySelector('#skills-tools');
  const word = section.querySelector('#skills-word');
  const heading = section.querySelector('#skills-heading');
  const description = section.querySelector('#skills-description');
  const panel = section.querySelector('#skills-panel');
  const levels = section.querySelector('#skills-levels');
  const showcase = section.querySelector('.skills-showcase');
  let character = section.querySelector('#skills-character');
  const caption = section.querySelector('#skills-showcase-caption');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ns = 'http://www.w3.org/2000/svg';
  const radarGrid = section.querySelector('#radar-grid');
  const radarShape = section.querySelector('#radar-shape');
  const radarLabels = section.querySelector('#radar-labels');
  const radarDescription = section.querySelector('#radar-description');

  let index = 0;
  const wide = matchMedia('(min-width:768px)');
  const portraits = [character];
  const pending = new Map();
  const originals = ['persona-1','skills-ux-ui-v97','skills-motion-v97','skills-dev-v97'];
  let near = false;

  // Keep the decoded elements so switching tabs never clears the current frame.
  function prepare(n, priority) {
    const img = portraits[n] ||= new Image(1086,1448);
    img.fetchPriority = priority;
    if (pending.has(n)) return pending.get(n);
    img.loading = 'eager';
    img.decoding = 'async';
    img.className = 'skills-character';
    img.alt = 'Leonardo Lobo — ' + specialties[n].name;
    if (!img.hasAttribute('src')) img.src = 'assets/skills-portrait-' + n + '.webp';
    const ready = img.decode().catch(() => {
      if (img.naturalWidth) return;
      img.src = 'assets/' + originals[n] + '.png';
      return img.decode();
    }).then(() => img).catch(() => {
      pending.delete(n);
      return null;
    });
    pending.set(n, ready);
    return ready;
  }

  async function showPortrait(n) {
    if (!wide.matches) return;
    const img = await prepare(n, 'high');
    if (!img || n !== index || img === character || !wide.matches) return;
    img.id = 'skills-character';
    character.replaceWith(img);
    character = img;
  }

  function warmPortraits() {
    if (!near || !wide.matches) return;
    showPortrait(index);
    if (!navigator.connection?.saveData) {
      specialties.forEach((_,n) => { if (n !== index) prepare(n, 'low'); });
    }
  }
  wide.addEventListener('change', warmPortraits);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near = true;
      observer.disconnect();
      warmPortraits();
    }, {rootMargin:'1600px 0px'});
    observer.observe(section);
  } else {
    near = true;
    warmPortraits();
  }
  let radarFrame = 0;

  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    parent.appendChild(el);
    return el;
  }

  function point(i, r) {
    return [
      170 + Math.cos(-Math.PI / 2 + i * Math.PI / 3) * r,
      145 + Math.sin(-Math.PI / 2 + i * Math.PI / 3) * r
    ];
  }

  function points(values, t = 1) {
    return values.map((v, i) => point(i, 95 * v / 100 * t).join(',')).join(' ');
  }

  function buildGrid() {
    radarGrid.replaceChildren();
    for (let k = 1; k <= 4; k += 1) {
      svgEl('polygon', { points: points(Array(6).fill(k * 25)) }, radarGrid);
    }
    for (let i = 0; i < 6; i += 1) {
      const [x, y] = point(i, 95);
      svgEl('line', { x1: 170, y1: 145, x2: x, y2: y }, radarGrid);
    }
  }

  function animatePanel(targets, direction = 'left') {
    if (reduced) return;
    const fromX = direction === 'left' ? -26 : 26;
    targets.forEach((target, n) => {
      if (!target) return;
      target.getAnimations().forEach(anim => anim.cancel());
      target.animate(
        [
          { opacity: 0, transform: `translateX(${fromX}px)` },
          { opacity: 1, transform: 'translateX(0)' }
        ],
        {
          duration: 340,
          delay: n * 55,
          easing: 'cubic-bezier(.22,.7,.2,1)',
          fill: 'both'
        }
      );
    });
  }

  function animateWord() {
    if (reduced) return;
    showcase.getAnimations().forEach(anim => anim.cancel());
    showcase.animate(
      [
        { opacity: 0.78, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      { duration: 360, easing: 'ease-out', fill: 'both' }
    );
  }

  function animateRadar(values) {
    cancelAnimationFrame(radarFrame);
    if (reduced) {
      radarShape.setAttribute('points', points(values));
      return;
    }
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / 700);
      const eased = 1 - Math.pow(1 - t, 3);
      radarShape.setAttribute('points', points(values, eased));
      if (t < 1) radarFrame = requestAnimationFrame(tick);
    }
    radarShape.setAttribute('points', points(values, 0));
    radarFrame = requestAnimationFrame(tick);
  }

  // Compact, non-interactive software badges, aligned with the proficiency list.
  const toolSets=[['Photoshop', 'Illustrator', 'Figma'], ['Figma', 'Adobe XD', 'Miro'], ['After Effects', 'Premiere', 'Blender'], ['HTML', 'CSS', 'JavaScript', 'WordPress', 'GSAP', 'Three.js']];
  const logos={'Photoshop': 'adobe-photoshop', 'Illustrator': 'adobe-illustrator', 'Figma': 'figma', 'Adobe XD': 'adobe-xd', 'Miro': 'miro', 'After Effects': 'adobe-after-effects', 'Premiere': 'adobe-premiere', 'Blender': 'blender', 'HTML': 'html-5', 'CSS': 'css', 'JavaScript': 'javascript', 'WordPress': 'wordpress-icon', 'GSAP': 'gsap', 'Three.js': 'threejs'};
  function renderLevels(items){
    if(!levels) return;
    levels.replaceChildren();
    items.forEach(([label,value])=>{
      const row=document.createElement('div');row.className='skills-level';row.setAttribute('role','listitem');
      const head=document.createElement('div');head.className='skills-level-head';
      const name=document.createElement('strong');name.textContent=label;
      const pct=document.createElement('span');pct.textContent=`${value}%`;
      head.append(name,pct);
      const bar=document.createElement('div');bar.className='skills-level-bar';
      const fill=document.createElement('i');fill.style.setProperty('--level',`${value}%`);bar.append(fill);
      row.append(head,bar);levels.append(row);
    });
  }

  function renderTools(i){
    tools.replaceChildren();
    toolSets[i].forEach((name)=>{
      const item=document.createElement('span');item.className='tool-symbol';item.setAttribute('role','listitem');item.setAttribute('aria-label',name);
      const img=new Image();img.alt="";img.src="assets/tools/"+logos[name]+".svg";item.append(img);tools.append(item);
    });
  }
  function render(i) {
    index = (i + specialties.length) % specialties.length;
    section.dataset.specialty = index;
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches) section.querySelector(".skills-scanlines").animate([{transform:"scaleX(.12)",opacity:.32},{transform:"scaleX(1)",opacity:.7}],{duration:360,easing:"cubic-bezier(.16,1,.3,1)"});
    const item = specialties[index];

    tabs.forEach((tab, n) => {
      const active = n === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      tab.classList.toggle('is-active', active);
      tab.id=`skill-tab-${n}`;tab.setAttribute('aria-controls','skills-panel');if(active)panel.setAttribute('aria-labelledby',tab.id);
    });

    roleTitle.textContent = item.name;
    roleCaption.textContent = item.caption;
    renderTools(index);
    renderLevels(item.softwareLevels || []);

    word.textContent = item.word;
    heading.textContent = item.heading;
    description.textContent = item.description;
    caption.textContent = ["DESIGNER", "UX/UI", "MOTION", "DEV"][index];
    if(current) current.textContent = `${index + 1} / ${specialties.length}`;

    radarLabels.replaceChildren();
    item.labels.forEach((label, labelIndex) => {
      const [x, y] = point(labelIndex, 119);
      svgEl('text', { x, y: y + 4, 'text-anchor': 'middle' }, radarLabels).textContent = label;
    });
    radarDescription.textContent = (english?'Skill profile — ':'Perfil ilustrativo: ') + item.labels.map((label, labelIndex) => `${label}, ${item.values[labelIndex]} ${english?"out of":"de"} 100`).join('; ') + '.';

    if (near || index !== 0) showPortrait(index);

    if(!section.getBoundingClientRect().height || section.getBoundingClientRect().top>=innerHeight || section.getBoundingClientRect().bottom<=0){radarShape.setAttribute('points',points(item.values));return;}
    animateWord();
    animatePanel([
      section.querySelector('.skills-role-box'),
      section.querySelector('.skills-tools-box')
    ], 'left');
    animatePanel([
      section.querySelector('.skills-summary'),
      section.querySelector('.skills-radar')
    ], 'right');
    animateRadar(item.values);
  }

  tabs.forEach((tab, n) => {
    tab.addEventListener('click', () => render(n));
    tab.addEventListener('keydown', event => {
      let next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (n + 1) % tabs.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (n + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      event.preventDefault();
      render(next);
      tabs[next].focus({ preventScroll: true });
    });
  });

  prevBtn?.addEventListener('click', () => render(index - 1));
  nextBtn?.addEventListener('click', () => render(index + 1));

  buildGrid();
  render(0);
  if('IntersectionObserver' in window){const ob=new IntersectionObserver(([e])=>{if(e.isIntersecting){animateRadar(specialties[index].values);ob.disconnect();}},{threshold:.12});ob.observe(section);}
})();
