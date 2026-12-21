# Portfólio de Leonardo Lobo — V95

Extraia o ZIP completo ou as cinco partes na mesma pasta e abra portfolio-v95/index.html. Os vídeos das galerias iniciam sem som e repetem enquanto estão visíveis. As demonstrações interativas mantêm as animações ligadas à rolagem.

# Portfólio de Leonardo Lobo — V94

Extraia o ZIP completo ou as cinco partes na mesma pasta e abra portfolio-v94/index.html. Os vídeos de Ainda Assim, Aqui e Giovana Fortunato usam arquivos locais em brach/cases. Mantenha a estrutura das pastas.

# Portfólio de Leonardo Lobo — V93

Extraia o ZIP completo ou todas as cinco partes na mesma pasta. Abra portfolio-v93/index.html.

As galerias de Brach, ShopVinho e ShopMulti usam mídias locais. A simulação em brach/index.html compartilha as bibliotecas da pasta opus e as imagens dos cases com o portfólio. Mantenha a estrutura de pastas. O envio do formulário da agência está desativado nesta demonstração.

## Versões anteriores

# Portfólio de Leonardo Lobo — V92

Extraia o ZIP completo ou as quatro partes na mesma pasta. Abra index.html na raiz de portfolio-v92.

Darwin e MiláMi usam o simulador interno. Ao alternar entre Desktop e Celular, a demonstração reinicia para carregar a versão correspondente. Os arquivos ficam em opus/darwin.html e milami/index.html. Mantenha as pastas juntas, pois as duas páginas compartilham as bibliotecas JS em opus/assets.

A identidade visual da MiláMi usa as oito pranchas em assets/brand/milami. As capas da Brach ficam em assets/covers. O enquadramento dos banners e a tipografia das capas estão em css/artwork.css.

## Histórico de versões

# V54 — Cases editoriais e modo escuro

- Todos os oito cases usam uma coluna de texto sticky à esquerda e uma sequência de imagens e vídeos à direita. Mobile: coluna única.
- Tema claro/escuro restaurado, persistência via localStorage quando disponível. O canvas hexagonal acompanha o tema.
- Partículas desativadas: HTML não inclui a camada nem os arquivos CSS/JS de partículas. O parallax permanece em js/victory.js. Os arquivos do preset continuam no pacote para eventual reativação futura.
- As mídias e os textos são configurados em js/case-content.js. As imagens externas são carregadas sob demanda; as URLs das galerias Brach seguem os nomes dos arquivos publicados. Não foi possível baixar os arquivos externos ou validar todos os seus endereços em navegador.
- Para inserir vídeo, copie-o para assets/cases/<projeto>/ e informe {"title":"Motion do projeto","type":"video","src":"assets/cases/<projeto>/motion.mp4"}. Opcionalmente informe "poster". Vídeo não inicia automaticamente, usa controles nativos e é pausado ao fechar o case. Para uma imagem use type:"image" e src com caminho do arquivo. Itens sem src aparecem como espaços reservados.
- Os resultados de branding provenientes da Brach são apresentados como impacto ilustrativo, sem métricas aferidas.
- Abra index.html pelo Live Server. O teste automatizado foi realizado com arquivos incorporados em Chromium, com recursos externos bloqueados e movimento reduzido; não equivale a um teste completo em produção.

---

# Portfólio Leonardo Lobo — V27 | Projetos imersivos

Extraia o ZIP e abra index.html. Para publicar, envie index.html e as pastas assets, css e js para a mesma pasta na hospedagem. Não é necessário instalar dependências.

## Nesta versão
- Painéis de especialidade com bordas retas, cantos recortados, faixas técnicas, códigos de barras decorativos e divisórias inspiradas em interfaces futuristas.
- Fundo cinza com grade, circuitos, marcações e tipografia discreta ao fundo; painéis azuis e informações com contraste.
- Personagens, carrossel, portas do loading e radar animado da V25 preservados.
- Seção Projetos com Darwin, Trilhos Magnéticos, Milámi e Ainda Assim, Aqui.
- Filtros Todos, Web, UX/UI e Design com contador de projetos. As três landing pages estão em Web e UX/UI; o podcast está em Design.
- Cada trabalho abre uma experiência em tela cheia: a capa selecionada se amplia, a grade acompanha o movimento e a ficha apresenta resumo, atuação e link abaixo da capa. Voltar ou Esc reproduz a transição inversa e devolve o foco ao card.
- Adaptação para desktop e celular, suporte à preferência por movimento reduzido.

