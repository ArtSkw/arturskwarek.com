// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://arturskwarek.com',
  // Static files for OVH (Apache): /projects/twisto/ -> projects/twisto/index.html
  output: 'static',
  build: { format: 'directory' },
});
