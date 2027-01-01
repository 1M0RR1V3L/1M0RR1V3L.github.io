import type { Textos } from "../textos";

export const pt: Textos = {
  lang: "pt-BR",
  inicio: "/",
  outroIdioma: { sigla: "EN", nome: "English version", lang: "en", url: "/en/" },
  titulo: "1M0RR1V3L | Portfólio",
  descricao: 
    "Portfólio de Lucas (1M0RR1V3L), desenvolvedor full stack e mestrando em Ciências da Computação na UFC.",
  papel: "Desenvolvedor full stack",
  menu: [
    { id: "sobre", nome: "Sobre" },
    { id: "projetos", nome: "Projetos" },
    { id: "experiencia", nome: "Experiência" },
    { id: "pesquisa", nome: "Pesquisa" },
    { id: "skills", nome: "Skills" },
    { id: "formacao", nome: "Formação" },
    { id: "contato", nome: "Contato" },
  ],
  sobre: [
    "Me chamo Lucas e sou desenvolvedor full stack. Nos meus projetos, uso principalmente TypeScript, React e Python.",
    "Faço mestrado em Ciências da Computação na UFC, em Fortaleza.",
  ],
  ficha: [
    ["Classe", "Desenvolvedor full stack"],
    ["Nível", "24"],
    ["Guilda", "RESET Lab, UFC"],
    ["Idiomas", "Português e inglês"],
  ],
  verProjetos: "Ver projetos",
  avatar: "Avatar em pixel art: o rosto de um robô de capacete vermelho",
  experiencia: [
    {
      periodo: "2025 até hoje",
      nome: "AFO, Automation Federation Onboarding",
      papel: "Tester e DevOps, bolsista na Fundação ASTEF",
      descricao: "Desenvolvo testes, automação de testes e pipelines.",
      emAndamento: true,
    },
    {
      periodo: "2024",
      nome: "Monitoria na UFC",
      papel: "Monitor, bolsista de iniciação à docência",
      descricao:
        "Ajudei turmas de Engenharia de Software, Laboratório de Programação, Desenvolvimento Web, Teste de Software e Projeto Integrador I.",
    },
    {
      periodo: "2023",
      nome: "CodePlay",
      papel: "Desenvolvedor full stack e UI/UX, bolsista na UFC",
      descricao: "Uma plataforma que ensina programação com gamificação. Trabalhei no frontend, no backend e na interface.",
    },
    {
      periodo: "2021",
      nome: "ItaSystems Informática",
      papel: "Estagiário, estágio obrigatório do curso técnico, em Itapipoca/CE",
      descricao: "Fiz manutenção e reparo de computadores e notebooks.",
    },
  ],
  pesquisa: {
    laboratorio:
      "Faço parte do RESET Lab, laboratório de pesquisa e desenvolvimento em software e dados da UFC. No projeto do PeacemakerBot, trabalhei no frontend.",
    verLaboratorio: "Conhecer o RESET Lab",
    evento: "Artigo, SBES 2025 (Simpósio Brasileiro de Engenharia de Software)",
    artigo:
      "Um bot que usa modelos de linguagem para identificar e reduzir a incivilidade em conversas do GitHub. Sou um dos autores.",
    lerArtigo: "Ler o artigo",
  },
  skills: [
    {
      grupo: "Linguagens",
      itens: [
        ["TypeScript", "stream-lan, my-calendar"],
        ["Python", "price-webscraping"],
        ["GDScript", "A Gaita Dourada"],
        ["C / C++", "stream-lan"],
        ["JavaScript"],
      ],
    },
    {
      grupo: "Web",
      itens: [
        ["React", "stream-lan, my-calendar"],
        ["Next.js", "price-webscraping, my-calendar"],
        ["Node.js", "stream-lan"],
        ["FastAPI", "price-webscraping"],
        ["Tailwind CSS", "stream-lan, my-calendar"],
        ["Django"],
      ],
    },
    {
      grupo: "Ferramentas",
      itens: [
        ["Git e GitHub", "em todos"],
        ["Docker", "price-webscraping, stream-lan"],
        ["Godot", "A Gaita Dourada"],
      ],
    },
  ],
  semProjeto: "no inventário",
  formacao: [
    { nome: "Mestrado em Ciências da Computação", onde: "UFC, Campus do Pici, Fortaleza/CE", emAndamento: true },
    { nome: "Tecnólogo em Análise e Desenvolvimento de Sistemas", onde: "UFC, Campus de Itapajé/CE" },
    { nome: "Inglês", onde: "CCI, Centro Cearense de Idiomas, Itapipoca/CE" },
    { nome: "Técnico em Informática", onde: "EEEP Maria Auday Vasconcelos Nery, Uruburetama/CE" },
  ],
  convite: "Quer trocar uma ideia sobre algum projeto? Me chame por aqui.",
  email: "lucassousa28@alu.ufc.br",
  contato: [
    { nome: "GitHub", url: "https://github.com/1M0RR1V3L" },
    { nome: "LinkedIn", url: "https://www.linkedin.com/in/1m0rr1v3l/" },
    { nome: "Instagram", url: "https://www.instagram.com/1m0rr1v3l/" },
    { nome: "ORCID", url: "https://orcid.org/0009-0000-2648-9420" },
    { nome: "Lattes", url: "http://lattes.cnpq.br/2717550595449984" },
  ],
  ui: {
    pular: "Pular para o conteúdo",
    secoes: "Seções",
    abrirMenu: "Abrir menu",
    percurso: "Percorrer o site",
    voltar: "Voltar",
    avancar: "Avançar",
    tema: "Tema do site",
    claro: "Tema claro",
    escuro: "Tema escuro",
    sistema: "Seguir o sistema",
    emAndamento: "Em andamento",
    concluido: "Concluído",
    verCodigo: "Ver código",
    codigoDoSite: "Código deste site",
    instalar: "Instalar como app",
    offline: "Você está offline. Demos e links podem não abrir.",
    entendi: "Entendi",
    versaoNova: "Tem uma versão nova do site.",
    atualizar: "Atualizar",
  },
};
