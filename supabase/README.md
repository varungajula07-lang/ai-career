# Supabase Setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Set `SUPABASE_SERVICE_ROLE_KEY` only in server and deployment environments.
5. Configure the production and local authentication redirect URLs in Supabase.
6. Apply migration files from `supabase/migrations` before starting backend development.

Database migrations will be added in Phase 3.
