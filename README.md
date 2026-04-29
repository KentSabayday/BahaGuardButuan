# BahaGuard Butuan

BahaGuard Butuan is a full-stack Next.js and Supabase MVP for disaster resiliency in Butuan City. It lets residents report flood conditions, view evacuation centers, and receive community alerts from local responders.

## Why this project?

Problem chosen: **Disaster Resiliency**. This is the most feasible classroom MVP because it can be completed with a small team, uses clear CRUD features, and has an obvious local impact: flood reporting, evacuation guidance, and alert coordination.

## MVP Features

- Resident sign up/sign in with Supabase Auth.
- Submit flood reports with barangay, water level, urgency, notes, and optional photo URL.
- Dashboard showing active alerts, latest community reports, and evacuation centers.
- Responder/admin page for posting alerts and updating report status.
- Supabase database with row-level security policies.
- Demo mode fallback: the app still runs without Supabase keys using local sample data.

## Tech Stack

- Frontend: Next.js App Router, TypeScript, Tailwind CSS.
- Backend: Next.js Route Handlers in `src/app/api`.
- Database/Auth: Supabase Postgres, Supabase Auth, Row Level Security.
- Deployment: Vercel for the app, Supabase cloud for the database.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The app will work in demo mode if `.env.local` is empty. To activate Supabase, follow the next section.

## Supabase Setup

1. Create a new project at Supabase.
2. Go to SQL Editor and run `supabase/schema.sql`.
3. Run `supabase/seed.sql` to add demo evacuation centers and alerts.
4. Go to Project Settings > API and copy your values into `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key-only-for-server-routes"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

5. In Authentication > URL Configuration, add:
   - Site URL: `http://localhost:3000`
   - Redirect URL: `http://localhost:3000/auth/callback`

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Add the same environment variables in Vercel Project Settings.
4. Deploy.

After deployment, update Supabase Auth URLs to your Vercel domain.

## Test Accounts

Supabase does not allow SQL seeding of Auth users from the public SQL editor. Create test accounts from the app's sign up screen or from the Supabase dashboard.

Recommended demo roles:

- Resident: reports flood incidents.
- Responder: posts alerts and changes report status.

To make a user a responder, update their profile role in Supabase:

```sql
update public.profiles set role = 'responder' where email = 'responder@example.com';
```

## Repository Structure

```text
src/app/                 Next.js pages and API routes
src/components/          Reusable UI and feature components
src/lib/                 Supabase, demo data, utility functions
supabase/                SQL schema, RLS policies, and seed data
figma/                   Clickable prototype and Figma screen guide
docs/                    Startup idea document content
```

## Submission Mapping

- Source Code: this GitHub-ready folder.
- Documentation: `docs/Startup-Idea.md` and generated DOCX deliverable.
- Pitch Deck: generated PowerPoint deliverable.
- Prototype: `figma/prototype.html` plus `figma/Figma-Prototype-Guide.md`.
- Deployment: Vercel link after you deploy with your account.
