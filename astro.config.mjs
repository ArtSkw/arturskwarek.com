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
  // Geist and Ubuntu Sans, downloaded at build time and self-hosted (no third-party requests).
  fonts: [
    { provider: fontProviders.google(), name: 'Geist', cssVariable: '--font-geist', subsets: ['latin', 'latin-ext'], weights: ['400 600'], styles: ['normal'] },
    // Rethink Sans 600 for headings (author, 2026-12-10, in review; was Ubuntu Sans 600, which the
    // favicon's "a" still uses as outlines): section headings and case-study titles.
    { provider: fontProviders.google(), name: 'Rethink Sans', cssVariable: '--font-rethink-sans', subsets: ['latin', 'latin-ext'], weights: ['500 600'], styles: ['normal'] },
  ],
});
