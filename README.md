# Bujhi

Bujhi is a research-driven education platform for the Bangladesh school curriculum. The current MVP includes the public site, interactive authentication desk, and the first Class 8 student dashboard.

## Current routes

- `/`, interactive homepage.
- `/about`, project story and research context.
- `/register`, choose student or teacher entry.
- `/signup`, create an account.
- `/login`, log in.
- `/dashboard`, first Class 8 student learning desk.

## Class 8 dashboard MVP

The first student dashboard includes:

- a Class 8 NCTB subject shelf;
- selectable subjects and chapters;
- a laptop-style learning selector;
- Visual, Simulation, Read Aloud, and Teacher-style learning modes;
- interactive lamp and globe;
- a student-only "Talk to a friend" wellbeing corner;
- responsive transitions for desktop and mobile.

The shelf currently points users to the official NCTB website as the source. Direct verified textbook PDF links can be added subject-by-subject later.

## Authentication and database

The frontend uses Next.js route handlers that connect to Supabase Auth and Postgres through the Supabase REST API. No extra npm package is required.

1. Create a Supabase project for Bujhi.
2. Open the Supabase SQL editor and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local`.
4. Add your project URL and publishable key:

```env
SUPABASE_URL=https://YOUR-PROJECT.supabase.co
SUPABASE_PUBLISHABLE_KEY=YOUR_KEY
```

5. Add the same two environment variables in Vercel (Vercel Marketplace normally syncs these automatically).

The schema creates `profiles`, automatically creates a profile when a Supabase Auth user signs up, enables row-level security, and includes a `learning_preferences` table for the next personalization stage.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Add `.env.local` as described above.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Deploy

Import `CodeArtisanNNZ/bujhi` into Vercel as a Next.js project and configure the two Supabase environment variables before deploying.

## Aware Auth signup verification (optional)

The Aware Auth service must first be deployed and a BUJHI-specific key issued. Set server-side Vercel environment variables `AWARE_AUTH_ENABLED=true`, `AWARE_AUTH_URL` (HTTPS origin), and `AWARE_AUTH_KEY` (the app key). Redeploy. Keep the key private; never prefix it with NEXT_PUBLIC_. The default is disabled, preserving the existing signup and login.

When enabled, the Bujhi signup form requests an OTP, then the server verifies the code against an expiring, signed, HttpOnly browser cookie before forwarding signup to Supabase. Existing Supabase email confirmation remains unchanged. Password login and role routing remain unchanged. If signup fails after verification, request a new code.

This is an additional check on the Bujhi website signup route, NOT a system-wide restriction on Supabase signup. Public Supabase Auth signup may still be directly callable; do not treat this as mandatory verification across all clients. To enforce Aware Auth exclusively, redesign signup using a trusted backend with public signup disabled and review account/session creation, RLS, bot protection, per-IP limits and rollback. Do not disable Supabase email confirmation for this prototype.

Before enabling in production, test the deployed Aware Auth service and email delivery; use a staging Bujhi deployment to test student and teacher registration, wrong/expired/replayed codes, changed email, resend cooldown, invalid cookie, missing secrets and API outage; confirm ordinary login and dashboard routing still work. No live email has been sent by this change.

## Architecture

[Components, data flow and maintenance notes](ARCHITECTURE.md)
