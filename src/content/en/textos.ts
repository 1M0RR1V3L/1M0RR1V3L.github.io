import type { Textos } from "../textos";

export const en: Textos = {
  lang: "en",
  inicio: "/en/",
  outroIdioma: { sigla: "PT", nome: "Versão em português", lang: "pt-BR", url: "/" },
  titulo: "1M0RR1V3L | Portfolio",
  descricao: 
    "Portfolio of Lucas (1M0RR1V3L), full stack developer and master's student in Computer Science at UFC, Brazil.",
  papel: "Full stack developer",
  menu: [
    { id: "sobre", nome: "About" },
    { id: "projetos", nome: "Projects" },
    { id: "experiencia", nome: "Experience" },
    { id: "pesquisa", nome: "Research" },
    { id: "skills", nome: "Skills" },
    { id: "formacao", nome: "Education" },
    { id: "contato", nome: "Contact" },
  ],
  sobre: [
    "My name is Lucas and I'm a full stack developer. In my projects, I mostly use TypeScript, React and Python.",
    "I'm doing a master's in Computer Science at UFC, the Federal University of Ceará, in Fortaleza, Brazil.",
  ],
  verProjetos: "See projects",
  avatar: "Pixel art avatar: the face of a robot in a red helmet",
  experiencia: [
    {
      periodo: "2025 to now",
      nome: "AFO, Automation Federation Onboarding",
      papel: "Tester and DevOps, grant holder at Fundação ASTEF",
      descricao: "I work on tests, test automation and pipelines.",
      emAndamento: true,
    },
    {
      periodo: "2024",
      nome: "Teaching assistant at UFC",
      papel: "Undergraduate teaching grant",
      descricao:
        "I helped students in Software Engineering, Programming Lab, Web Development, Software Testing and Integrative Project I.",
    },
    {
      periodo: "2023",
      nome: "CodePlay",
      papel: "Full stack developer and UI/UX, grant holder at UFC",
      descricao: "A platform that teaches programming through gamification. I worked on the frontend, the backend and the interface.",
    },
  ],
  ficha: [
    ["Class", "Full stack developer"],
    ["Level", "24"],
    ["Guild", "RESET Lab, UFC"],
    ["Languages", "Portuguese and English"],
  ],
  pesquisa: {
    laboratorio:
      "I'm part of RESET Lab, a software and data research and development lab at UFC. On the PeacemakerBot project, I worked on the frontend.",
    verLaboratorio: "Visit RESET Lab",
    evento: "Paper, SBES 2025 (Brazilian Symposium on Software Engineering)",
    artigo: "A bot that uses language models to identify and reduce incivility in GitHub conversations. I'm one of the authors.",
    lerArtigo: "Read the paper",
  },
  skills: [
    {
      grupo: "Languages",
      itens: [
        ["TypeScript", "stream-lan, my-calendar"],
        ["Python", "price-webscraping"],
        ["GDScript", "A Gaita Dourada"],
        ["C++", "stream-lan"],
        ["JavaScript"],
        ["C"],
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
      grupo: "Tools",
      itens: [
        ["Git and GitHub", "in all of them"],
        ["Docker", "price-webscraping, stream-lan"],
        ["Godot", "A Gaita Dourada"],
      ],
    },
  ],
  semProjeto: "in the inventory",
  formacao: [
    { nome: "Master's in Computer Science", onde: "UFC, Pici campus, Fortaleza, Brazil", emAndamento: true },
    { nome: "Undergraduate technology degree in Systems Analysis and Development", onde: "UFC, Itapajé campus, Brazil" },
    { nome: "English", onde: "CCI, Centro Cearense de Idiomas, Itapipoca, Brazil" },
    { nome: "Technical course in IT", onde: "EEEP Maria Auday Vasconcelos Nery, Uruburetama, Brazil" },
  ],
  convite: "Want to talk about a project? Reach me here.",
  email: "lucassousa28@alu.ufc.br",
  contato: [
    { nome: "GitHub", url: "https://github.com/1M0RR1V3L" },
    { nome: "LinkedIn", url: "https://www.linkedin.com/in/1m0rr1v3l/" },
    { nome: "Instagram", url: "https://www.instagram.com/1m0rr1v3l/" },
    { nome: "ORCID", url: "https://orcid.org/0009-0000-2648-9420" },
    { nome: "Lattes", url: "http://lattes.cnpq.br/2717550595449984" },
  ],
  ui: {
    pular: "Skip to content",
    secoes: "Sections",
    abrirMenu: "Open menu",
    tema: "Site theme",
    claro: "Light theme",
    escuro: "Dark theme",
    sistema: "Follow the system",
    emAndamento: "In progress",
    concluido: "Completed",
    verCodigo: "View code",
    codigoDoSite: "Source of this site",
    instalar: "Install as an app",
    offline: "You're offline. Demos and links may not open.",
    entendi: "Got it",
    versaoNova: "There's a new version of the site.",
    atualizar: "Update",
  },
};