## Editar
- css/interface.css: nova linguagem visual das especialidades.
- css/projects.css: grade, filtros e fichas de projetos.
- js/projects.js: resumos, escopo e links dos projetos.
- index.html: cartões, capas e categorias de cada trabalho (data-areas).
- js/skills.js: conteúdo das especialidades e valores do radar. As pontuações continuam ilustrativas e devem ser substituídas por sua autoavaliação antes da publicação.

Os links de Darwin e Trilhos levam às respectivas páginas na OpusLED. Milámi e Ainda Assim, Aqui apontam para o portfólio geral de Leonardo no Behance, com esse destino identificado no botão. Substitua por links diretos dos cases quando desejar.

## Imagens utilizadas
- Darwin: arte da página https://opusled.com.br/linha-darwin/ (mobile2.png, seção de proteção).
- Trilhos: imagem de ambiente da página https://opusled.com.br/linha-de-trilhos-magneticos/.
- Milámi: logotipo e imagem de abertura extraídos de milami_hotmart_html_unico_otimizado.html.
- Ainda Assim, Aqui: arte Ainda assim aqui podcast.png.
- Imagens de projeto foram convertidas para WebP para uso na página; cartas e personagens continuam sendo os arquivos da V25.

Esta é uma primeira seleção de projetos. Os textos foram redigidos a partir dos trabalhos descritos por Leonardo, sem métricas ou resultados inventados. Sobre e Contato continuam com o conteúdo provisório da versão anterior.

## V27 — movimento e tecnologia
- Layout V26, filtros, capas, textos e demais seções preservados. Apenas a interação de Projetos e a visualização de seus detalhes foram modificadas.
- `js/project-webgl.js`: WebGL nativo com shaders GLSL, parallax, foco variável, glitch breve, ondulação no scroll e interpolação amortecida. Sem Three.js ou novas dependências externas. Os efeitos usam profundidade aproximada, estimada pela luminância e um campo procedural; não são mapas de profundidade reais.
- `js/projects.js`: controle de filtros, entrada alternada, abertura compartilhada da capa, expansão da grade e retorno inverso. Hashes como `#projeto-darwin` permitem endereçar os cases. `Esc` e botão Voltar fecham o case. A animação usa Web Animations API, com alternativa CSS para a imagem quando WebGL não estiver disponível.
- WebGL inicializado apenas para cards visíveis; renderização pausada fora da seção e durante a abertura dos cases; resolução limitada a 1,5x/1600 px. Em movimento reduzido, os efeitos dinâmicos são desabilitados.
- Para melhor compatibilidade das texturas WebGL, abra por HTTP/HTTPS (ex.: Live Server no VS Code); arquivos `file://` podem ativar o fallback de imagem, dependendo das restrições do navegador. Nenhuma instalação de pacote necessária.

## Verificação V27
Scripts checados com Node.js. O ambiente bloqueou a navegação em URLs locais e não disponibilizou contexto WebGL. Em teste isolado com HTML/CSS/JS e imagens dos cases incorporados no Chromium, abertura em tela cheia, retorno ao card, foco e filtro Design funcionaram em 1440×900 e 390×844 sem erros JavaScript. GPU real, navegação direta por hash e histórico de publicação devem ser conferidos em navegador local/servidor. A estética e o movimento foram recriados com código original, não extraídos do site Lusion.


## V29: correção das capas pretas
- Texturas WebGL inicializadas e vinculadas explicitamente; quadro validado antes de ocultar a capa.
- Apenas Ainda Assim, Aqui usa o depth map fornecido. Fallback Canvas 2D para esse projeto quando possível, ou imagem original.
- Abra com Live Server. A renderização depende dos recursos gráficos e permissões do navegador.


