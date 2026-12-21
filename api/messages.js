// Vercel serverless function: GET /api/messages  (Authorization: Bearer <ADMIN_TOKEN>)
const { messages } = require('../lib/handlers');
module.exports = async (req, res) => {
  const r = await messages(req.headers.authorization);
  res.status(r.status).json(r.json);
};
