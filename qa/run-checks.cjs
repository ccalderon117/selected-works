// Temporary local server and QA orchestration; never used by the public site.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const root = process.cwd();
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.webp': 'image/webp', '.png': 'image/png', '.pdf': 'application/pdf' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const filename = path.resolve(root, '.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
  if (!filename.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(filename, (error, data) => {
    res.writeHead(error ? 404 : 200, { 'Content-Type': types[path.extname(filename)] || 'application/octet-stream' });
    res.end(error ? 'Not found' : data);
  });
});
const run = args => new Promise(resolve => {
  const child = spawn(process.execPath, args, { stdio: 'inherit', env: process.env });
  child.on('error', () => resolve(1));
  child.on('close', code => resolve(code));
});
server.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${server.address().port}/`;
  process.env.PORTFOLIO_URL = base;
  try {
    const evaluation = await run(['qa/evaluate.cjs']);
    if (evaluation) process.exitCode = evaluation;
    if (process.env.LIGHTHOUSE_CLI) {
      for (const page of ['index', 'accessibility', 'resume']) {
        const result = await run([process.env.LIGHTHOUSE_CLI, base + page + '.html', '--only-categories=accessibility', '--chrome-flags=--headless --no-sandbox', '--output=json', `--output-path=qa/lighthouse-${page}.json`, '--quiet']);
        if (result) process.exitCode = result;
      }
    }
  } finally { server.close(); }
});
