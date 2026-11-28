// Local interview form for case-study copy (docs/COPY-PLAYBOOK.md §6). Zero dependencies.
// Run: node scripts/interview/server.mjs  →  http://localhost:4399
// Questions live in index.html (STUDIES). Answers autosave to answers/<study>.json and .md,
// which are git-ignored: they hold the author's private context and are never committed.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dir = dirname(fileURLToPath(import.meta.url));
const out = join(dir, 'answers');
const PORT = 4399;
const studyOk = (s) => /^[a-z0-9-]{1,40}$/.test(s);

const toMarkdown = (study, data) => {
  const lines = [`# Interview — ${study}`, '', `Saved: ${new Date().toISOString()}`, ''];
  for (const q of data.questions ?? []) {
    lines.push(`## ${q.id}. ${q.title}`, '', q.text, '');
    lines.push(q.answer?.trim() || '_—_', '');
  }
  return lines.join('\n');
};

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const m = url.pathname.match(/^\/api\/answers\/([^/]+)$/);
  try {
    if (url.pathname === '/' || url.pathname === '/index.html') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(await readFile(join(dir, 'index.html')));
    }
    if (m && studyOk(m[1])) {
      const file = join(out, `${m[1]}.json`);
      if (req.method === 'GET') {
        const body = await readFile(file, 'utf8').catch(() => '{}');
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end(body);
      }
      if (req.method === 'PUT') {
        let body = '';
        for await (const chunk of req) {
          body += chunk;
          if (body.length > 1_000_000) throw new Error('too large');
        }
        const data = JSON.parse(body);
        await writeFile(file, JSON.stringify(data, null, 2));
        await writeFile(join(out, `${m[1]}.md`), toMarkdown(m[1], data));
        res.writeHead(204);
        return res.end();
      }
    }
    res.writeHead(404);
    res.end('Not found');
  } catch (e) {
    res.writeHead(500);
    res.end(String(e.message));
  }
}).listen(PORT, '127.0.0.1', () => console.log(`Interview form: http://localhost:${PORT}`));
