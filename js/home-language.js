(()=>{
 const requested=new URLSearchParams(location.search).get('lang');
 let lang=requested;
 try{
   if(!['pt','en'].includes(lang))lang=localStorage.getItem('ll-lang');
   else localStorage.setItem('ll-lang',lang);
 }catch{}
 const en=lang==='en';
 const menu=document.querySelector('.home-lang');
 menu.querySelector(en?'[lang=en]':'[lang=pt]').setAttribute('aria-current','true');
 if(!en)return;
 document.documentElement.lang='en';
 const contact=document.querySelector('#contato a.contact-button');
 if(contact){
   const url=new URL(contact.href);
   url.searchParams.set('text',"Hi Leo! I saw your portfolio and liked your work. I have an opportunity in mind and wanted to see if you're available for a chat. Can I send you the details?");
   contact.href=url.href;
 }
 menu.setAttribute('aria-label','Language');
 const words={
 "Portfólio | Leonardo Lobo": "Portfolio | Leonardo Lobo",
 "EXPERIÊNCIAS DIGITAIS": "DIGITAL EXPERIENCES",
 "Criatividade com direção.": "Creativity with purpose.",
 "Visual forte.": "Bold visuals.",
 "Execução precisa.": "Precise execution.",
 "PERFIL / TRAJETÓRIA": "PROFILE / CAREER",
 "Sobre": "About",
 "LEO LOBO / PERFIL CRIATIVO": "LEO LOBO / CREATIVE PROFILE",
 "DESIGN · TECNOLOGIA · MOVIMENTO": "DESIGN · TECHNOLOGY · MOTION",
 "EXPLORAR PERFIL": "EXPLORE PROFILE",
 "TÓPICOS": "TOPICS",
 "EXPERIÊNCIA": "EXPERIENCE",
 "PERFIL": "PROFILE",
 "Perfil profissional": "Professional profile",
 "Quem sou": "Who I am",
 "Formações": "Education",
 "Experiências": "Experience",
 "QUEM SOU / PROFISSIONAL": "WHO I AM / PROFESSIONAL",
 "Design que conecta conceito e execução": "Design from concept to delivery",
 "Designer digital, web e motion.": "Digital, web and motion designer.",
 "ÁREAS DE ATUAÇÃO": "AREAS OF EXPERTISE",
 "Do conceito à entrega.": "From idea to launch.",
 "Projetos que unem": "Projects that blend",
 "estética e performance.": "form and performance.",
 "PERFIL DE HABILIDADES": "SKILL PROFILE",
 "Especialidades.": "Expertise.",
 "LEO LOBO / ESPECIALIDADES": "LEO LOBO / EXPERTISE",
 "PERFIL CRIATIVO": "CREATIVE PROFILE",
 "Identidade visual e direção criativa.": "Visual identity and creative direction.",
 "FERRAMENTAS": "TOOLS",
 "NÍVEL NOS SOFTWARES": "SOFTWARE PROFICIENCY",
 "Especialidade em destaque": "Featured skill",
 "O QUE EU CRIO": "WHAT I CREATE",
 "Ideias que ganham forma.": "Ideas take shape.",
 "MAPA DE HABILIDADES": "SKILL MAP",
 "Perfil de habilidades": "Skill profile",
 "Perfil ilustrativo por especialidade": "Visual profile by specialty",
 "IDEIAS EM AÇÃO": "IDEAS IN ACTION",
 "Projetos": "Projects",
 "Todos": "All",
 "Branding Marca": "Branding",
 "Brach · Identidade visual": "Brach · Visual identity",
 "Brach · Site": "Brach · Website",
 "Ver projeto": "View project",
 "Linha Darwin": "Darwin range",
 "Trilhos magnéticos": "Magnetic tracks",
 "Trilhos Magnéticos": "Magnetic Tracks",
 "Linha Genesis": "Genesis range",
 "Espeto Ether": "Ether Spike Light",
 "Ecolite Sobrepor": "Surface-mounted Ecolite",
 "Arandela Trapézio": "Trapézio Wall Light",
 "Animações de Campanhas": "Campaign Animations",
 "MiláMi · Identidade visual": "MiláMi · Visual identity",
 "Anterior": "Previous",
 "Ver mais": "View more",
 "Outros recortes do meu trabalho.": "More of my work.",
 "Ver portfólio no Behance": "View portfolio on Behance",
 "DISPONÍVEL PARA NOVOS PROJETOS": "AVAILABLE FOR NEW PROJECTS",
 "VAMOS CRIAR": "LET’S",
 "JUNTOS?": "TOGETHER?",
 "Entrar em contato": "Get in touch",
 "LEO LOBO / PORTFÓLIO": "LEO LOBO / PORTFOLIO",
 "Voltar ao início ↑": "Back to top ↑",
 "Voltar ao início": "Back to top",
 "Habilidades": "Skills",
 "Contato": "Contact",
 "Página inicial": "Home",
 "Impulso criativo": "Creative drive",
 "Sobre mim": "About me",
 "Navegação do perfil": "Profile navigation",
 "Área do perfil": "Profile section",
 "Informações do perfil": "Profile information",
 "Destaques": "Highlights",
 "Do conceito à entrega": "From idea to launch",
 "Especialidades e ferramentas": "Skills and tools",
 "Selecionar especialidade": "Select a skill",
 "Ferramentas da especialidade": "Tools",
 "Nível de domínio nos softwares": "Software proficiency",
 "Informações da especialidade": "Skill details",
 "Projetos selecionados": "Selected projects",
 "Filtrar projetos por área": "Filter projects by category",
 "Páginas de projetos": "Project pages",
 "Vamos criar algo juntos?": "Let’s create together",
 "Marcas com as quais trabalhei": "Brands I’ve worked with",
 "Redes sociais": "Social media",
 "Navegação principal": "Main navigation"
};
 const translate=s=>Object.hasOwn(words,s)?words[s]:s;
 document.title=translate(document.title);
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
   const node=walker.currentNode;
   if(node.parentElement.closest('script,style,dialog,.home-lang'))continue;
   const key=node.data.trim();
   if(key && translate(key)!==key)node.data=node.data.replace(key,translate(key));
 }
 for(const el of document.querySelectorAll('[aria-label]')){
   const label=el.getAttribute('aria-label');
   el.setAttribute('aria-label',translate(label).replace(/^Ver projeto /,'View project '));
 }
 document.querySelector('#projects-title .neo-lead').textContent='Selected';
 // Preserve the existing writing masks and replace the Portuguese artwork only.
 const ns='http://www.w3.org/2000/svg';
 function lettering(selector,word,width){
   for(const svg of document.querySelectorAll(selector)){
     const original=svg.querySelector(':scope > path,:scope > image');
     const box=svg.viewBox.baseVal;
     const art=document.createElementNS(ns,'g');
     art.setAttribute('mask',original.getAttribute('mask'));
     art.setAttribute('fill',svg.classList.contains('statement-graffiti')?'#0051ff':'currentColor');
     art.dataset.neon=word;
     const fallback=document.createElementNS(ns,'text');
     fallback.setAttribute('x',box.x+box.width*.5);
     fallback.setAttribute('y',box.y+box.height*.82);
     fallback.setAttribute('text-anchor','middle');
     fallback.setAttribute('textLength',box.width*.94);
     fallback.setAttribute('lengthAdjust','spacingAndGlyphs');
     fallback.style.font='italic 900 '+box.height*.9+'px Arial,sans-serif';
     fallback.textContent=word;
     art.append(fallback);
     original.replaceWith(art);
     if(width)svg.style.setProperty('width',width,'important');
   }
 }
 lettering('#about-title .mim','ME','1.95em');
 lettering('#projects-title .neo-word','PROJECTS','5.2em');
 lettering('#contact-title .neo-word','CREATE','3.8em');
 lettering('.statement-graffiti--criativa','CREATIVE');
 lettering('.statement-graffiti--design','DESIGN');
 const script=document.createElement('script');
 script.src='js/neon-en.js?v=109';
 document.head.append(script);
 window.homeTopics=[
 {
  "label": "Professional",
  "title": "Design from concept to delivery",
  "summary": "I’m a digital designer with over five years of experience in visual communication, web design and e-commerce. I bring technology, creativity and user experience together, from the first concept to implementation.",
  "details": [
   [
    "Design and art direction",
    "Visual identities, key visuals, digital campaigns and motion design."
   ],
   [
    "UX/UI and web",
    "Figma prototypes, responsive interfaces, development and WordPress."
   ],
   [
    "Creative technology",
    "I use HTML, CSS, JavaScript, 3D and AI to create functional experiences."
   ],
   [
    "Process",
    "Planning, collaboration and continuous improvement."
   ]
  ],
  "caption": "Professional profile",
  "tags": [
   "Design",
   "UX/UI",
   "Web",
   "Motion"
  ]
 },
 {
  "label": "Personal",
  "title": "Creativity beyond work",
  "summary": "I explore new visual styles in my spare time. Games, books, films and TV shows give me fresh perspectives that often find their way into my work.",
  "details": [
   [
    "Visual experiments",
    "I explore illustration, animation, digital effects and interactive experiences."
   ],
   [
    "Learning",
    "I keep developing my creative and technical skills."
   ]
  ],
  "caption": "Personal profile",
  "tags": [
   "Creativity",
   "Technology",
   "Inspiration",
   "Pop culture"
  ],
  "extras": [
   [
    "Games",
    "Visual storytelling, art direction, HUDs and game interfaces."
   ],
   [
    "Books",
    "Branding, creativity, design and imagination."
   ],
   [
    "Films",
    "Fiction, animation and bold cinematography."
   ],
   [
    "TV shows",
    "Sci-fi worlds, suspense and memorable visual identities."
   ]
  ]
 },
 {
  "label": "College",
  "title": "Education",
  "summary": "My studies bring together logical reasoning, computer systems and the foundations of visual communication.",
  "details": [
   [
    "Bachelor’s degree in Computer Science",
    "Universidade Nove de Julho (UNINOVE) · Graduated in 2019."
   ],
   [
    "Technology degree in Graphic Design",
    "Universidade FECAF · In progress according to my résumé."
   ]
  ],
  "caption": "Education",
  "tags": [
   "Computer Science",
   "Graphic Design"
  ]
 },
 {
  "label": "Courses",
  "title": "Courses and certifications",
  "summary": "Additional training in design, animation, development, strategy and digital experiences.",
  "details": [
   [
    "Motion Design",
    "Brainstorm Academy"
   ],
   [
    "Adobe Photoshop Workshop",
    "SAGA"
   ],
   [
    "UI Design for Web Projects",
    "Udemy"
   ],
   [
    "3D Modeling for Beginners",
    "Insight Community"
   ],
   [
    "Adobe After Effects & Illustrator",
    "Udemy"
   ],
   [
    "Web Development",
    "Udemy"
   ],
   [
    "The Impact of Branding",
    "Laje"
   ],
   [
    "Mastering ChatGPT and AI",
    "Udemy"
   ],
   [
    "UX Design for Digital Products",
    "Alura"
   ],
   [
    "Strategic UX Mapping",
    "Alura"
   ],
   [
    "UX Research, Desk Research and Heuristic Analysis",
    "Alura"
   ],
   [
    "Growth Hacking",
    "Alura"
   ]
  ],
  "caption": "Continuous learning",
  "tags": [
   "UX",
   "Motion",
   "3D",
   "Branding",
   "AI"
  ]
 },
 {
  "label": "Career",
  "title": "From technology to design",
  "summary": "I started in IT support in 2019 and moved into digital design at Kalunga in 2022. In 2024 I joined Social Digital Commerce as a mid-level web designer. Today I work on interfaces and development at OpusLED and lead art direction at Brach.",
  "details": [
   [
    "2019–2022",
    "IT Support · SLKS / Sergiok"
   ],
   [
    "2022–2024",
    "Web Designer · Kalunga"
   ],
   [
    "2024–2025",
    "Mid-level Web Designer · Social Digital Commerce"
   ],
   [
    "2025",
    "Freelance digital content for fintech and video editing."
   ],
   [
    "Since 2025",
    "Mid-level Web Designer · OpusLED"
   ],
   [
    "Since 2024",
    "Art Direction · Brach"
   ]
  ],
  "caption": "Career path",
  "tags": [
   "IT",
   "Digital design",
   "Art direction"
  ]
 },
 {
  "label": "Sergiok",
  "title": "SLKS / Sergiok",
  "summary": "IT Support · February 2019 to April 2022. I maintained IT infrastructure at headquarters and stores and supported ERP and tax operations.",
  "details": [
   [
    "Infrastructure",
    "Hardware and software maintenance, remote and on-site support."
   ],
   [
    "Systems",
    "LinxUX ERP administration and tax rule configuration."
   ],
   [
    "Operations",
    "Staff training and help with tax documentation."
   ]
  ],
  "caption": "SLKS Artigos de Moda",
  "tags": [
   "Support",
   "ERP",
   "Infrastructure"
  ]
 },
 {
  "label": "Kalunga",
  "title": "Kalunga S.A.",
  "summary": "Web Designer · April 2022 to September 2024. I created digital assets for e-commerce, promotional campaigns and partner brands.",
  "details": [
   [
    "Campaigns and e-commerce",
    "Key visuals, HTML/CSS newsletters, microsites, responsive banners, social media and video."
   ],
   [
    "Brands at Kalunga",
    "BIC, Faber-Castell, Epson, Brother, Duracell, Logitech, Disney and HP."
   ],
   [
    "Productivity",
    "Reported 70% increase in newsletter delivery rate."
   ],
   [
    "3D experiments",
    "A virtual filter built in Blender for a gaming campaign."
   ]
  ],
  "caption": "Retail and digital campaigns",
  "tags": [
   "Epson",
   "Logitech",
   "Disney",
   "HP",
   "BIC",
   "Brother",
   "Faber-Castell",
   "Duracell"
  ]
 },
 {
  "label": "Social",
  "title": "Social Digital Commerce",
  "summary": "Mid-level Web Designer · September 2024 to February 2025. I developed campaigns and creative assets for multiple e-commerce clients at the agency.",
  "details": [
   [
    "Visual direction",
    "Campaign key visuals, graphic elements, palettes and typography."
   ],
   [
    "Motion and content",
    "Logo animation, social videos, banners and newsletter templates."
   ],
   [
    "Agency clients",
    "Tupperware, Softys, Taiff, Freixenet, ShopVinho and ShopMulti."
   ],
   [
    "Workflow",
    "Reported 50% increase in creative deliveries tracked in Jira."
   ]
  ],
  "caption": "Agency and e-commerce",
  "tags": [
   "Tupperware",
   "Softys",
   "Taiff",
   "Freixenet",
   "ShopVinho",
   "ShopMulti"
  ]
 },
 {
  "label": "Opus",
  "title": "OpusLED",
  "summary": "Mid-level Web Designer · Since 2025. I design interfaces, improve the digital experience and implement technical updates in WordPress.",
  "details": [
   [
    "UX/UI and development",
    "Wireframes, Figma prototypes, responsive layouts, landing pages and custom HTML/CSS/JS."
   ],
   [
    "SEO and analytics",
    "On-page SEO, navigation tracking and behavioral events."
   ],
   [
    "Product search",
    "Search results delivered about 70% faster, according to internal reports."
   ],
   [
    "Support and navigation",
    "Reported 80% drop in customer service errors and about 50% less time to find products with the mega menu."
   ],
   [
    "Projects",
    "Darwin and Magnetic Tracks landing pages, plus corporate and e-commerce improvements."
   ]
  ],
  "caption": "Interfaces and development",
  "tags": [
   "WordPress",
   "Figma",
   "SEO",
   "Analytics",
   "Front-end"
  ]
 },
 {
  "label": "Brach",
  "title": "Brach Agency",
  "summary": "Art Direction · Since April 2024. I work with small businesses on visual identity and digital experiences tailored to their goals.",
  "details": [
   [
    "Branding",
    "Visual identities, graphic systems and applications across print and digital."
   ],
   [
    "Web and UX/UI",
    "Prototyping, WordPress sites, landing pages and performance optimization."
   ],
   [
    "Art direction and motion",
    "Campaigns, digital content, ads and video editing."
   ],
   [
    "Projects",
    "Studio Giovana Fortunato, Ensinarte, MiláMi, Fabiane Costa and Ainda Assim, Aqui."
   ]
  ],
  "caption": "Creative studio",
  "tags": [
   "Branding",
   "Web",
   "Motion",
   "Art direction"
  ]
 }
];
})();