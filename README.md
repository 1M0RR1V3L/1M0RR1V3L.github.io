# 1M0RR1V3L

Meu portfólio, com visual de RPG em pixel art. É um PWA, então dá para instalar e abrir sem internet. Em português e [inglês](https://1m0rr1v3l.github.io/en/).

No ar em [1m0rr1v3l.github.io](https://1m0rr1v3l.github.io).

## Tecnologias

- [Astro](https://astro.build) e TypeScript
- Tailwind CSS, com as cores e fontes definidas em `src/styles/tokens.css`
- `@vite-pwa/astro` para o modo offline e a instalação

## Rodar localmente

Requer Node 24 e pnpm 10. Com [mise](https://mise.jdx.dev), `mise install` instala as versões certas só para este projeto.

```bash
pnpm install
pnpm dev       # http://localhost:4321, atualiza ao salvar
```

O modo offline e o aviso de versão nova só funcionam na versão final:

```bash
pnpm build     # confere os tipos e gera dist/
pnpm preview
```

## Onde mexer

| Para mudar | Arquivo |
| --- | --- |
| Projetos | `src/content/pt/projetos/` e `src/content/en/projetos/`, um Markdown por projeto em cada idioma |
| Todos os outros textos | `src/content/pt/textos.ts` e `src/content/en/textos.ts` |
| Ordem e layout das seções | `src/components/Home.astro` |
| Cores, fontes e espaços | `src/styles/tokens.css` |
| Paisagem do topo | `src/components/Landscape.astro` |

As decisões de design estão em [`DESIGN.md`](DESIGN.md), e o guia visual em `design/guide-foundations.html`.

## Fontes

Jersey 10 e Rubik, ambas sob a SIL Open Font License. As licenças estão em `src/fonts/`.

## Contato

- **E-mail**: lucassousa28@alu.ufc.br
- **LinkedIn**: [1m0rr1v3l](https://www.linkedin.com/in/1m0rr1v3l/)
- **GitHub**: [1M0RR1V3L](https://github.com/1M0RR1V3L)
