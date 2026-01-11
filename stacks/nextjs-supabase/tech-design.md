# Technical Design — Next.js + Supabase

## Modules
- `/app/(marketing)` public routes
- `/app/(app)` authed routes
- `/app/api/*` handlers for CRUD + LLM actions
- `/lib/supabase.ts` client + server helpers
- `/lib/ai.ts` LLM client

## Data
- Postgres via Supabase; RLS enabled
- Schema migrations tracked in SQL files

## Security
- RLS on all tables; row-level access via user_id
- Secrets via Vercel env vars

---

**Author:** Terry Carson / CPIprint