## V31 — acabamento e contato
- Habilidades: fundo azul corrigido por uma folha final de estilos.
- Projetos e Contato: fundo único com degradê contínuo, sem borda entre as seções.
- Contato: nova silhueta SVG, título em duas linhas, personagem apoiado na base e navegação lateral.
- Os links de serviços ativam os filtros dos projetos; o botão de contato permanece sem destino.
- css/finishing.css contém os ajustes desta versão.


## V32 — transição do logo para o contato
- O mesmo logo fixo do navbar cresce e ocupa o encaixe central do contato; o texto e a moldura do navbar se recolhem com o scroll e reaparecem em ordem inversa ao subir.
- O carrossel de placeholders LOGO fica dentro do card, numa faixa abaixo da marca. O personagem foi removido apenas do contato.
- Respeita movimento reduzido e mantém os links laterais de navegação e filtros. O botão de contato continua sem destino.


## V33 — Revelação de textos

Anime.js 4.5.0 carregado via CDN (jsDelivr), usando `scrambleText` nos títulos e descrições. Sem conexão, um fallback nativo mantém os dois efeitos. Barras azuis em duas fases nos textos secundários; o nome SVG recebe a barra sem alterar o desenho. Os efeitos são executados uma vez por carregamento da página, quando os textos entram na viewport, e novamente nas fichas abertas ou trocadas. Preferência de movimento reduzido desativa as animações. Configurações de duração e cor em `js/text-effects.js`.


## V34 — Fichas UX/UI e Web
- Darwin, Trilhos Magnéticos e Milámi: capa em tela cheia mantida; após a capa, coluna esquerda sticky com resumo, atuação, botões Objetivo/Conteúdo e link externo. À direita, conteúdo vertical com navegação suave e indicador ativo. O dialog é o contêiner de scroll; a coluna esquerda permanece fixa na leitura em desktop quando há espaço. Em janelas muito baixas o resumo pode ter sua própria rolagem para manter os controles acessíveis. Em mobile, layout empilhado com retorno ao resumo no final.
- Branding (Ainda Assim, Aqui) conserva o modelo anterior.
- `js/case-content.js`: textos e galerias específicas. São seis espaços de imagem por projeto, sem imagens fictícias. Para publicar uma imagem, coloque o arquivo em `assets/cases/darwin/` (ou `trilhos/`, `milami/`) e troque `src:null` pelo caminho, por exemplo `src:'assets/cases/darwin/produto.webp'`. Use `alt:'Descrição da imagem'`. `layout:'wide'` ocupa duas colunas, `aspect:'landscape'`, `'square'` ou `'portrait'` controla proporção. Imagens não disponíveis mantêm placeholder.
- `css/case-study.css`: layout e componentes visuais. `js/projects.js`: integração e navegação. Efeitos de texto V33 mantidos e estendidos às fichas.
- Links originais preservados: Darwin e Trilhos abrem as LPs; Milámi ainda aponta ao portfólio Behance (não há URL direta no pacote).
- Teste isolado em Chromium com HTML/CSS/JS da seção e capas incorporadas, em 1440×900, 390×844 e 2048×693. O ambiente bloqueia URLs locais; teste integrado com servidor, CDN e GPU deve ser feito no Live Server.

## V35 — botões e tema dos cases
- `css/controls-theme.css`: padrão geométrico dos controles textuais, cores e tema escuro. Cartas e navbar preservam seus formatos próprios.
- Objetivo e Conteúdo são painéis exclusivos, com seleção e animação de entrada; a coluna de resumo permanece sticky em desktop. Em mobile, o botão de retorno ao resumo continua disponível no final do painel.
- O seletor de tema está no cabeçalho de todas as fichas; a preferência é armazenada em `localStorage` quando disponível. O padrão inicial é claro. As capas não recebem filtro de cor.
- Conteúdos e caminhos de mídia permanecem em `js/case-content.js`.


## V37 — Navbar
- Restaurados os triângulos grandes laterais do SVG.
- Removidos apenas os triângulos pequenos e traços diagonais externos nos dois lados.
- Demais ajustes da V36 preservados.


