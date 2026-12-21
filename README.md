# M K Hemanth Portfolio (with backend + Supabase)

No npm packages needed. Node.js 18+.

## Run locally
1. Copy `.env.example` to `.env` and fill it in (see below).
2. `npm start`  then open http://localhost:3000

If `SUPABASE_URL` / `SUPABASE_KEY` are empty, messages are saved to `data/messages.json`.

## Connect Supabase
1. supabase.com -> New project.
2. SQL Editor -> New query -> paste `schema.sql` -> Run.
3. Project Settings -> API: copy the Project URL and the `service_role` key.
4. Put them in `.env` as `SUPABASE_URL` and `SUPABASE_KEY`. Never put the key in `public/` or commit `.env`.
5. Send a test message from the Contact form, then check Table Editor -> messages.

## Read your messages
GET /api/messages with header `Authorization: Bearer <ADMIN_TOKEN>`  (or use Supabase Table Editor).

## Deploy on Vercel
1. Push this folder to GitHub, then Vercel -> Add New Project -> import it (Framework: Other, no build command).
2. Project Settings -> Environment Variables: add `SUPABASE_URL`, `SUPABASE_KEY`, `ADMIN_TOKEN`.
3. Redeploy. `public/` is served as the site and `api/*.js` become the API.

## Deploy on Render / Railway / VPS
Start command `npm start`, and add the same three environment variables.
