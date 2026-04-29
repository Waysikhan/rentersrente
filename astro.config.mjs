import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import vercel from "@astrojs/vercel/serverless";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://rentersrente.no",
  trailingSlash: "always",
  output: "hybrid",
  adapter: vercel(),
  integrations: [
    mdx(),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": new URL("./src", import.meta.url).pathname,
        "~": new URL("./theme", import.meta.url).pathname,
      },
    },
  },
  i18n: {
    defaultLocale: "nb",
    locales: ["nb", "en", "hi", "es", "ru", "fr", "de", "it", "pt", "bn", "ja", "ko", "ms", "pl", "id", "ar", "bg", "tr", "sv"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});

