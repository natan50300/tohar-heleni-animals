import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';

// Every build gets a stamp. The open app compares it with version.json and reloads itself when a newer one is published.
const build = String(Date.now());

// GitHub Pages serves the site under /<repo-name>/
export default defineConfig({
  base: '/tohar-heleni-animals/',
  build: { target: 'es2020' },
  define: { __BUILD__: JSON.stringify(build) },
  plugins: [
    {
      name: 'version-file',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build }) });
      },
    },
    {
      // Writes the list of all the site's files into sw.js, which stores them on the phone for offline use.
      name: 'offline-files',
      apply: 'build',
      closeBundle() {
        const skip = ['sw.js', 'version.json', 'robots.txt'];
        const files = {};
        for (const name of readdirSync('dist', { recursive: true }).sort()) {
          const path = name.replaceAll('\\', '/');
          if (skip.includes(path) || !statSync(join('dist', name)).isFile()) continue;
          files[path] = createHash('sha256').update(readFileSync(join('dist', name))).digest('hex').slice(0, 10);
        }
        const sw = readFileSync('dist/sw.js', 'utf8');
        const filled = sw.replace('{/* filled by the build */}', JSON.stringify(files));
        if (filled === sw) throw new Error('sw.js: no place for the file list');
        writeFileSync('dist/sw.js', filled);
      },
    },
  ],
});
