import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function staticSubroutesPlugin(): Plugin {
  return {
    name: 'nuvet-static-subroutes',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtml)) return;
      const destaquesDir = path.join(distDir, 'destaques');
      fs.mkdirSync(destaquesDir, { recursive: true });
      fs.copyFileSync(indexHtml, path.join(destaquesDir, 'index.html'));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticSubroutesPlugin()],
});
