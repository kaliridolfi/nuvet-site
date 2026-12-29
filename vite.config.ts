import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const DESTAQUES_SEO = {
  title: 'Recursos do sistema veterinário | Destaques NUVET',
  description:
    'Conheça os recursos da NUVET: agenda, avisos automáticos no WhatsApp oficial, internação, atendimento volante, prontuário SOAP com IA, estoque, financeiro e portal do tutor.',
  ogDescription:
    'Explore na prática agenda, avisos automáticos no WhatsApp oficial, internação, atendimento volante, áudio e SOAP com IA e portal do tutor na NUVET.',
  canonical: 'https://nuvet.com.br/destaques',
};

function staticSubroutesPlugin(): Plugin {
  return {
    name: 'nuvet-static-subroutes',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtml)) return;

      const baseHtml = fs.readFileSync(indexHtml, 'utf8');
      const destaquesHtml = baseHtml
        .replace(/<title>[^<]*<\/title>/, `<title>${DESTAQUES_SEO.title}</title>`)
        .replace(
          /<meta name="description" content="[^"]*">/,
          `<meta name="description" content="${DESTAQUES_SEO.description}">`
        )
        .replace(
          /<link rel="canonical" href="[^"]*">/,
          `<link rel="canonical" href="${DESTAQUES_SEO.canonical}">`
        )
        .replace(
          /<meta property="og:url" content="[^"]*">/,
          `<meta property="og:url" content="${DESTAQUES_SEO.canonical}">`
        )
        .replace(
          /<meta property="og:title" content="[^"]*">/,
          `<meta property="og:title" content="${DESTAQUES_SEO.title}">`
        )
        .replace(
          /<meta property="og:description" content="[^"]*">/,
          `<meta property="og:description" content="${DESTAQUES_SEO.ogDescription}">`
        )
        .replace(
          /<meta name="twitter:title" content="[^"]*">/,
          `<meta name="twitter:title" content="${DESTAQUES_SEO.title}">`
        )
        .replace(
          /<meta name="twitter:description" content="[^"]*">/,
          `<meta name="twitter:description" content="${DESTAQUES_SEO.ogDescription}">`
        );

      const destaquesDir = path.join(distDir, 'destaques');
      fs.mkdirSync(destaquesDir, { recursive: true });
      fs.writeFileSync(path.join(destaquesDir, 'index.html'), destaquesHtml, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticSubroutesPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router')
          ) {
            return 'vendor-react';
          }
          return undefined;
        },
      },
    },
  },
});
