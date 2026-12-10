// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://arturskwarek.com',
  // Static files for OVH (Apache): /projects/twisto/ -> projects/twisto/index.html
  output: 'static',
  // No dev toolbar (author's call): it overlaps the page.
  devToolbar: { enabled: false },
  build: { format: 'directory' },
  // No listing page: home is the only one (author, 2026-12-10). The old /projects URL goes home;
  // Apache answers it with a real 301 (public/.htaccess), this page is the fallback.
  redirects: { '/projects': '/' },
  // Geist and Rethink Sans, downloaded at build time and self-hosted (no third-party requests).
  fonts: [
    { provider: fontProviders.google(), name: 'Geist', cssVariable: '--font-geist', subsets: ['latin', 'latin-ext'], weights: ['400 600'], styles: ['normal'] },
    // Rethink Sans for headings (author, 2026-12-10): 600 for titles, 500 for the home section heads.
    { provider: fontProviders.google(), name: 'Rethink Sans', cssVariable: '--font-rethink-sans', subsets: ['latin', 'latin-ext'], weights: ['500 600'], styles: ['normal'] },
  ],
});
