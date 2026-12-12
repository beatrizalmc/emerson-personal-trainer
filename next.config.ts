import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera o site inteiro como arquivos estáticos (pasta out/) no `npm run build`.
  // Sem servidor Node: dá para hospedar de graça em qualquer CDN (Cloudflare Pages).
  output: "export",

  // A exportação estática não tem servidor para otimizar imagens sob demanda.
  // As fotos são otimizadas no build por scripts/optimize-images.mjs (AVIF/WebP
  // em vários tamanhos) e exibidas pelo componente <Picture />.
  images: { unoptimized: true },

  reactStrictMode: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
