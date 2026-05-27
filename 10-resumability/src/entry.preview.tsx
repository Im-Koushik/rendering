import { createQwikCity } from '@builder.io/qwik-city/middleware/node';
import render from './entry.ssr';
import { manifest } from '@qwik-client-manifest';
import qwikCityPlan from '@qwik-city-plan';
import { createServer } from 'node:http';
import { join } from 'node:path';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const { router, notFound } = createQwikCity({ render, manifest, qwikCityPlan });

const distDir = join(fileURLToPath(import.meta.url), '..', '..', 'dist');

const server = createServer(async (req, res) => {
  const url = new URL(req.url!, `http://${req.headers.host}`);
  const filePath = join(distDir, url.pathname);
  try {
    const stat = existsSync(filePath) ? statSync(filePath) : null;
    if (stat && stat.isFile()) {
      const ext = filePath.split('.').pop() ?? '';
      const mime: Record<string, string> = {
        js: 'application/javascript', css: 'text/css',
        html: 'text/html', json: 'application/json',
        svg: 'image/svg+xml', png: 'image/png',
      };
      res.setHeader('Content-Type', mime[ext] || 'application/octet-stream');
      res.end(readFileSync(filePath));
      return;
    }
  } catch {}
  await router(req, res, () => notFound(req, res, () => {}));
});

const port = Number(process.env.PORT) || 3010;
server.listen(port, () => console.log(`\n  ➜  Local: http://localhost:${port}/\n`));
