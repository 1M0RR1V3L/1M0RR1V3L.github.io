import { en } from "./en/textos";
import { pt } from "./pt/textos";

export interface Textos {
  lang: string;
  /** Endereço da página inicial neste idioma. */
  inicio: string;
  outroIdioma: { sigla: string; nome: string; lang: string; url: string };
  titulo: string;
  descricao: string;
  papel: string;
  menu: { id: string; nome: string }[];
  sobre: string[];
  verProjetos: string;
  avatar: string;
  experiencia: { periodo: string; nome: string; papel: string; descricao: string; emAndamento?: boolean }[];
  pesquisa: { laboratorio: string; verLaboratorio: string; evento: string; artigo: string; lerArtigo: string };
  ficha: [nome: string, valor: string][];
  skills: { grupo: string; itens: [nome: string, usadoEm?: string][] }[];
  semProjeto: string;
  formacao: { nome: string; onde: string; emAndamento?: boolean }[];
  convite: string;
  email: string;
  contato: { nome: string; url: string }[];
  ui: {
    pular: string;
    secoes: string;
    abrirMenu: string;
    percurso: string;
    voltar: string;
    avancar: string;
    tema: string;
    claro: string;
    escuro: string;
    sistema: string;
    emAndamento: string;
    concluido: string;
    verCodigo: string;
    codigoDoSite: string;
    instalar: string;
    offline: string;
    entendi: string;
    versaoNova: string;
    atualizar: string;
  };
}

export const textos = { pt, en };
export type Idioma = keyof typeof textos;

/** O Astro tira o idioma do endereço: /en/ é inglês, o resto é português. */
export const idioma = (locale: string | undefined): Idioma => (locale === "en" ? "en" : "pt");
