# NexusAI — Supabase Auth Learning Project

A polished SaaS landing page + full Supabase Auth integration built to learn **Supabase authentication and backend integration**.

## Features

- **Landing page** — Navbar, Hero, Features (bento grid), How It Works, CTA, Footer
- **Email/Password auth** — Register, Sign In, Forgot Password
- **Google OAuth** — Continue with Google using real Supabase OAuth
- **Protected dashboard** — Shows user info, requires authentication
- **Session persistence** — Stays logged in across refreshes
- **Route protection** — Middleware guards `/dashboard`
- **Email confirmation** — Handled via `/auth/confirm` route
- **Password reset** — Full flow via Supabase email links

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 App Router |
| Styling | Tailwind CSS v4 |
| Auth | Supabase Auth + @supabase/ssr |
| Icons | @phosphor-icons/react |
| Fonts | Outfit + Geist Mono (next/font) |
| Deployment | Vercel |

---

## Quick Start

### 1. Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) account (free tier works)

### 2. Clone and install

```bash
# Navigate to this directory
cd nexusai

# Install dependencies
npm install
```

### 3. Set up your Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready (~1 minute)

### 4. Run the database schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Paste the contents of `supabase/schema.sql`
4. Click **Run**

This creates the `profiles` table with RLS policies and a trigger that auto-creates a profile row when a user signs up.

### 5. Configure environment variables

Copy the example file:

```bash
copy .env.example .env.local
```

Then fill in your values in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Where to find these values:**
- Supabase Dashboard → Your Project → **Project Settings** → **API**
- Copy the **Project URL** and the **anon / public key**

> ⚠️ Never commit `.env.local` to git. The `.gitignore` already excludes it.

### 6. Configure Google OAuth (optional but recommended)

To enable "Continue with Google":

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (or use an existing one)
3. Enable the **Google Identity API**
4. Go to **Credentials** → **Create OAuth 2.0 Client ID**
   - Application type: **Web application**
   - Authorized redirect URIs: `https://your-project-ref.supabase.co/auth/v1/callback`
5. Copy the **Client ID** and **Client Secret**

Then in your Supabase dashboard:
1. Go to **Authentication** → **Providers** → **Google**
2. Enable Google
3. Paste your Client ID and Client Secret
4. Save

### 7. Add your local URL to Supabase redirect allowlist

In Supabase Dashboard:
1. Go to **Authentication** → **URL Configuration**
2. Add `http://localhost:3000/auth/callback` to **Redirect URLs**
3. Also add `http://localhost:3000/**` to allow all local routes

### 8. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
nexusai/
├── app/
│   ├── page.tsx              ← Landing page
│   ├── layout.tsx            ← Root layout (fonts, Toast provider)
│   ├── globals.css           ← Tailwind + design tokens
│   ├── sign-in/page.tsx      ← Sign In page
│   ├── register/page.tsx     ← Register page
│   ├── forgot-password/page.tsx
│   ├── dashboard/
│   │   ├── layout.tsx        ← Protected layout (auth guard)
│   │   └── page.tsx          ← Dashboard (shows user info)
│   └── auth/
│       ├── callback/route.ts ← Google OAuth code exchange
│       └── confirm/route.ts  ← Email confirmation handler
│
├── components/
│   ├── landing/              ← Navbar, Hero, Features, etc.
│   ├── auth/                 ← SignInForm, RegisterForm, GoogleButton, etc.
│   ├── dashboard/            ← LogoutButton
│   └── ui/                   ← Toast, LoadingSpinner, PasswordInput
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts         ← Browser Supabase client
│   │   └── server.ts         ← Server Supabase client
│   └── utils.ts
│
├── middleware.ts              ← Session refresh + route protection
├── supabase/
│   └── schema.sql            ← Profiles table + RLS policies + trigger
└── .env.example
```

---

## How Authentication Works

### Email/Password

1. User fills in the Register form
2. `supabase.auth.signUp()` creates the user — `full_name` is stored in `user_metadata`
3. The database trigger `on_auth_user_created` fires and inserts a row into `profiles`
4. If email confirmation is enabled, user gets an email; the link goes to `/auth/confirm`
5. Once confirmed (or immediately if confirmation is off), user lands on `/dashboard`

### Google OAuth

1. User clicks "Continue with Google"
2. `supabase.auth.signInWithOAuth({ provider: 'google' })` redirects to Google
3. After consent, Google redirects to `/auth/callback?code=xxx`
4. The route handler calls `supabase.auth.exchangeCodeForSession(code)`
5. Session is created, user is redirected to `/dashboard`

### Session Persistence

The middleware runs on every request and calls `supabase.auth.getUser()`.
This refreshes the session token in the cookies automatically.
So the user stays logged in even after a browser refresh.

### Route Protection

- `middleware.ts` checks if the user is authenticated before accessing `/dashboard`
- If not authenticated, they're redirected to `/sign-in?redirectTo=/dashboard`
- `app/dashboard/layout.tsx` also checks server-side as a second layer

---

## Deployment on Vercel

### 1. Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to Vercel for automatic deploys.

### 2. Add environment variables

In Vercel Dashboard → Your Project → **Settings** → **Environment Variables**:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |

### 3. Update Supabase redirect URLs

In Supabase Dashboard → **Authentication** → **URL Configuration**:

- Add your Vercel production URL: `https://your-app.vercel.app/auth/callback`
- Add the wildcard: `https://your-app.vercel.app/**`

### 4. Update Google OAuth redirect URI (if using Google)

In Google Cloud Console → Credentials → Your OAuth Client:
- Add `https://your-project-ref.supabase.co/auth/v1/callback` to authorized redirect URIs

---

## Security Notes

- The `NEXT_PUBLIC_SUPABASE_ANON_KEY` is safe to expose — it's the public key
- **Never** use the `service_role` key in frontend code
- All user data is protected by Row Level Security (RLS) — users can only access their own profile
- Passwords are hashed by Supabase, never stored in plain text

---

## Learning Resources

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Supabase SSR Guide](https://supabase.com/docs/guides/auth/server-side/nextjs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
