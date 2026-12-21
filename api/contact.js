// Vercel serverless function: POST /api/contact
const { contact } = require('../lib/handlers');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const r = await contact(req.body, ip);
  res.status(r.status).json(r.json);
};
