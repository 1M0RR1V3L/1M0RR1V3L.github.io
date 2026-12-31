// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { AstroPWAIntegration } from "@vite-pwa/astro";

export default defineConfig({
  site: "https://1m0rr1v3l.github.io",
  // A barra final faz /en/ ser guardado com o mesmo endereço que a pessoa abre offline.
  trailingSlash: "always",
  i18n: { locales: ["pt", "en"], defaultLocale: "pt" },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    AstroPWAIntegration({
      // "prompt": a versão nova espera a pessoa clicar em "Atualizar".
      registerType: "prompt",
      injectRegister: false,
      manifest: {
        id: "/",
        name: "Portfólio de 1M0RR1V3L",
        short_name: "1M0RR1V3L",
        description: "Portfólio de Lucas (1M0RR1V3L), desenvolvedor full stack e mestrando em Ciências da Computação na UFC.",
        lang: "pt-BR",
        start_url: "/",
        scope: "/",
        display: "standalone",
        theme_color: "#0f172a",
        background_color: "#0f172a",
        icons: [
          { src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
          { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      generateSW: {
        globPatterns: ["**/*.{html,css,js,woff2,webp,png,ico,svg}"],
        globIgnores: ["404.html", "og.png"],
        // Sem fallback: um endereço errado deve mostrar o 404, não a página inicial.
        navigateFallback: null,
      },
    }),
  ],
});
