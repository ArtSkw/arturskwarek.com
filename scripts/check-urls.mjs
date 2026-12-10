// Gate: every public URL of the old Framer site must exist in the build (see CLAUDE.md → Must not break).
// Run after `npm run build`: `npm run check:urls`. Exits 1 and lists what is missing.
import { existsSync } from 'node:fs';

const routes = [
  '/',
  '/projects', // redirects home (astro.config.mjs redirects + .htaccess 301)
  '/projects/docplanner-payments',
  '/projects/docplanner-web',
  '/projects/twisto',
  '/projects/schneider-electric',
];
const toFile = (r) => `dist${r === '/' ? '' : r}/index.html`;
const missing = routes.filter((r) => !existsSync(toFile(r)));
if (!existsSync('dist/404.html')) missing.push('/404 (dist/404.html)');

if (missing.length) {
  console.error(`Missing ${missing.length} route(s):\n  ${missing.join('\n  ')}`);
  process.exit(1);
}
console.log(`OK: all ${routes.length} legacy routes and 404 page are built.`);
