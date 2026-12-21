// Message storage: Supabase (REST, no packages) when SUPABASE_URL is set, otherwise a local JSON file.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FILE = path.join(__dirname, '..', 'data', 'messages.json');
const base = () => (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const headers = extra => ({ apikey: process.env.SUPABASE_KEY, Authorization: 'Bearer ' + process.env.SUPABASE_KEY, 'Content-Type': 'application/json', ...extra });

async function add({ name, email, message }) {
  if (base()) {
    const r = await fetch(base() + '/rest/v1/messages', { method: 'POST', headers: headers({ Prefer: 'return=minimal' }), body: JSON.stringify({ name, email, message }) });
    if (!r.ok) throw new Error('Supabase ' + r.status + ': ' + (await r.text()));
    return;
  }
  let list = [];
  try { list = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (_) {}
  list.push({ id: crypto.randomUUID(), name, email, message, created_at: new Date().toISOString() });
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
}

async function list() {
  if (base()) {
    const r = await fetch(base() + '/rest/v1/messages?select=*&order=created_at.desc&limit=200', { headers: headers() });
    if (!r.ok) throw new Error('Supabase ' + r.status + ': ' + (await r.text()));
    return r.json();
  }
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')).reverse(); } catch (_) { return []; }
}

module.exports = { add, list };
