// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://arturskwarek.com',
  // Static files for GitHub Pages: /projects/twisto/ -> projects/twisto/index.html
  output: 'static',
  // No dev toolbar (author's call): it overlaps the page.
  devToolbar: { enabled: false },
  // Inline per-route CSS so no page waits on render-blocking stylesheet round-trips; each project
  // route only imports its own visuals, keeping inlined CSS small and route-scoped.
  build: { format: 'directory', inlineStylesheets: 'always' },
  // No listing page: home is the only one (author, 2026-12-10). The old /projects URL goes home
  // (Pages can't send a 301, so this writes a redirect page: meta refresh + canonical to /).
  redirects: { '/projects': '/' },
  // Geist and Rethink Sans, downloaded at build time and self-hosted (no third-party requests).
  fonts: [
    { provider: fontProviders.google(), name: 'Geist', cssVariable: '--font-geist', subsets: ['latin', 'latin-ext'], weights: ['400 600'], styles: ['normal'] },
    // Rethink Sans for headings (author, 2026-12-10): 600 for titles, 500 for the home section heads.
    { provider: fontProviders.google(), name: 'Rethink Sans', cssVariable: '--font-rethink-sans', subsets: ['latin', 'latin-ext'], weights: ['500 600'], styles: ['normal'] },
  ],
});
