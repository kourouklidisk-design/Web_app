# Moment — AI Micro-Stories (MVP)

Overview
Moment is a lightweight social app for creating and sharing short AI-powered micro-stories, memes, and share cards. This scaffold provides a minimal but production-ready MVP: Next.js frontend + server routes, Supabase for auth and data, and an OpenAI integration for caption generation.

Stack
- Next.js (TypeScript)
- Tailwind CSS
- Supabase (Auth, Postgres, Storage)
- OpenAI for caption generation
- Deploy to Vercel (recommended)

Quickstart (local)
1. Copy `.env.example` to `.env.local` and fill values.
2. Install dependencies:
   npm install
3. Run dev server:
   npm run dev
4. Open http://localhost:3000

Supabase setup
1. Create a Supabase project.
2. In the SQL editor, run `supabase/schema.sql` and then `supabase/seed.sql`.
3. In Project Settings → API, copy the Project URL and anon key into `.env.local`.

OpenAI
- Provide `OPENAI_API_KEY` in `.env.local`.

Deployment (Vercel)
- Connect repository to Vercel.
- Set environment variables in Vercel dashboard:
  - NEXT_PUBLIC_SUPABASE_URL
  - NEXT_PUBLIC_SUPABASE_ANON_KEY
  - OPENAI_API_KEY
  - (optional) SUPABASE_SERVICE_ROLE_KEY
- Deploy.

Notes & Next steps
- The `/api/og` route returns an SVG share card. For rich social previews convert that SVG into a PNG (Vercel Edge OG or headless renderer).
- Add OAuth providers in Supabase (Google, GitHub) and wire protected routes.
- Add image generation (DALL·E or other) for richer cards.
- Add moderation, reporting, and rate limits before public launch.

If you'd like, I can:
- Translate this scaffold into a branch in your GitHub repo and open a PR (provide owner/repo).
- Add GitHub Actions for linting/tests and a deploy pipeline.
- Integrate PNG OG rendering and one-click tweet/share templates.
