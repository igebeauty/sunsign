import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const STATIC_DIRS = ['css', 'js', 'img', 'translate', 'signs'];

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      {
        name: 'copy-static-site',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            fs.mkdirSync(distDir, { recursive: true });
          }
          // Copy clean static index.html and folders verbatim so dist/ mirrors root
          fs.copyFileSync(path.resolve(__dirname, 'index.html'), path.resolve(distDir, 'index.html'));
          for (const dir of STATIC_DIRS) {
            const src = path.resolve(__dirname, dir);
            const dest = path.resolve(distDir, dir);
            if (fs.existsSync(src)) {
              fs.cpSync(src, dest, { recursive: true, force: true });
            }
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
