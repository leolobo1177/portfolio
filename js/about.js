/* V57: perfil unificado, sem popup ou animação contínua própria. */
(()=>{'use strict';
const root=document.getElementById('sobre');if(!root)return;
  const panels = {
  "identity": {
    "title": "Quem é Leonardo Lobo",
    "topics": [
      {
        "label": "Profissional",
        "title": "Design que conecta conceito e execução",
        "summary": "Sou designer digital pleno, com mais de cinco anos de experiência em comunicação visual, web design e projetos para e-commerce. Minha trajetória une tecnologia, criação e experiência do usuário, do conceito à implementação.",
        "details": [
          [
            "Design e direção de arte",
            "Identidades visuais, KVs, campanhas digitais e motion design."
          ],
          [
            "UX/UI e Web",
            "Prototipagem no Figma, interfaces responsivas, desenvolvimento e WordPress."
          ],
          [
            "Tecnologia aplicada",
            "HTML, CSS, JavaScript, 3D e IA como recursos para criar experiências funcionais."
          ],
          [
            "Processo",
            "Organização de demandas, colaboração com equipes e melhoria contínua."
          ]
        ],
        "tags": [
          "Design",
          "UX/UI",
          "Web",
          "Motion"
        ],
        "image": "assets/persona-1.png",
        "caption": "Perfil profissional"
      },
      {
        "label": "Pessoal",
        "title": "Criatividade além do trabalho",
        "summary": "Fora do trabalho, continuo conectado à criação. Gosto de explorar referências visuais, estudar novas linguagens e alimentar repertório com jogos, livros, filmes e séries que ajudam a ampliar meu olhar criativo.",
        "details": [
          [
            "Experimentação visual",
            "Exploro ilustração, animação, efeitos digitais e experiências interativas."
          ],
          [
            "Aprendizado",
            "Busco ampliar meu repertório criativo e técnico continuamente."
          ]
        ],
        "tags": [
          "Criatividade",
          "Tecnologia",
          "Repertório",
          "Cultura pop"
        ],
        "extras": [
          ["Jogos", "Narrativa visual, direção de arte, HUDs e interfaces de games."],
          ["Livros", "Branding, criatividade, design e temas ligados à imaginação."],
          ["Filmes", "Ficção, animação e visuais com linguagem forte e cinematográfica."],
          ["Séries", "Universos sci-fi, suspense e produções com identidade marcante."]
        ],
        "image": "assets/persona-1.png",
        "caption": "Perfil pessoal"
      }
    ]
  },
  "education": {
    "title": "Formações",
    "topics": [
      {
        "label": "Faculdade",
        "title": "Formação acadêmica",
        "summary": "Minha formação combina raciocínio lógico, sistemas e fundamentos da comunicação visual.",
        "details": [
          [
            "Bacharelado em Ciências da Computação",
            "Universidade Nove de Julho (UNINOVE) · conclusão em 2019."
          ],
          [
            "Tecnólogo em Design Gráfico",
            "Universidade FECAF · cursando, conforme o currículo enviado."
          ]
        ],
        "tags": [
          "Ciências da Computação",
          "Design Gráfico"
        ],
        "image": "assets/persona-2.png",
        "caption": "Formação acadêmica"
      },
      {
        "label": "Cursos",
        "title": "Cursos e certificações",
        "summary": "Formação complementar em design, animação, desenvolvimento, estratégia e experiência digital.",
        "details": [
          [
            "Motion Design",
            "Brainstorm Academy"
          ],
          [
            "Oficina Adobe Photoshop",
            "SAGA"
          ],
          [
            "UI Design de Interfaces com foco em projetos Web",
            "Udemy"
          ],
          [
            "Modelagem Para Iniciantes (MPI)",
            "Insight Community"
          ],
          [
            "Adobe After Effects & Illustrator",
            "Udemy"
          ],
          [
            "Desenvolvimento Web",
            "Udemy"
          ],
          [
            "Impacto do Branding",
            "Laje"
          ],
          [
            "ChatGPT Completo: Domine ChatGPT e Inteligência Artificial",
            "Udemy"
          ],
          [
            "UX Design: Conheça o Universo da Experiência em Produtos Digitais",
            "Alura"
          ],
          [
            "UX Design: Mapeamentos Estratégicos",
            "Alura"
          ],
          [
            "UX Design: Técnicas de Pesquisa, Desk Research e Análise Heurística",
            "Alura"
          ],
          [
            "Growth Hacking",
            "Alura"
          ]
        ],
        "tags": [
          "UX",
          "Motion",
          "3D",
          "Branding",
          "IA"
        ],
        "image": "assets/persona-2.png",
        "caption": "Aprendizado contínuo"
      }
    ]
  },
  "experience": {
    "title": "Experiências",
    "topics": [
      {
        "label": "Carreira",
        "title": "Da tecnologia ao design",
        "summary": "Comecei em suporte de TI em 2019. Em 2022 migrei para design digital na Kalunga e, em 2024, assumi a função de Web Designer Pleno na Social Digital Commerce. Hoje trabalho com interfaces e desenvolvimento na OpusLED e direção de arte na Brach.",
        "details": [
          [
            "2019–2022",
            "Suporte de TI · SLKS / Sergiok"
          ],
          [
            "2022–2024",
            "Web Designer · Kalunga"
          ],
          [
            "2024–2025",
            "Web Designer Pleno · Social Digital Commerce"
          ],
          [
            "2025",
            "Freelance em conteúdo digital para fintech e edição de vídeo."
          ],
          [
            "Desde 2025",
            "Web Designer Pleno · OpusLED"
          ],
          [
            "Desde 2024",
            "Direção de arte · Brach"
          ]
        ],
        "tags": [
          "TI",
          "Design digital",
          "Direção de arte"
        ],
        "image": "assets/persona-3.png",
        "caption": "Trajetória profissional"
      },
      {
        "label": "Sergiok",
        "title": "SLKS / Sergiok",
        "summary": "Suporte de TI · fevereiro de 2019 a abril de 2022. Atuação na manutenção da infraestrutura da matriz e das lojas, sistemas ERP e operação fiscal.",
        "details": [
          [
            "Infraestrutura",
            "Manutenção de hardware e software, suporte remoto e presencial às lojas."
          ],
          [
            "Sistemas",
            "Administração do LinxUX ERP e parametrização de regras fiscais."
          ],
          [
            "Operação",
            "Treinamento de funcionários e suporte à emissão de documentação fiscal."
          ]
        ],
        "tags": [
          "Suporte",
          "ERP",
          "Infraestrutura"
        ],
        "image": "assets/persona-3.png",
        "caption": "SLKS Artigos de Moda"
      },
      {
        "label": "Kalunga",
        "title": "Kalunga S.A.",
        "summary": "Web Designer · abril de 2022 a setembro de 2024. Criação de materiais digitais para e-commerce, campanhas promocionais e marcas parceiras.",
        "details": [
          [
            "Campanhas e e-commerce",
            "KVs, newsletters em HTML/CSS, hotsites, banners responsivos, redes sociais e vídeos."
          ],
          [
            "Marcas atendidas na Kalunga",
            "BIC, Faber-Castell, Epson, Brother, Duracell, Logitech, Disney e HP."
          ],
          [
            "Produtividade",
            "Aumento reportado de 70% na taxa de entrega de newsletters."
          ],
          [
            "Experimentação 3D",
            "Filtro virtual para campanha gamer, desenvolvido com Blender."
          ]
        ],
        "tags": [
          "Epson",
          "Logitech",
          "Disney",
          "HP",
          "BIC",
          "Brother",
          "Faber-Castell",
          "Duracell"
        ],
        "image": "assets/persona-3.png",
        "caption": "Varejo e campanhas digitais"
      },
      {
        "label": "Social",
        "title": "Social Digital Commerce",
        "summary": "Web Designer Pleno · setembro de 2024 a fevereiro de 2025. Desenvolvimento de campanhas e materiais para diversas contas de e-commerce em ambiente de agência.",
        "details": [
          [
            "Direção visual",
            "KVs temáticos, elementos gráficos, paletas e tipografia para campanhas."
          ],
          [
            "Motion e conteúdo",
            "Animação de logos, vídeos para redes sociais, banners e templates de newsletter."
          ],
          [
            "Marcas atendidas na agência",
            "Tupperware, Softys, Taiff, Freixenet, ShopVinho e ShopMulti."
          ],
          [
            "Gestão de demandas",
            "Aumento reportado de 50% na taxa de entregas criativas registradas no Jira."
          ]
        ],
        "tags": [
          "Tupperware",
          "Softys",
          "Taiff",
          "Freixenet",
          "ShopVinho",
          "ShopMulti"
        ],
        "image": "assets/persona-3.png",
        "caption": "Agência e e-commerce"
      },
      {
        "label": "Opus",
        "title": "OpusLED Iluminação",
        "summary": "Web Designer Pleno · desde 2025. Design de interfaces, otimização da experiência digital e implementação de melhorias técnicas no WordPress.",
        "details": [
          [
            "UX/UI e desenvolvimento",
            "Wireframes, protótipos no Figma, layouts responsivos, landing pages e customizações em HTML/CSS/JS."
          ],
          [
            "SEO e Analytics",
            "SEO on-page, rastreamento de navegação e eventos de comportamento."
          ],
          [
            "Busca de produtos",
            "Ganho aproximado reportado de 70% na velocidade de entrega dos resultados."
          ],
          [
            "Suporte e navegação",
            "Redução reportada de 80% nos erros do SAC e cerca de 50% no tempo para localizar produtos com o mega menu."
          ],
          [
            "Projetos",
            "Páginas Darwin e Trilhos Magnéticos e melhorias institucionais e comerciais."
          ]
        ],
        "tags": [
          "WordPress",
          "Figma",
          "SEO",
          "Analytics",
          "Front-end"
        ],
        "image": "assets/persona-3.png",
        "caption": "Interfaces e desenvolvimento"
      },
      {
        "label": "Brach",
        "title": "Agência Brach",
        "summary": "Direção de arte · desde abril de 2024. Estúdio criativo voltado a pequenas empresas, com foco em identidade, presença digital e soluções alinhadas ao negócio.",
        "details": [
          [
            "Branding",
            "Identidades visuais completas, sistemas gráficos e aplicações online e offline."
          ],
          [
            "Web e UX/UI",
            "Prototipagem, sites WordPress, landing pages e otimização de performance."
          ],
          [
            "Direção de arte e motion",
            "Campanhas, conteúdos digitais, anúncios e tratamento de vídeo."
          ],
          [
            "Cases",
            "Studio Giovana Fortunato, Ensinarte, MiláMi, Fabiane Costa e Ainda Assim, Aqui."
          ]
        ],
        "tags": [
          "Branding",
          "Web",
          "Motion",
          "Direção de arte"
        ],
        "image": "assets/persona-3.png",
        "caption": "Estúdio criativo"
      }
    ]
  }
};


const $=s=>root.querySelector(s), tabs=$('.profile-topics'), content=$('.profile-content'), art=$('.profile-art'), image=$('.profile-persona'), word=$('.profile-word text');
const groups=[...root.querySelectorAll('[data-profile-group]')], keys=Object.keys(panels), labels={identity:'Quem sou',education:'Formações',experience:'Experiências'}, words={identity:'PERFIL',education:'FORMAÇÃO',experience:'CARREIRA'};
const english=document.documentElement.lang==='en';
if(english){
 Object.values(panels).flatMap(p=>p.topics).forEach((t,i)=>Object.assign(t,window.homeTopics[i]));
 Object.assign(labels,{identity:'Who I am',education:'Education',experience:'Experience'});
 Object.assign(words,{identity:'PROFILE',education:'EDUCATION',experience:'CAREER'});
}
const sequence=keys.flatMap(key=>panels[key].topics.map((_,i)=>({key,i}))), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current='identity',index=0,revision=0;
const portraits={identity:'assets/portrait.webp',education:'assets/profile-work.webp',experience:'assets/profile-study.webp'};
function txt(field,value){$(`[data-profile="${field}"]`).textContent=value;}
function choose(key,i=0,focus=false,animate=true){
 const p=panels[key],t=p?.topics[i];if(!t)return;
 root.dataset.chapter=key;
 if(key!==current&&animate&&!reduced.matches)art.animate([{clipPath:"polygon(0 0,45% 0,20% 100%,0 100%)"},{clipPath:"polygon(0 0,100% 0,100% 100%,0 100%)"}],{duration:320,easing:"ease-out"});
 const changed=key!==current||!tabs.childElementCount;current=key;index=i;
 groups.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.profileGroup===key)));
 if(changed){tabs.setAttribute('aria-label',english?labels[key]:`Tópicos de ${labels[key]}`);tabs.replaceChildren(...p.topics.map((topic,n)=>{const b=document.createElement('button');b.type='button';b.id=`profile-tab-${key}-${n}`;b.className='profile-topic';b.setAttribute('role','tab');b.setAttribute('aria-controls','profile-topic-panel');b.textContent=topic.label;b.addEventListener('click',()=>choose(key,n));return b;}));}
 [...tabs.children].forEach((b,n)=>{b.setAttribute('aria-selected',String(n===i));b.tabIndex=n===i?0:-1;});content.setAttribute('aria-labelledby',tabs.children[i].id);content.removeAttribute('aria-label');
 txt('category',`${labels[key]} / ${t.label}`);txt('title',t.title);txt('summary',t.summary);txt('detail-label',english?(key==='experience'?(i===0?'CAREER':'ROLE AND RESULTS'):key==='education'?(i===0?'EDUCATION':'COURSES AND CERTIFICATIONS'):'PROFILE HIGHLIGHTS'):key==='experience'?(i===0?'TRAJETÓRIA':'ATUAÇÃO E RESULTADOS'):key==='education'?(i===0?'FORMAÇÃO ACADÊMICA':'CURSOS E CERTIFICAÇÕES'):'DESTAQUES DO PERFIL');
 const extrasHost=$('[data-profile="extras"]');
 if(extrasHost){
   extrasHost.replaceChildren();
   const extras=Array.isArray(t.extras)?t.extras:[];
   extrasHost.hidden=!extras.length;
   if(extras.length){
     extrasHost.append(...extras.map(([title,copy])=>{const article=document.createElement('article');article.className='profile-extra-card';const h=document.createElement('strong');const p=document.createElement('p');h.textContent=title;p.textContent=copy;article.append(h,p);return article;}));
   }
 }
 $('[data-profile="details"]').replaceChildren(...t.details.map(([title,copy])=>{const li=document.createElement('li'),h=document.createElement('strong'),p=document.createElement('span');h.textContent=title;p.textContent=copy;li.append(h,p);return li;}));
 $('[data-profile="tags"]').replaceChildren(...t.tags.map(tag=>{const el=document.createElement('span');el.textContent=tag;return el;}));
 $('#profile-caption').textContent=t.caption;word.textContent=words[key];content.scrollTop=0;if(sheet.open)sheet.scrollTop=0;
 const src=portraits[key];
 const token=++revision;
 if(image.getAttribute('src')!==src){image.src=src;image.alt=english?{identity:'Leonardo Lobo',education:'Leonardo holding a diploma',experience:'Leonardo with arms crossed'}[key]:{identity:'Leonardo Lobo',education:'Leonardo com diploma',experience:'Leonardo de braços cruzados'}[key];if(animate&&!reduced.matches){image.getAnimations().forEach(a=>a.cancel());image.animate([{opacity:.35,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});}}
 if(animate){window.PortfolioProfileMotion?.reveal(content.querySelectorAll('.profile-summary,.profile-details li'),1);}
 if(key==='experience'&&i===0){const targets=[1,2,3,null,4,5];$('[data-profile="details"]').querySelectorAll('li').forEach((li,n)=>{if(targets[n]==null)return;const btn=document.createElement('button');btn.type='button';btn.className='timeline-link';btn.textContent='Explorar ↗';btn.setAttribute('aria-label',`${english?"Explore":"Explorar"} ${t.details[n][1]}`);btn.addEventListener('click',()=>choose('experience',targets[n]));li.append(btn);});}
 if(changed){art.classList.remove('profile-trace-in');requestAnimationFrame(()=>{if(token===revision)art.classList.add('profile-trace-in');});}

 if(focus)tabs.children[i].focus({preventScroll:true});
}
const compact=matchMedia('(max-width:900px)');
const sheet=document.createElement('dialog'), nav=$('.profile-nav'),layout=$('.profile-layout');
sheet.className='profile-sheet';
sheet.setAttribute('aria-labelledby','sheet-title');
sheet.innerHTML='<header><h3 id="sheet-title"></h3><button type="button" aria-label="Fechar" autofocus>×</button></header>';
root.append(sheet);
sheet.querySelector('button').onclick=()=>sheet.close();
sheet.onclick=e=>{
 if(e.target!==sheet)return;
 const r=sheet.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close();
};
function adapt(){
 if(compact.matches)sheet.append(nav,content);
 else{
  if(sheet.open)sheet.close();
  layout.prepend(nav);layout.append(content);
 }
 groups.forEach(b=>compact.matches?b.setAttribute('aria-haspopup','dialog'):b.removeAttribute('aria-haspopup'));
}
compact.addEventListener('change',adapt);
adapt();
groups.forEach(b=>b.addEventListener('click',()=>{
 const key=b.dataset.profileGroup;
 if(key!==current||compact.matches)choose(key);
 if(compact.matches){
  if(english)sheet.querySelector('button').setAttribute('aria-label','Close');
  sheet.querySelector('h3').textContent=labels[key];
  sheet.showModal();
  sheet.scrollTop=0;
 }
}));
tabs.addEventListener('keydown',e=>{let n=index,count=tabs.children.length;if(['ArrowRight','ArrowDown'].includes(e.key))n=(n+1)%count;else if(['ArrowLeft','ArrowUp'].includes(e.key))n=(n+count-1)%count;else if(e.key==='Home')n=0;else if(e.key==='End')n=count-1;else return;e.preventDefault();choose(current,n,true);});
function step(delta){const n=sequence.findIndex(s=>s.key===current&&s.i===index)+delta;if(sequence[n]){choose(sequence[n].key,sequence[n].i);if(matchMedia('(max-width: 760px)').matches)content.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});}}

choose('identity',0,false,false);
if('IntersectionObserver'in window){const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){art.classList.add('profile-trace-in');observer.disconnect();}},{threshold:.2});observer.observe(art);}
})();

(()=>{
 const title=document.querySelector('#about-title');
 if(!title||!window.IntersectionObserver)return;
 const io=new IntersectionObserver(([e])=>{
 if(e.isIntersecting){title.classList.add('write-mim');io.disconnect()}
 },{threshold:.4});
 title.classList.add('await-mim');io.observe(title);
})();
