// Tiny local server: serves the app and stores the encrypted vault in ./data/vault.json.
// No dependencies. Listens on 127.0.0.1 only. The server never sees your passphrase or plain data.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 5173;
const HOST = '127.0.0.1';
const PUBLIC = path.join(__dirname, 'docs');
const DATA = path.join(__dirname, 'data');
const VAULT = path.join(DATA, 'vault.json');
const MAX = 20 * 1024 * 1024;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };

fs.mkdirSync(DATA, { recursive: true, mode: 0o700 });

function send(res, code, body, headers = {}) {
  res.writeHead(code, {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'none'",
    ...headers,
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  // Refuse requests whose Host is not this machine (blocks DNS rebinding from other websites).
  const host = (req.headers.host || '').replace(/:\d+$/, '');
  if (host !== 'localhost' && host !== '127.0.0.1') return send(res, 403, 'Forbidden');

  const url = new URL(req.url, 'http://localhost');

  if (url.pathname === '/api/settings') {
    const SET = path.join(DATA, 'settings.json');
    if (req.method === 'GET') {
      if (!fs.existsSync(SET)) return send(res, 204, '');
      return send(res, 200, fs.readFileSync(SET), { 'Content-Type': 'application/json' });
    }
    if (req.method === 'PUT') {
      const origin = req.headers.origin;
      if (origin && new URL(origin).host !== req.headers.host) return send(res, 403, 'Forbidden');
      const chunks = []; let size = 0;
      req.on('data', (c) => { size += c.length; if (size > MAX) { req.destroy(); } else chunks.push(c); });
      req.on('end', () => {
        try {
          const body = Buffer.concat(chunks).toString('utf8');
          const o = JSON.parse(body);
          if (o.v !== 1 || o.kind !== 'settings' || typeof o.ct !== 'string') throw new Error('bad settings');
          fs.mkdirSync(DATA, { recursive: true });
          const tmp = SET + '.tmp';
          fs.writeFileSync(tmp, body, { mode: 0o600 });
          fs.renameSync(tmp, SET);
          send(res, 204, '');
        } catch (e) { send(res, 400, 'Bad settings'); }
      });
      return;
    }
    return send(res, 405, 'Method not allowed');
  }

  if (url.pathname === '/api/vault') {
    if (req.method === 'GET') {
      if (!fs.existsSync(VAULT)) return send(res, 204, '');
      return send(res, 200, fs.readFileSync(VAULT), { 'Content-Type': 'application/json' });
    }
    if (req.method === 'PUT') {
      const origin = req.headers.origin;
      if (origin && new URL(origin).host !== req.headers.host) return send(res, 403, 'Forbidden');
      const chunks = []; let size = 0;
      req.on('data', (c) => { size += c.length; if (size > MAX) { req.destroy(); } else chunks.push(c); });
      req.on('end', () => {
        try {
          const body = Buffer.concat(chunks).toString('utf8');
          const o = JSON.parse(body);
          if (o.v !== 1 || typeof o.ct !== 'string') throw new Error('bad vault');
          const tmp = VAULT + '.tmp';
          fs.writeFileSync(tmp, body, { mode: 0o600 });
          if (fs.existsSync(VAULT)) fs.copyFileSync(VAULT, VAULT + '.bak');
          fs.renameSync(tmp, VAULT);
          send(res, 204, '');
        } catch (e) { send(res, 400, 'Bad vault'); }
      });
      return;
    }
    return send(res, 405, 'Method not allowed');
  }

  if (req.method !== 'GET') return send(res, 405, 'Method not allowed');
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(PUBLIC, rel));
  if (!file.startsWith(PUBLIC + path.sep)) return send(res, 403, 'Forbidden');
  fs.readFile(file, (err, buf) => {
    if (err) return send(res, 404, 'Not found');
    send(res, 200, buf, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`My money is running at http://localhost:${PORT}`);
  console.log(`Encrypted data file: ${VAULT}`);
});
