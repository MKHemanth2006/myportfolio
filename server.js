// Zero-dependency Node.js server: serves /public and the contact API (for local use, Render, Railway, VPS).
// On Vercel the files in /api are used instead. Both share lib/handlers.js.
const http = require('http');
const fs = require('fs');
const path = require('path');

try { // load .env (KEY=VALUE)
  fs.readFileSync(path.join(__dirname, '.env'), 'utf8').split('\n').forEach(l => {
    const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2];
  });
} catch (_) {}

const { contact, messages } = require('./lib/handlers');
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.pdf': 'application/pdf' };

const send = (res, r) => { res.writeHead(r.status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(r.json)); };

function readBody(req) {
  return new Promise((resolve, reject) => {
    let d = '';
    req.on('data', c => { d += c; if (d.length > 10000) { reject(new Error('too large')); req.destroy(); } });
    req.on('end', () => { try { resolve(JSON.parse(d || '{}')); } catch (e) { reject(e); } });
  });
}

function serveStatic(req, res) {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/') p = '/index.html';
  const file = path.normalize(path.join(PUBLIC, p));
  if (!file.startsWith(PUBLIC)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  });
}

http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://x');
  if (pathname === '/api/health') return send(res, { status: 200, json: { ok: true } });
  if (pathname === '/api/contact' && req.method === 'POST') {
    let b; try { b = await readBody(req); } catch (_) { return send(res, { status: 400, json: { error: 'Invalid request.' } }); }
    return send(res, await contact(b, req.socket.remoteAddress || 'unknown'));
  }
  if (pathname === '/api/messages' && req.method === 'GET') return send(res, await messages(req.headers.authorization));
  if (pathname.startsWith('/api/')) return send(res, { status: 404, json: { error: 'Not found' } });
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  serveStatic(req, res);
}).listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
