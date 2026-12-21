// Shared request logic, used by server.js (local/VPS) and api/*.js (Vercel).
const crypto = require('crypto');
const store = require('./store');

const hits = new Map(); // simple in-memory rate limit: 5 messages / IP / 10 min
const limited = ip => {
  const now = Date.now(), arr = (hits.get(ip) || []).filter(t => now - t < 600000);
  arr.push(now); hits.set(ip, arr); return arr.length > 5;
};
const clean = (s, max) => String(s || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);

async function contact(b, ip) {
  if (limited(ip)) return { status: 429, json: { error: 'Too many messages. Try again later.' } };
  b = b || {};
  if (b.website) return { status: 200, json: { ok: true } }; // honeypot
  const name = clean(b.name, 80), email = clean(b.email, 120), message = clean(b.message, 2000);
  if (!name || !message) return { status: 400, json: { error: 'Name and message are required.' } };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { status: 400, json: { error: 'Enter a valid email.' } };
  try { await store.add({ name, email, message }); }
  catch (e) { console.error(e.message); return { status: 500, json: { error: 'Could not save your message. Please email me directly.' } }; }
  return { status: 201, json: { ok: true } };
}

async function messages(auth) {
  const token = process.env.ADMIN_TOKEN || '', want = 'Bearer ' + token;
  auth = auth || '';
  const ok = token && auth.length === want.length && crypto.timingSafeEqual(Buffer.from(auth), Buffer.from(want));
  if (!ok) return { status: 401, json: { error: 'Unauthorized' } };
  try { return { status: 200, json: await store.list() }; }
  catch (e) { console.error(e.message); return { status: 500, json: { error: 'Could not read messages.' } }; }
}

module.exports = { contact, messages };
