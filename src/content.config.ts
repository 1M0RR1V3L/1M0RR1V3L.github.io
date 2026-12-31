import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projetos = defineCollection({
  loader: glob({ pattern: "*/projetos/*.md", base: "./src/content" }),
  schema: ({ image }) =>
    z
      .object({
        titulo: z.string(),
        ordem: z.number(),
        emAndamento: z.boolean().default(false),
        tecnologias: z.array(z.string()).min(1),
        capa: z.object({ imagem: image(), alt: z.string() }).optional(),
        arte: z.enum(["stream", "my-calendar"]).optional(),
        demo: z.object({ texto: z.string(), url: z.url() }).optional(),
        codigo: z.url().optional(),
        nota: z.string().optional(),
      })
      .refine((p) => p.demo || p.codigo, "O projeto precisa de uma demo ou de um link de código."),
});

export const collections = { projetos };