## V38 — Cards HUD
Moldura SVG, recorte e animação de desenho baseados em card-hud-demo-v2(1).html. O HTML mantém somente nome e botão Ver projeto no card; as categorias permanecem em data-areas para os filtros. A capa continua sendo renderizada pelo motor existente, e a transição usa o recorte HUD até a ficha em tela cheia. Estilos em css/project-hud.css, entrada em js/project-hud.js. Nenhum controle de edição da demonstração foi incluído.


## V39 — Fichas de projeto e HEX GRID 1.3
- `css/case-hexgrid.css`: paletas claro/escuro, estados de botões e CTA em largura total.
- `js/case-hexgrid.js`: fundo hexagonal derivado do código enviado, com Three.js opcional via CDN e Canvas 2D offline; animação pausa com ficha fechada e respeita movimento reduzido. Os parâmetros `fillOpacity` e `strokeOpacity` no fim do JS controlam preenchimento e traçado separadamente.
- `js/projects.js`: informe `url` com o endereço direto da landing page ou site no objeto do projeto UX/Web. Use `null` enquanto não houver endereço. O botão e a nota ficam ocultos nesses casos; o link geral do Behance na listagem foi preservado.
- As demais funcionalidades da V38 permanecem.

## V42 — Silver original e recorte HUD
- Fundo claro com a configuração exata do HEX GRID 1.3 fornecido: Silver, bg #a9abad, hover #303030, preenchimento e traçado 100%, raio 65/48 px. O modo escuro preserva a configuração V39.
- O banner recebe clip-path geométrico, revelando o mesmo canvas por trás, sem retângulos ou fundos sobrepostos. Contorno SVG e seta funcional para rolar ao conteúdo.
- Removidas as regras antigas de divisória V40/V41; cache dos arquivos alterados atualizado.


## V43 — NEO Load / projetos exclusivamente escuros
- `loading/neo-background.js` e `loading/neo-background.css`: geometria SVG, traçados, pulsos e glitch do Neo Load 1.0 enviado, sem o contador ou os controles da demonstração. O index carrega o componente antes de `js/main.js`.
- O contador vetorial, logs, duração e sequência logo/navbar existentes continuam em `js/main.js`. O novo fundo abre lateralmente também em mobile, conforme o Neo Load original.
- Projetos sempre em modo escuro, sem seletor e sem ler preferências anteriores.
- Fundo funciona offline, com abertura GSAP quando disponível e fallback nativo.

## V44 — Blue Particles 1.2 na abertura
- Substitui as chamas procedurais pelo preset enviado, em `effects/particles.css` e `effects/particles.js`, atrás do personagem e dos textos. Mantém velocidade 2.8x, 570 partículas, tamanho 115%, brilho 190%, névoa 30%, rastros 75% e azul #167BFF, inclusive no mobile.
- `js/victory.js` mantém o parallax da composição e pausa efetivamente o loop do preset durante o loading, fora da seção, com fichas abertas ou movimento reduzido. O Canvas 2D funciona offline.
- Para publicar, inclua também as pastas `effects/` e `loading/` ao lado de `index.html`.
- Neo Load e fichas exclusivamente escuras da V43 preservados.


## V45 — Loading otimizado
- Intro independente do GSAP, contador baseado em tempo real, proteção de saída de 9,5 s (e guarda independente de 11 s no HTML).
- Portas Neo Load com arte SVG estática em imagens locais de dados, glitch localizado, sem filtros animados de tela inteira.
- Partículas Blue Particles iniciam depois da intro, com limite de 30 fps e 1,8 milhão de pixels; quantidade e parâmetros visuais preservados.
- Preparação da fragmentação do retrato adiada até o término do loading; tag CSS da V44 corrigida.


## V46 — Partículas prontas na abertura e navbar
- Blue Particles é montado durante a contagem, em 15 fps e no máximo 700 mil pixels. Na fase opening, passa a 30 fps e 1,8 milhão de pixels sem reiniciar a simulação. Pausa fora da seção e respeita movimento reduzido.
- Navbar com margem interna proporcional à geometria SVG, textos vetoriais dimensionados pela proporção e pelo espaço disponível. Sublinhado discreto no texto ativo/hover; grandes triângulos preservados.


