# DESIGN.md · Portfólio 1M0RR1V3L

> Se este arquivo e o código discordarem, vale o código até o dono do projeto decidir. Anote o conflito em "Perguntas em aberto".

## Product

Site pessoal de 1M0RR1V3L, instalável como PWA e publicado no GitHub Pages. Existe para mostrar o trabalho de Lucas, sem meta de contratação ou venda. É visto no celular e no computador (assumido). Trabalho principal da página: deixar a pessoa explorar os projetos e abrir uma demo, um jogo ou um código.

Projetos exibidos:

- **stream-lan**: código
- **price-webscraping**: demo (repositório privado, sem link de código)
- **my-calendar**: demo (repositório privado, sem link de código)
- **A Gaita Dourada**: itch.io e código

Também entra o **RESET Lab** (UFC), com link para https://resetlab.com.br. Fica em uma seção de **Pesquisa**, junto do artigo do PeacemakerBot (SBES 2025, https://doi.org/10.5753/sbes.2025.10983).

## Audience and voice

Primeiro Lucas, colegas e amigos. Quem é da área acadêmica ou do mercado também deve se sentir bem no site, como consequência.

Voz direta, simples e em primeira pessoa, sem gírias. O humor fica no visual e em detalhes como a página 404, não na apresentação. A apresentação não fala em desenvolvimento de jogos: A Gaita Dourada foi trabalho de uma disciplina. Português do Brasil; inglês como segundo idioma, em `/en/`.

## Mood

Palavras: **gamer/RPG, retrô/pixel, limpo e moderno**. A estrutura é limpa; o pixel aparece em pontos escolhidos.

Nunca parecer:

- setup gamer neon (RGB, roxo e verde no preto, brilho em tudo)
- template genérico de dev
- site antigo quebrado ou difícil de usar
- infantil ou fofo demais
- corporativo

## Brand

- Nome: 1M0RR1V3L. Ícones: `public/`.
- Cor principal: azul `#3569f6`.
- Neutros, claro: `#ffffff`, `#f8fafc`, `#1e293b`. Escuro: `#0f172a`, `#1e293b`, `#f8fafc`. Todos vêm da primeira versão do site.
- "LVL 24" é a idade de Lucas e a semente do tema de RPG.
- Fonte pixel só em títulos curtos, números e rótulos; fonte normal em todo o resto. Jersey 10 (pixel) e Rubik (texto).
- Bases visuais: `src/styles/tokens.css`, `src/styles/interaction.css` e o guia `design/guide-foundations.html`.
- Arte original. Nunca usar sprites, personagens ou logos dos jogos de referência. Exceção: o avatar, uma ilustração do Zero já usada em outros perfis.
- Avatar: `src/assets/perfil-pixel.png` (96 px). Original: `src/assets/perfil.jpg`.
- ORCID: https://orcid.org/0009-0000-2648-9420. Lattes: http://lattes.cnpq.br/2717550595449984.

## References

Aprovadas "por hora", como aposta para testar.

- **Celeste**. Aproveitar: interface limpa sobre pixel art, movimento suave. Evitar: excesso de cores vibrantes.
- **Mega Man (clássico)**. Aproveitar: azul dominante, seleção de fases em grade, barra de energia em blocos. Evitar: limitações do 8-bit nos textos.
- **Mega Man X e Zero**. Aproveitar: pixel art detalhado, tela de status e de armas. Evitar: painéis carregados.
- **Katana Zero**. Aproveitar: contraste forte, diálogos com personalidade. Evitar: neon e glitch.
- **Kingdom Two Crowns**. Aproveitar: paisagem em camadas, reflexo na água, clima calmo. Evitar: cena escura atrás de texto.

Como viram página:

- **Topo**: paisagem em camadas, de dia no tema claro e de noite no escuro.
- **Sobre**: caixa de diálogo curta.
- **Skills**: tela de status. No lugar de notas ou porcentagens, cada skill mostra em qual projeto foi usada.
- **Projetos**: fases em sequência, um cartão ao lado do outro.
- **Percurso**: a página inicial é uma faixa horizontal de uma tela de altura, sobre a paisagem em paralaxe. A barra de energia embaixo mostra em que seção a pessoa está.

## Constraints

- Temas claro, escuro e do sistema. PWA instalável.
- Celular (390 px) e computador (1280 px) (assumido).
- WCAG AA (assumido). O azul `#3569f6` tem contraste 4,66 no branco, mas só 3,83 no `#0f172a` e 3,14 no `#1e293b`: no tema escuro, texto e links precisam de um azul mais claro.
- Movimento leve, respeitando `prefers-reduced-motion` (assumido).
- Pixel art em escala inteira, com `image-rendering: pixelated`.
- Nenhum texto importante só em imagem, e nada essencial escondido em easter egg.

## Decisions log

- 2026-12-31: site sem público-alvo específico. É um espaço para mostrar o trabalho, interessante para Lucas e os amigos.
- 2026-12-31: gamer/RPG e pixel sobre base limpa, para ampliar o tema atual sem perder leitura.
- 2026-12-31: quatro projetos na primeira versão.
- 2026-12-31: price-webscraping e my-calendar mostram só a demo, porque o link do repositório privado daria 404.
- 2026-12-31: selo "Disponível" removido, porque o site não busca contratação.
- 2026-12-31: RESET Lab entra no site.
- 2026-12-31: briefing aprovado, com avatar em pixel art e seção de Pesquisa separada dos projetos.
- 2026-12-31: bases visuais aprovadas: azul com ouro, sem roxo e ciano; Jersey 10, porque na Pixelify Sans o "C" parecia "O".
- 2026-12-31: tema claro, escuro ou do sistema, sempre visível no topo e trocável a qualquer hora. A escolha fica salva.
- 2026-12-31: paisagem do topo com serrotes, carnaúbas e açude do Ceará, em vez de um cenário genérico de fantasia.
- 2026-12-31: o "Sobre" é a caixa de diálogo sobre a paisagem, para a pessoa e a cena aparecerem juntas.
- 2026-12-31: lançar em português; projetos em cards, sem página própria por enquanto.
- 2026-12-31: stream-lan com capa em pixel art; my-calendar com a logo oficial.
- 2026-12-31: versão nova do site só entra quando a pessoa clica em "Atualizar".
- 2026-12-31: seção Experiência entre Projetos e Pesquisa, no mesmo formato de lista da Formação. Dados do Lattes.
- 2026-12-31: menu completo só a partir de 1280 px, porque sete itens não cabem em 1024.
- 2026-12-31: versão em inglês em `/en/`, sem redirecionar ninguém; a troca fica no topo e no menu do celular.
- 2026-12-31: imagem de compartilhamento só com a paisagem, o nick e o LVL 24, para servir aos dois idiomas.
- 2026-12-31: apresentação reescrita em tom normal, sem "opa" e sem citar jogos.
- 2026-12-31: página inicial passa a rolar só para os lados, com paralaxe; roda do mouse, toque, teclado, menu e botões levam para os lados. Se um painel não couber na altura da tela (celular deitado, zoom alto), só ele rola na vertical, para nenhum texto ser cortado. Com `prefers-reduced-motion`, a paisagem fica parada.
- 2026-12-31: trabalho feito na branch `develop` e testado localmente.

## Open questions

- A capa do jogo diz "A Gaita de Ouro" e o itch.io diz "A Gaita Dourada". Qual nome vale?