## V48 — Trace Reveal e rodapé full-width
- Preset Neon (#05080c, 100% traçado, velocidade 4.75) na hero, com partículas via composição screen. Removidos monograma, linhas e marcadores antigos.
- Preset Silver (paleta original, 43% traçado, velocidade 4.75) em Sobre, Projetos e fichas. Fichas somente cinza, sem seletor.
- Contato azul de ponta a ponta com recorte superior central.
- Canvas Trace Reveal com limite de 24 fps e resolução adaptativa, pausado fora da tela; durante contagem, quadro estático para proteger a intro. Sem CDN para este efeito.


## V49
Sobre: três faixas diagonais expansíveis, menu por tema e detalhes em dialog. Conteúdo em js/about.js; imagens originais persona-1/2/3. Fundo Silver compartilhado entre projetos e recorte do contato.


## V52 — revisão Sobre e entrada
- Moldura SVG responsiva com traçado e luz em movimento; fundo Trace Reveal ativo dentro do popup.
- Cabeçalho sem WELCOME ou subtítulo de etapa; título em uma linha em desktop.
- Faixas diagonais próximas, legendas arredondadas, numeração removida.
- Restauração automática de rolagem desativada e retorno ao topo no carregamento.
- Entrada sequencial do nome e microtextos do hero (js/hero-intro.js).
- Testes em Chromium com HTML, CSS, JS e assets incorporados, sem CDN, nas resoluções 1440x900 e 390x844. A abertura direta pelo servidor local foi bloqueada no ambiente de testes.

## V53 — Sobre por tópicos, Silver e otimização
- `css/v53.css`: centralização dos títulos, filtros, galeria Sobre e abas do popup.
- `js/about.js`: conteúdo dos três perfis e respectivos tópicos, com campo `image` por aba para trocar os personagens futuramente. Pessoal e Profissional usam persona-1 por enquanto. Dados acadêmicos mantêm FECAF em andamento conforme CV recebido; OpusLED usa apenas o ano de ingresso porque o CV contém maio e junho de 2025 em locais diferentes.
- `effects/trace-reveal.js`: preset Silver do arquivo fornecido (#ededed, #383838, #3d3d3d; opacidades 1, velocidade 1), limite de 20 FPS, renderização com culling de área fora da janela e orçamento de pixels.
- `js/projects.js`, `js/performance.js`, `js/portrait.js`, `js/victory.js`: efeitos por demanda, pausa dos loops decorativos fora da área visível, limites de renderização. Não há promessa de ganho percentual de performance sem benchmark em hardware real.
- Cases da Brach: Giovana Fortunato, Ensinarte, Fabiane Costa e MiláMi (marca). As capas originais são solicitadas do site público da Brach; a obtenção de cópias locais foi bloqueada neste ambiente. Cada card tem uma capa tipográfica temporária local em caso de falha de rede. Para funcionar completamente offline, baixe as capas originais indicadas pelos atributos src no HTML e substitua os caminhos remotos. O case da landing page MiláMi tem agora o endereço específico da demonstração.
- Não há dados pessoais de contato extraídos do currículo publicados nesta atualização.


## V55 – Galeria contínua e paginação de projetos
- Fundo translúcido com blur de 8 px (6 px no mobile) somente atrás do resumo editorial; adapta-se ao tema.
- Galeria sem legendas ou espaçamentos; mídias mantêm proporção. Espaços ainda sem arquivo continuam identificados.
- Paginação integrada aos filtros: quatro cards (2 × 2) em telas acima de 600 px; dois cards (1 × 2) em telas menores. Os traçados HUD reaparecem na troca de páginas, respeitando a preferência por movimento reduzido.
- A edição de mídias continua centralizada em `js/case-content.js`. Partículas seguem desativadas.

## V56 – Pixel Wipe nos botões
- Referência visual: https://effectatlas.com/effects/pixel-wipe-button . Implementação própria, em JavaScript nativo.
- Entrada e saída em 16 quadros discretos da esquerda para a direita, 380 ms, cinco linhas de pixels. Textos e setas têm deslocamento breve. Configuração no início de `js/pixel-wipe.js`; cores em `css/pixel-wipe.css`.
- Delegação de eventos: os botões criados dinamicamente também recebem o efeito. A área "Ver projeto" é animada separadamente da capa HUD. Cartas completas e links do navbar holográfico não recebem preenchimento.
- Canvas de baixa resolução criado somente durante a transição e removido após ela. Não há novo loop permanente nem nova biblioteca. Respeita foco por teclado, toque, estados desabilitados e redução de movimento. O CTA de contato continua sem destino.
- Testes isolados com os estilos e controles originais: entrada, saída, clique, botão desabilitado, abas dinâmicas, botão HUD, toque e redução de movimento. A navegação ao endereço de teste do site completo foi bloqueada pelo ambiente.

## V59 — Perfil interativo e responsividade
- Especialidades com preset azul `skills` (Canvas 2D, 16 FPS) e cards de ferramentas selecionáveis; ícones vetoriais locais, sem downloads adicionais.
- Sobre: mesma persona da V58, animação lateral finita, interação sutil da ilustração e atalhos da linha do tempo para as empresas.
- Mobile: painéis empilhados, ferramentas compactas e rodapé com marca e CTA centralizados. O CTA mantém o estado de placeholder (sem endereço configurado).
- Arquivos novos: `css/interactive-profile.css`, `js/interactive-profile.js`. Partículas continuam desativadas.
- Validação em Chromium com CSS/JS incorporados e movimento reduzido: 1440, 390 e 320 px; navegação e seleção de ferramentas, logo no rodapé, sem overflow horizontal. CDNs/servidor local bloqueados no ambiente de teste.

## V61 — Respiros editoriais
Base integral: V59. Foram descartadas as mudanças tipográficas da V60. Duas mensagens autorais foram inseridas entre Início/Sobre e Habilidades/Projetos, usando tipografia original e a mesma malha animada, com intensidade reduzida. Arquivos: `css/statement-breaks.css`, `js/statement-breaks.js` e preset `statement` em `effects/trace-reveal.js`.

## V64
Respiros centralizados com cor vinculada à rolagem, transição reversível e sem faixa de degradê. O modo de movimento reduzido desativa a fixação e a animação.

## V65
- Respiros com transição de cor amortecida pelo tempo e percurso de scroll ampliado.
- Trace Reveal ativo durante toda a transição, com paleta adaptativa.

## V66 – Fundo contínuo
A página principal utiliza um único canvas Trace Reveal fixo, com paleta interpolada pelo scroll. Hero e seu respiro compartilham o mesmo fundo inicial (#05080c), assim como Habilidades e seu respiro (#09275a). Ambos chegam ao Silver (#ededed). A velocidade de todos os presets é a do Hero (4.75), incluindo os cases, que mantêm um canvas separado e o seletor de tema. As frases e os controles existentes foram mantidos. A mudança de Hero para fluxo normal evita que seu conteúdo permaneça visível atrás das seções transparentes.


## V67 — Logo vinculado à rolagem
- O Hero mostra o emblema; o retrato original foi transferido para Sobre.
- A formação e o recolhimento do navbar seguem o scroll nos dois sentidos.
- Glitch azul e branco com separação cromática localizada, sem o ciclo contínuo do retrato.
- Preserva o fundo contínuo da V66.

## V68 — Audiowide e graffiti
- Títulos e respiros utilizam Audiowide via Google Fonts; fonte alternativa quando offline.
- SVGs originais criativa.svg e Design.svg revelados com máscaras de pincel animadas, sem loop contínuo.
- Respiros preservam fundo contínuo e transição por scroll da V67.
- Hero preserva o lettering vetorial de identidade.

## V73 — Hero interativo / visual HQ
- Base: ZIP integral V72. O hero original com emblema e sua transição para o navbar continua sendo o primeiro estado.
- Segure o botão esquerdo do mouse e arraste dentro do hero para revelar a composição alternativa em células quadriculadas. Ao ultrapassar o limiar do gesto, solte para concluir; repita para voltar. O controle central também alterna por clique, toque, Enter ou Espaço. Em telas de toque, o arrasto horizontal alterna o visual sem bloquear a rolagem vertical.
- O fundo Comic Grunge V2 enviado pelo usuário foi incorporado com as camadas originais (retícula, grade, pinceladas vetoriais, grão e rabiscos). Não há painel de configurações nem CDN novo. A composição usa a ilustração original `assets/portrait.webp`.
- O fundo alternativo pausa quando não está visível ou a aba está oculta; a camada desaparece suavemente ao rolar e o logo único volta ao navbar. A preferência por movimento reduzido desativa o loop e a transição automática.
- Arquivos: `css/v73.css`, `js/hero-drag.js`, `effects/comic-hero/vectors.js`, `effects/comic-hero/motion.js` e integração em `index.html`.

## V74 — Interação de descoberta
- Remove o botão e a indicação visível do gesto nos dois estados do hero, mantendo a composição, o logo, o nome e as demais animações da V73.
- O gesto de arrastar continua ativo no hero (mouse e arraste horizontal por toque), com cursor de arraste. Para acessibilidade, o próprio hero recebe foco pelo teclado e Enter/Espaço mantém a alternância sem um botão visível.

## V75 — Janela quadriculada localizada
- O bloco de nome e especialidades foi deslocado para a região inferior do hero; a pose maior do emblema é usada tanto na introdução quanto no topo, preservando a transformação do logo em navbar/rodapé.
- Pressionar o mouse/tocar abre uma janela quadriculada local, e arrastar move somente essa janela. A composição original é restaurada atrás do cursor, sem acúmulo. Soltar fecha a janela; rolagem, cancelamento do toque ou perda de foco fecham imediatamente.
- A camada HQ recortada passa sobre o logo somente dentro da janela, preservando o logo fora dela. Raio responsivo e limitado a 215px no desktop e a 122px no mobile. O motor de fundo é pausado quando a janela está fechada. Não há botão ou texto de instrução visível.
- Teclado: mantenha Enter ou Espaço pressionado no hero para abrir a janela, use as setas para movê-la e solte a tecla para fechar.

## V76 — Logo sem halo e revelação hexagonal
- Removidos o halo luminoso e as sombras coloridas da pose inicial do logo. O mesmo ponteiro suavizado do título move e inclina o emblema em duas camadas de profundidade, sem interferir na transformação do logo em navbar ou rodapé.
- A janela de revelação usa hexágonos de topo plano na mesma escala e geometria do fundo Trace Reveal. Cada célula cresce ao surgir, permanece aproximadamente 250–350 ms após sair da janela e recolhe em formato hexagonal. O rastro é temporário e tem limite máximo de células.
- Ao soltar, as células remanescentes fecham de forma escalonada; rolagem, cancelamento, perda de foco e preferência de movimento reduzido são tratados. Sem controles ou dicas visíveis.

## V77 — Rodapé e marcas
- Mantidos o fundo animado, o logo único que acompanha o scroll e todos os efeitos da V76.
- Removidos os menus Páginas e Serviços do rodapé. Instagram, LinkedIn e Behance têm links externos; em desktop, ficam à direita, e em telas menores, em uma linha central flexível.
- CTA sob o emblema, antes do carrossel. Preserva o efeito pixel wipe.
- Dez marcas incorporadas localmente em `assets/brands/`. Carrossel transparente, em movimento contínuo (pausa ao passar o ponteiro). Para preferência de movimento reduzido, o carrossel vira uma lista estática e responsiva. As fontes estão em `assets/brands/SOURCES.md`. Disney Festas usa a marca Disney licenciada como referência visual com a identificação textual Festas, pois o arquivo oficial específico da loja não pôde ser obtido.
- O destino do CTA de WhatsApp ainda depende do número com DDD. O botão permanece visível, mas desativado até ser configurado. Quando o número for informado, substituir o elemento `data-whatsapp-pending` por uma âncora com `href="https://wa.me/55DDDNUMERO"`, `target="_blank"` e `rel="noopener noreferrer"`, removendo `aria-disabled`.

## V78 — Primeiro respiro com profundidade
- Composição feita com a imagem transparente original enviada pelo usuário (`assets/statement-city.webp`, 2048 × 1176). O texto e os grafites ficam em uma camada independente, por trás da imagem real.
- A seção ocupa a tela durante a rolagem. O texto começa centralizado acima da paisagem e desce gradualmente para trás do personagem enquanto a paisagem sobe; a transparência da imagem cria a oclusão. Ao voltar a rolagem, o movimento se inverte.
- O mouse movimenta e inclina suavemente os planos em direções distintas, com amortecimento equivalente ao usado na abertura. Em celulares, o centro da ilustração é preservado com recorte das laterais e o parallax de rolagem permanece ativo.
- A transição inicial para o fundo silver hexagonal termina antes do início do encobrimento do texto. A segunda seção de respiro continua com o efeito original.
- A preferência por movimento reduzido mantém o texto e a paisagem estáticos. Não há novas dependências.

## V79 — Respiro em três planos, sem recorte
- Substitui o arquivo composto da V78 pelos três WEBP originais fornecidos: `assets/statement-buildings-secondary.webp`, `assets/statement-buildings-primary.webp` e `assets/statement-pose.webp`.
- Os planos mantêm suas proporções originais, com ajuste independente de altura e posição: prédios secundários ao fundo, prédios primários no meio e personagem/ledge na frente. Um filtro alfa aplicado somente na renderização dos prédios elimina resíduos semitransparentes do recorte da silhueta; os arquivos originais são preservados.
- A seção não fica presa a uma altura de viewport nem usa cover. Seu tamanho vertical é calculado a partir da composição completa e dos deslocamentos, com pequena margem lateral para o movimento. Em telas largas a arte pode ser vista por inteiro avançando a rolagem, e em celulares todos os planos se ajustam à largura, sem cortar as laterais.
- Parallax reversível de rolagem e profundidade independente do texto, dos dois conjuntos de prédios e do personagem. Mouse com amortecimento equivalente ao da página inicial; toque mantém apenas a rolagem. Texto fica atrás das imagens e só perde a opacidade no final, quando já está encoberto.
- O segundo respiro, o fundo hexagonal e o restante do portfólio foram mantidos.

## V88 — Demonstrações interativas no case
- Os seis cases OpusLED adicionados na V87 (Genesis, Mimet, Soul Axis, Ether, Ecolite e Trapézio) exibem as LPs completas na área de galeria, em iframes locais. Os demais cases mantêm o comportamento anterior.
- O botão Experimentar LP desce até a demonstração sem alterar a rota nem abrir outra aba. Desktop usa viewport virtual de 1280 px; Celular usa 390 px. O modo inicial se adapta à largura do dispositivo. A prévia tem sua própria rolagem para preservar as interações das LPs. Reiniciar volta ao início da demonstração.
- A LP só começa a carregar quando a área da prévia entra no viewport do case, e é desmontada ao fechá-lo. Links originais das LPs para o catálogo da OpusLED continuam externos e dependem de conexão.
- Na Mimet, os dois documentos de vídeo foram incorporados como srcdoc dos iframes internos para permitir a comunicação entre os documentos também em file://. Os vídeos e recursos originais continuam em opus/assets, sem alteração.
- Para usar as três partes do ZIP, extrair todas no mesmo diretório e abrir portfolio-v88/index.html. Também funciona em servidor HTTP estático.

## V89
Até 900 px, as opções do Sobre abrem diálogos com os tópicos do perfil. Feche pelo X, pelo fundo ou com Esc. Em telas maiores, a leitura continua ao lado do retrato. Especialidades tem cores por área e uma nova composição gráfica com barras segmentadas.

## V90
Helgud (16 imagens) e Motion Logo (6 loops WebM convertidos dos GIFs originais) usam arquivos locais. Animações de Campanhas usa cinco vídeos MP4 locais com controles de reprodução e áudio. As capas são locais. As três fichas seguem o layout editorial da seção Projetos. Originais de Leonardo Lobo no Behance, galerias 182589809, 233695875 e 203254107.
